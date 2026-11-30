// =========================================================
// SITE CONFIG — the ONLY place to change company details.
// Replace the placeholder values below with the official ones
// supplied by the company, then set usesPlaceholders to false.
// =========================================================

export const site = {
  name: "Ronin Global Solutions",
  url: "https://roninglobalsolutions.com",

  // TODO: official company email (PLACEHOLDER)
  email: "contact@example.com",

  // TODO: official WhatsApp number, digits only, with country code,
  // no "+" or spaces (PLACEHOLDER). Example format: 911234567890
  whatsappNumber: "910000000000",
  whatsappDisplay: "+91 00000 00000",

  // TODO: Google Apps Script web-app URL that saves form submissions to a
  // Google Sheet (PLACEHOLDER). Setup steps: docs/google-sheets-setup.md
  formEndpoint: "",

  // Set to false once the real email, number and approved copy are in.
  usesPlaceholders: true,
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
