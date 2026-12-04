# Quy tắc dự án Exercise 0

Đọc tệp này trước khi triển khai hoặc sửa mã của Exercise 0. Nguồn yêu cầu là trang vật lý 7 và 8 của [Lab 5 Web.pdf](../Lab%205%20Web.pdf). Lượt chuẩn bị chỉ tạo thư mục và hai tệp Markdown.

## Exercise 0.1 — Trang vật lý 7

- Dùng React `useReducer` với hàm thuần `appReducer(state, action)`. Reducer không sửa trực tiếp state, DOM hoặc thực hiện side effect.
- Cung cấp state qua `AppStateContext` và dispatch qua `AppDispatchContext`. Khởi tạo state với `theme: 'dark'` và `activeTab: 'reels'` như ví dụ.
- Dùng `className` trong JSX. Khi đổi giao diện, giá trị `dataset.theme` phải khớp với theme mới ở cả hai chiều sáng và tối.

## Exercise 0.2 — Trang vật lý 8

- Khởi tạo danh sách clip bằng `useState([])`.
- Tính `totalPages` và `visibleItems` trực tiếp trong lúc render. Theo ví dụ, mặc định `pageSize = 6`, số trang tối thiểu là 1 và chỉ số bắt đầu là `(page - 1) * pageSize`. Không lưu bản sao lát cắt trong state hoặc đồng bộ bằng `useEffect`.
- Dùng `key={clip._id}` khi render danh sách.
- Bỏ chiều rộng cứng 800px, dùng `100dvh` và CSS `@container` cho bố cục. Mỗi vùng tương tác có kích thước tối thiểu 44 × 44 px.

## Đề xuất triển khai

- `index.html`, `package.json` và `src/main.jsx` làm điểm vào cho một ứng dụng React độc lập.
- `src/App.jsx` giữ danh sách và trang hiện hành, đồng thời chứa các điều khiển đổi theme và chuyển trang.
- `src/context/AppProvider.jsx` chứa hai context, reducer và state khởi tạo. Một effect phụ thuộc vào `theme` có thể đồng bộ `document.documentElement.dataset.theme` bên ngoài reducer.
- `src/components/EvidenceGrid.jsx` tính phân trang và render danh sách. `src/styles.css` định nghĩa bố cục đáp ứng, theme và kích thước vùng tương tác.

Vị trí các tệp, effect đồng bộ DOM, breakpoint của container và dữ liệu mẫu cục bộ là lựa chọn triển khai. Workspace hiện chưa có mã React cũ. Nếu mã gốc vẫn chưa có trong giai đoạn triển khai, mô tả kết quả là bản minh họa mới.

## Giới hạn phạm vi

- Trang 9 và 22 mô tả dashboard Sprint 1, yêu cầu Profiler, state mở rộng, lọc và `useMemo`. Với Exercise 0, dùng state mẫu của trang 7 và tính phân trang trực tiếp như trang 8.
- Trang 2–6 cung cấp bối cảnh toàn lab. Các Exercise 1–3, Sprint, Homework, Code Contract, Live Defense, rubric, cấu trúc repo mẫu và Executive Directive nằm ngoài phạm vi Exercise 0.
- Giữ hai tên tệp do sinh viên yêu cầu là `project-rule.md` và `AI_AUDIT_FAILURE.md`. Ghi lỗi triển khai AI thực tế, nguyên nhân, cách sửa và kết quả kiểm chứng vào tệp audit.
