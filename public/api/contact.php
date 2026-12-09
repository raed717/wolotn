<?php
/**
 * Contact form handler for the static site on OVH shared hosting.
 *
 * Receives the form from src/components/contact/contact-form.tsx (multipart, optional CV)
 * and forwards it by email. Validation repeats src/lib/contact-schema.ts; the JSON answers
 * are the ones the form expects:
 *   200 {"ok":true}
 *   422 {"error":"validation","fields":{"email":"email",...}}
 *   503 {"error":"unavailable"}   (sending is switched off or not configured)
 *   4xx/5xx {"error":"server"}
 *
 * Settings: contact.config.php, either one level above the web root (recommended, next to
 * the www folder) or in this folder. Template: deploy/contact.config.example.php.
 * Without a settings file, messages go to administration@wolo.tn through PHP mail().
 *
 * Requires PHP 7.4 or later.
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

const CV_MAX_BYTES = 5 * 1024 * 1024;
/** Accepted CV types, by extension: the MIME types libmagic may report for each. */
const CV_TYPES = [
    'pdf' => ['application/pdf'],
    'doc' => ['application/msword', 'application/vnd.ms-office', 'application/CDFV2', 'application/x-ole-storage'],
    'docx' => ['application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/zip'],
];
const CV_SEND_TYPES = [
    'pdf' => 'application/pdf',
    'doc' => 'application/msword',
    'docx' => 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

function respond(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function text_length(string $value): int
{
    return function_exists('mb_strlen') ? mb_strlen($value, 'UTF-8') : (int) preg_match_all('/./us', $value);
}

/** Removes characters that could start a new mail header. */
function one_line(string $value): string
{
    return trim(preg_replace('/[\r\n\t\x00]+/', ' ', $value) ?? '');
}

function encode_header(string $value): string
{
    if (!preg_match('/[^\x20-\x7e]/', $value)) return $value;
    if (function_exists('mb_encode_mimeheader')) return mb_encode_mimeheader($value, 'UTF-8', 'B', "\r\n");
    return '=?UTF-8?B?' . base64_encode($value) . '?=';
}

function mailbox(string $address, string $name = ''): string
{
    $name = str_replace(['"', '\\'], '', one_line($name));
    if ($name === '') return "<{$address}>";
    // Plain ASCII names are quoted; others become an encoded word (never inside quotes).
    $display = preg_match('/[^\x20-\x7e]/', $name) ? encode_header($name) : "\"{$name}\"";
    return "{$display} <{$address}>";
}

function load_config(): array
{
    $defaults = [
        'enabled' => true,
        'to' => 'administration@wolo.tn',
        'from' => 'noreply@wolo.tn',
        'from_name' => 'WOLO site web',
        'subject_prefix' => '[wolo.tn]',
        'smtp' => null,
        'rate_limit' => ['max' => 5, 'window' => 600],
    ];
    foreach ([dirname(__DIR__, 2) . '/contact.config.php', __DIR__ . '/contact.config.php'] as $file) {
        if (is_file($file)) {
            $loaded = require $file;
            if (is_array($loaded)) return array_replace($defaults, $loaded);
        }
    }
    return $defaults;
}

/** At most `max` messages per visitor IP within `window` seconds. */
function rate_limited(array $limit): bool
{
    $max = (int) ($limit['max'] ?? 0);
    $window = (int) ($limit['window'] ?? 0);
    if ($max <= 0 || $window <= 0) return false;
    $ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    $file = sys_get_temp_dir() . '/wolo-contact-' . sha1($ip . __DIR__);
    $now = time();
    $handle = @fopen($file, 'c+');
    if (!$handle) return false;
    flock($handle, LOCK_EX);
    $times = json_decode((string) stream_get_contents($handle), true);
    $times = array_values(array_filter(is_array($times) ? $times : [], function ($t) use ($now, $window) {
        return is_int($t) && $t > $now - $window;
    }));
    $blocked = count($times) >= $max;
    if (!$blocked) $times[] = $now;
    ftruncate($handle, 0);
    rewind($handle);
    fwrite($handle, json_encode($times));
    flock($handle, LOCK_UN);
    fclose($handle);
    return $blocked;
}

/** Returns [attachment|null, errorKey|null]. */
function read_cv(): array
{
    $file = $_FILES['cv'] ?? null;
    if (!is_array($file) || ($file['error'] ?? UPLOAD_ERR_NO_FILE) === UPLOAD_ERR_NO_FILE) return [null, null];
    $error = (int) $file['error'];
    if ($error === UPLOAD_ERR_INI_SIZE || $error === UPLOAD_ERR_FORM_SIZE) return [null, 'cvSize'];
    if ($error !== UPLOAD_ERR_OK || !is_uploaded_file($file['tmp_name'])) return [null, 'server'];
    if ((int) $file['size'] === 0) return [null, null];
    if ((int) $file['size'] > CV_MAX_BYTES) return [null, 'cvSize'];

    $ext = strtolower(pathinfo((string) $file['name'], PATHINFO_EXTENSION));
    if (!isset(CV_TYPES[$ext])) return [null, 'cvType'];
    if (class_exists('finfo')) {
        $detected = (new finfo(FILEINFO_MIME_TYPE))->file($file['tmp_name']);
        if (!in_array($detected, CV_TYPES[$ext], true)) return [null, 'cvType'];
    }
    $base = preg_replace('/[^A-Za-z0-9._-]+/', '-', pathinfo((string) $file['name'], PATHINFO_FILENAME)) ?: 'cv';
    return [[
        'name' => substr(trim($base, '-.'), 0, 80) . '.' . $ext,
        'type' => CV_SEND_TYPES[$ext],
        'content' => (string) file_get_contents($file['tmp_name']),
    ], null];
}

/** Builds the MIME headers and body (text part + optional attachment). */
function build_message(array $config, array $data, ?array $cv): array
{
    $text = implode("\r\n", [
        "Nom / Name: {$data['firstName']} {$data['lastName']}",
        "E-mail: {$data['email']}",
        "Téléphone / Phone: {$data['phone']}",
        "Sujet / Subject: {$data['subject']}",
        '',
        preg_replace('/\r\n|\r|\n/', "\r\n", $data['message']),
    ]);
    $host = preg_replace('/[^a-z0-9.-]/i', '', $_SERVER['SERVER_NAME'] ?? 'wolo.tn') ?: 'wolo.tn';
    $headers = [
        'From: ' . mailbox($config['from'], $config['from_name']),
        'Reply-To: ' . mailbox($data['email'], "{$data['firstName']} {$data['lastName']}"),
        'Date: ' . date('r'),
        'Message-ID: <' . bin2hex(random_bytes(12)) . "@{$host}>",
        'MIME-Version: 1.0',
        'X-Mailer: wolo.tn contact form',
    ];
    $textPart = "Content-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($text));

    if (!$cv) {
        $headers[] = 'Content-Type: text/plain; charset=UTF-8';
        $headers[] = 'Content-Transfer-Encoding: base64';
        return [$headers, chunk_split(base64_encode($text))];
    }
    $boundary = 'wolo-' . bin2hex(random_bytes(12));
    $headers[] = "Content-Type: multipart/mixed; boundary=\"{$boundary}\"";
    $body = "--{$boundary}\r\n{$textPart}"
        . "--{$boundary}\r\n"
        . "Content-Type: {$cv['type']}; name=\"{$cv['name']}\"\r\n"
        . "Content-Transfer-Encoding: base64\r\n"
        . "Content-Disposition: attachment; filename=\"{$cv['name']}\"\r\n\r\n"
        . chunk_split(base64_encode($cv['content']))
        . "--{$boundary}--\r\n";
    return [$headers, $body];
}

/** Minimal authenticated SMTP client: port 465 = implicit TLS, any other port = STARTTLS. */
function smtp_send(array $smtp, string $from, array $to, string $data): void
{
    $host = (string) $smtp['host'];
    $port = (int) ($smtp['port'] ?? 465);
    $tls = $port === 465;
    $socket = @stream_socket_client(($tls ? 'ssl://' : 'tcp://') . "{$host}:{$port}", $errno, $errstr, 15);
    if (!$socket) throw new RuntimeException("SMTP connect failed: {$errstr}");
    stream_set_timeout($socket, 30);

    $read = function () use ($socket): array {
        $reply = '';
        while (($line = fgets($socket, 1024)) !== false) {
            $reply .= $line;
            if (strlen($line) < 4 || $line[3] === ' ') break;
        }
        return [(int) substr($reply, 0, 3), trim($reply)];
    };
    $send = function (string $command, array $expect, string $label) use ($socket, $read): void {
        fwrite($socket, $command . "\r\n");
        [$code, $reply] = $read();
        if (!in_array($code, $expect, true)) throw new RuntimeException("SMTP {$label} failed: {$reply}");
    };

    try {
        [$code, $reply] = $read();
        if ($code !== 220) throw new RuntimeException("SMTP greeting failed: {$reply}");
        $helo = preg_replace('/[^a-z0-9.-]/i', '', $_SERVER['SERVER_NAME'] ?? 'localhost') ?: 'localhost';
        $send("EHLO {$helo}", [250], 'EHLO');
        if (!$tls) {
            $send('STARTTLS', [220], 'STARTTLS');
            if (!stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
                throw new RuntimeException('SMTP STARTTLS negotiation failed');
            }
            $send("EHLO {$helo}", [250], 'EHLO');
        }
        $send('AUTH LOGIN', [334], 'AUTH');
        $send(base64_encode((string) $smtp['user']), [334], 'AUTH user');
        $send(base64_encode((string) $smtp['password']), [235], 'AUTH password');
        $send("MAIL FROM:<{$from}>", [250], 'MAIL FROM');
        foreach ($to as $rcpt) $send("RCPT TO:<{$rcpt}>", [250, 251], 'RCPT TO');
        $send('DATA', [354], 'DATA');
        $data = preg_replace('/^\./m', '..', $data);
        $send($data . "\r\n.", [250], 'message');
        fwrite($socket, "QUIT\r\n");
    } finally {
        fclose($socket);
    }
}

// ---------------------------------------------------------------------------

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['error' => 'server']);
}

// Same-site posts only: the form lives on this domain.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $strip = function (string $h): string { return preg_replace('/^www\./i', '', strtolower($h)) ?? $h; };
    $originHost = (string) parse_url($origin, PHP_URL_HOST);
    $ownHost = explode(':', (string) ($_SERVER['HTTP_HOST'] ?? ''))[0];
    if ($strip($originHost) !== $strip($ownHost)) respond(403, ['error' => 'server']);
}

// Upload larger than post_max_size: PHP drops the whole body.
if (empty($_POST) && (int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 0) {
    respond(422, ['error' => 'validation', 'fields' => ['cv' => 'cvSize']]);
}

$config = load_config();

$field = function (string $name): string {
    $value = $_POST[$name] ?? '';
    return is_string($value) ? trim($value) : '';
};
$data = [];
foreach (['firstName', 'lastName', 'email', 'phone', 'subject', 'message', 'company'] as $name) $data[$name] = $field($name);

$errors = [];
$len = function (string $name) use ($data): int { return text_length($data[$name]); };
if ($len('firstName') < 1 || $len('firstName') > 80) $errors['firstName'] = 'firstName';
if ($len('lastName') < 1 || $len('lastName') > 80) $errors['lastName'] = 'lastName';
if ($len('email') > 160 || !filter_var($data['email'], FILTER_VALIDATE_EMAIL)) $errors['email'] = 'email';
if (!preg_match('/^\+?[0-9 ().-]{8,20}$/', $data['phone'])) $errors['phone'] = 'phone';
if ($len('subject') < 2 || $len('subject') > 160) $errors['subject'] = 'subject';
if ($len('message') < 20 || $len('message') > 5000) $errors['message'] = 'message';

[$cv, $cvError] = read_cv();
if ($cvError === 'server') respond(400, ['error' => 'server']);
if ($cvError) $errors['cv'] = $cvError;
if ($errors) respond(422, ['error' => 'validation', 'fields' => $errors]);

// Honeypot filled: answer as if it worked, send nothing.
if ($data['company'] !== '') respond(200, ['ok' => true]);

if (empty($config['enabled'])) respond(503, ['error' => 'unavailable']);
if (rate_limited((array) $config['rate_limit'])) respond(429, ['error' => 'server']);

foreach (['firstName', 'lastName', 'email', 'phone', 'subject'] as $name) $data[$name] = one_line($data[$name]);
$to = array_values(array_filter(array_map('trim', (array) $config['to']), function ($a) {
    return (bool) filter_var($a, FILTER_VALIDATE_EMAIL);
}));
$from = (string) $config['from'];
if (!$to || !filter_var($from, FILTER_VALIDATE_EMAIL)) {
    error_log('[contact] invalid "to" or "from" address in contact.config.php');
    respond(503, ['error' => 'unavailable']);
}

$subject = trim($config['subject_prefix'] . ' ' . $data['subject']);
[$headers, $body] = build_message($config, $data, $cv);

try {
    $smtp = $config['smtp'];
    if (is_array($smtp) && !empty($smtp['host'])) {
        $message = implode("\r\n", array_merge(['To: ' . implode(', ', $to), 'Subject: ' . encode_header($subject)], $headers))
            . "\r\n\r\n" . $body;
        smtp_send($smtp, $from, $to, $message);
    } elseif (!mail(implode(', ', $to), encode_header($subject), $body, implode("\r\n", $headers), '-f' . $from)) {
        throw new RuntimeException('mail() returned false');
    }
} catch (Throwable $error) {
    error_log('[contact] ' . $error->getMessage());
    respond(502, ['error' => 'server']);
}

respond(200, ['ok' => true]);
