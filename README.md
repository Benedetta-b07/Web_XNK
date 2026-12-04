# 🌐 Web Ôn Thi Xuất Nhập Khẩu & Thanh Toán Quốc Tế (XNK-TTQT)

Ứng dụng web ôn thi chạy hoàn toàn nội bộ (**Local Web App**) dành cho học phần **Xuất nhập khẩu và Thanh toán Quốc tế** (theo khung chương trình 9 chương PTIT). Mở trực tiếp bằng trình duyệt mà **không cần cài đặt server** (Node.js, Python hay XAMPP).

---

## ✨ Tính năng nổi bật

- **📚 Tổng hợp kiến thức (9 Chương):** Hệ thống hóa lý thuyết cốt lõi, bảng so sánh, công thức tính toán và khung nổi bật **"Kiến thức cần lưu ý"** cho từng chương.
- **✅ Ngân hàng Trắc nghiệm (~270 câu — 30 câu/chương):** Hỗ trợ 2 chế độ làm bài (*Chấm ngay khi chọn* hoặc *Nộp cả bài*), kèm giải thích chi tiết từng đáp án.
- **✍️ Ngân hàng Tự luận (90 câu — 10 câu/chương):** Phân loại rõ 3 nhóm (`Lý thuyết`, `Phân tích`, `Tính toán / Chứng từ`), có đáp án mẫu đối chiếu.
- **🎯 Chấm điểm Tự luận Kép:**
  - **Offline (Mặc định):** Tự động chấm điểm theo bộ từ khóa chuẩn, hiển thị trực quan từ khóa đã khớp (màu xanh) và còn thiếu (màu đỏ).
  - **Online (AI Grader):** Tích hợp **Google Gemini** (`gemini-2.5-flash` / `gemini-2.0-flash`) và **OpenAI ChatGPT** (`gpt-4o-mini` / `gpt-4o`) để chấm điểm, chỉ ra điểm mạnh, lỗi sai tính toán và gợi ý cải thiện.
- **📌 Sổ tay câu sai tự động:** Mọi câu trắc nghiệm làm sai (ở phần luyện tập hoặc đề thi thử) đều được lưu tự động vào `localStorage` để ôn lại và xóa khi đã nắm vững.
- **📝 Tạo Đề Thi Thử chuẩn thang điểm 10:**
  - **Phần 1 — Trắc nghiệm (3.0 điểm / 12 câu):** Bốc ngẫu nhiên ít nhất 1 câu ở mỗi chương (đủ 9 chương) + 3 câu ngẫu nhiên không trùng lặp (`0.25 điểm/câu`).
  - **Phần 2 — Tự luận (7.0 điểm / 3 câu):** Câu 1 Lý thuyết (`2.0đ`) + Câu 2 Phân tích (`2.0đ`) + Câu 3 Tính toán / Lập chứng từ (`3.0đ`).
- **🌙 Chế độ Sáng / Tối (Light / Dark Mode):** Bảo vệ mắt khi ôn thi lâu, tự động ghi nhớ trạng thái.

---

## 🚀 Hướng dẫn Cài đặt & Khởi chạy

### Cách 1: Chạy trực tiếp (Khuyên dùng — Không cần cài đặt gì)
1. Tải hoặc mở thư mục dự án `Web_On_Thi_XNK`.
2. Nhấp đúp chuột vào file **`index.html`** để mở bằng trình duyệt (Google Chrome, Microsoft Edge, Firefox, Safari...).
3. Bắt đầu ôn thi ngay lập tức (hoạt động hoàn toàn offline qua giao thức `file://`, không bị lỗi CORS).

### Cách 2: Chạy qua Local Server (Tùy chọn)
Nếu bạn muốn chạy qua `localhost` (ví dụ bằng VS Code hoặc Python):
- **VS Code:** Cài extension *Live Server* → Chuột phải vào `index.html` → chọn **Open with Live Server**.
- **Python 3:** Mở Terminal tại thư mục `Web_On_Thi_XNK` và chạy:
  ```bash
  python -m http.server 8000
  ```
  Sau đó truy cập `http://localhost:8000` trên trình duyệt.

---

## 📖 Hướng dẫn Sử dụng

### 1. Tổng hợp kiến thức
- Chọn **Chương 1 → Chương 9** ở góc trên bên phải.
- Đọc khung màu vàng **"⚠️ Kiến thức cần lưu ý"** để nắm nhanh các bẫy dễ nhầm lẫn khi thi (Incoterms 2020, 3 công thức tỷ giá chéo, quy tắc Drawee trên Hối phiếu L/C vs Nhờ thu, UCP 600, URC 522...).
- Bấm nút chuyển nhanh cuối bài để sang ngay phần làm Trắc nghiệm hoặc Tự luận của chương đó.

### 2. Bài tập Trắc nghiệm theo chương
- Chọn chương cần luyện tập (30 câu/chương).
- Tích chọn **"Chấm ngay khi chọn"** để xem đúng/sai và giải thích ngay lập tức, hoặc bỏ tích để làm trọn bộ 30 câu rồi nhấn **"Nộp bài & Xem điểm"**.
- Bất kỳ câu nào chọn sai sẽ tự động được thêm vào mục **📌 Sổ tay câu sai**.

### 3. Ôn tập Tự luận theo chương
- Chọn chương và lọc theo dạng câu (`Lý thuyết`, `Phân tích`, `Tính toán / Chứng từ`).
- Gõ bài làm vào ô nhập liệu, sau đó chọn:
  - **🎯 Chấm theo từ khóa:** Chấm offline ngay lập tức, hiện điểm và các ý đã có / còn thiếu.
  - **🤖 Chấm bằng AI:** Gửi bài làm kèm barem đáp án mẫu cho Gemini/ChatGPT nhận xét chi tiết (cần kết nối mạng và API Key).
  - **📖 Xem đáp án mẫu:** Mở barem chuẩn để tự đối chiếu.

### 4. Sổ tay câu sai
- Số lượng câu sai hiện tại hiển thị trên huy hiệu đỏ ở thanh menu bên trái.
- Làm lại từng câu sai ngay trong sổ tay; khi chọn đúng, nhấn **"✓ Xóa khỏi Sổ tay câu sai"** để dọn gọn danh sách (hoặc bấm **"🗑️ Xóa tất cả"**).

### 5. Tạo Đề Thi Thử (Mock Exam)
- Nhấn **"🎲 Tạo đề thi mới"** để sinh đề ngẫu nhiên chuẩn cấu trúc (có đồng hồ bấm giờ tự động).
- Hoàn thành 12 câu trắc nghiệm và 3 câu tự luận. Bạn có thể bấm **"🤖 Chấm bằng AI"** ở từng câu tự luận trước hoặc sau khi nộp bài.
- Nhấn **"🏁 Nộp bài & Tính tổng điểm (Thang 10)"** để xem bảng tổng kết điểm chi tiết (`Phần 1 + Câu 1 + Câu 2 + Câu 3`) cùng xếp loại.

---

## 🤖 Hướng dẫn Cài đặt Chấm bài bằng AI (API Key)

Tính năng chấm bài bằng AI là **tùy chọn** (bạn vẫn dùng được đầy đủ tính năng chấm từ khóa offline mà không cần API Key).

1. Nhấn nút **"🤖 Cài đặt AI"** ở góc trên bên phải màn hình.
2. Chọn nhà cung cấp:
   - **Google Gemini (Khuyên dùng):** Lấy API Key miễn phí tại [Google AI Studio](https://aistudio.google.com/apikey), chọn model `gemini-2.5-flash` hoặc `gemini-2.0-flash`.
   - **OpenAI ChatGPT:** Lấy API Key tại [OpenAI Platform](https://platform.openai.com/api-keys), chọn model `gpt-4o-mini` hoặc `gpt-4o`.
3. Dán API Key vào ô nhập liệu và nhấn **"💾 Lưu cấu hình"**. Khi lưu thành công, chấm tròn cạnh nút *"Cài đặt AI"* sẽ chuyển sang **màu xanh lá**.

> **Lưu ý bảo mật:** API Key chỉ được lưu cục bộ trong `localStorage` trên trình duyệt máy bạn và gửi trực tiếp tới API chính thức của Google/OpenAI, không qua bất kỳ máy chủ trung gian nào. Bạn có thể bấm **"Xóa Key"** bất cứ lúc nào.

---

## 📂 Cấu trúc Thư mục Dự án

```text
Web_On_Thi_XNK/
├── index.html          # File chính (nhấp đúp để mở ứng dụng)
├── README.md           # Tài liệu hướng dẫn cài đặt & sử dụng
├── css/
│   └── style.css       # Giao diện Responsive, biến màu Light/Dark mode
├── js/
│   ├── app.js          # Điều hướng tab, Light/Dark mode, Tổng hợp kiến thức, Modal AI
│   ├── quiz.js         # Logic trắc nghiệm theo chương & Sổ tay câu sai (localStorage)
│   ├── essay.js        # Logic tự luận & thuật toán chấm điểm theo từ khóa
│   ├── exam.js         # Logic sinh đề thi chuẩn 9 chương + 3 nhóm tự luận & tính tổng điểm
│   └── ai-grader.js    # Tích hợp gọi API Google Gemini & OpenAI ChatGPT
└── data/
    ├── chuong1.js      # Chương 1: Tổng quan XNK & TTQT
    ├── chuong2.js      # Chương 2: Các Phương thức Giao dịch XNK chủ yếu
    ├── chuong3.js      # Chương 3: Incoterms 2020 & Tính giá FOB/CFR/CIF
    ├── chuong4.js      # Chương 4: Tổng quan về Thanh toán Quốc tế
    ├── chuong5.js      # Chương 5: Tỷ giá Hối đoái & Tỷ giá chéo
    ├── chuong6.js      # Chương 6: Phương tiện TTQT, Hối phiếu & Chiết khấu
    ├── chuong7.js      # Chương 7: PTTT Không có tập quán quốc tế (T/T, Ghi sổ, COD, A/P)
    ├── chuong8.js      # Chương 8: PTTT Có tập quán quốc tế (Nhờ thu, L/C, Bảo lãnh, Tài trợ)
    └── chuong9.js      # Chương 9: Bộ Chứng từ XNK & TTQT
```

---

## 🛠️ Tùy chỉnh & Mở rộng Ngân hàng Câu hỏi

Bạn có thể mở bất kỳ file nào trong thư mục `data/chuong1.js` → `data/chuong9.js` bằng Notepad hoặc VS Code để thêm câu hỏi mới theo đúng cấu trúc:
- **Thêm trắc nghiệm** vào mảng `mcqs` (chú ý đặt `id` không trùng lặp và `correctIndex` từ `0` đến `3` tương ứng `A, B, C, D`).
- **Thêm tự luận** vào mảng `essays` với `type` là `"theory"`, `"analysis"`, hoặc `"calculation"` kèm mảng `keywords` để chấm điểm offline.

Sau khi lưu file `.js`, chỉ cần nhấn **F5 (Tải lại trang)** trên trình duyệt là dữ liệu mới sẽ tự động cập nhật.

---

## ❓ Câu hỏi thường gặp (Troubleshooting)

- **Dữ liệu Sổ tay câu sai / API Key lưu ở đâu?**
  Lưu trong `localStorage` của trình duyệt bạn đang dùng (các key: `wrong_mcqs`, `xnk_ai_config`, `xnk_theme`). Nếu bạn đổi trình duyệt khác hoặc xóa lịch sử/dữ liệu duyệt web, trạng thái này sẽ được đặt lại.
- **Bấm "Chấm bằng AI" báo lỗi HTTP 400 / 401 / 429?**
  - `400 / 401`: API Key nhập sai hoặc đã hết hạn → kiểm tra lại trong mục *Cài đặt AI*.
  - `429`: Vượt hạn mức gọi miễn phí trong phút hoặc hết hạn mức tín dụng (OpenAI) → chờ vài chục giây rồi thử lại hoặc đổi model.
