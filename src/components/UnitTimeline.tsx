const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

const rows: { unit: string; bars: { from: number; to: number }[] }[] = [
  { unit: "B-111", bars: [{ from: 1, to: 3 }, { from: 3, to: 7 }] },
  { unit: "B-112", bars: [{ from: 1, to: 5 }] },
  { unit: "B-113", bars: [{ from: 2, to: 4 }, { from: 5, to: 7 }] },
];

/** An illustration of the double-rental rule, not a screenshot or live data. */
const UnitTimeline = () => (
  <figure className="rounded-lg border border-line bg-dark p-4 sm:p-6">
    <div aria-hidden className="text-sm">
      <div className="grid grid-cols-[3.5rem_1fr] items-center">
        <span />
        <div className="grid grid-cols-6 text-muted">
          {months.map((month) => (
            <span key={month}>{month}</span>
          ))}
        </div>
      </div>
      {rows.map(({ unit, bars }) => (
        <div
          key={unit}
          className="mt-3 grid grid-cols-[3.5rem_1fr] items-start border-t border-line pt-3"
        >
          <span className="pt-2 tabular-nums">{unit}</span>
          <div className="grid grid-cols-6 gap-y-2">
            {bars.map(({ from, to }) => (
              <span
                key={from}
                style={{ gridColumn: `${from} / ${to}` }}
                className="mr-1 rounded bg-[#4a4d54] px-2 py-2 sm:px-3"
              >
                Rented
              </span>
            ))}
            {unit === "B-112" && (
              <span
                style={{ gridColumn: "3 / 7" }}
                className="mr-1 rounded border-2 border-dashed border-primary px-2 py-1.5 text-primary sm:px-3"
              >
                Refused: already rented
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
    <figcaption className="mt-5 border-t border-line pt-4 text-sm leading-relaxed text-muted">
      Illustration: a second rental of B-112 that overlaps the first is refused
      by the database, even when two people book at the same moment.
    </figcaption>
  </figure>
);

export default UnitTimeline;
