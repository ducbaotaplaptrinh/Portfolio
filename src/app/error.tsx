"use client";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="status-page-shell" role="alert">
      <div className="status-card">
        <span className="mono-label">Trạng thái hệ thống</span>
        <h1>Không thể tải portfolio</h1>
        <p>Dữ liệu hiện không khả dụng. Vui lòng thử lại sau ít phút.</p>
        <button className="btn btn-primary" onClick={reset}>
          Thử lại
        </button>
      </div>
    </main>
  );
}
