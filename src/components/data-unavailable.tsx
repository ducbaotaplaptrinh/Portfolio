"use client";
export function DataUnavailable(){return <div role="status" className="site-container py-6"><div className="border border-error/30 bg-error-container p-5 flex flex-wrap items-center justify-between gap-4"><p>Không thể tải dữ liệu lúc này.</p><button className="ui-button px-4 py-2 border border-outline" onClick={()=>window.location.reload()}>Thử lại</button></div></div>;}
