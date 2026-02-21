export default function Chip({ children, color = "#06b6d4" }) {
  return (
    <span
      style={{
        display: "inline-block",
        padding: "4px 12px",
        borderRadius: 9999,
        fontSize: 12,
        fontWeight: 500,
        background: `${color}18`,
        color,
        border: `1px solid ${color}28`,
      }}
    >
      {children}
    </span>
  );
}
