<?php
/**
 * Settings for the contact form handler (www/api/contact.php).
 *
 * 1. Copy this file to contact.config.php.
 * 2. Upload it to the hosting ONE LEVEL ABOVE the www folder (the FTP/SFTP home),
 *    so it is never inside the published site. www/api/ also works as a fallback.
 *
 * Every key is optional; missing keys keep the defaults shown here.
 */
return [
    // Set to false to turn online sending off (the form then asks visitors to write by email).
    'enabled' => true,

    // Where messages are delivered. One address or a list.
    'to' => 'administration@wolo.tn',

    // Sender. Must be an address of the hosted domain, or OVH may refuse or junk the message.
    // Visitors' addresses go in Reply-To, so "Reply" in the mail client answers them.
    'from' => 'noreply@wolo.tn',
    'from_name' => 'WOLO site web',
    'subject_prefix' => '[wolo.tn]',

    // null: send with the hosting's PHP mail() (works on OVH shared hosting, no password needed).
    // Fill in to send through a real mailbox instead (better delivery, appears in "Sent"):
    'smtp' => null,
    // 'smtp' => [
    //     'host' => 'ssl0.ovh.net',   // OVH MX Plan / Email Pro; use your provider's server otherwise
    //     'port' => 465,              // 465 = TLS, 587 = STARTTLS
    //     'user' => 'noreply@wolo.tn',
    //     'password' => 'mailbox password',
    // ],

    // At most `max` messages per visitor IP in `window` seconds. Set max to 0 to turn off.
    'rate_limit' => ['max' => 5, 'window' => 600],
];
