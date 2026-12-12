export default function AdminLoading() {
  return (
    <main className="min-h-screen bg-surface flex items-center justify-center p-6" aria-live="polite">
      <div className="max-w-md w-full bg-surface-container-low border border-outline-variant p-8 space-y-4">
        <span className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
          Portfolio CMS
        </span>
        <h1 className="text-xl font-headline font-semibold text-on-surface">
          Đang tải dữ liệu quản trị…
        </h1>
        <div className="space-y-2.5">
          <div className="h-3 w-5/6 bg-surface-container-high animate-pulse" />
          <div className="h-3 w-2/3 bg-surface-container-high animate-pulse" />
          <div className="h-3 w-11/12 bg-surface-container-high animate-pulse" />
        </div>
      </div>
    </main>
  );
}
