export default function AdminLoading() {
  return (
    <main className="status-page-shell" aria-live="polite">
      <div className="status-card">
        <span className="mono-label">Portfolio CMS</span>
        <h1>Đang tải dữ liệu quản trị…</h1>
        <div style={{ display: "grid", gap: 12, marginTop: 20 }}>
          <div className="skeleton-line" style={{ width: "85%" }} />
          <div className="skeleton-line" style={{ width: "65%" }} />
          <div className="skeleton-line" style={{ width: "92%" }} />
        </div>
      </div>
    </main>
  );
}
