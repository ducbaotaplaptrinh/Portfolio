# Nội dung giao diện và kiểm tra UI

## Migration

`drizzle/0002_certain_nehzno.sql` chỉ thêm `site_settings.content` kiểu JSONB, mặc định `{}`. Không sửa migration cũ, không thay đổi nội dung portfolio. Kiểm tra trên database test trước; backup database trước khi áp dụng production. Tác vụ này không tự chạy migration production.

Chạy `npx drizzle-kit migrate` với `DATABASE_URL` của môi trường được phép. Trang public dùng `to_jsonb(site_settings)` để vẫn đọc được cấu hình cũ trước khi có cột `content`. Admin báo lỗi khi chưa thể lưu; không tự bỏ qua migration.

## Quản trị

Trong Admin → Cấu hình → Nội dung giao diện, chỉnh banner, chữ nền, CTA, tiêu đề/mô tả các mục, trang dự án, liên hệ, FAQ và footer. Tiêu đề banner trống dùng tên hồ sơ, mô tả banner trống dùng headline. Mô tả bản thân, dự án và timeline tiếp tục được quản lý trong module tương ứng. Nội dung tùy chọn trống được ẩn; nhãn hệ thống vẫn do ứng dụng quản lý.

Dự án/kỹ năng/timeline rỗng tự ẩn trên trang chủ. CTA tới section bị ẩn cũng không hiển thị. Trang dự án trực tiếp vẫn có thông báo chưa có nội dung. Lỗi truy vấn có nút thử lại và không hiển thị số liệu 0 giả. Ảnh thiếu được xử lý bằng bố cục chữ.

## Kiểm tra thủ công sau migration trên database test

1. Đăng nhập bằng email thuộc allowlist, lưu nội dung và tải lại trang; xác nhận cấu hình SEO và social links cũ còn nguyên.
2. Kiểm tra tài khoản chưa đăng nhập hoặc bị bỏ khỏi allowlist không thể gọi action lưu.
3. Đổi CTA thành `#about`, xóa bio và mô tả section; xác nhận cả section và CTA đều ẩn.
4. Xóa ảnh, thử tiêu đề dài, các mục rỗng, FAQ rỗng và lỗi database. Không dùng database production cho thử ghi/xóa.
5. Kiểm tra 320/375/768/1024/1440/1920 px, zoom 200%, focus bàn phím, hover và reduced motion.

Các fixtures trong `tests/fixtures/portfolio.ts` chỉ phục vụ kiểm thử, không phải seed hoặc dữ liệu thật.
