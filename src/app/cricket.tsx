export const records = [
  {
    name: "CricHeroes · 01",
    caption: "Shaam Purushothaman Jayakumaran",
    href: "https://cricheroes.com/player-profile/29277232/shaam-purushothaman-jayakumaran/stats",
  },
  {
    name: "CricHeroes · 02",
    caption: "Shaam Purushothaman",
    href: "https://cricheroes.com/player-profile/20744017/shaam-purushothaman/stats",
  },
];
export function Scorecards() {
  return (
    <div className="scorecards">
      {records.map((r) => (
        <a key={r.name} href={r.href} target="_blank" rel="noreferrer">
          <small>{r.name}</small>
          <b>{r.caption}</b>
          <span>View player statistics ↗</span>
        </a>
      ))}
    </div>
  );
}
