// Signature element: instead of a generic "Step 2 of 4" counter, the pizza
// builder's progress is shown as a circle divided into 4 slices (like the
// pizza being built), with completed slices filled in ember-orange.
const SliceProgress = ({ step, total = 4, labels }) => {
  const size = 72;
  const center = size / 2;
  const radius = size / 2 - 4;

  const sliceAngle = (2 * Math.PI) / total;

  const pointOnCircle = (angle) => [
    center + radius * Math.sin(angle),
    center - radius * Math.cos(angle),
  ];

  const slicePath = (index) => {
    const startAngle = index * sliceAngle;
    const endAngle = startAngle + sliceAngle;
    const [x1, y1] = pointOnCircle(startAngle);
    const [x2, y2] = pointOnCircle(endAngle);
    return `M ${center} ${center} L ${x1} ${y1} A ${radius} ${radius} 0 0 1 ${x2} ${y2} Z`;
  };

  return (
    <div className="slice-progress">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {Array.from({ length: total }).map((_, i) => (
          <path
            key={i}
            d={slicePath(i)}
            fill={i < step ? "#E8562E" : "rgba(245,235,221,0.08)"}
            stroke="#1F1B16"
            strokeWidth="2"
          />
        ))}
        <circle cx={center} cy={center} r={radius * 0.32} fill="#1F1B16" />
      </svg>
      <div>
        <div className="slice-progress-label">Step {step} of {total}</div>
        <div className="slice-progress-step">{labels[step - 1]}</div>
      </div>
    </div>
  );
};

export default SliceProgress;
