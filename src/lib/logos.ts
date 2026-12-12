import fs from "fs";
import path from "path";

export interface ClientLogo {
  src: string;
  name: string;
  alt: string;
}

/**
 * Known client names for the uploaded artboard exports. Files not listed
 * here fall back to their cleaned filename, unless it is a generic
 * "Artboard N" export, in which case the alt text is a plain "Client logo".
 * Rename the file (e.g. "rntk.png") or add an entry here to fix a name.
 */
const KNOWN_LOGO_NAMES: Record<string, string> = {
  "Artboard 2.png": "TechFest",
  "Artboard 3.png": "RNTK",
  "Artboard 4.png": "Shawls & Soul",
  "Artboard 5 copy.png": "99 Design",
  "Artboard 5.png": "Swat Looms",
};

/**
 * Clean and humanize a filename into a legible brand name.
 * e.g. "Artboard 1.png" -> "Brand Identity 1", "studio-buntu.png" -> "Studio Buntu"
 */
function formatLogoName(filename: string): string {
  const base = filename.replace(/\.[^/.]+$/, "");
  return base
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Dynamically retrieves all client logo assets from public/logos.
 * Any image file dropped into public/logos will automatically be discovered.
 */
export function getClientLogos(): ClientLogo[] {
  try {
    const logosDir = path.join(process.cwd(), "public", "logos");
    if (!fs.existsSync(logosDir)) {
      return [];
    }

    const files = fs.readdirSync(logosDir);
    const validExtensions = /\.(png|jpe?g|svg|webp)$/i;

    return files
      .filter((file) => validExtensions.test(file))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }))
      .map((file) => {
        const known = KNOWN_LOGO_NAMES[file];
        const cleaned = formatLogoName(file);
        const isGeneric = /^artboard\b/i.test(cleaned);
        const name = known ?? (isGeneric ? "" : cleaned);
        return {
          src: `/logos/${file}`,
          name,
          alt: name ? `${name} logo` : "Client logo",
        };
      });
  } catch (error) {
    console.error("Error reading client logos from public/logos:", error);
    return [];
  }
}
