/* Địa chỉ máy chủ tài khoản.
   Sau khi dựng Worker trên Cloudflare (xem server/HUONG-DAN.md), dán địa chỉ của nó vào đây,
   ví dụ:  const API='https://phon-the.huyen-dieu.workers.dev';
   Để trống cũng không sao: web vẫn học được đầy đủ, chỉ là tiến độ lưu riêng trên từng máy. */
/* MÔI TRƯỜNG DEVELOPMENT — repo Phon-the-development: Worker + D1 riêng, tách biệt hoàn toàn
   khỏi production (repo Phon-the dùng https://phon-the.whynotme2503.workers.dev, KHÔNG phải URL
   dưới đây). Đã xác nhận qua /api/health (db/admin/secret đều true) và D1 Console (đủ 3 bảng
   accounts/progress/visit_log) ngày 2026-12-11 trước khi trỏ sang. */
const API='https://phon-the-dev.whynotme2503.workers.dev';

/* Bản preview: bắt buộc đăng nhập mới thấy nội dung */
const GATE=true;
