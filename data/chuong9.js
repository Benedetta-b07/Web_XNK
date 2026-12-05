window.XNK_DATA = window.XNK_DATA || {};
window.XNK_DATA.chuong9 = {
  id: 9,
  title: "Chương 9: Bộ Chứng từ Xuất nhập khẩu và Thanh toán Quốc tế",
  summary: {
    overview: `
      <h3>1. Hợp đồng ngoại thương (Sales Contract)</h3>
      <ul>
        <li>Là sự thỏa thuận mua bán hàng hóa giữa các bên có trụ sở thương mại ở các quốc gia khác nhau.</li>
        <li><strong>Các điều khoản cốt lõi:</strong> Tên hàng (Commodity), Chất lượng (Quality), Số lượng (Quantity), Giá cả &amp; Incoterms (Price), Giao hàng (Shipment), Thanh toán (Payment), Đóng gói (Packing), Bảo hiểm (Insurance), Bất khả kháng (Force Majeure), Khiếu nại (Claim), Trọng tài (Arbitration).</li>
      </ul>

      <h3>2. Hóa đơn thương mại (Commercial Invoice - C/I) &amp; Phiếu đóng gói (Packing List - P/L)</h3>
      <ul>
        <li><strong>Hóa đơn thương mại (C/I):</strong> Do người bán phát hành để đòi tiền, khai hải quan, tính thuế, tính bảo hiểm. <em>Không phải là chứng từ sở hữu hàng hóa.</em>
          <ul>
            <li>Theo Điều 18 UCP 600: Phải do người hưởng lợi phát hành gửi cho Applicant; mô tả hàng hóa phải <strong>phù hợp chính xác</strong> với L/C; cùng đồng tiền với L/C; <em>không bắt buộc có chữ ký</em> trừ khi L/C yêu cầu.</li>
            <li>Phân loại: Hóa đơn chiếu lệ (Pro Forma - báo giá, không dùng thanh toán), Hóa đơn tạm thời (Provisional), Hóa đơn chính thức (Final).</li>
          </ul>
        </li>
        <li><strong>Phiếu đóng gói (Packing List):</strong> Mô tả quy cách đóng gói, số kiện, Trọng lượng tịnh (Net Weight), Trọng lượng cả bì (Gross Weight), số khối (CBM/Measurement), số container/seal.</li>
      </ul>

      <h3>3. Vận đơn đường biển (Bill of Lading - B/L) &amp; Vận đơn hàng không (AWB)</h3>
      <table class="summary-table">
        <thead>
          <tr><th>Tiêu chí</th><th>Vận đơn đường biển (B/L)</th><th>Vận đơn hàng không (AWB)</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>3 Chức năng</strong></td><td>(1) Biên lai nhận hàng; (2) Bằng chứng HĐ vận tải; (3) <strong>Chứng từ sở hữu hàng hóa</strong></td><td>Biên lai nhận hàng; Bằng chứng HĐ vận tải; Hướng dẫn làm hàng (<strong>KHÔNG phải chứng từ sở hữu</strong>)</td></tr>
          <tr><td><strong>Chuyển nhượng</strong></td><td><strong>Có thể chuyển nhượng</strong> (Order B/L bằng ký hậu, Bearer B/L bằng trao tay)</td><td><strong>KHÔNG thể chuyển nhượng</strong> (chỉ ghi đích danh người nhận)</td></tr>
          <tr><td><strong>Phân loại chính</strong></td><td>Clean/Unclean B/L; Shipped on board/Received for shipment; Straight/Order/Bearer B/L</td><td>MAWB (Hãng hàng không cấp) và HAWB (Forwarder/người gom hàng cấp)</td></tr>
        </tbody>
      </table>

      <h3>4. Chứng từ bảo hiểm, C/O và Tờ khai hải quan</h3>
      <ul>
        <li><strong>Chứng từ bảo hiểm:</strong> Gồm Đơn bảo hiểm (Insurance Policy - đầy đủ điều khoản hợp đồng) và Giấy chứng nhận bảo hiểm (Insurance Certificate - tóm tắt).
          <ul>
            <li><em>Quy định UCP 600 (Điều 28):</em> Số tiền bảo hiểm tối thiểu bằng <strong>110% giá trị CIF hoặc CIP</strong>; ngày phát hành chứng từ bảo hiểm <strong>không được muộn hơn ngày giao hàng</strong> (trừ khi ghi rõ bảo hiểm có hiệu lực từ ngày giao hàng trở về trước).</li>
          </ul>
        </li>
        <li><strong>Giấy chứng nhận xuất xứ (C/O):</strong> Do cơ quan có thẩm quyền nước XK cấp xác nhận nguồn gốc hàng hóa → hưởng ưu đãi thuế quan (Form A, Form B, Form D - ASEAN, Form E - Trung Quốc, Form AK - Hàn Quốc, Form EUR.1 - EVFTA, CPTPP...).</li>
        <li><strong>Tờ khai hải quan (Customs Declaration):</strong> Khai báo điện tử qua hệ thống <strong>VNACCS/VCIS</strong>, kết quả phân luồng gồm:
          <ul>
            <li><strong>Luồng Xanh:</strong> Miễn kiểm tra hồ sơ giấy và miễn kiểm tra thực tế hàng hóa.</li>
            <li><strong>Luồng Vàng:</strong> Kiểm tra chi tiết hồ sơ, miễn kiểm tra thực tế hàng hóa.</li>
            <li><strong>Luồng Đỏ:</strong> Kiểm tra cả chi tiết hồ sơ VÀ kiểm tra thực tế hàng hóa (kiểm hóa).</li>
          </ul>
        </li>
      </ul>
    `,
    keyNotes: [
      "Vận đơn đường biển (B/L) CÓ 3 chức năng và LÀ chứng từ sở hữu hàng hóa (chuyển nhượng được); Vận đơn hàng không (AWB) KHÔNG phải chứng từ sở hữu hàng hóa và KHÔNG chuyển nhượng được.",
      "Theo Điều 18 UCP 600: Hóa đơn thương mại (C/I) KHÔNG bắt buộc phải có chữ ký trừ khi L/C yêu cầu, nhưng mô tả hàng hóa phải khớp với L/C và phải cùng đồng tiền với L/C.",
      "Theo Điều 28 UCP 600: Số tiền bảo hiểm tối thiểu là 110% giá trị CIF/CIP; ngày phát hành chứng từ bảo hiểm KHÔNG được muộn hơn ngày giao hàng.",
      "Trong thanh toán L/C, ngân hàng thường yêu cầu Vận đơn đường biển phải là: Clean (Hoàn hảo - không có phê chú xấu về hàng/bao bì), Shipped on board (Đã xếp hàng lên tàu) và To Order (Theo lệnh).",
      "Phân luồng hải quan VNACCS: Xanh (miễn hồ sơ & miễn kiểm hàng) — Vàng (kiểm hồ sơ, miễn kiểm hàng) — Đỏ (kiểm cả hồ sơ & kiểm thực tế hàng)."
    ]
  },
  mcqs: [
    {
      id: "c9_q1",
      chapter: 9,
      question: "Ba chức năng pháp lý kinh điển của Vận đơn đường biển (Bill of Lading - B/L) là gì?",
      options: ["Hóa đơn đòi tiền, Tờ khai thuế và Chứng nhận xuất xứ", "Biên lai nhận hàng, Bằng chứng của hợp đồng vận tải và Chứng từ sở hữu hàng hóa", "Lệnh chuyển tiền, Hợp đồng bảo hiểm và Phiếu đóng gói", "Chứng thư giám định, Giấy phép xuất khẩu và Lệnh giao hàng"],
      correctIndex: 1,
      explanation: "B/L có 3 chức năng: (1) Biên lai nhận hàng của hãng tàu; (2) Bằng chứng hợp đồng vận tải biển; (3) Chứng từ sở hữu hàng hóa (Document of Title)."
    },
    {
      id: "c9_q2",
      chapter: 9,
      question: "Điểm khác biệt quan trọng nhất về mặt pháp lý giữa Vận đơn hàng không (AWB) và Vận đơn đường biển (B/L) là gì?",
      options: ["AWB là chứng từ sở hữu hàng hóa, còn B/L thì không", "AWB KHÔNG phải là chứng từ sở hữu hàng hóa và KHÔNG chuyển nhượng được, còn B/L là chứng từ sở hữu hàng hóa và có thể chuyển nhượng", "AWB đắt hơn B/L", "AWB chỉ dùng cho hàng rời"],
      correctIndex: 1,
      explanation: "Do hàng không vận chuyển rất nhanh, AWB không phải chứng từ sở hữu hàng hóa và không thể chuyển nhượng bằng ký hậu như B/L."
    },
    {
      id: "c9_q3",
      chapter: 9,
      question: "Loại Vận đơn đường biển nào có thể chuyển nhượng quyền sở hữu hàng hóa bằng cách ký hậu (Endorsement)?",
      options: ["Vận đơn đích danh (Straight B/L)", "Vận đơn theo lệnh (Order B/L)", "Vận đơn hàng không (AWB)", "Hóa đơn chiếu lệ (Pro Forma Invoice)"],
      correctIndex: 1,
      explanation: "Vận đơn theo lệnh (To Order B/L) là loại phổ biến nhất trong thanh toán L/C/Nhờ thu vì cho phép chuyển nhượng bằng ký hậu."
    },
    {
      id: "c9_q4",
      chapter: 9,
      question: "Vận đơn đường biển có ghi phê chú xấu của thuyền trưởng về tình trạng hàng hóa/bao bì (ví dụ: '50 bao bị rách, hàng ẩm ướt') được gọi là gì?",
      options: ["Vận đơn hoàn hảo (Clean B/L)", "Vận đơn không hoàn hảo (Unclean / Claused B/L)", "Vận đơn đã xếp hàng (Shipped on board B/L)", "Vận đơn đích danh (Straight B/L)"],
      correctIndex: 1,
      explanation: "Unclean B/L có phê chú xấu về tình trạng bên ngoài của hàng hóa/bao bì và luôn bị ngân hàng từ chối trong thanh toán L/C (Điều 27 UCP 600)."
    },
    {
      id: "c9_q5",
      chapter: 9,
      question: "Trong thanh toán L/C, nếu người bán xuất trình 'Vận đơn nhận hàng để xếp' (Received for shipment B/L) mà không có ghi chú 'On board', ngân hàng có chấp nhận không?",
      options: ["Có, chấp nhận bình thường", "Không, ngân hàng chỉ chấp nhận Vận đơn đã xếp hàng lên tàu (Shipped on board B/L) hoặc có ghi chú on-board notation kèm ngày xếp hàng", "Có, nếu giá trị dưới 100.000 USD", "Có, theo URC 522"],
      correctIndex: 1,
      explanation: "Theo Điều 20 UCP 600, B/L phải thể hiện hàng đã được xếp lên tàu (Shipped on board) tại cảng bốc quy định."
    },
    {
      id: "c9_q6",
      chapter: 9,
      question: "Trong vận tải hàng không, Vận đơn chủ (MAWB) và Vận đơn gom hàng (HAWB) khác nhau ở chủ thể phát hành như thế nào?",
      options: ["MAWB do Hãng hàng không phát hành; HAWB do Công ty giao nhận/người gom hàng (Forwarder) phát hành", "MAWB do Forwarder phát hành; HAWB do Hãng hàng không phát hành", "Cả hai đều do Cơ quan Hải quan phát hành", "Cả hai đều do Người xuất khẩu phát hành"],
      correctIndex: 0,
      explanation: "Master Air Waybill (MAWB) do hãng hàng không cấp; House Air Waybill (HAWB) do công ty giao nhận/gom hàng cấp cho chủ hàng lẻ."
    },
    {
      id: "c9_q7",
      chapter: 9,
      question: "Theo Điều 18 UCP 600, quy định nào sau đây là ĐÚNG về Hóa đơn thương mại (Commercial Invoice)?",
      options: ["Bắt buộc phải có chữ ký và đóng dấu của người hưởng lợi trong mọi trường hợp", "Không bắt buộc phải ký tên (trừ khi L/C yêu cầu), nhưng phải do người hưởng lợi phát hành, cùng đồng tiền và mô tả hàng khớp với L/C", "Được phép ghi đồng tiền khác với L/C nếu quy đổi theo tỷ giá thị trường", "Là chứng từ sở hữu hàng hóa thay thế Vận đơn"],
      correctIndex: 1,
      explanation: "Điều 18 UCP 600 quy định C/I do Beneficiary phát hành gửi Applicant, cùng đồng tiền L/C, mô tả hàng khớp với L/C và không bắt buộc ký tên trừ khi L/C yêu cầu."
    },
    {
      id: "c9_q8",
      chapter: 9,
      question: "Loại hóa đơn nào chỉ mang tính chất báo giá, dùng để xin giấy phép nhập khẩu hoặc mở L/C chứ KHÔNG dùng để đòi tiền thanh toán?",
      options: ["Hóa đơn chính thức (Final Invoice)", "Hóa đơn chiếu lệ (Pro Forma Invoice)", "Hóa đơn thương mại (Commercial Invoice)", "Hóa đơn hải quan (Customs Invoice)"],
      correctIndex: 1,
      explanation: "Pro Forma Invoice (Hóa đơn chiếu lệ) chỉ là bản chào giá/xác nhận sơ bộ, không có giá trị đòi tiền thanh toán chính thức."
    },
    {
      id: "c9_q9",
      chapter: 9,
      question: "Theo Điều 28 UCP 600, số tiền bảo hiểm tối thiểu trên Chứng từ bảo hiểm (nếu L/C không quy định khác) phải bằng bao nhiêu phần trăm giá trị CIF hoặc CIP?",
      options: ["100% giá trị CIF/CIP", "105% giá trị CIF/CIP", "110% giá trị CIF/CIP", "120% giá trị CIF/CIP"],
      correctIndex: 2,
      explanation: "Điều 28f(ii) UCP 600 quy định mức bảo hiểm tối thiểu là 110% giá trị CIF hoặc CIP của hàng hóa."
    },
    {
      id: "c9_q10",
      chapter: 9,
      question: "Theo Điều 28e UCP 600, ngày phát hành chứng từ bảo hiểm hàng hóa phải tuân thủ quy tắc nào so với ngày giao hàng (ngày B/L)?",
      options: ["Phải sau ngày giao hàng ít nhất 3 ngày", "Không được muộn hơn ngày giao hàng (trừ khi trên chứng từ thể hiện bảo hiểm có hiệu lực không muộn hơn ngày giao hàng)", "Chỉ cần trước ngày tàu cập cảng đến", "Không cần ghi ngày phát hành"],
      correctIndex: 1,
      explanation: "Ngày phát hành chứng từ bảo hiểm không được muộn hơn ngày giao hàng nhằm tránh gian lận mua bảo hiểm sau khi tàu đã gặp sự cố."
    },
    {
      id: "c9_q11",
      chapter: 9,
      question: "Sự khác biệt giữa 'Đơn bảo hiểm' (Insurance Policy) và 'Giấy chứng nhận bảo hiểm' (Insurance Certificate) là gì?",
      options: ["Đơn bảo hiểm ghi đầy đủ mọi điều khoản chi tiết của hợp đồng bảo hiểm (dùng cho từng chuyến); Giấy chứng nhận bảo hiểm tóm tắt ngắn gọn (thường cấp theo hợp đồng bảo hiểm bao)", "Giấy chứng nhận bảo hiểm có giá trị cao hơn Đơn bảo hiểm", "Đơn bảo hiểm do người xuất khẩu tự in", "Giấy chứng nhận bảo hiểm không được chấp nhận trong L/C"],
      correctIndex: 0,
      explanation: "Insurance Policy là hợp đồng bảo hiểm đầy đủ điều khoản; Insurance Certificate là bản tóm tắt xác nhận hàng đã được bảo hiểm theo hợp đồng bảo hiểm bao."
    },
    {
      id: "c9_q12",
      chapter: 9,
      question: "Mục đích quan trọng nhất của Giấy chứng nhận xuất xứ hàng hóa (Certificate of Origin - C/O) đối với nhà nhập khẩu là gì?",
      options: ["Thay thế Vận đơn để nhận hàng tại cảng", "Chứng minh nguồn gốc xuất xứ hợp pháp để được hưởng ưu đãi thuế quan nhập khẩu theo các Hiệp định FTA", "Làm căn cứ đòi bồi thường bảo hiểm", "Thay thế hóa đơn thương mại để trả tiền"],
      correctIndex: 1,
      explanation: "C/O ưu đãi giúp nhà nhập khẩu được hưởng mức thuế suất nhập khẩu ưu đãi đặc biệt (thường giảm mạnh hoặc về 0%) theo các FTA."
    },
    {
      id: "c9_q13",
      chapter: 9,
      question: "Loại C/O ưu đãi nào được cấp cho hàng hóa Việt Nam xuất khẩu sang các nước thuộc khối ASEAN để hưởng ưu đãi thuế quan ATIGA?",
      options: ["C/O Form D", "C/O Form E", "C/O Form AK", "C/O Form EUR.1"],
      correctIndex: 0,
      explanation: "C/O Form D dùng cho khối ASEAN; Form E (ASEAN - Trung Quốc); Form AK (ASEAN - Hàn Quốc); Form EUR.1 (EVFTA - Liên minh Châu Âu)."
    },
    {
      id: "c9_q14",
      chapter: 9,
      question: "Thông tin nào sau đây là đặc trưng cốt lõi của Phiếu đóng gói (Packing List) mà Hóa đơn thương mại có thể không thể hiện chi tiết?",
      options: ["Đơn giá và tổng số tiền thanh toán", "Quy cách đóng gói từng kiện, Trọng lượng tịnh (Net Weight), Trọng lượng cả bì (Gross Weight) và Thể tích (CBM)", "Số tài khoản ngân hàng thụ hưởng", "Điều kiện bảo hiểm ICC (A)"],
      correctIndex: 1,
      explanation: "Packing List tập trung mô tả quy cách đóng gói, số lượng kiện, Net Weight, Gross Weight, số khối (Measurement) và số container/seal."
    },
    {
      id: "c9_q15",
      chapter: 9,
      question: "Trên hệ thống khai báo hải quan điện tử VNACCS, khi tờ khai được phân vào 'Luồng Xanh', doanh nghiệp được xử lý như thế nào?",
      options: ["Phải kiểm tra chi tiết hồ sơ giấy và kiểm hóa 100% hàng", "Chỉ kiểm tra chi tiết hồ sơ giấy, miễn kiểm tra thực tế hàng", "Miễn kiểm tra chi tiết hồ sơ giấy và miễn kiểm tra thực tế hàng hóa (thông quan nhanh)", "Bị tạm giữ hàng để điều tra"],
      correctIndex: 2,
      explanation: "Luồng Xanh: miễn kiểm tra hồ sơ và miễn kiểm tra thực tế hàng hóa; Luồng Vàng: kiểm tra hồ sơ; Luồng Đỏ: kiểm cả hồ sơ và kiểm tra thực tế hàng."
    },
    {
      id: "c9_q16",
      chapter: 9,
      question: "Trên hệ thống VNACCS, kết quả phân 'Luồng Đỏ' yêu cầu cơ quan hải quan thực hiện kiểm tra những gì?",
      options: ["Miễn kiểm tra mọi thứ", "Chỉ kiểm tra hồ sơ giấy", "Kiểm tra cả chi tiết hồ sơ VÀ kiểm tra thực tế hàng hóa (kiểm hóa)", "Chỉ kiểm tra hóa đơn thương mại"],
      correctIndex: 2,
      explanation: "Luồng Đỏ có mức độ kiểm soát cao nhất: hải quan kiểm tra chi tiết bộ hồ sơ giấy và mở container kiểm tra thực tế hàng hóa."
    },
    {
      id: "c9_q17",
      chapter: 9,
      question: "Trên Phiếu đóng gói (Packing List), mối quan hệ toán học giữa Trọng lượng cả bì (Gross Weight) và Trọng lượng tịnh (Net Weight) luôn phải thỏa mãn điều kiện nào?",
      options: ["Gross Weight < Net Weight", "Gross Weight ≥ Net Weight (Gross Weight = Net Weight + Trọng lượng bao bì)", "Gross Weight luôn bằng 2 lần Net Weight", "Không có mối liên hệ nào"],
      correctIndex: 1,
      explanation: "Trọng lượng cả bì (Gross Weight) bao gồm trọng lượng hàng (Net Weight) cộng trọng lượng bao bì/pallet nên luôn lớn hơn hoặc bằng Net Weight."
    },
    {
      id: "c9_q18",
      chapter: 9,
      question: "Chứng từ nào sau đây thuộc nhóm 'Chứng từ tài chính' (Financial Documents) trong bộ chứng từ thanh toán quốc tế?",
      options: ["Hóa đơn thương mại (C/I)", "Hối phiếu (Bill of Exchange), Kỳ phiếu, Séc", "Vận đơn đường biển (B/L)", "Giấy chứng nhận xuất xứ (C/O)"],
      correctIndex: 1,
      explanation: "Chứng từ tài chính bao gồm Hối phiếu, Kỳ phiếu, Séc; còn C/I, P/L, B/L, C/O, Bảo hiểm thuộc nhóm Chứng từ thương mại/vận tải/bảo hiểm."
    },
    {
      id: "c9_q19",
      chapter: 9,
      question: "Trong Hợp đồng ngoại thương, điều khoản 'Force Majeure' quy định về vấn đề gì?",
      options: ["Điều khoản về phạt chậm giao hàng", "Điều khoản về Trường hợp bất khả kháng (thiên tai, chiến tranh, dịch bệnh...) giúp miễn trách nhiệm thực hiện hợp đồng", "Điều khoản về đóng gói bao bì", "Điều khoản về bảo hiểm hàng hải"],
      correctIndex: 1,
      explanation: "Force Majeure (Bất khả kháng) liệt kê các sự kiện khách quan không thể lường trước, không thể khắc phục để miễn trách nhiệm vi phạm hợp đồng cho các bên."
    },
    {
      id: "c9_q20",
      chapter: 9,
      question: "Nếu L/C yêu cầu mô tả hàng hóa là '100% Cotton Men T-Shirts' nhưng trên Hóa đơn thương mại người bán chỉ ghi 'Cotton Men T-Shirts', điều gì sẽ xảy ra theo UCP 600?",
      options: ["Ngân hàng bỏ qua vì ý nghĩa tương tự", "Ngân hàng bắt lỗi bất hợp lệ (Discrepancy) vì mô tả hàng trên Hóa đơn thương mại không khớp chính xác với L/C", "Ngân hàng tự viết thêm chữ '100%' vào hóa đơn", "Hải quan tịch thu hàng"],
      correctIndex: 1,
      explanation: "Theo Điều 18c UCP 600, mô tả hàng hóa trên Hóa đơn thương mại phải tương ứng chính xác với mô tả trong L/C (thiếu từ '100%' là bất hợp lệ)."
    },
    {
      id: "c9_q21",
      chapter: 9,
      question: "Đối với các chứng từ khác KHÔNG phải Hóa đơn thương mại (như Vận đơn B/L, Phiếu đóng gói, C/O), theo Điều 14e UCP 600 mô tả hàng hóa có thể ghi như thế nào?",
      options: ["Phải chép lại từng dấu chấm phẩy y hệt L/C", "Có thể ghi bằng thuật ngữ chung chung miễn là không mâu thuẫn với mô tả hàng hóa trong L/C", "Không cần ghi tên hàng hóa", "Được ghi tên một mặt hàng hoàn toàn khác"],
      correctIndex: 1,
      explanation: "Chỉ riêng Hóa đơn thương mại phải khớp sát từng chi tiết mô tả với L/C; các chứng từ khác (B/L, P/L, C/O) có thể dùng mô tả khái quát miễn không mâu thuẫn."
    },
    {
      id: "c9_q22",
      chapter: 9,
      question: "Vận đơn đường biển ghi ô Consignee là 'TO ORDER' (không ghi tên người cụ thể) muốn chuyển nhượng cho ngân hàng hoặc người mua thì ai phải ký hậu ở mặt sau vận đơn?",
      options: ["Hãng tàu", "Người gửi hàng (Shipper / Người xuất khẩu)", "Cơ quan Hải quan", "Công ty bảo hiểm"],
      correctIndex: 1,
      explanation: "Khi ô Consignee trên B/L chỉ ghi 'To Order' (mặc định là theo lệnh của Shipper), chính Shipper phải ký hậu ở mặt sau để chuyển nhượng."
    },
    {
      id: "c9_q23",
      chapter: 9,
      question: "Nếu trên L/C ghi 'Full set (3/3) Original Clean On Board Ocean Bill of Lading', người xuất khẩu chỉ xuất trình 2/3 bản gốc thì bộ chứng từ có hợp lệ không?",
      options: ["Hợp lệ vì 1 bản đã đủ nhận hàng", "Không hợp lệ (Discrepancy) vì phải xuất trình trọn bộ 3/3 bản gốc theo yêu cầu L/C", "Hợp lệ nếu kèm 1 bản photo", "Hợp lệ nếu người mua đồng ý bằng miệng"],
      correctIndex: 1,
      explanation: "Yêu cầu trọn bộ gốc (Full set 3/3) nhằm ngăn chặn rủi ro một bên khác cầm bản gốc còn lại đi lấy hàng tại cảng; thiếu bất kỳ bản gốc nào đều là bất hợp lệ."
    },
    {
      id: "c9_q24",
      chapter: 9,
      question: "Chứng từ nào được cơ quan Hải quan sử dụng làm căn cứ chính xác nhất để xác định trị giá tính thuế nhập khẩu?",
      options: ["Phiếu đóng gói (Packing List)", "Hóa đơn thương mại (Commercial Invoice)", "Giấy chứng nhận kiểm dịch thực vật", "Hối phiếu trả chậm"],
      correctIndex: 1,
      explanation: "Hóa đơn thương mại thể hiện đơn giá, tổng trị giá và điều kiện Incoterms, là cơ sở chính để Hải quan xác định trị giá hải quan tính thuế."
    },
    {
      id: "c9_q25",
      chapter: 9,
      question: "C/O Form EUR.1 được sử dụng cho hàng hóa xuất khẩu giữa Việt Nam và thị trường nào?",
      options: ["Trung Quốc", "Liên minh Châu Âu (EU) theo Hiệp định EVFTA", "Nhật Bản", "Hoa Kỳ"],
      correctIndex: 1,
      explanation: "C/O Form EUR.1 là giấy chứng nhận xuất xứ ưu đãi trong khuôn khổ Hiệp định Thương mại tự do Việt Nam - EU (EVFTA)."
    },
    {
      id: "c9_q26",
      chapter: 9,
      question: "Trong Hợp đồng ngoại thương, điều khoản 'Arbitration' quy định về nội dung gì?",
      options: ["Phương thức thanh toán quốc tế", "Giải quyết tranh chấp thông qua Trọng tài thương mại (ví dụ: VIAC, SIAC, ICC)", "Điều kiện giao hàng Incoterms", "Phí bảo hiểm hàng hóa"],
      correctIndex: 1,
      explanation: "Arbitration là điều khoản Trọng tài, quy định cơ quan trọng tài, địa điểm và luật áp dụng khi hai bên phát sinh tranh chấp không tự thương lượng được."
    },
    {
      id: "c9_q27",
      chapter: 9,
      question: "Một lô hàng có giá trị CIF là 150.000 USD. Theo Điều 28 UCP 600, số tiền bảo hiểm tối thiểu ghi trên Đơn bảo hiểm phải là bao nhiêu?",
      options: ["150.000 USD", "157.500 USD", "165.000 USD", "180.000 USD"],
      correctIndex: 2,
      explanation: "Số tiền bảo hiểm tối thiểu = 110% × 150.000 USD = 165.000 USD."
    },
    {
      id: "c9_q28",
      chapter: 9,
      question: "Giấy chứng nhận số lượng và chất lượng (Certificate of Quantity and Quality) do tổ chức giám định độc lập (như SGS, Vinacontrol) cấp có tác dụng quan trọng nhất là gì?",
      options: ["Khách quan xác nhận chất lượng, số lượng hàng trước khi giao, bảo vệ nhà nhập khẩu trước rủi ro gian lận hàng hóa trong L/C", "Thay thế tờ khai hải quan", "Thay thế vận đơn đường biển", "Giúp miễn thuế nhập khẩu 100%"],
      correctIndex: 0,
      explanation: "Chứng thư giám định độc lập giúp kiểm chứng chất lượng thực tế của hàng hóa trước khi xếp lên tàu, giảm thiểu rủi ro lớn nhất của nhà nhập khẩu trong L/C."
    },
    {
      id: "c9_q29",
      chapter: 9,
      question: "Trong bộ chứng từ thanh toán L/C, nguyên tắc 'Tính đồng nhất dữ liệu' theo Điều 14d UCP 600 có nghĩa là gì?",
      options: ["Tất cả các chứng từ phải giống hệt nhau từng chữ một", "Dữ liệu trên một chứng từ không nhất thiết phải giống hệt nhưng KHÔNG ĐƯỢC MÂU THUẪN với dữ liệu trên chính chứng từ đó, các chứng từ khác hoặc L/C", "Chỉ cần Hóa đơn đúng là đủ, các chứng từ khác sai cũng được", "Trọng lượng trên B/L và Packing List được phép khác nhau 20%"],
      correctIndex: 1,
      explanation: "Điều 14d UCP 600 quy định nguyên tắc không mâu thuẫn dữ liệu (non-conflicting data) xuyên suốt toàn bộ bộ chứng từ xuất trình."
    },
    {
      id: "c9_q30",
      chapter: 9,
      question: "Vận đơn đường biển ghi ô Consignee là tên cụ thể của một công ty (ví dụ: 'ABC IMPORT CO., LTD') và không có chữ 'To Order' thuộc loại vận đơn nào?",
      options: ["Vận đơn vô danh (Bearer B/L)", "Vận đơn theo lệnh (Order B/L)", "Vận đơn đích danh (Straight B/L — không chuyển nhượng được)", "Vận đơn đa phương thức"],
      correctIndex: 2,
      explanation: "Straight B/L (Vận đơn đích danh) chỉ giao hàng cho đúng người có tên trên ô Consignee và không thể chuyển nhượng cho bên thứ ba."
    },
    {
      id: "c9_q31",
      chapter: 9,
      question: "Giấy chứng nhận xuất xứ (C/O) Form E dùng cho thị trường nào?",
      options: ["ASEAN - Hàn Quốc", "ASEAN - Trung Quốc", "ASEAN - Nhật Bản", "Việt Nam - EU"],
      correctIndex: 1,
      explanation: "C/O Form E cấp cho hàng hóa xuất nhập khẩu trong khuôn khổ Hiệp định Thương mại hàng hóa ASEAN - Trung Quốc (ACFTA) để hưởng ưu đãi thuế quan."
    },
    {
      id: "c9_q32",
      chapter: 9,
      question: "Luồng Vàng trong thủ tục hải quan nghĩa là gì?",
      options: ["Miễn kiểm tra hồ sơ và hàng hóa", "Kiểm tra chi tiết hồ sơ, miễn kiểm tra thực tế hàng hóa", "Kiểm tra toàn bộ hàng hóa", "Hàng bị cấm xuất nhập khẩu"],
      correctIndex: 1,
      explanation: "Trên hệ thống VNACCS, Luồng Vàng yêu cầu cơ quan hải quan kiểm tra chi tiết hồ sơ chứng từ nhưng miễn kiểm tra thực tế hàng hóa."
    },
    {
      id: "c9_q33",
      chapter: 9,
      question: "Giấy chứng nhận hun trùng (Fumigation Certificate) thường bắt buộc đối với loại hàng/bao bì nào?",
      options: ["Hàng điện tử", "Bao bì bằng gỗ (pallet gỗ) để chống mối mọt", "Hàng chất lỏng", "Hàng sắt thép"],
      correctIndex: 1,
      explanation: "Chứng thư hun trùng xác nhận hàng hóa nông sản hoặc bao bì/pallet gỗ đã được xử lý khử trùng, diệt côn trùng và mối mọt theo tiêu chuẩn quốc tế (ISPM 15)."
    },
    {
      id: "c9_q34",
      chapter: 9,
      question: "Master Bill of Lading (MBL) do ai phát hành?",
      options: ["Người giao nhận (Forwarder)", "Hãng tàu (Shipping Line)", "Người gửi hàng", "Hải quan"],
      correctIndex: 1,
      explanation: "Vận đơn chủ đường biển (Master B/L - MBL) do chính Hãng tàu (Shipping Line) phát hành; còn House B/L (HBL) do công ty giao nhận (Forwarder) phát hành."
    },
    {
      id: "c9_q35",
      chapter: 9,
      question: "Chứng từ nào xác nhận lô hàng đã được mua bảo hiểm?",
      options: ["Hóa đơn", "Vận đơn", "Đơn bảo hiểm (Insurance Policy) hoặc Giấy chứng nhận bảo hiểm (Insurance Certificate)", "Phiếu đóng gói"],
      correctIndex: 2,
      explanation: "Đơn bảo hiểm (Insurance Policy) và Giấy chứng nhận bảo hiểm (Insurance Certificate) là hai chứng từ bảo hiểm chính thức xác nhận lô hàng đã được bảo hiểm."
    },
    {
      id: "c9_q36",
      chapter: 9,
      question: "Bộ chứng từ thanh toán quốc tế thường bao gồm những gì?",
      options: ["Hối phiếu, Hóa đơn, Vận đơn, Bảo hiểm, C/O, Phiếu đóng gói...", "Chỉ có Hóa đơn", "Hợp đồng và Email", "Giấy phép kinh doanh"],
      correctIndex: 0,
      explanation: "Bộ chứng từ TTQT gồm chứng từ tài chính (Hối phiếu) và chứng từ thương mại/vận tải/bảo hiểm/xuất xứ (Hóa đơn thương mại, Vận đơn, Bảo hiểm đơn, C/O, Phiếu đóng gói...)."
    },
    {
      id: "c9_q37",
      chapter: 9,
      question: "Giấy chứng nhận kiểm dịch thực vật (Phytosanitary Certificate) do cơ quan nào cấp?",
      options: ["Cơ quan thú y", "Cơ quan kiểm dịch thực vật", "Phòng thương mại", "Hải quan"],
      correctIndex: 1,
      explanation: "Giấy chứng nhận kiểm dịch thực vật do Cơ quan kiểm dịch thực vật có thẩm quyền cấp, xác nhận hàng nông sản/thực vật không mang mầm bệnh hay sâu hại."
    },
    {
      id: "c9_q38",
      chapter: 9,
      question: "Tờ khai hải quan có các luồng nào?",
      options: ["Xanh, Đỏ, Tím", "Xanh, Vàng, Đỏ", "Trắng, Đen, Vàng", "Cam, Xanh, Đỏ"],
      correctIndex: 1,
      explanation: "Hệ thống thông quan tự động VNACCS/VCIS phân luồng tờ khai hải quan thành 3 mức độ: Luồng Xanh, Luồng Vàng và Luồng Đỏ."
    },
    {
      id: "c9_q39",
      chapter: 9,
      question: "Hóa đơn lãnh sự (Consular Invoice) nhằm mục đích gì?",
      options: ["Xác nhận chất lượng", "Chống bán phá giá, kiểm soát giá trị tính thuế của nước nhập khẩu", "Chứng nhận vệ sinh", "Cho phép tàu cập cảng"],
      correctIndex: 1,
      explanation: "Hóa đơn lãnh sự có xác nhận của Lãnh sự quán nước nhập khẩu tại nước xuất khẩu, nhằm kiểm soát giá khai báo, chống gian lận thuế và chống bán phá giá."
    }
  ],
  essays: [
    {
      id: "c9_e1",
      chapter: 9,
      type: "theory",
      question: "Trình bày khái niệm, 3 chức năng pháp lý và cách phân loại chính của Vận đơn đường biển (Bill of Lading - B/L).",
      keywords: ["biên lai nhận hàng", "hợp đồng vận tải", "chứng từ sở hữu", "Clean B/L", "Shipped on board", "Order B/L"],
      sampleAnswer: "1. Khái niệm: Vận đơn đường biển (B/L) là chứng từ chuyên chở hàng hóa bằng đường biển do người vận tải (hãng tàu) ký phát cho người gửi hàng.\n2. 3 Chức năng cốt lõi:\n- Biên lai nhận hàng (Receipt for Goods) của hãng tàu.\n- Bằng chứng của hợp đồng vận tải đường biển (Evidence of Contract).\n- Chứng từ sở hữu hàng hóa (Document of Title), dùng để định đoạt, chuyển nhượng và nhận hàng tại cảng đến.\n3. Phân loại chính:\n- Theo phê chú: Vận đơn hoàn hảo (Clean B/L) và Không hoàn hảo (Unclean B/L).\n- Theo tình trạng xếp hàng: Đã xếp hàng lên tàu (Shipped on board B/L) và Nhận hàng để xếp (Received for shipment B/L).\n- Theo quyền nhận hàng/chuyển nhượng: Đích danh (Straight B/L), Theo lệnh (Order B/L - phổ biến nhất), Vô danh (Bearer B/L)."
    },
    {
      id: "c9_e2",
      chapter: 9,
      type: "analysis",
      question: "So sánh Vận đơn đường biển (B/L) và Vận đơn hàng không (AWB). Tại sao trong thanh toán L/C, ngân hàng thường yêu cầu Vận đơn đường biển phải là 'Full set Original Clean On Board B/L made out to order'?",
      keywords: ["chứng từ sở hữu", "không chuyển nhượng", "MAWB", "HAWB", "Full set", "Clean", "On Board", "To Order"],
      sampleAnswer: "1. So sánh B/L và AWB:\n- B/L là chứng từ sở hữu hàng hóa và có thể chuyển nhượng (Order/Bearer B/L); còn AWB KHÔNG phải là chứng từ sở hữu hàng hóa và KHÔNG chuyển nhượng được.\n- AWB phân thành MAWB (hãng hàng không cấp) và HAWB (Forwarder cấp).\n\n2. Lý do L/C yêu cầu 'Full set Original Clean On Board B/L made out to order':\n- Full set Original (trọn bộ 3/3 bản gốc): Tránh việc bên khác cầm bản gốc còn lại đi lấy hàng.\n- Clean (Hoàn hảo): Đảm bảo hàng hóa và bao bì giao lên tàu trong tình trạng tốt, không hư hỏng.\n- On Board (Đã xếp lên tàu): Chứng minh hàng thực sự đã được bốc lên tàu chạy chứ không chỉ nằm ở kho bãi.\n- To Order (Theo lệnh): Cho phép ngân hàng kiểm soát quyền sở hữu hàng hóa làm tài sản bảo đảm và dễ dàng chuyển nhượng cho người mua khi người mua thanh toán."
    },
    {
      id: "c9_e3",
      chapter: 9,
      type: "theory",
      question: "Trình bày khái niệm, chức năng, phân loại Hóa đơn thương mại (Commercial Invoice) và các quy chuẩn kiểm tra Hóa đơn theo Điều 18 UCP 600.",
      keywords: ["đòi tiền", "không phải chứng từ sở hữu", "Điều 18 UCP 600", "mô tả hàng hóa", "đồng tiền", "không bắt buộc ký tên"],
      sampleAnswer: "1. Khái niệm & Chức năng: Hóa đơn thương mại (C/I) là chứng từ đòi tiền do người bán lập, dùng để thanh toán, khai hải quan tính thuế, tính bảo hiểm và hạch toán kế toán. Lưu ý: C/I không phải chứng từ sở hữu hàng hóa.\n2. Phân loại: Hóa đơn chiếu lệ (Pro Forma - báo giá, không dùng thanh toán), Hóa đơn tạm thời (Provisional), Hóa đơn chính thức (Final).\n3. Quy chuẩn kiểm tra theo Điều 18 UCP 600:\n- Phải thể hiện được phát hành bởi Người hưởng lợi (Beneficiary) và lập cho Người xin mở L/C (Applicant).\n- Mô tả hàng hóa phải khớp chính xác với mô tả trong L/C.\n- Ghi cùng loại tiền tệ với L/C và tổng số tiền không vượt quá giới hạn L/C.\n- Không bắt buộc phải có chữ ký trừ khi L/C quy định rõ."
    },
    {
      id: "c9_e4",
      chapter: 9,
      type: "theory",
      question: "Trình bày những hiểu biết về Chứng từ bảo hiểm hàng hóa (phân biệt Đơn bảo hiểm và Giấy chứng nhận bảo hiểm) và các lưu ý bắt buộc theo Điều 28 UCP 600.",
      keywords: ["Đơn bảo hiểm", "Giấy chứng nhận bảo hiểm", "110%", "CIF", "CIP", "ngày giao hàng", "Điều 28 UCP 600"],
      sampleAnswer: "1. Phân biệt 2 loại chứng từ bảo hiểm:\n- Đơn bảo hiểm (Insurance Policy): Là hợp đồng bảo hiểm đầy đủ, thể hiện chi tiết mọi điều kiện, điều khoản bảo hiểm cho một lô hàng cụ thể.\n- Giấy chứng nhận bảo hiểm (Insurance Certificate): Là văn bản tóm tắt xác nhận lô hàng đã được bảo hiểm (thường phát hành theo hợp đồng bảo hiểm bao).\n\n2. Lưu ý bắt buộc theo Điều 28 UCP 600:\n- Số tiền bảo hiểm tối thiểu phải bằng 110% giá trị CIF hoặc CIP của lô hàng.\n- Đồng tiền bảo hiểm phải cùng loại tiền với L/C.\n- Ngày phát hành chứng từ bảo hiểm KHÔNG được muộn hơn ngày giao hàng (trừ khi ghi rõ bảo hiểm có hiệu lực từ ngày giao hàng trở về trước).\n- Phải được ký và đóng dấu bởi công ty bảo hiểm hoặc đại lý/người bảo hiểm được ủy quyền."
    },
    {
      id: "c9_e5",
      chapter: 9,
      type: "theory",
      question: "Trình bày khái niệm, mục đích của Giấy chứng nhận xuất xứ (C/O), Phiếu đóng gói (Packing List) và Tờ khai hải quan (kèm cơ chế phân luồng VNACCS).",
      keywords: ["C/O", "ưu đãi thuế quan", "Packing List", "Net Weight", "Gross Weight", "VNACCS", "Luồng Xanh", "Luồng Vàng", "Luồng Đỏ"],
      sampleAnswer: "1. Giấy chứng nhận xuất xứ (C/O): Do cơ quan có thẩm quyền nước XK cấp xác nhận nguồn gốc hàng hóa, giúp nhà NK hưởng ưu đãi thuế quan theo các FTA (Form D, Form E, Form AK, EUR.1...).\n2. Phiếu đóng gói (Packing List): Do người bán lập, thể hiện chi tiết quy cách đóng gói, số kiện, Trọng lượng tịnh (Net Weight), Trọng lượng cả bì (Gross Weight), số khối (CBM) phục vụ xếp dỡ và kiểm hóa.\n3. Tờ khai hải quan (VNACCS): Văn bản kê khai thông tin lô hàng XNK với cơ quan hải quan qua hệ thống điện tử VNACCS với 3 luồng:\n- Luồng Xanh: Miễn kiểm tra hồ sơ giấy và miễn kiểm tra thực tế hàng.\n- Luồng Vàng: Kiểm tra chi tiết hồ sơ giấy, miễn kiểm tra thực tế hàng.\n- Luồng Đỏ: Kiểm tra cả hồ sơ giấy và kiểm tra thực tế hàng hóa."
    },
    {
      id: "c9_e6",
      chapter: 9,
      type: "theory",
      question: "Trình bày khái niệm Hợp đồng ngoại thương (Sales Contract) và liệt kê các điều khoản quan trọng không thể thiếu trong một hợp đồng mua bán hàng hóa quốc tế.",
      keywords: ["Hợp đồng ngoại thương", "Tên hàng", "Chất lượng", "Số lượng", "Giá cả", "Giao hàng", "Thanh toán", "Bất khả kháng", "Trọng tài"],
      sampleAnswer: "1. Khái niệm: Hợp đồng ngoại thương là sự thỏa thuận mua bán hàng hóa giữa các bên có trụ sở thương mại đặt tại các quốc gia khác nhau.\n2. Các điều khoản cốt lõi:\n- Tên hàng (Commodity) & Quy cách\n- Chất lượng (Quality) & Giám định\n- Số lượng (Quantity) & Dung sai\n- Giá cả (Price) gắn với điều kiện Incoterms 2020\n- Giao hàng (Shipment): thời hạn, cảng đi/đến, cho phép giao từng phần/chuyển tải hay không\n- Thanh toán (Payment): đồng tiền, phương thức (L/C, T/T, D/P...), bộ chứng từ\n- Đóng gói & Ký mã hiệu (Packing & Marking)\n- Bảo hiểm (Insurance)\n- Trường hợp bất khả kháng (Force Majeure), Khiếu nại (Claim) và Trọng tài (Arbitration)."
    },
    {
      id: "c9_e7",
      chapter: 9,
      type: "analysis",
      question: "Phân tích tầm quan trọng của nguyên tắc 'Tính đồng nhất dữ liệu' giữa các chứng từ (Hóa đơn, Vận đơn, Phiếu đóng gói, C/O, Chứng từ bảo hiểm) khi xuất trình thanh toán theo L/C (UCP 600 & ISBP 745/821).",
      keywords: ["Điều 14d UCP 600", "không mâu thuẫn", "bất hợp lệ", "từ chối thanh toán", "trọng lượng", "mô tả hàng hóa"],
      sampleAnswer: "1. Nguyên tắc theo Điều 14d UCP 600: Dữ liệu trên một chứng từ không nhất thiết phải giống hệt từng chữ nhưng tuyệt đối KHÔNG ĐƯỢC MÂU THUẪN với dữ liệu trên chính chứng từ đó, với bất kỳ chứng từ nào khác trong bộ chứng từ hoặc với L/C.\n2. Ví dụ lỗi mâu thuẫn thường gặp:\n- Trọng lượng tịnh/cả bì trên Packing List khác với trên B/L hoặc C/O.\n- Số container/seal trên B/L không khớp với Packing List.\n- Mô tả hàng hóa trên C/I thiếu thông số kỹ thuật so với L/C.\n- Ngày phát hành chứng từ bảo hiểm muộn hơn ngày B/L.\n3. Hệ quả: Dù hàng hóa thực tế giao rất tốt, chỉ một mâu thuẫn nhỏ về số liệu cũng bị NHPH bắt lỗi bất hợp lệ (Discrepancy), dẫn đến bị từ chối thanh toán hoặc mất phí sửa chứng từ và chậm dòng tiền."
    },
    {
      id: "c9_e8",
      chapter: 9,
      type: "analysis",
      question: "Tại sao trong giao dịch L/C, doanh nghiệp xuất khẩu nên kiểm tra kỹ C/O và Hóa đơn thương mại trước khi gửi ngân hàng? Phân tích rủi ro khi bị phân Luồng Đỏ trong khai báo hải quan.",
      keywords: ["ưu đãi thuế quan", "mô tả hàng", "Luồng Đỏ", "kiểm hóa", "chi phí lưu bãi", "chậm tiến độ"],
      sampleAnswer: "1. Kiểm tra C/O và Hóa đơn thương mại: Hóa đơn là căn cứ đòi tiền (sai lệch mô tả/đồng tiền/số tiền sẽ bị NH từ chối thanh toán ngay); C/O sai thông tin (mã HS, tiêu chí xuất xứ, số hóa đơn) khiến nhà nhập khẩu không được hưởng thuế suất ưu đãi FTA và phát sinh khiếu nại đòi bồi thường thuế.\n2. Rủi ro khi bị phân Luồng Đỏ trên VNACCS:\n- Hải quan phải kiểm tra toàn bộ hồ sơ giấy và mở container kiểm hóa thực tế → kéo dài thời gian thông quan.\n- Phát sinh chi phí nâng hạ container, chi phí kiểm hóa, phí lưu bãi (Demurrage/Detention) và nguy cơ trễ tàu (rớt tàu) đối với hàng xuất khẩu.\n- Doanh nghiệp cần tuân thủ tốt pháp luật hải quan, khai báo chính xác mã HS và chứng từ để duy trì lịch sử tuân thủ tốt (tăng tỷ lệ Luồng Xanh)."
    },
    {
      id: "c9_e9",
      chapter: 9,
      type: "calculation",
      question: "Một lô hàng gạo Jasmine xuất khẩu theo điều kiện CIF Tokyo Port (Incoterms 2020) được thanh toán bằng L/C có các thông tin:\n- Số lượng: 2.000 bao PP (mỗi bao nặng tịnh 50 kg, vỏ bao nặng 0,5 kg/bao).\n- Đơn giá CIF: 620 USD/tấn (tính theo trọng lượng tịnh).\n- L/C yêu cầu mua bảo hiểm theo quy định mặc định của UCP 600 (tối thiểu 110% giá trị CIF).\nHãy tính các chỉ tiêu chính xác cần điền lên Hóa đơn thương mại (C/I), Phiếu đóng gói (P/L) và Đơn bảo hiểm (Insurance Policy):\na) Trọng lượng tịnh (Net Weight) và Trọng lượng cả bì (Gross Weight) bằng kg và tấn.\nb) Tổng trị giá Hóa đơn thương mại (Total Amount).\nc) Số tiền bảo hiểm tối thiểu (Insured Amount) cần ghi trên Đơn bảo hiểm.",
      keywords: ["100.000", "101.000", "62.000", "68.200", "110%"],
      sampleAnswer: "Tính toán các chỉ tiêu đồng nhất trên bộ chứng từ:\na) Trên Phiếu đóng gói (Packing List):\n- Trọng lượng tịnh (Net Weight) = 2.000 bao × 50 kg = 100.000 kg = 100 tấn (100 MT).\n- Trọng lượng bao bì = 2.000 bao × 0,5 kg = 1.000 kg = 1 tấn.\n- Trọng lượng cả bì (Gross Weight) = 100.000 + 1.000 = 101.000 kg = 101 tấn (101 MT).\n\nb) Trên Hóa đơn thương mại (Commercial Invoice):\n- Tổng trị giá CIF = 100 MT × 620 USD/MT = 62.000,00 USD.\n\nc) Trên Đơn bảo hiểm (Insurance Policy - Điều 28 UCP 600):\n- Số tiền bảo hiểm tối thiểu = 110% × 62.000 = 68.200,00 USD."
    },
    {
      id: "c9_e10",
      chapter: 9,
      type: "calculation",
      question: "Kiểm tra một bộ chứng từ xuất trình theo L/C (giá trị L/C: USD 90,000.00, điều kiện CIF Hamburg, ngày giao hàng muộn nhất: 20/10/2026, hết hạn L/C: 05/11/2026) có các dữ liệu sau:\n1. Hóa đơn thương mại: Trị giá USD 90,000.00, không có chữ ký người bán.\n2. Vận đơn đường biển: Ghi 'Shipped on board 18/10/2026', Gross Weight: 22.500 kg.\n3. Phiếu đóng gói: Net Weight: 22.000 kg, Gross Weight: 23.000 kg.\n4. Đơn bảo hiểm: Phát hành ngày 21/10/2026 (không có ghi chú hiệu lực hồi tố), Số tiền bảo hiểm: USD 95,000.00.\nHãy chỉ ra từng điểm HỢP LỆ và BẤT HỢP LỆ (kèm giải thích căn cứ UCP 600).",
      keywords: ["không bắt buộc ký", "hợp lệ", "mâu thuẫn trọng lượng", "muộn hơn ngày giao hàng", "99.000", "110%"],
      sampleAnswer: "Đánh giá chi tiết từng chứng từ theo UCP 600:\n1. Hóa đơn thương mại không có chữ ký: HỢP LỆ (theo Điều 18 UCP 600, C/I không bắt buộc có chữ ký trừ khi L/C yêu cầu).\n2. Ngày giao hàng trên B/L (18/10/2026 ≤ 20/10/2026): HỢP LỆ.\n3. Mâu thuẫn Gross Weight giữa B/L (22.500 kg) và Packing List (23.000 kg): BẤT HỢP LỆ — vi phạm Điều 14d UCP 600 (dữ liệu giữa các chứng từ mâu thuẫn nhau).\n4. Ngày phát hành Đơn bảo hiểm (21/10/2026 > ngày B/L 18/10/2026 và không ghi hiệu lực hồi tố): BẤT HỢP LỆ — vi phạm Điều 28e UCP 600.\n5. Số tiền bảo hiểm (USD 95,000.00): BẤT HỢP LỆ — theo Điều 28f UCP 600, bảo hiểm tối thiểu phải bằng 110% × 90.000 = USD 99,000.00 (thiếu 4.000 USD)."
    }
  ]
};
