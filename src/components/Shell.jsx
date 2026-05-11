export default function Shell({ children, theme }) {
  const isDark = theme === "dark";
  const backgroundStyle = {
    background: isDark
      ? "linear-gradient(135deg,#050816 0%,#0b1120 52%,#111827 100%)"
      : "linear-gradient(135deg,#ffffff 0%,#eef7ff 48%,#f8f5ff 100%)",
  };

  return (
    <div className={isDark ? "dark" : ""} data-theme={theme}>
      <div className="relative min-h-screen overflow-hidden transition-colors duration-500">
        <div className="fixed inset-0 z-0 transition-colors duration-500" style={backgroundStyle} />
        <div className={`sky-scene fixed inset-0 z-0 ${isDark ? "sky-night" : "sky-day"}`} aria-hidden="true">
          <div className="sky-sun" />
          <div className="sky-cloud sky-cloud-1" />
          <div className="sky-cloud sky-cloud-2" />
          <div className="sky-cloud sky-cloud-3" />
          <div className="sky-bird sky-bird-1"><span /><span /></div>
          <div className="sky-bird sky-bird-2"><span /><span /></div>
          <div className="sky-bird sky-bird-3"><span /><span /></div>
          <div className="sky-bird sky-bird-4"><span /><span /></div>
          <div className="sky-star-field" />
          <div className="sky-moon" />
          <span className="shooting-star shooting-star-1" />
          <span className="shooting-star shooting-star-2" />
          <span className="shooting-star shooting-star-3" />
        </div>
        <div className="nex-grid-bg fixed inset-0 z-0 opacity-80" />
        <div className="relative z-10">{children}</div>
      </div>
    </div>
  );
}
