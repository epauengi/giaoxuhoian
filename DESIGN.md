---
name: Giáo xứ Hội An
description: Ánh đèn phố Hội — Lam chiều & vôi trắng Hội An. Mặt tiền nhà thờ mở toàn cảnh, giờ lễ trực quan ngay từ giây đầu tiên.
colors:
  ink: "#0d1f2d"
  sanctuary-mid: "#163247"
  paper: "#f7f8fa"
  stone: "#eceff3"
  accent: "#1b4965"
  gold: "#f2c166"
  seal: "#b83a2d"
  muted: "#d5dde6"
---

# Ánh đèn phố Hội — Lam chiều & vôi trắng Hội An

Người ghé thăm cần nhận ra nhà thờ Hội An và tra cứu giờ lễ ngay lập tức, kể cả ngoài trời hoặc trên điện thoại. Sắc lam chiều ven biển Thu Bồn (`#0d1f2d`) làm nền đón khách toàn cảnh để mặt tiền vôi trắng và đèn lồng vàng đồng (`#f2c166`) nổi bật trang nghiêm; nền sứ trắng (`#f7f8fa`) đảm bảo đọc dài dễ chịu, tương phản cao.

## Trang công khai

- **Cặp chữ 2 họ duy nhất**: `Newsreader` (variable opsz, normal & italic) cho tên giáo xứ, tiêu đề và mốc năm lịch sử; `Be Vietnam Pro` cho điều hướng, nội dung đọc, giờ lễ và bảng biểu (`tabular-nums` cho mọi con số).
- **Kỷ luật 3 cỡ thân trang**: tiêu đề mục (`--text-section`), nội dung đọc (`--text-body`, tối đa `65ch`), và nhãn giao diện (`--text-ui`, sentence case).
- **Không gian & chuyển động**: Thanh điều hướng nổi 1 dòng chuyển mượt sang nền sứ mờ khi cuộn. Ảnh nhà thờ phủ kín vùng mở đầu với parallax nhẹ, khung vòm khám phá 4 điểm kiến trúc tương tác và dòng thời gian 400 năm tương tác. Tôn trọng `prefers-reduced-motion` qua cả CSS lẫn `MotionConfig`.
- **Minh bạch**: Luôn giữ thông tin website mẫu, cảnh báo giờ lễ tham khảo kèm ngày cập nhật, nguồn ảnh Wikimedia (`Christophe95`, `CC BY-SA 4.0`) và lưu ý địa chỉ chưa thống nhất tại `/lien-he`.

## Quản trị

Ưu tiên thao tác rõ ràng, nhãn trực tiếp, phân biệt hành động xóa với lưu. Không áp dụng hiệu ứng kể chuyện vào biểu mẫu và giữ độc lập tại `src/app/admin-theme.css`.

## Nguồn triển khai

`src/app/globals.css`, `src/app/parish-theme.css`, `src/app/parish-home.css`, `src/app/[locale]/bulletin.module.css`, `src/app/admin-theme.css`.
