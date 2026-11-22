import Link from "next/link";

/** A missing database is a setup state, not an empty portfolio. */
export default function DatabaseSetup() {
  return (
    <main className="status-page-shell" role="status">
      <div className="status-card">
        <Link className="mono-label" href="/">
          ← Portfolio
        </Link>
        <h1>Portfolio chưa được thiết lập</h1>
        <p>Dữ liệu chưa khả dụng vì cơ sở dữ liệu chưa được cấu hình.</p>
        <p>
          Nếu bạn là chủ website, hãy cấu hình <code>DATABASE_URL</code> trên máy chủ và khởi động
          lại ứng dụng.
        </p>
      </div>
    </main>
  );
}
