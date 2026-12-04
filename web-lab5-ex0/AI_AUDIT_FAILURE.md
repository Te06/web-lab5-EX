# Nhật ký lỗi triển khai do AI

## Lỗi trong lệnh kiểm thử do AI tạo

1. **Thiếu cấu hình JSX khi gọi esbuild.** Script Node gọi `transformSync` với nội dung tệp JSX nhưng bỏ qua tùy chọn loader. esbuild dùng loader JavaScript mặc định cho chuỗi đầu vào và dừng trước khi chạy các assertion. Lần chạy tiếp theo truyền `{ loader: 'jsx' }` và chạy được các kiểm tra phân trang.
2. **Mất dấu tiếng Việt khi truyền script qua PowerShell.** Lệnh kiểm thử truyền script cho Node qua stdin. Chuỗi mong đợi có dấu bị đổi thành dấu hỏi, dẫn đến assertion sai dù trang đã render. Lần chạy sau giữ nguyên mã ứng dụng và thay phép so sánh chuỗi tiếng Việt bằng kiểm tra cấu trúc trạng thái rỗng, kèm các assertion ASCII cho trang và state ban đầu. Lượt chạy này đạt yêu cầu cho phân bố 6/6/1, danh sách rỗng, giới hạn trang, khóa ổn định, render ban đầu và reducer đổi theme.
3. **Mất dấu nháy trong lệnh kiểm tra HTTP ở bước khởi tạo.** Cách truyền mã qua `node -e` trong PowerShell làm mất dấu nháy của chuỗi JavaScript, dẫn đến lỗi cú pháp. Lần kiểm tra tiếp theo dùng `curl.exe` và nhận HTTP 200 cho trang gốc và mô-đun JSX.

## Lỗi quyền môi trường

Lần cài npm đầu gặp `EACCES` khi kết nối registry. Lần chạy dev server đầu gặp lỗi quyền đọc của esbuild. Cả hai thao tác thành công khi chạy lại với quyền được cấp. Hai sự cố này thuộc môi trường sandbox.

## Kiểm tra trình duyệt

Sinh viên xác nhận đã kiểm tra thủ công thành công Exercise 0.1 và 0.2 trên trình duyệt.
