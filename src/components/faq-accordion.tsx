"use client";

import { useState } from "react";
import { IconChevronDown } from "./icons";

const PROTOCOLS = [
  {
    q: "Quy trình trao đổi và tiếp nhận yêu cầu diễn ra như thế nào?",
    a: "Sau khi nhận thông tin qua biểu mẫu hoặc email, tôi sẽ rà soát mục tiêu, phạm vi kỹ thuật và phản hồi lại lịch trao đổi cụ thể để làm rõ yêu cầu thực tế.",
  },
  {
    q: "Có thể xem mã nguồn hoặc tài liệu phân tích chi tiết của các dự án không?",
    a: "Các dự án được phép công khai đều kèm trang Case Study chi tiết tại mục Dự án, cùng liên kết tới bản chạy thử hoặc mã nguồn khi được chủ sở hữu cho phép.",
  },
  {
    q: "Thông tin liên hệ được xử lý ra sao?",
    a: "Tin nhắn gửi từ biểu mẫu này được lưu trực tiếp vào hộp thư quản trị của hệ thống CMS để chủ sở hữu xem và phản hồi sớm nhất.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mt-16 bg-surface-container-low p-6 lg:p-12 border border-outline-variant/60">
      <div className="max-w-3xl mb-8">
        <span className="text-xs uppercase tracking-widest font-semibold text-primary font-mono">
          Thông tin thêm
        </span>
        <h2 className="text-xl lg:text-2xl font-headline font-semibold text-on-surface tracking-tight mt-1">
          Câu hỏi thường gặp
        </h2>
        <p className="text-xs text-on-surface-variant mt-1">
          Một số thông tin nhanh về quy trình trao đổi và cách thức làm việc.
        </p>
      </div>

      <div className="space-y-2 max-w-4xl">
        {PROTOCOLS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.q} className="bg-surface border border-outline-variant/60">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full text-left p-5 flex items-center justify-between gap-4 text-on-surface hover:text-primary transition-colors"
              >
                <span className="font-headline font-semibold text-sm">{item.q}</span>
                <IconChevronDown
                  className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-5 text-sm text-on-surface-variant leading-relaxed border-t border-outline-variant/40 pt-3">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

