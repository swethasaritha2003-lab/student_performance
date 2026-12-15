
const RISK_STYLES = {
  Low: "bg-green-100 text-green-700",
  Medium: "bg-amber-100 text-amber-700",
  High: "bg-red-100 text-red-700",
};

function RiskBadge({ level }) {
  // Older predictions were saved before risk levels existed
  if (!level) {
    return <span className="text-slate-400">-</span>;
  }

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-semibold ${
        RISK_STYLES[level] || "bg-slate-100 text-slate-600"
      }`}
    >
      {level}
    </span>
  );
}

export default RiskBadge;
