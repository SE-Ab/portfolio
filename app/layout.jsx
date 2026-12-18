import "@fontsource-variable/outfit";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { profile } from "./content";

const assetPath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/per.jpg";
const description = "Abhishek Kumar Singh is a full stack software engineer at Chapterfeed, a software trainer at ToonsCode, and an AI trainer at Invisible Technologies.";

export const metadata = {
  metadataBase: new URL(profile.site),
  title: profile.name + " | " + profile.role,
  description,
  alternates: { canonical: profile.site },
  icons: { icon: assetPath },
  openGraph: {
    type: "website",
    url: profile.site,
    title: profile.name + " | " + profile.role,
    description,
    images: [{ url: new URL("per.jpg", profile.site), alt: profile.name }],
  },
  twitter: {
    card: "summary",
    title: profile.name + " | " + profile.role,
    description,
    images: [new URL("per.jpg", profile.site)],
  },
};

export const viewport = { themeColor: "#e8e4dc" };

export default function RootLayout({ children }) {
  const person = {
    "@context": "https://schema.org", "@type": "Person",
    name: profile.name, jobTitle: profile.role, url: profile.site,
    image: new URL("per.jpg", profile.site).href,
    sameAs: [profile.github, profile.linkedin],
  };

  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replaceAll("<", "\\u003c") }} />
        {children}
      </body>
    </html>
  );
}
