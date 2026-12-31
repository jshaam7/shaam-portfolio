import "@fontsource-variable/manrope";
import "./style.css";
import "./theme.css";
import "./navigation.css";
import "./polish.css";
import "./refine.css";
import "./finish.css";
import "./editorial.css";
import "./orbit.css";
import "./console.css";
import { Analytics } from "@vercel/analytics/next";
import { profile } from "../data/portfolio";

const title = profile.name + " | Data Science, Applied AI & Product";
const description =
  "Vancouver-based UBC BSc Statistics + Master of Management (B+MM) student and AI Analyst Co-op at BC Ministry of Citizens’ Services and Technology. Available for co-ops starting May 2027 in data science, applied AI, ML engineering, or product/tech consulting.";

const image = {
  url: profile.site + "/shaam-linkedin.png",
  width: 2400,
  height: 1254,
  alt: "Shaam Purushothaman Jayakumaran | Data Science, Applied AI & Product Strategy Portfolio",
};

export const metadata = {
  metadataBase: new URL(profile.site),
  twitter: { card: "summary_large_image", title, description, images: [image] },
  title,
  description,
  alternates: { canonical: profile.site },
  openGraph: {
    url: profile.site,
    title,
    description,
    type: "website",
    images: [image],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: profile.site,
  image: profile.site + "/speaking.webp",
  jobTitle: "AI Analyst Co-op",
  worksFor: {
    "@type": "Organization",
    name: "BC Ministry of Citizens’ Services and Technology",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of British Columbia",
  },
  sameAs: [profile.linkedin, profile.github],
  knowsAbout: [
    "Data Science",
    "Applied AI",
    "Machine Learning Engineering",
    "LoRA Fine-Tuning",
    "Retrieval-Augmented Generation",
    "Statistics",
    "Product Strategy",
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(()=>{let t;try{t=localStorage.getItem("portfolio-theme")}catch{}document.documentElement.dataset.theme=t==="light"?"light":"dark"})()`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
