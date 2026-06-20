# Kết nối Google Sheets

## Nguyên nhân hiện tại

Apps Script đang chỉ có hàm `myFunction()` rỗng. Web App cần hàm `doPost(e)` để
nhận dữ liệu từ form và ghi vào Google Sheets.

## Cài đặt

1. Trong Apps Script, mở file `Mã.gs`.
2. Xóa toàn bộ hàm `myFunction()` hiện tại.
3. Sao chép toàn bộ nội dung file `google-apps-script.gs` trong project này và
   dán vào `Mã.gs`.
4. Bấm **Lưu**.
5. Chọn **Triển khai → Quản lý tùy chọn triển khai**.
6. Bấm biểu tượng **Chỉnh sửa**, tại **Phiên bản** chọn **Phiên bản mới**.
7. Kiểm tra:
   - **Thực thi với tư cách:** Tôi.
   - **Ai có quyền truy cập:** Bất kỳ ai.
8. Bấm **Triển khai** và cấp quyền nếu Google yêu cầu.
9. Giữ nguyên URL Web App kết thúc bằng `/exec` nếu Google không cấp URL mới.

Tab nhận dữ liệu phải có tên chính xác là `Sheet1`. Script sẽ tự tạo hàng tiêu
đề khi nhận bản đăng ký đầu tiên.

## Kiểm tra endpoint

Mở URL Web App `/exec` trên trình duyệt. Nếu triển khai đúng, trang phải trả về:

```json
{"result":"success","message":"La Perle F1 form endpoint is ready","sheet":"Sheet1"}
```

Sau đó gửi một bản đăng ký thử từ form và kiểm tra dòng mới trong `Sheet1`.
