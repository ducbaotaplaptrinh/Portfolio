import Link from "next/link";

/** A missing database is a setup state, not an empty portfolio. */
export default function DatabaseSetup() {
  return (
    <main className="min-h-screen bg-surface flex items-center justify-center p-6" role="status">
      <div className="max-w-lg w-full bg-surface-container-low border border-outline-variant p-8 space-y-3">
        <Link href="/" className="text-xs font-mono text-primary hover:underline">
          ← Quay lại Portfolio
        </Link>
        <h1 className="text-2xl font-headline font-semibold text-on-surface">
          Portfolio chưa được thiết lập
        </h1>
        <p className="text-xs text-on-surface-variant leading-relaxed">
          Dữ liệu chưa khả dụng vì cơ sở dữ liệu chưa được cấu hình.
        </p>
        <p className="text-xs text-on-surface-variant leading-relaxed">
          Nếu bạn là chủ website, hãy cấu hình <code>DATABASE_URL</code> trên máy chủ và khởi động
          lại ứng dụng.
        </p>
      </div>
    </main>
  );
}
