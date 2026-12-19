import "@fontsource-variable/manrope";
import "./style.css";
import "./theme.css";
import "./navigation.css";
import { profile } from "../data/portfolio";
const title = profile.name + " | Data Science & AI";
const description =
  "UBC B+MM student studying Statistics and Management. Explore my data science, analytics, AI and leadership work.";
export const metadata = {
  title,
  description,
  alternates: { canonical: profile.site },
  openGraph: { url: profile.site, title, description, type: "website" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
