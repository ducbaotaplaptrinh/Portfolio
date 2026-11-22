"use client";

export default function AdminError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="status-page-shell" role="alert">
      <div className="status-card">
        <span className="mono-label">Portfolio CMS</span>
        <h1>Không thể tải nội dung quản trị</h1>
        <p>Vui lòng kiểm tra lại kết nối cơ sở dữ liệu hoặc thử tải lại trang.</p>
        <button className="btn btn-primary" onClick={reset}>
          Thử lại
        </button>
      </div>
    </main>
  );
}
