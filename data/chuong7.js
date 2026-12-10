window.XNK_DATA = window.XNK_DATA || {};
window.XNK_DATA.chuong7 = {
  id: 7,
  title: "Chương 7: Phương thức Thanh toán Quốc tế Không có Tập quán Quốc tế điều chỉnh",
  summary: {
    overview: `
      <p><em>Lưu ý chung:</em> Nhóm phương thức thanh toán Chương 7 không chịu sự điều chỉnh của các bộ tập quán quốc tế phổ biến của ICC (như UCP 600 hay URC 522); cơ sở pháp lý tối cao là <strong>Hợp đồng ngoại thương</strong> và <strong>Luật quốc gia</strong> được dẫn chiếu.</p>

      <h3>1. Phương thức Chuyển tiền (Remittance — T/T, M/T)</h3>
      <ul>
        <li><strong>Khái niệm:</strong> Khách hàng (người mua — Remitter) yêu cầu ngân hàng phục vụ mình trích chuyển một số tiền nhất định cho người hưởng lợi (người bán — Beneficiary) tại một địa điểm xác định.</li>
        <li><strong>Các bên tham gia:</strong> Người chuyển tiền (Remitter), Người hưởng lợi (Beneficiary), Ngân hàng chuyển tiền (Remitting Bank), Ngân hàng trả tiền (Paying Bank).</li>
        <li><strong>2 Hình thức:</strong> Chuyển tiền bằng thư (<strong>M/T</strong> — Mail Transfer, chậm, ít dùng) và Chuyển tiền bằng điện (<strong>T/T</strong> — Telegraphic Transfer qua SWIFT, nhanh, phổ biến nhất hiện nay).</li>
        <li><strong>2 Trường hợp thanh toán &amp; Cấu trúc hỗn hợp:</strong>
          <ul>
            <li><strong>T/T trả trước (Advance Payment):</strong> Người mua trả tiền trước khi giao hàng → <em>rủi ro cao cho người mua</em> (người bán không giao hàng, giao trễ hoặc giao hàng kém chất lượng).</li>
            <li><strong>T/T trả sau (T/T after shipment):</strong> Người bán giao hàng trước, người mua nhận hàng/chứng từ rồi mới chuyển tiền → <em>rủi ro cao cho người bán</em> (người mua chậm trả hoặc không thanh toán).</li>
            <li><em>T/T hỗn hợp (ví dụ 30/70):</em> Đặt cọc 30% trước khi giao hàng, 70% còn lại trả sau khi nhận bản copy B/L — giúp cân bằng rủi ro hai bên.</li>
          </ul>
        </li>
      </ul>

      <h3>2. Phương thức Ghi sổ (Open Account)</h3>
      <ul>
        <li><strong>Khái niệm:</strong> Người bán giao hàng và gửi thẳng bộ chứng từ cho người mua, sau đó mở tài khoản ghi nợ cho người mua; đến định kỳ (cuối tháng, cuối quý) người mua thanh toán một lần bằng chuyển tiền.</li>
        <li><strong>Đặc điểm &amp; Rủi ro:</strong> Bản chất là mua bán chịu (tín dụng trơn), <strong>không có sự cam kết thanh toán của ngân hàng</strong>. Chi phí rất thấp nhưng <strong>rủi ro 100% thuộc về người bán</strong>; chỉ nên áp dụng giữa công ty mẹ – con, chi nhánh hoặc đối tác tin cậy lâu năm.</li>
      </ul>

      <h3>3. Phương thức Giao chứng từ nhận tiền (CAD — Cash Against Documents)</h3>
      <ul>
        <li><strong>Khái niệm &amp; Cơ chế:</strong> Nhà nhập khẩu yêu cầu ngân hàng mở một <strong>tài khoản tín thác (Trust Account)</strong> hoặc <strong>ký quỹ 100% trị giá hợp đồng</strong> để thanh toán cho nhà xuất khẩu. Khi nhà xuất khẩu giao hàng xong và xuất trình bộ chứng từ phù hợp cho ngân hàng, ngân hàng sẽ giải ngân ngay lập tức.</li>
        <li><strong>Đặc điểm &amp; Rủi ro:</strong> Bảo vệ rất tốt cho người bán (chắc chắn nhận được tiền khi giao chứng từ hợp lệ), chi phí thấp hơn L/C; nhưng người mua bị <strong>đọng vốn ký quỹ</strong> và không thể kiểm tra hàng hóa thực tế trước khi ngân hàng trả tiền.</li>
        <li><strong>Phân biệt nhanh CAD và COD (Cash On Delivery):</strong>
          <ul>
            <li><strong>CAD (Cash Against Documents):</strong> Thanh toán dựa trên <em>bộ chứng từ</em> thông qua <strong>Ngân hàng</strong> (phổ biến trong xuất nhập khẩu hàng hóa quy mô lớn).</li>
            <li><strong>COD (Cash On Delivery):</strong> Thanh toán khi nhận <em>hàng thực tế</em> thông qua <strong>bên vận chuyển / bưu điện</strong> (phổ biến trong thương mại điện tử, thương mại biên giới quy mô nhỏ).</li>
          </ul>
        </li>
      </ul>

      <h3>4. Phương thức Hàng đổi hàng (Barter / Countertrade)</h3>
      <ul>
        <li><strong>Khái niệm:</strong> Phương thức giao dịch trong đó hoạt động xuất khẩu gắn liền với nhập khẩu; hàng hóa (hoặc dịch vụ) được trao đổi trực tiếp lấy hàng hóa khác có giá trị tương đương, hạn chế hoặc không sử dụng tiền tệ làm trung gian thanh toán.</li>
        <li><strong>Các hình thức phổ biến:</strong> Đổi hàng trực tiếp (<em>Barter</em>), Mua đối lưu (<em>Counter-purchase</em>), Mua lại sản phẩm (<em>Buy-back</em>).</li>
        <li><strong>Ưu &amp; Nhược điểm:</strong> Giúp vượt qua tình trạng thiếu ngoại tệ mạnh hoặc rào cản tỷ giá; tuy nhiên khó định giá tương đương, tốn thời gian tìm đối tác có nhu cầu trùng khớp hai chiều và tiềm ẩn rủi ro chênh lệch chất lượng/thời gian giao hàng.</li>
      </ul>

      <h3>5. Các nghiệp vụ bổ sung theo đề cương (Thư ủy thác mua A/P &amp; Bao thanh toán Factoring)</h3>
      <ul>
        <li><strong>Thư ủy thác mua (Authority to Purchase — A/P):</strong> Ngân hàng bên nhập khẩu ủy thác cho ngân hàng đại lý nước xuất khẩu mua lại hối phiếu do nhà xuất khẩu ký phát đòi tiền nhà nhập khẩu. Cam kết dựa trên tiền <strong>ký quỹ của người mua (thường 100%)</strong> chứ không phải uy tín ngân hàng; phí chiết khấu do người mua chịu. Hiện nay phần lớn đã được thay thế bởi L/C.</li>
        <li><strong>Bao thanh toán (Factoring):</strong>
          <ul>
            <li><em>Khái niệm:</em> Hình thức cấp tín dụng ngắn hạn của ngân hàng/công ty tài chính (Đơn vị bao thanh toán — <em>Factor</em>) cho bên xuất khẩu thông qua việc mua lại các khoản phải thu chưa đến hạn phát sinh từ hợp đồng mua bán hàng hóa (thường áp dụng kèm phương thức Ghi sổ hoặc trả chậm). Công thức thu thuần: <code>P = F × (1 - r - f)</code>.</li>
            <li><em>Lợi ích &amp; Phân loại:</em> Giúp nhà xuất khẩu thu hồi vốn ngay (thường ứng trước <strong>70%–85%</strong> giá trị hóa đơn), chuyển giao quản lý công nợ và rủi ro tín dụng nếu là <strong>Bao thanh toán miễn truy đòi (Non-recourse Factoring)</strong>; ngược lại, với <strong>Bao thanh toán có truy đòi (Recourse Factoring)</strong>, người bán vẫn chịu rủi ro hoàn trả nếu người mua mất khả năng thanh toán.</li>
          </ul>
        </li>
      </ul>

      <h3>Bảng so sánh tổng hợp các phương thức Chương 7</h3>
      <table class="summary-table">
        <thead>
          <tr><th>Phương thức</th><th>Chi phí</th><th>Rủi ro người bán</th><th>Rủi ro người mua</th><th>Mức độ phổ biến</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Chuyển tiền T/T</strong></td><td>Thấp</td><td>Trung bình – Cao (trả sau)</td><td>Cao (trả trước)</td><td>Rất cao (toàn cầu)</td></tr>
          <tr><td><strong>Ghi sổ (Open Account)</strong></td><td>Rất thấp</td><td>Cực kỳ cao (100%)</td><td>Gần như không có</td><td>Trung bình (Mẹ – con)</td></tr>
          <tr><td><strong>CAD (Giao chứng từ nhận tiền)</strong></td><td>Trung bình</td><td>Rất thấp</td><td>Trung bình – Cao (đọng vốn)</td><td>Khá phổ biến (XNK)</td></tr>
          <tr><td><strong>COD (Nhận hàng trả tiền)</strong></td><td>Trung bình</td><td>Thấp</td><td>Trung bình</td><td>Cao (TMĐT, biên giới)</td></tr>
          <tr><td><strong>Hàng đổi hàng (Barter)</strong></td><td>Cao (định giá, giao dịch)</td><td>Trung bình – Cao</td><td>Trung bình – Cao</td><td>Thấp (thiếu ngoại tệ)</td></tr>
          <tr><td><strong>Thư ủy thác mua (A/P)</strong></td><td>Cao</td><td>Thấp</td><td>Trung bình</td><td>Rất thấp (Lịch sử)</td></tr>
          <tr><td><strong>Bao thanh toán (Factoring)</strong></td><td>Cao (phí + lãi ứng trước)</td><td>Rất thấp (nếu miễn truy đòi)</td><td>Thấp</td><td>Ngày càng phổ biến</td></tr>
        </tbody>
      </table>
    `,
    keyNotes: [
      "Cơ sở pháp lý tối cao của nhóm phương thức Chương 7 là HỢP ĐỒNG NGOẠI THƯƠNG và LUẬT QUỐC GIA (không có bộ tập quán ICC như UCP/URC).",
      "Trong phương thức Chuyển tiền (T/T), ngân hàng chỉ là trung gian kỹ thuật, KHÔNG kiểm tra chứng từ hàng hóa và KHÔNG cam kết thanh toán thay người mua.",
      "Phân biệt nhanh CAD và COD: CAD trả tiền đổi BỘ CHỨNG TỪ qua NGÂN HÀNG (tài khoản tín thác/ký quỹ 100%, dùng cho XNK lớn); COD trả tiền khi nhận HÀNG THỰC TẾ qua đơn vị vận chuyển/bưu điện (TMĐT, biên giới).",
      "Ghi sổ (Open Account) đặt 100% rủi ro lên người bán; phòng vệ bằng Bao thanh toán (Factoring — ứng trước 70%–85%, đặc biệt loại Miễn truy đòi Non-recourse).",
      "Hàng đổi hàng (Barter/Countertrade) giúp vượt qua thiếu hụt ngoại tệ mạnh nhưng khó định giá tương đương; còn Thư ủy thác mua (A/P) dựa trên tiền ký quỹ của người mua và nay phần lớn bị L/C thay thế."
    ]
  },
  mcqs: [
    {
      id: "c7_q1",
      chapter: 7,
      question: "Đặc điểm pháp lý chung của các phương thức thanh toán Chương 7 (Chuyển tiền, Ghi sổ, COD, A/P) là gì?",
      options: ["Đều chịu sự điều chỉnh bắt buộc của UCP 600", "Đều chịu sự điều chỉnh bắt buộc của URC 522", "Không có bộ tập quán quốc tế riêng của ICC điều chỉnh; cơ sở pháp lý chính là Hợp đồng ngoại thương và Luật quốc gia", "Chỉ được áp dụng tại Việt Nam"],
      correctIndex: 2,
      explanation: "Chuyển tiền, Ghi sổ, COD và A/P không có bộ quy tắc thống nhất của ICC như L/C (UCP 600) hay Nhờ thu (URC 522)."
    },
    {
      id: "c7_q2",
      chapter: 7,
      question: "Trong phương thức Chuyển tiền (Remittance), hai hình thức chuyển tiền truyền thống là gì?",
      options: ["D/P và D/A", "M/T (Chuyển tiền bằng thư) và T/T (Chuyển tiền bằng điện)", "FOB và CIF", "Nostro và Vostro"],
      correctIndex: 1,
      explanation: "Chuyển tiền gồm M/T (Mail Transfer - bằng thư) và T/T (Telegraphic Transfer - bằng điện qua SWIFT)."
    },
    {
      id: "c7_q3",
      chapter: 7,
      question: "Trong phương thức Chuyển tiền T/T, vai trò của Ngân hàng chuyển tiền (Remitting Bank) là gì?",
      options: ["Cam kết thanh toán độc lập thay cho người nhập khẩu", "Kiểm tra toàn bộ chất lượng hàng hóa tại cảng", "Chỉ làm trung gian kỹ thuật trích tài khoản và chuyển tiền theo lệnh hợp lệ của người mua", "Trực tiếp ký hợp đồng mua bán hàng hóa"],
      correctIndex: 2,
      explanation: "Trong T/T, ngân hàng chỉ làm trung gian chuyển tiền theo chỉ thị của người mua, không có nghĩa vụ bảo lãnh hay kiểm tra chứng từ thương mại."
    },
    {
      id: "c7_q4",
      chapter: 7,
      question: "Phương thức 'Chuyển tiền trả sau' (T/T deferred / after shipment) mang lại rủi ro cao nhất cho bên nào?",
      options: ["Người nhập khẩu (Người mua)", "Người xuất khẩu (Người bán)", "Ngân hàng chuyển tiền", "Hãng tàu"],
      correctIndex: 1,
      explanation: "Trong T/T trả sau, người bán giao hàng và gửi bộ chứng từ gốc trước, nên chịu rủi ro rất lớn nếu người mua trì hoãn hoặc bùng nợ."
    },
    {
      id: "c7_q5",
      chapter: 7,
      question: "Phương thức 'Chuyển tiền trả trước' (T/T in advance / Prepayment) mang lại rủi ro cao nhất cho bên nào?",
      options: ["Người nhập khẩu (Người mua)", "Người xuất khẩu (Người bán)", "Ngân hàng trả tiền", "Cơ quan Hải quan"],
      correctIndex: 0,
      explanation: "Trong T/T trả trước, người mua phải chuyển tiền trước khi nhận hàng nên chịu rủi ro người bán không giao hàng, giao trễ hoặc giao hàng kém chất lượng."
    },
    {
      id: "c7_q6",
      chapter: 7,
      question: "Để cân bằng quyền lợi và rủi ro trong phương thức Chuyển tiền T/T, các doanh nghiệp XNK hiện nay thường áp dụng giải pháp nào nhất?",
      options: ["Chuyển tiền bằng thư M/T", "T/T hỗn hợp (ví dụ: 30% đặt cọc trước, 70% thanh toán sau khi nhận bản copy Vận đơn B/L)", "Gửi tiền mặt qua đường bưu điện", "Chuyển sang Ghi sổ không hợp đồng"],
      correctIndex: 1,
      explanation: "Cấu trúc T/T hỗn hợp (30/70) giúp người bán có vốn sản xuất và an tâm giữ B/L gốc cho đến khi nhận đủ 70%, đồng thời giảm rủi ro mất 100% tiền cho người mua."
    },
    {
      id: "c7_q7",
      chapter: 7,
      question: "Trong quy trình Chuyển tiền trả sau, chủ thể nào là người chủ động lập 'Lệnh chuyển tiền' (Application for Remittance) nộp vào ngân hàng?",
      options: ["Người xuất khẩu (Beneficiary)", "Người nhập khẩu (Remitter)", "Hãng tàu", "Ngân hàng trả tiền"],
      correctIndex: 1,
      explanation: "Người nhập khẩu (Remitter) là người chủ động lập lệnh chuyển tiền yêu cầu ngân hàng phục vụ mình trích chuyển tiền cho người xuất khẩu."
    },
    {
      id: "c7_q8",
      chapter: 7,
      question: "Ưu điểm lớn nhất của phương thức Chuyển tiền T/T so với phương thức Tín dụng chứng từ (L/C) là gì?",
      options: ["Mức độ an toàn cho cả hai bên cao hơn L/C", "Thủ tục đơn giản, tốc độ xử lý nhanh và chi phí ngân hàng thấp hơn rất nhiều", "Có ngân hàng cam kết trả tiền thay cho người mua", "Được điều chỉnh bởi UCP 600"],
      correctIndex: 1,
      explanation: "T/T có thủ tục gọn nhẹ, chuyển tiền nhanh qua SWIFT và phí dịch vụ ngân hàng rất thấp so với L/C."
    },
    {
      id: "c7_q9",
      chapter: 7,
      question: "Phương thức Ghi sổ (Open Account) có bản chất thực sự là gì?",
      options: ["Mua bán trả tiền ngay tại cảng", "Mua bán chịu (tín dụng thương mại trơn), không có sự tham gia bảo đảm của ngân hàng", "Thanh toán có bảo lãnh 100% của ngân hàng trung ương", "Thanh toán bằng hối phiếu kèm chứng từ"],
      correctIndex: 1,
      explanation: "Trong Ghi sổ, người bán giao hàng và tự mở sổ ghi nợ cho người mua, người mua trả định kỳ — hoàn toàn là mua bán chịu dựa trên sự tín nhiệm."
    },
    {
      id: "c7_q10",
      chapter: 7,
      question: "Phương thức thanh toán nào sau đây đặt NGƯỜI BÁN vào mức độ rủi ro CỰC ĐẠI và NGƯỜI MUA gần như không có rủi ro thanh toán?",
      options: ["T/T trả trước 100%", "L/C xác nhận trả ngay", "Ghi sổ (Open Account)", "COD"],
      correctIndex: 2,
      explanation: "Ghi sổ (Open Account) chuyển toàn bộ hàng hóa và chứng từ cho người mua mà không có bất kỳ cam kết nào từ ngân hàng, rủi ro cực đại thuộc về người bán."
    },
    {
      id: "c7_q11",
      chapter: 7,
      question: "Phương thức Ghi sổ (Open Account) thường phù hợp áp dụng nhất trong trường hợp nào?",
      options: ["Giao dịch lần đầu với đối tác mới tìm thấy trên internet", "Giao dịch nội bộ giữa công ty mẹ - công ty con, chi nhánh hoặc đối tác chiến lược cực kỳ tin cậy lâu năm", "Xuất khẩu sang quốc gia đang có chiến tranh, bất ổn", "Giao dịch mua bán 1 lần duy nhất trị giá lớn"],
      correctIndex: 1,
      explanation: "Ghi sổ đòi hỏi sự tin cậy tuyệt đối nên thường dùng giữa các công ty liên kết (mẹ - con) hoặc đối tác thân thiết lâu năm, giao hàng thường xuyên."
    },
    {
      id: "c7_q12",
      chapter: 7,
      question: "Giải pháp tài chính nào thường được nhà xuất khẩu sử dụng để thu hồi sớm vốn và phòng ngừa rủi ro mất khả năng thanh toán khi bán hàng theo phương thức Ghi sổ (Open Account)?",
      options: ["Bao thanh toán (Factoring) hoặc Bảo hiểm tín dụng xuất khẩu", "Chuyển sang dùng Séc vô danh", "Gửi hàng không cần hóa đơn", "Tăng thời gian trả chậm lên 5 năm"],
      correctIndex: 0,
      explanation: "Nhà xuất khẩu có thể bán lại các khoản phải thu cho ngân hàng/công ty bao thanh toán (Factoring) hoặc mua bảo hiểm tín dụng xuất khẩu."
    },
    {
      id: "c7_q13",
      chapter: 7,
      question: "Một doanh nghiệp xuất khẩu bán khoản phải thu Ghi sổ trị giá F = 200.000 USD cho công ty Bao thanh toán với lãi suất ứng trước r = 2% và phí dịch vụ f = 1%. Số tiền thuần doanh nghiệp nhận được là:",
      options: ["200.000 USD", "196.000 USD", "194.000 USD", "198.000 USD"],
      correctIndex: 2,
      explanation: "Tổng tỷ lệ khấu trừ = 2% + 1% = 3% → Số tiền nhận được P = 200.000 × (1 - 0,03) = 194.000 USD."
    },
    {
      id: "c7_q14",
      chapter: 7,
      question: "Trong phương thức Nhận hàng trả tiền (COD - Cash On Delivery), chủ thể nào đóng vai trò thu hộ tiền hàng từ người mua trước khi giao hàng?",
      options: ["Ngân hàng phát hành L/C", "Bên trung gian vận chuyển (hãng chuyển phát, bưu điện, hãng vận tải)", "Cơ quan Hải quan", "Phòng Thương mại Quốc tế"],
      correctIndex: 1,
      explanation: "Trong COD, đơn vị vận chuyển/bưu điện chỉ giao hàng cho người mua sau khi đã thu đủ tiền hàng rồi chuyển trả lại cho người bán."
    },
    {
      id: "c7_q15",
      chapter: 7,
      question: "Hạn chế lớn nhất của phương thức COD trong thương mại quốc tế truyền thống là gì?",
      options: ["Rủi ro người mua nhận hàng xong không trả tiền", "Bị giới hạn về quy mô lô hàng lớn, khoảng cách địa lý và nếu người mua từ chối nhận hàng thì người bán mất chi phí vận chuyển hai chiều", "Phí ngân hàng cao hơn L/C", "Phải tuân thủ UCP 600"],
      correctIndex: 1,
      explanation: "COD phổ biến trong thương mại điện tử và giao dịch biên giới/lô nhỏ, khó áp dụng cho các lô hàng tàu biển quy mô lớn và có rủi ro 'bom hàng' (từ chối nhận)."
    },
    {
      id: "c7_q16",
      chapter: 7,
      question: "Phương thức Thư ủy thác mua (Authority to Purchase - A/P) có đặc điểm nổi bật là gì?",
      options: ["Ngân hàng người mua phát hành thư ủy thác cho ngân hàng đại lý nước người bán mua lại hối phiếu của người bán ký phát đòi tiền người mua", "Người mua tự gửi tiền mặt sang nước người bán", "Áp dụng cho thương mại điện tử xuyên biên giới", "Không sử dụng hối phiếu"],
      correctIndex: 0,
      explanation: "A/P là thư của ngân hàng bên nhập khẩu ủy thác cho ngân hàng đại lý bên xuất khẩu mua lại hối phiếu do nhà XK ký phát đòi tiền nhà NK."
    },
    {
      id: "c7_q17",
      chapter: 7,
      question: "Trong phương thức Thư ủy thác mua (A/P), cam kết mua hối phiếu của ngân hàng chủ yếu dựa trên cơ sở nào?",
      options: ["Uy tín tín dụng độc lập của ngân hàng phát hành", "Tiền ký quỹ (thường là 100%) của người nhập khẩu tại ngân hàng", "Sự bảo lãnh của WTO", "Chứng nhận xuất xứ C/O"],
      correctIndex: 1,
      explanation: "Khác với L/C dựa trên uy tín tín dụng của ngân hàng, cam kết trong A/P chủ yếu dựa trên số tiền ký quỹ (thường 100%) của người nhập khẩu."
    },
    {
      id: "c7_q18",
      chapter: 7,
      question: "Trong phương thức Thư ủy thác mua (A/P), ai là người chịu chi phí chiết khấu hối phiếu?",
      options: ["Người xuất khẩu", "Người nhập khẩu (Người mua)", "Hãng tàu", "Không có phí chiết khấu"],
      correctIndex: 1,
      explanation: "Đặc điểm đặc trưng của A/P là phí chiết khấu hối phiếu do người mua (nhà nhập khẩu) chịu."
    },
    {
      id: "c7_q19",
      chapter: 7,
      question: "Vì sao phương thức Thư ủy thác mua (A/P) hiện nay rất ít được sử dụng trong thương mại quốc tế?",
      options: ["Vì bị luật quốc tế cấm", "Vì chi phí cao, yêu cầu ký quỹ lớn và phần lớn đã được thay thế bởi phương thức Tín dụng chứng từ (L/C) ưu việt hơn", "Vì không dùng được đồng USD", "Vì chỉ áp dụng cho vận tải đường sắt"],
      correctIndex: 1,
      explanation: "A/P chủ yếu mang tính lịch sử (khối Liên hiệp Anh/Viễn Đông trước đây), hiện đã gần như được thay thế hoàn toàn bởi L/C theo UCP 600."
    },
    {
      id: "c7_q20",
      chapter: 7,
      question: "Khi người xuất khẩu nhận được điện T/T trả trước nhưng chưa giao hàng, để bảo vệ quyền lợi của người nhập khẩu, người nhập khẩu có thể yêu cầu ngân hàng phát hành loại bảo lãnh nào?",
      options: ["Bảo lãnh thanh toán", "Bảo lãnh hoàn trả tiền ứng trước (Advance Payment Guarantee) hoặc Bảo lãnh thực hiện hợp đồng", "Bảo lãnh dự thầu", "Bảo lãnh thuế quan"],
      correctIndex: 1,
      explanation: "Bảo lãnh hoàn trả tiền ứng trước (Advance Payment Guarantee) đảm bảo ngân hàng sẽ trả lại tiền cọc cho người mua nếu người bán không giao hàng."
    },
    {
      id: "c7_q21",
      chapter: 7,
      question: "Trong phương thức Ghi sổ (Open Account), khi người xuất khẩu lập hóa đơn giao hàng, kế toán ghi vào cột nào trên sổ theo dõi công nợ của người mua?",
      options: ["Ghi Có (Credit)", "Ghi Nợ (Debit - Dr.)", "Không cần ghi sổ", "Ghi vào tài khoản tiền mặt"],
      correctIndex: 1,
      explanation: "Khi giao hàng bán chịu, người bán ghi Nợ (Debit) tăng khoản phải thu đối với người mua; khi người mua chuyển tiền T/T trả nợ thì ghi Có (Credit) giảm dư nợ."
    },
    {
      id: "c7_q22",
      chapter: 7,
      question: "Biện pháp chuyển tiền nào ngày nay gần như không còn sử dụng do tốc độ quá chậm và dễ thất lạc?",
      options: ["T/T qua SWIFT", "M/T (Chuyển tiền bằng thư qua đường bưu điện)", "SWIFT gpi", "Chuyển khoản điện tử"],
      correctIndex: 1,
      explanation: "M/T (Mail Transfer) gửi lệnh chuyển tiền bằng thư giấy qua bưu điện mất nhiều ngày/tuần nên hiện đã bị thay thế hoàn toàn bởi T/T điện tử."
    },
    {
      id: "c7_q23",
      chapter: 7,
      question: "Khi thị trường rơi vào tình trạng 'Thị trường của người bán' (hàng hóa cực kỳ khan hiếm, cung nhỏ hơn cầu), phương thức thanh toán nào trong Chương 7 dễ được người bán yêu cầu nhất?",
      options: ["Ghi sổ trả chậm 180 ngày", "Chuyển tiền trả trước (T/T in advance)", "T/T trả sau 90 ngày", "Nhờ thu D/A"],
      correctIndex: 1,
      explanation: "Khi hàng hóa khan hiếm và người bán có vị thế đàm phán cao, người bán sẽ yêu cầu Chuyển tiền trả trước (T/T in advance)."
    },
    {
      id: "c7_q24",
      chapter: 7,
      question: "Ngược lại, khi thị trường thừa cung, cạnh tranh gay gắt ('Thị trường của người mua') và hai bên đã là đối tác quen lâu năm, phương thức nào thường được người mua ưu tiên đàm phán?",
      options: ["T/T trả trước 100%", "Ghi sổ (Open Account) hoặc T/T trả sau", "A/P ký quỹ 100%", "L/C xác nhận trả ngay"],
      correctIndex: 1,
      explanation: "Khi người mua có lợi thế đàm phán và đã có uy tín, họ thường yêu cầu Ghi sổ hoặc T/T trả sau để chiếm dụng vốn và kiểm tra hàng trước khi trả tiền."
    },
    {
      id: "c7_q25",
      chapter: 7,
      question: "Trong thanh toán Chuyển tiền T/T, thông điệp điện chuẩn SWIFT phổ biến nhất được ngân hàng sử dụng để chuyển tiền thương mại cho khách hàng là loại điện nào?",
      options: ["MT700", "MT103", "MT707", "MT400"],
      correctIndex: 1,
      explanation: "MT103 là điện chuyển tiền đơn cho khách hàng (Single Customer Credit Transfer) tiêu chuẩn của SWIFT (MT700 dùng để phát hành L/C)."
    },
    {
      id: "c7_q26",
      chapter: 7,
      question: "Trong quy trình Chuyển tiền trả sau, sau khi Ngân hàng chuyển tiền gửi điện SWIFT T/T, hành động nào của Ngân hàng trả tiền hoàn tất quá trình thanh toán?",
      options: ["Phát hành vận đơn mới", "Ghi Có (Credit) số tiền vào tài khoản của Người xuất khẩu (Beneficiary)", "Ghi Nợ tài khoản của Người xuất khẩu", "Gửi hàng hóa cho người nhập khẩu"],
      correctIndex: 1,
      explanation: "Khi Ngân hàng trả tiền ghi Có vào tài khoản người hưởng lợi (người xuất khẩu), quy trình chuyển tiền được xem là hoàn tất."
    },
    {
      id: "c7_q27",
      chapter: 7,
      question: "So sánh chi phí dịch vụ ngân hàng giữa 4 phương thức: Ghi sổ, Chuyển tiền T/T, COD và A/P. Phương thức nào có chi phí thấp nhất?",
      options: ["A/P", "COD", "Ghi sổ (Open Account - gom nhiều hóa đơn trả định kỳ bằng 1 lệnh chuyển tiền)", "L/C xác nhận"],
      correctIndex: 2,
      explanation: "Ghi sổ có chi phí dịch vụ thấp nhất vì không cần phí mở L/C, phí kiểm tra chứng từ, và nhiều hóa đơn có thể gom thanh toán định kỳ 1 lần."
    },
    {
      id: "c7_q28",
      chapter: 7,
      question: "Trong một hợp đồng ghi điều khoản: '30% T/T in advance upon signing contract, 70% T/T within 5 working days against copy of B/L'. Sau khi giao hàng lên tàu, người bán nên làm gì với bộ Vận đơn gốc (Original B/L)?",
      options: ["Gửi ngay lập tức bộ B/L gốc cùng lúc với hàng hóa", "Giữ lại bộ B/L gốc, chỉ gửi bản scan/copy B/L cho người mua; chỉ giao B/L gốc (hoặc phát lệnh Telex Release) sau khi nhận đủ 70% tiền còn lại", "Hủy bỏ bộ B/L gốc", "Gửi B/L gốc cho cơ quan thuế"],
      correctIndex: 1,
      explanation: "Giữ lại B/L gốc cho đến khi nhận đủ 70% giúp người bán khống chế quyền nhận hàng tại cảng đến, hạn chế rủi ro người mua không trả phần tiền còn lại."
    },
    {
      id: "c7_q29",
      chapter: 7,
      question: "Trong thanh toán Chuyển tiền T/T, nếu người chuyển tiền ghi sai thông tin số tài khoản hoặc mã SWIFT của người thụ hưởng do email bị hacker giả mạo (lừa đảo BEC), ngân hàng có tự động bồi thường không?",
      options: ["Có, ngân hàng bồi thường 100%", "Không, ngân hàng chỉ thực hiện đúng theo lệnh chuyển tiền hợp lệ do khách hàng ký lập; khách hàng phải tự chịu rủi ro và nhờ ngân hàng tra soát/thu hồi (khó thành công)", "Có, ICC sẽ bồi thường", "Có, hãng tàu bồi thường"],
      correctIndex: 1,
      explanation: "Ngân hàng chỉ thực hiện đúng chỉ thị trên lệnh chuyển tiền của khách hàng, nên doanh nghiệp phải xác minh kỹ thông tin tài khoản đối tác qua kênh độc lập trước khi chuyển T/T."
    },
    {
      id: "c7_q30",
      chapter: 7,
      question: "Đâu là điểm giống nhau giữa phương thức Ghi sổ (Open Account) và phương thức Chuyển tiền trả sau (T/T deferred)?",
      options: ["Cả hai đều có ngân hàng cam kết trả tiền độc lập", "Trong cả hai phương thức, người bán đều giao hàng trước, mất quyền kiểm soát hàng hóa trước khi nhận tiền và chịu rủi ro tín dụng lớn từ người mua", "Cả hai đều bị điều chỉnh bởi URC 522", "Cả hai đều bắt buộc người mua ký quỹ 100%"],
      correctIndex: 1,
      explanation: "Cả Ghi sổ và T/T trả sau đều là hình thức bán chịu không có bảo đảm ngân hàng, đặt rủi ro tín dụng cao lên vai nhà xuất khẩu."
    },
    {
      id: "c7_q31",
      chapter: 7,
      question: "Phương thức thanh toán nào cho phép người mua kiểm tra hàng hóa trước khi trả tiền (mà không cần sự đồng ý đặc biệt của người bán)?",
      options: ["T/T trả trước", "L/C", "Nhờ thu D/P", "Ghi sổ hoặc Chuyển tiền trả sau (T/T after shipment)"],
      correctIndex: 3,
      explanation: "Trong phương thức Ghi sổ (Open Account) và Chuyển tiền trả sau, người mua nhận hàng và bộ chứng từ trước nên có thể kiểm tra thực tế hàng hóa rồi mới thực hiện thanh toán."
    }
  ],
  essays: [
    {
      id: "c7_e1",
      chapter: 7,
      type: "theory",
      question: "Trình bày khái niệm, các bên tham gia, các hình thức và quy trình nghiệp vụ của phương thức Chuyển tiền (Remittance).",
      keywords: ["Remitter", "Beneficiary", "Remitting Bank", "Paying Bank", "T/T", "M/T", "SWIFT"],
      sampleAnswer: "1. Khái niệm: Chuyển tiền (Remittance) là phương thức thanh toán mà người trả tiền (người mua) yêu cầu ngân hàng phục vụ mình chuyển một số tiền nhất định cho người hưởng lợi (người bán) tại một địa điểm nhất định.\n2. Các bên tham gia: Người chuyển tiền (Remitter), Người hưởng lợi (Beneficiary), Ngân hàng chuyển tiền (Remitting Bank), Ngân hàng trả tiền (Paying Bank).\n3. Hình thức: Chuyển tiền bằng thư (M/T - chậm, ít dùng) và Chuyển tiền bằng điện (T/T qua SWIFT - nhanh, phổ biến nhất).\n4. Quy trình (ví dụ T/T trả sau):\n   - Bước 1: Người bán giao hàng và gửi bộ chứng từ cho người mua.\n   - Bước 2: Người mua kiểm tra hàng/chứng từ và lập Lệnh chuyển tiền nộp vào NH chuyển tiền.\n   - Bước 3: NH chuyển tiền trích tài khoản người mua và gửi điện SWIFT (MT103) yêu cầu NH trả tiền thanh toán.\n   - Bước 4: NH trả tiền ghi Có vào tài khoản của người xuất khẩu."
    },
    {
      id: "c7_e2",
      chapter: 7,
      type: "analysis",
      question: "Phân tích lợi ích, rủi ro đối với các bên trong phương thức Chuyển tiền trả trước và Chuyển tiền trả sau. Khi nào nên áp dụng phương thức Chuyển tiền và giải pháp phòng ngừa rủi ro là gì?",
      keywords: ["trả trước", "trả sau", "T/T hỗn hợp", "30/70", "chi phí thấp", "bảo lãnh", "bảo hiểm tín dụng"],
      sampleAnswer: "1. Lợi ích chung: Thủ tục đơn giản, tốc độ nhanh (qua SWIFT), chi phí ngân hàng rất thấp.\n2. Rủi ro theo thời điểm:\n- Chuyển tiền trả trước: Có lợi cho người bán (có vốn, không sợ bùng nợ); rủi ro cao cho người mua (mất tiền cọc, hàng trễ hoặc sai chất lượng).\n- Chuyển tiền trả sau: Có lợi cho người mua (nhận hàng trước, trả sau); rủi ro cao cho người bán (người mua trì hoãn hoặc bùng nợ).\n3. Trường hợp áp dụng: Giá trị hợp đồng nhỏ, đối tác quen biết tin cậy, hoặc thanh toán các khoản phí phụ/đặt cọc.\n4. Giải pháp phòng ngừa rủi ro: Áp dụng T/T hỗn hợp (ví dụ 30% trả trước, 70% sau khi gửi bản copy B/L và giữ B/L gốc cho tới khi nhận đủ tiền), yêu cầu Bảo lãnh hoàn trả tiền ứng trước/Bảo lãnh thực hiện hợp đồng, hoặc mua Bảo hiểm tín dụng xuất khẩu."
    },
    {
      id: "c7_e3",
      chapter: 7,
      type: "theory",
      question: "Trình bày khái niệm, đặc điểm, ưu nhược điểm và phạm vi áp dụng của phương thức Ghi sổ (Open Account).",
      keywords: ["Ghi sổ", "Open Account", "mua bán chịu", "định kỳ", "rủi ro cực đại", "công ty mẹ - con", "Factoring"],
      sampleAnswer: "1. Khái niệm: Ghi sổ (Open Account) là phương thức người bán sau khi giao hàng và gửi chứng từ sẽ tự mở sổ ghi nợ cho người mua; người mua thanh toán định kỳ (cuối tháng/quý) bằng chuyển tiền.\n2. Đặc điểm: Bản chất là mua bán chịu (tín dụng thương mại trơn), không có sự đảm bảo của ngân hàng, không có tập quán quốc tế ICC điều chỉnh.\n3. Ưu nhược điểm:\n- Ưu điểm: Thủ tục cực kỳ đơn giản, chi phí giao dịch thấp nhất, thuận tiện cho giao hàng nhiều chuyến liên tục.\n- Nhược điểm: Rủi ro cực đại cho người bán (mất quyền kiểm soát cả hàng hóa lẫn chứng từ, dễ bị bùng nợ hoặc trì hoãn thanh toán).\n4. Phạm vi áp dụng & Phòng vệ: Chỉ nên áp dụng giữa công ty mẹ - con, chi nhánh hoặc đối tác chiến lược tin cậy lâu năm; phòng vệ bằng Bao thanh toán (Factoring) hoặc bảo hiểm tín dụng."
    },
    {
      id: "c7_e4",
      chapter: 7,
      type: "theory",
      question: "Trình bày những hiểu biết về phương thức Thư ủy thác mua (Authority to Purchase - A/P) và phương thức Nhận hàng trả tiền (COD).",
      keywords: ["Authority to Purchase", "ký quỹ 100%", "phí chiết khấu", "COD", "trung gian vận chuyển", "thương mại điện tử"],
      sampleAnswer: "1. Thư ủy thác mua (A/P):\n- Khái niệm: Thư do ngân hàng bên nhập khẩu phát hành, ủy thác cho ngân hàng đại lý nước xuất khẩu mua lại hối phiếu do nhà XK ký phát đòi tiền nhà NK.\n- Đặc điểm: Cam kết của ngân hàng dựa trên tiền ký quỹ (thường 100%) của người mua chứ không phải uy tín tín dụng ngân hàng; phí chiết khấu do người mua chịu. Hiện nay rất ít dùng vì đã được thay thế bởi L/C.\n2. Nhận hàng trả tiền (COD - Cash On Delivery):\n- Khái niệm: Người bán giao hàng cho đơn vị vận chuyển/bưu điện; bên này chỉ giao hàng cho người mua sau khi thu đủ tiền hàng rồi chuyển lại cho người bán.\n- Đặc điểm: An toàn thu nợ cho người bán nhưng bị giới hạn quy mô và khoảng cách địa lý; phổ biến trong thương mại điện tử và thương mại biên giới."
    },
    {
      id: "c7_e5",
      chapter: 7,
      type: "analysis",
      question: "So sánh 4 phương thức thanh toán không có tập quán quốc tế điều chỉnh (Chuyển tiền T/T, Ghi sổ, COD, A/P) về: chi phí, mức độ rủi ro của người bán, mức độ rủi ro của người mua và tính phổ biến.",
      keywords: ["Chuyển tiền T/T", "Ghi sổ", "COD", "A/P", "chi phí", "rủi ro người bán", "tính phổ biến"],
      sampleAnswer: "So sánh 4 phương thức:\n1. Chuyển tiền T/T: Chi phí thấp; Rủi ro người bán trung bình-cao (nếu trả sau), rủi ro người mua cao (nếu trả trước); Tính phổ biến rất cao trên toàn cầu.\n2. Ghi sổ (Open Account): Chi phí rất thấp (thấp nhất); Rủi ro người bán cực kỳ cao, rủi ro người mua hầu như không có; Tính phổ biến trung bình (chủ yếu giữa công ty mẹ - con, đối tác lâu năm).\n3. COD: Chi phí trung bình; Rủi ro người bán thấp (về thu tiền, nhưng có rủi ro bom hàng), rủi ro người mua trung bình; Phổ biến cao trong thương mại điện tử và giao dịch biên giới.\n4. Thư ủy thác mua (A/P): Chi phí cao (ký quỹ lớn); Rủi ro người bán thấp, rủi ro người mua trung bình; Tính phổ biến rất thấp (mang tính lịch sử, bị L/C thay thế)."
    },
    {
      id: "c7_e6",
      chapter: 7,
      type: "analysis",
      question: "Tại sao trong phương thức Chuyển tiền T/T hỗn hợp (30% trả trước, 70% trả sau khi nhận bản copy B/L), việc nhà xuất khẩu kiểm soát bộ Vận đơn gốc (Original B/L) lại mang tính sống còn?",
      keywords: ["Vận đơn gốc", "chứng từ sở hữu", "khống chế hàng hóa", "Telex Release", "70%", "bùng nợ"],
      sampleAnswer: "1. Bản chất Vận đơn đường biển gốc (Original B/L): Là chứng từ sở hữu hàng hóa (Document of Title). Tại cảng đến, hãng tàu chỉ giao hàng cho người xuất trình B/L gốc hợp lệ (hoặc khi có lệnh giao hàng điện tử Telex Release từ người bán).\n2. Vai trò sống còn trong T/T 30/70:\n- Sau khi xếp hàng lên tàu, người bán chỉ gửi bản scan/copy B/L để chứng minh đã giao hàng đúng hạn và yêu cầu người mua chuyển 70% tiền còn lại.\n- Nhờ giữ B/L gốc, người bán vẫn nắm quyền kiểm soát hàng hóa; nếu người mua cố tình không trả 70% thì cũng không thể lấy hàng tại cảng, đồng thời khoản cọc 30% đủ bù đắp chi phí vận chuyển quay đầu hoặc bán thanh lý cho khách khác."
    },
    {
      id: "c7_e7",
      chapter: 7,
      type: "analysis",
      question: "Phân tích lý do vì sao doanh nghiệp xuất khẩu Việt Nam khi giao dịch lần đầu với khách hàng mới ở nước ngoài KHÔNG nên chấp nhận phương thức Ghi sổ (Open Account) hoặc T/T trả sau 100%.",
      keywords: ["tín dụng trơn", "không có bảo đảm ngân hàng", "kiểm soát chứng từ", "chi phí kiện tụng", "thẩm định", "L/C"],
      sampleAnswer: "1. Mất hoàn toàn quyền kiểm soát hàng hóa và chứng từ: Trong Ghi sổ và T/T trả sau, người bán giao hàng và gửi bộ chứng từ gốc cho người mua mà không có bất kỳ cam kết thanh toán nào từ ngân hàng.\n2. Rủi ro lừa đảo và mất khả năng thanh toán: Với đối tác mới chưa được thẩm định sâu, nguy cơ người mua nhận hàng xong rồi trì hoãn, ép giảm giá vô lý hoặc biến mất là rất cao.\n3. Khó khăn pháp lý xuyên biên giới: Việc khởi kiện đòi nợ ở nước ngoài tốn kém chi phí luật sư, thời gian kéo dài và khó thi hành án.\n4. Khuyến nghị: Với đối tác mới nên dùng L/C không hủy ngang hoặc tối thiểu là T/T hỗn hợp có đặt cọc cao / Nhờ thu D/P kèm đặt cọc."
    },
    {
      id: "c7_e8",
      chapter: 7,
      type: "analysis",
      question: "Phân biệt vai trò của ngân hàng trong phương thức Chuyển tiền (T/T) với vai trò của ngân hàng trong phương thức Tín dụng chứng từ (L/C).",
      keywords: ["trung gian kỹ thuật", "không kiểm tra chứng từ", "cam kết thanh toán", "độc lập", "phí dịch vụ", "UCP 600"],
      sampleAnswer: "1. Trong phương thức Chuyển tiền T/T:\n- Ngân hàng chỉ là trung gian kỹ thuật thực hiện lệnh chuyển tiền theo yêu cầu của người mua.\n- Ngân hàng KHÔNG kiểm tra chứng từ hàng hóa, KHÔNG chịu trách nhiệm nếu người mua không ra lệnh chuyển tiền.\n- Không có tập quán ICC điều chỉnh, thủ tục đơn giản và phí dịch vụ rất thấp.\n2. Trong phương thức Tín dụng chứng từ L/C:\n- Ngân hàng phát hành đứng ra thay thế người mua, đưa ra cam kết thanh toán độc lập và không thể hủy ngang (theo UCP 600).\n- Ngân hàng kiểm tra chặt chẽ tính phù hợp của bộ chứng từ xuất trình trước khi thanh toán.\n- Quy trình phức tạp hơn và chi phí ngân hàng cao hơn nhiều so với T/T."
    },
    {
      id: "c7_e9",
      chapter: 7,
      type: "calculation",
      question: "Công ty xuất khẩu nông sản bán hàng theo phương thức Ghi sổ (Open Account) cho đối tác tại Châu Âu với tổng giá trị hóa đơn F = 450.000 USD, thời hạn trả chậm 60 ngày. Để thu hồi sớm vốn lưu động và phòng ngừa rủi ro không trả nợ, công ty ký hợp đồng Bao thanh toán (Factoring) với ngân hàng: lãi suất ứng trước r = 1,8% (cho cả kỳ 60 ngày) và phí dịch vụ bao thanh toán f = 0,7% trên giá trị hóa đơn.\na) Tính tổng chi phí bao thanh toán công ty phải chịu.\nb) Tính số tiền thuần (P) công ty thực nhận ngay từ ngân hàng.",
      keywords: ["8.100", "3.150", "11.250", "438.750", "Factoring"],
      sampleAnswer: "Áp dụng công thức Bao thanh toán (Factoring): P = F × (1 - r - f)\na) Tính các khoản chi phí:\n- Tiền lãi ứng trước = 450.000 × 1,8% = 8.100 USD.\n- Phí dịch vụ bao thanh toán = 450.000 × 0,7% = 3.150 USD.\n- Tổng chi phí bao thanh toán = 8.100 + 3.150 = 11.250 USD (tương ứng 2,5% giá trị hóa đơn).\n\nb) Số tiền thuần công ty thực nhận ngay:\n- P = 450.000 - 11.250 = 438.750 USD."
    },
    {
      id: "c7_e10",
      chapter: 7,
      type: "calculation",
      question: "Một doanh nghiệp Việt Nam xuất khẩu 2 lô hàng nông sản theo phương thức Ghi sổ (Open Account) cho đối tác nhập khẩu trong tháng 6:\n- Ngày 05/06: Giao lô 1 theo Hóa đơn HD-01 trị giá 42.000 USD.\n- Ngày 12/06: Giao lô 2 theo Hóa đơn HD-02 trị giá 58.000 USD.\n- Ngày 20/06: Người mua chuyển T/T đợt 1 thanh toán 40.000 USD.\n- Ngày 28/06: Hai bên thống nhất giảm giá 2.500 USD cho lô 2 do bao bì rách và người mua chuyển T/T quyết toán phần còn lại.\nHãy lập bảng theo dõi Sổ Ghi Sổ (Ngày, Nội dung, Ghi Nợ, Ghi Có, Số dư nợ) và xác định số tiền T/T quyết toán ngày 28/06.",
      keywords: ["42.000", "100.000", "60.000", "57.500", "Ghi Nợ", "Ghi Có"],
      sampleAnswer: "Bảng theo dõi Sổ Ghi Sổ (đơn vị: USD):\n1. 05/06 | Hóa đơn HD-01 (Lô 1) | Ghi Nợ: 42.000 | Ghi Có: - | Dư nợ: 42.000 (Dr.)\n2. 12/06 | Hóa đơn HD-02 (Lô 2) | Ghi Nợ: 58.000 | Ghi Có: - | Dư nợ: 100.000 (Dr.)\n3. 20/06 | Thanh toán T/T đợt 1 | Ghi Nợ: - | Ghi Có: 40.000 | Dư nợ: 60.000 (Dr.)\n4. 28/06 | Giảm giá hàng bán lô 2 | Ghi Nợ: - | Ghi Có: 2.500 | Dư nợ: 57.500 (Dr.)\n5. 28/06 | Thanh toán T/T quyết toán | Ghi Nợ: - | Ghi Có: 57.500 | Dư nợ: 0\n\n→ Vậy số tiền người mua phải chuyển T/T quyết toán vào ngày 28/06 là 57.500 USD."
    }
  ]
};
