"use client";

export default function AdminError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="min-h-screen bg-surface flex items-center justify-center p-6" role="alert">
      <div className="max-w-md w-full bg-surface-container-low border border-outline-variant p-8">
        <span className="text-xs font-mono uppercase tracking-widest text-error font-semibold">
          Portfolio CMS
        </span>
        <h1 className="mt-2 text-2xl font-headline font-semibold text-on-surface">
          Không thể tải nội dung quản trị
        </h1>
        <p className="mt-2 text-xs text-on-surface-variant leading-relaxed">
          Vui lòng kiểm tra lại kết nối cơ sở dữ liệu hoặc thử tải lại trang.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 px-5 py-2.5 bg-primary hover:bg-on-primary-fixed-variant text-on-primary text-xs font-semibold uppercase tracking-wider transition-colors"
        >
          Thử lại
        </button>
      </div>
    </main>
  );
}
