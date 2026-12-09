import { Archivo, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
const plexSans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex-sans", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono", display: "swap" });

/** Font CSS variables, set on <html> by every root layout (site and global 404). */
export const fontVariables = `${archivo.variable} ${plexSans.variable} ${plexMono.variable}`;
