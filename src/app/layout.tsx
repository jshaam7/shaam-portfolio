import "@fontsource-variable/montserrat";
import "@fontsource-variable/manrope";
import "./style.css";
import "./theme.css";
import "./navigation.css";
import "./polish.css";
import "./refine.css";
import "./finish.css";
import "./editorial.css";
import { profile } from "../data/portfolio";
const title = profile.name + " | Data, AI & Product Strategy";
const description =
  "Vancouver-based UBC Statistics and Management student seeking a May–August 2027 co-op in data science, applied AI, product or technology consulting.";
const image = {
  url: profile.site + "/shaam-linkedin.png",
  width: 2400,
  height: 1254,
  alt: "Shaam Purushothaman Jayakumaran, Portfolio · Data science, AI and product strategy",
};
export const metadata = {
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
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(()=>{let t;try{t=localStorage.getItem("portfolio-theme")}catch{}document.documentElement.dataset.theme=t==="dark"||t==="light"?t:matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"})()`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
