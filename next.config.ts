import type { NextConfig } from "next";

// Statischer Export für das Webhosting bei All-Inkl (Apache): `npm run build` legt die fertige Seite in out/.
// Weiterleitungen alter URLs und Sicherheits-Header stehen deshalb in public/.htaccess, Chat und Kontaktformular laufen über worker/.
const nextConfig: NextConfig = {
  output: "export",
  reactStrictMode: true,
  poweredByHeader: false,
  // Nur in der Vercel-Vorschau: Kontaktformular zeigt die Danke-Meldung, ohne etwas zu senden (der Worker nimmt nur Anfragen der Live-Domain an).
  env: {
    NEXT_PUBLIC_FORM_PREVIEW: process.env.VERCEL_ENV === "preview" ? "1" : "",
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
