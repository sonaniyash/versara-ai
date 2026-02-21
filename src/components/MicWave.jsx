export default function MicWave({ level }) {
  const bars = 18;
  return (
    <div className="flex items-center justify-center gap-0.5" style={{ height: 44 }}>
      {Array.from({ length: bars }).map((_, i) => {
        const seed = Math.abs(Math.sin(i * 1.8)) * 0.6 + 0.4;
        const h = Math.max(4, Math.min(44, level * seed * 0.65));
        return (
          <div
            key={i}
            style={{
              width: 3,
              borderRadius: 9999,
              height: h,
              background: `rgba(8,145,178,${0.3 + seed * 0.7})`,
              transition: "height 0.07s ease",
            }}
          />
        );
      })}
    </div>
  );
}
