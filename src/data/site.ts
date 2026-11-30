// =========================================================
// SITE CONFIG — the ONLY place to change company details.
// Replace the placeholder values below with the official ones
// supplied by the company, then set usesPlaceholders to false.
// =========================================================

export const site = {
  name: "Ronin Global Solutions",
  url: "https://roninglobalsolutions.com",

  // TODO: official company email (PLACEHOLDER)
  email: "workexperts@roninglobalsolutions.com",

  // TODO: official WhatsApp number, digits only, with country code,
  // no "+" or spaces (PLACEHOLDER). Example format: 911234567890
  whatsappNumber: "917600083056",
  whatsappDisplay: "+91 76000 83056",

  // Set to false once the real email, number and approved copy are in.
  usesPlaceholders: false,
};

if (site.usesPlaceholders && !import.meta.env.DEV) {
  console.warn(
    "\n[site.ts] WARNING: placeholder contact details / draft copy are still in use. Do not publish this build.\n",
  );
}

export function mailtoLink(subject: string, body = ""): string {
  const params = new URLSearchParams({ subject, body });
  // URLSearchParams uses "+" for spaces; mailto needs %20
  return `mailto:${site.email}?${params.toString().replace(/\+/g, "%20")}`;
}

export function whatsappLink(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
