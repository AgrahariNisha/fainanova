const MONTH_ORDER = [
  "Nov",
  "Dec",
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
];

const CENTER = 120;
const OUTER_RADIUS = 112;
const INNER_RADIUS = 48;
const LABEL_RADIUS = 80;
const SLICE_DEGREES = 30;
const SLICE_GAP = 1.1;

function polarToCartesian(radius, angleDegrees) {
  const angleRadians = ((angleDegrees - 90) * Math.PI) / 180;
  return {
    x: CENTER + radius * Math.cos(angleRadians),
    y: CENTER + radius * Math.sin(angleRadians),
  };
}

function buildSlicePath(index) {
  const startAngle = index * SLICE_DEGREES + SLICE_GAP / 2;
  const endAngle = (index + 1) * SLICE_DEGREES - SLICE_GAP / 2;
  const outerStart = polarToCartesian(OUTER_RADIUS, startAngle);
  const outerEnd = polarToCartesian(OUTER_RADIUS, endAngle);
  const innerEnd = polarToCartesian(INNER_RADIUS, endAngle);
  const innerStart = polarToCartesian(INNER_RADIUS, startAngle);

  return [
    `M ${outerStart.x} ${outerStart.y}`,
    `A ${OUTER_RADIUS} ${OUTER_RADIUS} 0 0 1 ${outerEnd.x} ${outerEnd.y}`,
    `L ${innerEnd.x} ${innerEnd.y}`,
    `A ${INNER_RADIUS} ${INNER_RADIUS} 0 0 0 ${innerStart.x} ${innerStart.y}`,
    "Z",
  ].join(" ");
}

function getLabelPosition(index) {
  return polarToCartesian(LABEL_RADIUS, index * SLICE_DEGREES + SLICE_DEGREES / 2);
}

export default function SeasonalChart({ availableMonths, summary }) {
  const availableSet = new Set(availableMonths);
  const isAllYear = availableMonths.length === 12;

  return (
    <div className="seasonal-chart">
      <h3 className="product-detail__chart-heading">Seasonal availability</h3>
      {summary && <p className="seasonal-chart__summary">{summary}</p>}

      <svg
        className={`seasonal-chart__donut${isAllYear ? " seasonal-chart__donut--all-year" : ""}`}
        viewBox="0 0 240 240"
        role="img"
        aria-label={`Season: ${summary}`}
      >
        {MONTH_ORDER.map((key, index) => {
          const isAvailable = availableSet.has(key);
          const label = getLabelPosition(index);
          return (
            <g key={key}>
              <path
                className={`seasonal-chart__slice ${
                  isAvailable ? "seasonal-chart__slice--on" : "seasonal-chart__slice--off"
                }`}
                d={buildSlicePath(index)}
              />
              <text
                x={label.x}
                y={label.y}
                className={`seasonal-chart__month ${
                  isAvailable ? "seasonal-chart__month--on" : "seasonal-chart__month--off"
                }`}
              >
                {key}
              </text>
            </g>
          );
        })}
        <circle className="seasonal-chart__donut-hole" cx={CENTER} cy={CENTER} r={INNER_RADIUS} />
      </svg>

      <div className="seasonal-chart__legend">
        <span>
          <i className="seasonal-chart__dot seasonal-chart__dot--on" /> Available
        </span>
        <span>
          <i className="seasonal-chart__dot" /> Unavailable
        </span>
      </div>
    </div>
  );
}
