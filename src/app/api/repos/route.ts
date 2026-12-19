import { repos } from "../../../data/portfolio";
export const dynamic = "force-dynamic";
type PublicRepo = {
  name: string;
  private: boolean;
  fork: boolean;
  default_branch: string;
  description: string | null;
  language: string | null;
  pushed_at: string;
  updated_at: string;
};
const raw = "https://raw.githubusercontent.com/jshaam7/";
const options = () => ({
  signal: AbortSignal.timeout(5500),
  headers: { "User-Agent": "shaam-public-portfolio" },
});
function excerpt(s: string) {
  return s
    .replace(/<[^>]*>/g, "")
    .replace(/!?\[([^\]]*)\]\([^)]+\)/g, "$1")
    .replace(/[*`]/g, "")
    .replace(/https?:\/\/\S+/g, "")
    .replace(/\s+/g, " ")
    .trim();
}
function safe(s: string) {
  return !/\d(?:[\s().+-]*\d){6}|@|\b(?:bc gov|bc public service|citz|government of british columbia|api[_ -]?key|password|secret|token)\b/i.test(
    s,
  );
}
function thumbnail(md: string, base: string) {
  for (const m of md.matchAll(
    /!\[[^\]]*\]\(<?([^)>\n]+)>?\)|<img\b[^>]*?\bsrc=["']([^"']+)["']/gi,
  )) {
    try {
      const path = (m[1] || m[2]).replace(/\s+"[^"]*"$/, "").trim();
      const url = new URL(
        path.replace(
          /^https:\/\/github.com\/jshaam7\/([^/]+)\/blob\//,
          raw + "$1/",
        ),
        base,
      );
      if (
        url.search ||
        url.hash ||
        /badge|shield|logo|icon|avatar|profile|mortgage|citz/i.test(
          url.pathname,
        )
      )
        continue;
      if (
        (url.href.startsWith(base) &&
          /\.(png|jpe?g|webp|gif)$/i.test(url.pathname)) ||
        /^https:\/\/github\.com\/user-attachments\/assets\/[a-f0-9-]{36}$/i.test(
          url.href,
        )
      )
        return url.href;
    } catch {
      continue;
    }
  }
}
async function card(r: PublicRepo) {
  const slug = r.name;
  const known = Object.hasOwn(repos, slug)
    ? repos[slug as keyof typeof repos]
    : undefined;
  const base = raw + slug + "/" + r.default_branch + "/";
  let md = "";
  const skip = r.fork || /^jshaam7$|citz|bcgov/i.test(slug);
  if (!skip) {
    try {
      const res = await fetch(base + "README.md", options());
      if (res.ok)
        md = (await res.text())
          .slice(0, 65000)
          .replace(/<!--[^]*?-->|\x60{3}[^]*?\x60{3}/g, "");
    } catch {
      /* Keep the public listing available during raw content outages. */
    }
  }
  const paragraph = md
    .split(/\n\s*\n/)
    .map((block) =>
      excerpt(
        block
          .split("\n")
          .filter((line) => !/^\s*(?:#|!|\||>|-|\d+\.|<|\[)/.test(line))
          .join(" "),
      ),
    )
    .find(
      (s) =>
        s.length >= 48 && safe(s) && !/author:|^feel free|^install/i.test(s),
    );
  const summary =
    paragraph ||
    (!skip && r.description && safe(r.description)
      ? excerpt(r.description)
      : "") ||
    known?.[2] ||
    (r.fork
      ? "Public fork of an upstream project."
      : "View this project on GitHub.");
  return {
    slug,
    title: known?.[0] || slug.replace(/[-_]/g, " "),
    tech: [
      r.fork ? "Fork" : "",
      known?.[1] === "Fork" ? "" : known?.[1] || r.language,
    ]
      .filter(Boolean)
      .join(" · "),
    description:
      summary.length > 195
        ? summary.slice(0, 192).replace(/\s+\S*$/, "") + "…"
        : summary,
    image: thumbnail(md, base),
    updated: r.updated_at,
  };
}
export async function GET() {
  try {
    const list: PublicRepo[] = [];
    for (let page = 1; ; page++) {
      const response = await fetch(
        "https://api.github.com/users/jshaam7/repos?type=owner&sort=updated&per_page=100&page=" +
          page,
        options(),
      );
      if (!response.ok) throw Error();
      const batch: PublicRepo[] = await response.json();
      list.push(
        ...batch.filter(
          (r) =>
            r.private === false &&
            !["jshaam7", "shaam-portfolio", "consumption-wellbeing"].includes(
              r.name.toLowerCase(),
            ),
        ),
      );
      if (batch.length < 100) break;
    }
    const [title, tech, description] = repos["Synthetic-data-validation"];
    const cards = [
      { slug: "Synthetic-data-validation", title, tech, description },
    ];
    for (let i = 0; i < list.length; i += 10)
      cards.push(...(await Promise.all(list.slice(i, i + 10).map(card))));
    return Response.json(cards, {
      headers: {
        "Cache-Control":
          "public, max-age=0, s-maxage=300, stale-while-revalidate=60",
      },
    });
  } catch {
    return Response.json(
      { error: "GitHub unavailable" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
