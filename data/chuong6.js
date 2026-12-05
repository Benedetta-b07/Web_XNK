window.XNK_DATA = window.XNK_DATA || {};
window.XNK_DATA.chuong6 = {
  id: 6,
  title: "Chương 6: Phương tiện Thanh toán Quốc tế",
  summary: {
    overview: `
      <h3>1. Hối phiếu thương mại (Bill of Exchange - B/E / Draft)</h3>
      <ul>
        <li><strong>Nguồn luật:</strong> ULB 1930 (Công ước Geneve 1930 - Civil Law), BEA 1882 (Anh - Common Law), Luật Các công cụ chuyển nhượng Việt Nam 2005.</li>
        <li><strong>Khái niệm:</strong> Là một <strong>mệnh lệnh trả tiền vô điều kiện</strong> do Người ký phát (Drawer - Người bán) lập ra, yêu cầu Người bị ký phát (Drawee - Người mua hoặc Ngân hàng) trả một số tiền xác định cho Người thụ hưởng (Payee) tại một thời điểm xác định.</li>
        <li><strong>3 Đặc tính pháp lý:</strong> (1) <em>Tính trừu tượng</em> (độc lập với hợp đồng gốc); (2) <em>Tính bắt buộc trả tiền</em> (vô điều kiện khi đã chấp nhận); (3) <em>Tính lưu thông</em> (chuyển nhượng bằng ký hậu/trao tay).</li>
        <li><strong>9 Nội dung bắt buộc khi lập Hối phiếu:</strong>
          <ol>
            <li>Tiêu đề: <code>BILL OF EXCHANGE</code></li>
            <li>Số hiệu hối phiếu (<code>No:</code> — thường trùng số hóa đơn)</li>
            <li>Địa điểm &amp; Ngày ký phát (không trước ngày L/C, B/L, Invoice; không sau ngày hết hạn L/C)</li>
            <li>Số tiền bằng số (<code>For: USD 150,000.00</code>)</li>
            <li>Thời hạn thanh toán (<code>At sight</code> / <code>At 60 days after sight</code> / <code>At 90 days after B/L date</code>)</li>
            <li>Người thụ hưởng (<code>Pay to the order of...</code> — có thể là <code>ourselves</code> hoặc Ngân hàng phục vụ XK)</li>
            <li>Số tiền bằng chữ (<code>SAY: ... ONLY</code> — khớp 100% với số tiền bằng số)</li>
            <li><strong>Người bị ký phát (<code>To:</code> Drawee)</strong> — <em>Nhờ thu (D/P, D/A): Người mua; L/C: BẮT BUỘC LÀ NGÂN HÀNG (Điều 6c UCP 600 cấm ký phát đòi tiền Applicant)</em></li>
            <li>Tên, địa chỉ và chữ ký Người ký phát (Drawer - Người xuất khẩu).</li>
          </ol>
        </li>
        <li><strong>5 Nghiệp vụ liên quan đến Hối phiếu:</strong>
          <ul>
            <li><strong>Chấp nhận (Acceptance):</strong> Cam kết trả tiền của Drawee đối với hối phiếu kỳ hạn (ghi chữ "ACCEPTED", ngày, ký tên trên mặt trước).</li>
            <li><strong>Ký hậu (Endorsement):</strong> Chuyển nhượng hối phiếu ở mặt sau (Ký hậu để trắng, Theo lệnh, Hạn chế, Miễn truy đòi - Without Recourse).</li>
            <li><strong>Bảo lãnh (Aval):</strong> Bên thứ ba (thường là ngân hàng) cam kết trả thay nếu Drawee không trả tiền.</li>
            <li><strong>Chiết khấu (Discount):</strong> Ngân hàng mua lại hối phiếu chưa đến hạn: <code>D = (F × r × n) / 360</code>; Số tiền thực nhận <code>P = F - D - Phí</code>.</li>
            <li><strong>Kháng nghị (Protest):</strong> Thủ tục pháp lý khi hối phiếu bị từ chối chấp nhận/thanh toán để giữ quyền truy đòi.</li>
          </ul>
        </li>
      </ul>

      <h3>2. Kỳ phiếu / Lệnh phiếu (Promissory Note)</h3>
      <ul>
        <li>Là văn bản <strong>cam kết (hứa) trả tiền vô điều kiện</strong> do chính <em>Người nợ (Người mua - Maker)</em> lập ra.</li>
        <li><strong>Khác biệt với Hối phiếu:</strong> Kỳ phiếu do con nợ lập nên <strong>không có nghiệp vụ Chấp nhận (Acceptance)</strong> và chỉ lập thành 1 bản gốc duy nhất (Hối phiếu thường lập 2 bản gốc).</li>
      </ul>

      <h3>3. Séc (Cheque) &amp; Thẻ thanh toán</h3>
      <ul>
        <li><strong>Séc:</strong> Mệnh lệnh trả tiền vô điều kiện của chủ tài khoản yêu cầu ngân hàng trích tiền từ tài khoản của mình để trả. Điều kiện lập: phải có tiền trên tài khoản (hoặc hạn mức thấu chi).</li>
        <li><strong>Thời hạn xuất trình Séc (Công ước Geneve 1931):</strong> <strong>8 ngày</strong> (trong nước), <strong>20 ngày</strong> (cùng châu lục), <strong>70 ngày</strong> (khác châu lục). Phân loại: Séc tiền mặt, Séc chuyển khoản, Séc gạch chéo (chỉ chuyển khoản), Séc bảo chi/xác nhận, Séc du lịch.</li>
        <li><strong>Thẻ thanh toán:</strong> Thẻ tín dụng (Credit Card - chi tiêu trước, trả sau), Thẻ ghi nợ (Debit Card - chi tiêu trên số dư có sẵn), Thẻ ATM.</li>
      </ul>
    `,
    keyNotes: [
      "LỖI DỄ SAI NHẤT KHI LẬP HỐI PHIẾU: Trong phương thức L/C, Người bị ký phát (Drawee - mục To:) BẮT BUỘC phải là NGÂN HÀNG (Issuing Bank/Nominated Bank), tuyệt đối KHÔNG ghi tên Người nhập khẩu (Điều 6c UCP 600). Trong Nhờ thu (D/P, D/A) thì Drawee mới là Người nhập khẩu.",
      "Hối phiếu là MỆNH LỆNH đòi tiền (do chủ nợ/người bán lập, có chấp nhận); Kỳ phiếu là CAM KẾT/HỨA trả tiền (do con nợ/người mua lập, KHÔNG có nghiệp vụ chấp nhận).",
      "Nếu số tiền bằng số và bằng chữ trên hối phiếu khác nhau: Theo ULB 1930 ưu tiên số tiền bằng chữ, NHƯNG theo UCP 600/ISBP trong thanh toán L/C sẽ bị từ chối ngay vì là lỗi bất hợp lệ (Discrepancy).",
      "Thời hạn hiệu lực xuất trình Séc theo Công ước Geneve 1931: 8 ngày (trong nước) — 20 ngày (cùng châu lục) — 70 ngày (khác châu lục).",
      "Công thức chiết khấu hối phiếu: Tiền lãi chiết khấu D = (F × r × n) / 360; Số tiền thực nhận P = F - D - Phí dịch vụ."
    ]
  },
  mcqs: [
    {
      id: "c6_q1",
      chapter: 6,
      question: "Bản chất pháp lý cốt lõi của Hối phiếu thương mại (Bill of Exchange) là gì?",
      options: ["Một lời hứa trả tiền của người mua", "Một mệnh lệnh trả tiền vô điều kiện của người ký phát đòi tiền người bị ký phát", "Một hợp đồng vận chuyển hàng hóa đường biển", "Một giấy chứng nhận xuất xứ hàng hóa"],
      correctIndex: 1,
      explanation: "Hối phiếu là mệnh lệnh đòi tiền vô điều kiện do người ký phát (chủ nợ/người bán) lập ra yêu cầu người bị ký phát trả tiền."
    },
    {
      id: "c6_q2",
      chapter: 6,
      question: "Ba đặc tính pháp lý quan trọng nhất của Hối phiếu là gì?",
      options: ["Tính trừu tượng, Tính bắt buộc trả tiền và Tính lưu thông", "Tính có điều kiện, Tính không thể chuyển nhượng và Tính phụ thuộc hợp đồng", "Tính vô danh, Tính miễn thuế và Tính vĩnh viễn", "Tính hữu hình, Tính bảo hiểm và Tính sở hữu hàng hóa"],
      correctIndex: 0,
      explanation: "Hối phiếu có 3 đặc tính cốt lõi: Tính trừu tượng (độc lập hợp đồng gốc), Tính bắt buộc trả tiền (vô điều kiện) và Tính lưu thông (chuyển nhượng được)."
    },
    {
      id: "c6_q3",
      chapter: 6,
      question: "Trong phương thức thanh toán Tín dụng chứng từ (L/C), theo Điều 6c UCP 600, Người bị ký phát (Drawee - mục 'To:') trên Hối phiếu bắt buộc phải là ai?",
      options: ["Người nhập khẩu (Applicant)", "Ngân hàng phát hành (Issuing Bank) hoặc Ngân hàng được chỉ định", "Người xuất khẩu (Beneficiary)", "Hãng tàu vận chuyển"],
      correctIndex: 1,
      explanation: "Điều 6c UCP 600 quy định L/C không được phát hành có giá trị thanh toán bằng hối phiếu ký phát đòi tiền người yêu cầu mở L/C (Applicant); Drawee bắt buộc là Ngân hàng."
    },
    {
      id: "c6_q4",
      chapter: 6,
      question: "Trong phương thức thanh toán Nhờ thu kèm chứng từ (D/P, D/A), Người bị ký phát (Drawee) trên Hối phiếu là ai?",
      options: ["Ngân hàng phát hành L/C", "Người nhập khẩu (Người mua)", "Người xuất khẩu (Người bán)", "Ngân hàng chuyển chứng từ"],
      correctIndex: 1,
      explanation: "Trong nhờ thu, ngân hàng không cam kết trả tiền mà chỉ thu hộ, nên Drawee đòi tiền chính là Người nhập khẩu."
    },
    {
      id: "c6_q5",
      chapter: 6,
      question: "Điểm khác biệt cơ bản giữa Hối phiếu (Bill of Exchange) và Kỳ phiếu/Lệnh phiếu (Promissory Note) là gì?",
      options: ["Hối phiếu do chủ nợ (người bán) lập ra lệnh đòi tiền; Kỳ phiếu do con nợ (người mua) lập cam kết trả tiền", "Kỳ phiếu do ngân hàng lập; Hối phiếu do hải quan lập", "Hối phiếu không có tính lưu thông; Kỳ phiếu có tính lưu thông", "Hối phiếu không có nghiệp vụ chấp nhận; Kỳ phiếu có nghiệp vụ chấp nhận"],
      correctIndex: 0,
      explanation: "Hối phiếu do chủ nợ lập (có thể cần chấp nhận); Kỳ phiếu do chính người nợ lập cam kết trả nên không có nghiệp vụ chấp nhận."
    },
    {
      id: "c6_q6",
      chapter: 6,
      question: "Tại sao Kỳ phiếu (Promissory Note) KHÔNG có nghiệp vụ 'Chấp nhận' (Acceptance)?",
      options: ["Vì Kỳ phiếu chỉ dùng trả ngay", "Vì người lập Kỳ phiếu chính là người có nghĩa vụ trả tiền và đã tự cam kết trả tiền ngay khi ký phát", "Vì luật cấm ký lên Kỳ phiếu", "Vì Kỳ phiếu không có giá trị pháp lý"],
      correctIndex: 1,
      explanation: "Người phát hành Kỳ phiếu (Maker) chính là con nợ cam kết trả tiền ngay từ đầu nên không cần bước chấp nhận như Hối phiếu."
    },
    {
      id: "c6_q7",
      chapter: 6,
      question: "Nghiệp vụ 'Chấp nhận hối phiếu' (Acceptance) thường áp dụng cho loại hối phiếu nào và được thực hiện ở đâu trên tờ hối phiếu?",
      options: ["Áp dụng cho hối phiếu trả ngay, ký ở mặt sau", "Áp dụng cho hối phiếu có kỳ hạn, ghi chữ 'ACCEPTED' và ký tên ở mặt trước tờ hối phiếu", "Áp dụng cho séc du lịch", "Áp dụng cho hóa đơn thương mại"],
      correctIndex: 1,
      explanation: "Chấp nhận áp dụng cho hối phiếu trả chậm (Usance/Time Bill), người bị ký phát ghi 'ACCEPTED', ngày chấp nhận và ký tên lên mặt trước hối phiếu."
    },
    {
      id: "c6_q8",
      chapter: 6,
      question: "Nghiệp vụ chuyển nhượng quyền thụ hưởng Hối phiếu cho người khác được thực hiện ở mặt sau tờ hối phiếu gọi là gì?",
      options: ["Chấp nhận (Acceptance)", "Ký hậu (Endorsement)", "Kháng nghị (Protest)", "Bảo chi"],
      correctIndex: 1,
      explanation: "Ký hậu (Endorsement) là thủ tục chuyển nhượng hối phiếu bằng cách ký tên (kèm chỉ dẫn chuyển nhượng) ở mặt sau tờ hối phiếu."
    },
    {
      id: "c6_q9",
      chapter: 6,
      question: "Hình thức ký hậu mà người ký hậu ghi thêm cụm từ 'Without Recourse' (Miễn truy đòi) có ý nghĩa gì?",
      options: ["Người ký hậu sẽ không chịu trách nhiệm hoàn trả tiền nếu hối phiếu bị từ chối thanh toán khi đến hạn", "Hối phiếu không được phép chuyển nhượng tiếp", "Người thụ hưởng phải trả thêm phí cho ngân hàng", "Hối phiếu lập tức bị hủy bỏ"],
      correctIndex: 0,
      explanation: "Ký hậu miễn truy đòi (Without Recourse) giúp người ký hậu thoát khỏi trách nhiệm liên đới trả tiền nếu Drawee không thanh toán khi đáo hạn."
    },
    {
      id: "c6_q10",
      chapter: 6,
      question: "Hình thức ký hậu mà người ký hậu chỉ ký tên ở mặt sau hối phiếu mà không ghi tên người được chuyển nhượng gọi là gì?",
      options: ["Ký hậu hạn chế", "Ký hậu để trắng (Blank Endorsement)", "Ký hậu theo lệnh", "Ký hậu bảo lãnh"],
      correctIndex: 1,
      explanation: "Ký hậu để trắng biến hối phiếu theo lệnh thành hối phiếu vô danh, ai cầm giữ cũng có thể chuyển nhượng tiếp bằng trao tay."
    },
    {
      id: "c6_q11",
      chapter: 6,
      question: "Nghiệp vụ 'Bảo lãnh hối phiếu' (Aval) có bản chất là gì?",
      options: ["Hãng tàu cam kết giao hàng đúng hạn", "Một bên thứ ba (thường là ngân hàng) cam kết bằng chữ ký trên hối phiếu sẽ trả tiền thay nếu người bị ký phát không thanh toán khi đến hạn", "Người bán giảm giá 10% cho người mua", "Cơ quan hải quan miễn kiểm hóa lô hàng"],
      correctIndex: 1,
      explanation: "Bảo lãnh (Aval) là cam kết thanh toán của bên thứ ba (thường là ngân hàng uy tín) ghi 'Good as aval for...' nhằm đảm bảo khả năng thanh toán của hối phiếu."
    },
    {
      id: "c6_q12",
      chapter: 6,
      question: "Nghiệp vụ 'Kháng nghị' (Protest) đối với hối phiếu được thực hiện trong trường hợp nào?",
      options: ["Khi người bán muốn giao hàng sớm hơn hợp đồng", "Khi hối phiếu bị từ chối chấp nhận hoặc từ chối thanh toán, nhằm xác lập chứng cứ pháp lý để bảo lưu quyền truy đòi", "Khi ngân hàng muốn tăng lãi suất chiết khấu", "Khi người mua muốn đổi đồng tiền thanh toán"],
      correctIndex: 1,
      explanation: "Kháng nghị là hành vi pháp lý chính thức xác nhận việc hối phiếu bị từ chối chấp nhận/trả tiền để người thụ hưởng có quyền truy đòi người ký phát và những người ký hậu trước đó."
    },
    {
      id: "c6_q13",
      chapter: 6,
      question: "Nếu trên Hối phiếu ghi 'Pay to the order of ourselves' (trả theo lệnh của chính chúng tôi), để ngân hàng có thể thu hộ hoặc chiết khấu thì Người ký phát phải làm gì?",
      options: ["Không cần làm gì thêm", "Ký hậu (Endorsement) ở mặt sau tờ hối phiếu", "Gạch bỏ tiêu đề Bill of Exchange", "Ký chấp nhận ở mặt trước"],
      correctIndex: 1,
      explanation: "Khi hối phiếu ghi 'Pay to the order of ourselves', người ký phát chính là người thụ hưởng ban đầu nên bắt buộc phải ký hậu ở mặt sau để chuyển quyền đòi tiền cho ngân hàng."
    },
    {
      id: "c6_q14",
      chapter: 6,
      question: "Theo tập quán quốc tế, Hối phiếu thương mại thường được lập thành bao nhiêu bản gốc?",
      options: ["Chỉ 1 bản gốc duy nhất", "2 bản gốc (First và Second Bill of Exchange) có giá trị như nhau; khi một bản đã thanh toán thì bản kia hết hiệu lực", "5 bản gốc bắt buộc", "10 bản sao photo"],
      correctIndex: 1,
      explanation: "Hối phiếu thường lập thành 02 bản gốc gửi theo 2 chuyến thư khác nhau để phòng thất lạc, trên mỗi bản có câu 'second/first of the same tenor and date being unpaid'."
    },
    {
      id: "c6_q15",
      chapter: 6,
      question: "Loại hối phiếu nào KHÔNG thể chuyển nhượng được cho người khác bằng ký hậu?",
      options: ["Hối phiếu theo lệnh (Order Bill)", "Hối phiếu vô danh (Bearer Bill)", "Hối phiếu đích danh / ký danh (Straight/Restrictive Bill ghi 'Pay to X only')", "Hối phiếu trả chậm"],
      correctIndex: 2,
      explanation: "Hối phiếu đích danh (ghi rõ chỉ trả cho một người duy nhất, không theo lệnh) không thể chuyển nhượng bằng ký hậu."
    },
    {
      id: "c6_q16",
      chapter: 6,
      question: "Hối phiếu thương mại gửi kèm với bộ chứng từ hàng hóa (Vận đơn B/L, Hóa đơn, Bảo hiểm...) được gọi là gì?",
      options: ["Hối phiếu trơn (Clean Bill)", "Hối phiếu kèm chứng từ (Documentary Bill)", "Hối phiếu ngân hàng", "Kỳ phiếu bảo lãnh"],
      correctIndex: 1,
      explanation: "Hối phiếu kèm chứng từ (Documentary Bill) đi kèm chứng từ thương mại nhằm khống chế quyền nhận hàng của người nhập khẩu."
    },
    {
      id: "c6_q17",
      chapter: 6,
      question: "Theo Luật thống nhất về Hối phiếu ULB 1930, nếu trên một tờ hối phiếu có ghi chú thiếu địa điểm ký phát thì xử lý thế nào?",
      options: ["Hối phiếu lập tức vô hiệu", "Lấy địa chỉ ghi bên cạnh tên Người ký phát làm địa điểm ký phát", "Lấy thủ đô nước nhập khẩu làm địa điểm ký phát", "Ngân hàng tự điền London"],
      correctIndex: 1,
      explanation: "Theo ULB 1930, nếu thiếu địa điểm ký phát thì địa chỉ ghi bên cạnh tên người ký phát được coi là địa điểm ký phát."
    },
    {
      id: "c6_q18",
      chapter: 6,
      question: "Một Hối phiếu có mệnh giá F = 200.000 USD, thời hạn còn lại 90 ngày, lãi suất chiết khấu r = 6,5%/năm (năm 360 ngày), phí dịch vụ 0,2% mệnh giá. Tiền lãi chiết khấu (D) là bao nhiêu?",
      options: ["3.250 USD", "3.650 USD", "400 USD", "13.000 USD"],
      correctIndex: 0,
      explanation: "D = (F × r × n) / 360 = (200.000 × 6,5% × 90) / 360 = 3.250 USD."
    },
    {
      id: "c6_q19",
      chapter: 6,
      question: "Tiếp nối câu trên (F = 200.000 USD, D = 3.250 USD, phí dịch vụ 0,2% mệnh giá), tổng số tiền thu thuần (P) mà doanh nghiệp thực nhận là:",
      options: ["196.750 USD", "196.350 USD", "199.600 USD", "195.000 USD"],
      correctIndex: 1,
      explanation: "Phí dịch vụ f = 0,2% × 200.000 = 400 USD. Số tiền thực nhận P = 200.000 - 3.250 - 400 = 196.350 USD."
    },
    {
      id: "c6_q20",
      chapter: 6,
      question: "Trong Séc (Cheque), Người bị ký phát (người có nghĩa vụ trích tiền trả) luôn là chủ thể nào?",
      options: ["Người xuất khẩu", "Ngân hàng nơi người ký phát mở tài khoản", "Công ty bảo hiểm", "Cơ quan Hải quan"],
      correctIndex: 1,
      explanation: "Séc là mệnh lệnh của chủ tài khoản yêu cầu Ngân hàng (người trả tiền) trích tiền từ tài khoản của mình để thanh toán."
    },
    {
      id: "c6_q21",
      chapter: 6,
      question: "Theo Công ước Geneve 1931, thời hạn hiệu lực xuất trình Séc để thanh toán đối với lưu thông trong nước, cùng châu lục và khác châu lục lần lượt là:",
      options: ["5 ngày — 15 ngày — 30 ngày", "8 ngày — 20 ngày — 70 ngày", "10 ngày — 30 ngày — 90 ngày", "15 ngày — 45 ngày — 180 ngày"],
      correctIndex: 1,
      explanation: "Công ước Geneve 1931 quy định thời hạn xuất trình Séc là 8 ngày (trong nước), 20 ngày (cùng châu lục) và 70 ngày (khác châu lục)."
    },
    {
      id: "c6_q22",
      chapter: 6,
      question: "Loại Séc có hai gạch chéo song song ở mặt trước (Séc gạch chéo - Crossed Cheque) có đặc điểm gì?",
      options: ["Không được rút tiền mặt trực tiếp mà chỉ được thanh toán bằng chuyển khoản qua ngân hàng", "Là tờ séc đã bị hủy bỏ không còn giá trị", "Chỉ dùng để rút tiền mặt tại cây ATM", "Có thời hạn hiệu lực vĩnh viễn"],
      correctIndex: 0,
      explanation: "Séc gạch chéo nhằm tăng tính an toàn, bắt buộc thanh toán bằng chuyển khoản qua ngân hàng, không được lĩnh tiền mặt trực tiếp."
    },
    {
      id: "c6_q23",
      chapter: 6,
      question: "Séc đã được ngân hàng đóng dấu xác nhận đảm bảo có đủ tiền trên tài khoản để chi trả gọi là gì?",
      options: ["Séc vô danh", "Séc bảo chi / Séc xác nhận (Certified Cheque)", "Séc du lịch", "Séc khống"],
      correctIndex: 1,
      explanation: "Séc bảo chi (Séc xác nhận) được ngân hàng phong tỏa số tiền tương ứng trên tài khoản người phát hành để đảm bảo khả năng thanh toán cho người thụ hưởng."
    },
    {
      id: "c6_q24",
      chapter: 6,
      question: "Điểm khác biệt cốt lõi giữa Thẻ tín dụng (Credit Card) và Thẻ ghi nợ (Debit Card) là gì?",
      options: ["Credit Card chi tiêu trước trả tiền sau theo hạn mức tín dụng ngân hàng cấp; Debit Card chi tiêu trực tiếp trên số dư có sẵn trong tài khoản", "Debit Card cho vay không lãi suất 45 ngày; Credit Card phải nạp tiền trước", "Credit Card chỉ dùng nội địa; Debit Card chỉ dùng quốc tế", "Cả hai đều giống hệt nhau"],
      correctIndex: 0,
      explanation: "Thẻ tín dụng (Credit Card) hoạt động theo cơ chế chi tiêu trước - trả sau (vay hạn mức); Thẻ ghi nợ (Debit Card) trừ trực tiếp vào số dư tài khoản hiện có."
    },
    {
      id: "c6_q25",
      chapter: 6,
      question: "Trong thanh toán L/C, nếu trên phôi Hối phiếu in sẵn chữ 'At ...... sight of this first Bill of Exchange' nhưng L/C quy định 'At 90 days after B/L date', người lập hối phiếu phải xử lý thế nào?",
      options: ["Giữ nguyên chữ 'sight' và điền thêm '90 days after B/L date'", "Gạch bỏ chữ 'sight' và điền rõ '90 days after B/L date (kèm ngày B/L cụ thể)'", "Bỏ trống mục thời hạn thanh toán", "Đổi thành 'At sight' cho đơn giản"],
      correctIndex: 1,
      explanation: "Phải gạch bỏ chữ 'sight' in sẵn (vì không phải trả sau ngày nhìn thấy) và ghi rõ '90 days after Bill of Lading date (DD/MM/YYYY)'."
    },
    {
      id: "c6_q26",
      chapter: 6,
      question: "Ngày ký phát Hối phiếu trong bộ chứng từ xuất trình theo L/C phải tuân thủ nguyên tắc nào sau đây?",
      options: ["Có thể ghi trước ngày mở L/C", "Không được trước ngày mở L/C, không trước ngày Hóa đơn/Vận đơn và không được sau ngày hết hạn hiệu lực của L/C", "Luôn phải ghi sau ngày hết hạn L/C 5 ngày", "Không cần ghi ngày ký phát"],
      correctIndex: 1,
      explanation: "Ngày ký phát hối phiếu phải hợp logic thời gian: sau ngày mở L/C, từ ngày lập hóa đơn/B/L trở đi và trong thời hạn hiệu lực + thời hạn xuất trình của L/C."
    },
    {
      id: "c6_q27",
      chapter: 6,
      question: "Một tờ Hối phiếu theo L/C ghi 'For: USD 125,000.00' nhưng bằng chữ lại ghi 'SAY: One hundred twenty thousand US Dollars only'. Ngân hàng phát hành L/C sẽ xử lý thế nào?",
      options: ["Tự động trả 120.000 USD", "Từ chối thanh toán vì lỗi bất hợp lệ (Discrepancy) do số tiền bằng số và bằng chữ không khớp nhau", "Tự động trả 125.000 USD", "Chia đôi lấy 122.500 USD"],
      correctIndex: 1,
      explanation: "Trong kiểm tra chứng từ L/C theo UCP 600 & ISBP 821, số tiền bằng số và bằng chữ phải khớp nhau 100%; nếu lệch sẽ bị thông báo bất hợp lệ và từ chối thanh toán."
    },
    {
      id: "c6_q28",
      chapter: 6,
      question: "Hệ thống luật Common Law (Anh, Mỹ, Singapore) điều chỉnh Hối phiếu và Công cụ chuyển nhượng dựa trên đạo luật nền tảng nào?",
      options: ["ULB 1930", "BEA 1882 (Bills of Exchange Act 1882)", "UCP 600", "URC 522"],
      correctIndex: 1,
      explanation: "Đạo luật Hối phiếu Anh 1882 (BEA 1882) là nền tảng pháp lý cho các quốc gia theo hệ thống Thông luật (Common Law)."
    },
    {
      id: "c6_q29",
      chapter: 6,
      question: "Trong giao dịch thẻ thanh toán quốc tế, tổ chức kết nối với đơn vị chấp nhận thẻ (Merchant) để xử lý giao dịch thanh toán gọi là gì?",
      options: ["Ngân hàng phát hành (Issuer)", "Ngân hàng thanh toán (Acquirer)", "Chủ thẻ (Cardholder)", "Người ký phát (Drawer)"],
      correctIndex: 1,
      explanation: "Acquirer (Ngân hàng thanh toán) ký hợp đồng lắp đặt POS/cổng thanh toán và xử lý giao dịch cho Merchant; còn Issuer là ngân hàng phát hành thẻ cho chủ thẻ."
    },
    {
      id: "c6_q30",
      chapter: 6,
      question: "Cụm từ 'At 60 days after sight' trên Hối phiếu có nghĩa là thời điểm đáo hạn thanh toán được tính như thế nào?",
      options: ["60 ngày kể từ ngày ký hợp đồng", "60 ngày kể từ ngày hối phiếu được người bị ký phát nhìn thấy và ký chấp nhận", "60 ngày kể từ ngày hàng cập cảng đến", "Thanh toán ngay lập tức trong 24 giờ"],
      correctIndex: 1,
      explanation: "'After sight' nghĩa là sau ngày nhìn thấy — mốc tính 60 ngày bắt đầu từ ngày Drawee nhìn thấy và ký chấp nhận hối phiếu."
    },
    {
      id: "c6_q31",
      chapter: 6,
      question: "Hối phiếu 'trả ngay' (At sight) yêu cầu thanh toán khi nào?",
      options: ["Sau 30 ngày", "Ngay khi người trả tiền nhìn thấy (xuất trình) hối phiếu", "Khi hàng về đến cảng", "Khi ký hợp đồng"],
      correctIndex: 1,
      explanation: "Hối phiếu trả ngay (Sight Draft / At sight) yêu cầu người bị ký phát thanh toán ngay lập tức khi hối phiếu được xuất trình hợp lệ."
    },
    {
      id: "c6_q32",
      chapter: 6,
      question: "'Chấp nhận' (Acceptance) hối phiếu là hành động của ai?",
      options: ["Người ký phát", "Người trả tiền (ký tên lên mặt trước hối phiếu xác nhận đồng ý thanh toán)", "Người thụ hưởng", "Ngân hàng thu hộ"],
      correctIndex: 1,
      explanation: "Chấp nhận hối phiếu là hành vi pháp lý của Người bị ký phát/Người trả tiền (Drawee) ký xác nhận 'ACCEPTED' lên mặt trước hối phiếu kỳ hạn để cam kết trả tiền khi đáo hạn."
    }
  ],
  essays: [
    {
      id: "c6_e1",
      chapter: 6,
      type: "theory",
      question: "Trình bày khái niệm, 3 đặc tính pháp lý và 9 nội dung bắt buộc của một tờ Hối phiếu thương mại (Bill of Exchange).",
      keywords: ["mệnh lệnh trả tiền", "trừu tượng", "bắt buộc", "lưu thông", "BILL OF EXCHANGE", "Drawee", "Drawer"],
      sampleAnswer: "1. Khái niệm: Hối phiếu là mệnh lệnh trả tiền vô điều kiện do Người ký phát (Drawer) lập, yêu cầu Người bị ký phát (Drawee) trả một số tiền xác định cho Người thụ hưởng (Payee) tại một thời điểm xác định.\n2. 3 Đặc tính pháp lý:\n- Tính trừu tượng: Độc lập với hợp đồng mua bán gốc.\n- Tính bắt buộc trả tiền: Khi đã chấp nhận phải trả vô điều kiện.\n- Tính lưu thông: Chuyển nhượng tự do qua ký hậu hoặc trao tay.\n3. 9 Nội dung bắt buộc: (1) Tiêu đề BILL OF EXCHANGE; (2) Số hiệu hối phiếu; (3) Địa điểm & ngày ký phát; (4) Số tiền bằng số; (5) Thời hạn thanh toán; (6) Tên người thụ hưởng; (7) Số tiền bằng chữ (SAY:... ONLY); (8) Tên & địa chỉ người bị ký phát (Drawee); (9) Tên, địa chỉ và chữ ký người ký phát (Drawer)."
    },
    {
      id: "c6_e2",
      chapter: 6,
      type: "theory",
      question: "Trình bày 5 nghiệp vụ cơ bản liên quan đến lưu thông Hối phiếu: Chấp nhận, Ký hậu, Bảo lãnh, Chiết khấu và Kháng nghị.",
      keywords: ["Chấp nhận", "Ký hậu", "Bảo lãnh", "Aval", "Chiết khấu", "Kháng nghị"],
      sampleAnswer: "1. Chấp nhận (Acceptance): Cam kết trả tiền của Drawee đối với hối phiếu kỳ hạn bằng cách ghi 'ACCEPTED', ngày và ký tên lên mặt trước.\n2. Ký hậu (Endorsement): Thủ tục chuyển nhượng hối phiếu ở mặt sau (gồm ký hậu để trắng, theo lệnh, hạn chế, miễn truy đòi).\n3. Bảo lãnh (Aval): Cam kết của bên thứ ba (thường là ngân hàng) bảo đảm thanh toán thay nếu Drawee không trả tiền khi đáo hạn.\n4. Chiết khấu (Discount): Nghiệp vụ ngân hàng mua lại hối phiếu chưa đến hạn và trả tiền trước cho người thụ hưởng sau khi khấu trừ lãi chiết khấu và phí.\n5. Kháng nghị (Protest): Thủ tục pháp lý xác nhận việc hối phiếu bị từ chối chấp nhận/thanh toán nhằm bảo lưu quyền truy đòi."
    },
    {
      id: "c6_e3",
      chapter: 6,
      type: "analysis",
      question: "So sánh Hối phiếu (Bill of Exchange) và Kỳ phiếu/Lệnh phiếu (Promissory Note). Phân tích những lưu ý quan trọng khi xác định Người bị ký phát (Drawee) trên Hối phiếu giữa Nhờ thu và L/C.",
      keywords: ["chủ nợ", "con nợ", "chấp nhận", "2 bản gốc", "1 bản gốc", "Điều 6c UCP 600", "Ngân hàng"],
      sampleAnswer: "1. So sánh Hối phiếu và Kỳ phiếu:\n- Chủ thể lập: Hối phiếu do chủ nợ (người bán) lập ra lệnh đòi tiền; Kỳ phiếu do con nợ (người mua) lập cam kết trả tiền.\n- Nghiệp vụ chấp nhận: Hối phiếu kỳ hạn cần Drawee chấp nhận; Kỳ phiếu KHÔNG có nghiệp vụ chấp nhận.\n- Số bản gốc: Hối phiếu thường lập 2 bản gốc (First & Second); Kỳ phiếu chỉ lập 1 bản gốc duy nhất.\n\n2. Lưu ý xác định Drawee (điểm dễ sai nhất):\n- Trong Nhờ thu (D/P, D/A): Drawee là Người nhập khẩu (Buyer).\n- Trong L/C: Theo Điều 6c UCP 600, nghiêm cấm ký phát hối phiếu đòi tiền Applicant (Người mua). Drawee BẮT BUỘC phải là Ngân hàng phát hành (Issuing Bank) hoặc Ngân hàng được chỉ định (Nominated Bank) theo trường 42a của L/C."
    },
    {
      id: "c6_e4",
      chapter: 6,
      type: "theory",
      question: "Trình bày khái niệm, các loại Séc phổ biến, điều kiện thành lập và thời hạn hiệu lực xuất trình của Séc theo Công ước Geneve 1931.",
      keywords: ["chủ tài khoản", "ngân hàng", "séc gạch chéo", "séc bảo chi", "8 ngày", "20 ngày", "70 ngày"],
      sampleAnswer: "1. Khái niệm: Séc (Cheque) là mệnh lệnh trả tiền vô điều kiện của chủ tài khoản, yêu cầu ngân hàng trích tiền từ tài khoản của mình để trả cho người thụ hưởng.\n2. Điều kiện thành lập: Người phát hành phải có đủ tiền trên tài khoản thanh toán (hoặc hạn mức thấu chi được cấp).\n3. Các loại Séc: Séc tiền mặt, Séc chuyển khoản, Séc gạch chéo (chỉ dùng chuyển khoản, không lĩnh tiền mặt), Séc bảo chi/xác nhận (ngân hàng phong tỏa tiền đảm bảo trả), Séc du lịch.\n4. Thời hạn hiệu lực theo Công ước Geneve 1931: 8 ngày (lưu thông trong nước), 20 ngày (cùng châu lục), 70 ngày (khác châu lục)."
    },
    {
      id: "c6_e5",
      chapter: 6,
      type: "analysis",
      question: "Phát hiện và giải thích các lỗi bất hợp lệ (Discrepancies) trên tờ Hối phiếu xuất trình theo L/C (do Standard Chartered Bank Singapore phát hành, hết hạn ngày 20/11/2026) có các thông tin sau:\n- For: USD 125,000.00 | Ngày ký phát: Hochiminh City, 25/11/2026\n- 'At sight sight of this first Bill of Exchange... Pay to the order of ourselves, the sum of SAY: One hundred twenty thousand US Dollars only.'\n- To: SINGAPORE IMPORTER TRADING PTE LTD (Applicant)\n- Mặt sau hối phiếu để trắng chưa ký hậu.",
      keywords: ["hết hạn L/C", "số tiền không khớp", "Drawee", "Điều 6c UCP 600", "chưa ký hậu", "lặp từ"],
      sampleAnswer: "Tờ hối phiếu chứa 5 lỗi sai/bất hợp lệ nghiêm trọng dẫn đến bị từ chối thanh toán theo UCP 600 & ISBP 821:\n1. Sai Người bị ký phát (Drawee): Ghi tên người mua (Applicant) thay vì Ngân hàng phát hành (Standard Chartered Bank, Singapore) — vi phạm Điều 6c UCP 600.\n2. Số tiền bằng số và bằng chữ không khớp: Bằng số là USD 125,000.00 nhưng bằng chữ chỉ ghi One hundred twenty thousand (120,000) → thiếu 5,000 USD.\n3. Quá hạn hiệu lực L/C: Ngày ký phát 25/11/2026 muộn hơn ngày hết hạn L/C (20/11/2026).\n4. Chưa ký hậu mặt sau: Hối phiếu ghi 'Pay to the order of ourselves' nhưng mặt sau để trắng chưa ký hậu chuyển nhượng cho ngân hàng.\n5. Lỗi đánh máy lặp từ 'At sight sight' gây sai sót hình thức chứng từ."
    },
    {
      id: "c6_e6",
      chapter: 6,
      type: "calculation",
      question: "Lập hoàn chỉnh Hối phiếu thương mại trả ngay (First Bill of Exchange) theo dữ kiện Nhờ thu D/P at sight:\n- Người XK (Drawer): AN GIANG AGRI-EXIM JSC, 124 Tran Hung Dao St., Long Xuyen, An Giang, Vietnam.\n- Người NK (Drawee): MANILA GRAIN TRADING CORP, Unit 802, Pacific Star Bldg, Makati City, Manila, Philippines.\n- Số hóa đơn: INV-AG-2026/088 ngày 15/09/2026; Ngày B/L: 16/09/2026.\n- Trị giá: USD 185,500.00.\n- Người thụ hưởng: Theo lệnh Vietcombank - An Giang Branch.",
      keywords: ["BILL OF EXCHANGE", "INV-AG-2026/088", "USD 185,500.00", "At sight", "Vietcombank", "One hundred eighty-five thousand five hundred", "MANILA GRAIN TRADING"],
      sampleAnswer: "BILL OF EXCHANGE\nNo: INV-AG-2026/088\nLong Xuyen, An Giang, Vietnam, September 16, 2026 (hoặc 16/09/2026)\nFor: USD 185,500.00\n\nAt sight of this First Bill of Exchange (Second of the same tenor and date being unpaid), Pay to the order of JOINT STOCK COMMERCIAL BANK FOR FOREIGN TRADE OF VIETNAM (VIETCOMBANK) - AN GIANG BRANCH, the sum of SAY: ONE HUNDRED EIGHTY-FIVE THOUSAND FIVE HUNDRED US DOLLARS ONLY.\n\nTo: MANILA GRAIN TRADING CORPORATION\nUnit 802, Pacific Star Building, Sen. Gil Puyat Ave, Makati City, Metro Manila, Philippines.\n\nFor and on behalf of:\nAN GIANG AGRI-EXIM JOINT STOCK COMPANY\n124 Tran Hung Dao Street, Long Xuyen City, An Giang Province, Vietnam\n(Authorized Signature & Stamp)"
    },
    {
      id: "c6_e7",
      chapter: 6,
      type: "calculation",
      question: "Lập hoàn chỉnh Hối phiếu trả chậm 60 ngày sau ngày nhìn thấy theo L/C số LC-2026-WOORI-7711 (ngày 05/08/2026):\n- Issuing Bank & Drawee (:42a:): WOORI BANK, SEOUL HEAD OFFICE, Korea.\n- Applicant: CJ CHEILJEDANG CORP, Seoul, Korea.\n- Beneficiary (Drawer): MINH PHU SEAFOOD CORPORATION, Ca Mau, Vietnam.\n- Invoice No: MP-EXP-2026/410 ngày 25/08/2026 trị giá USD 245,800.00; Ngày B/L: 26/08/2026.\n- Người thụ hưởng: Theo lệnh Vietcombank - Ca Mau Branch.",
      keywords: ["BILL OF EXCHANGE", "60 days after sight", "USD 245,800.00", "WOORI BANK", "Two hundred forty-five thousand eight hundred", "LC-2026-WOORI-7711", "MINH PHU"],
      sampleAnswer: "BILL OF EXCHANGE\nNo: MP-EXP-2026/410\nCa Mau, Vietnam, August 26, 2026\nFor: USD 245,800.00\n\nAt 60 days after sight of this First Bill of Exchange (Second of the same tenor and date being unpaid), Pay to the order of VIETCOMBANK - CA MAU BRANCH, the sum of SAY: TWO HUNDRED FORTY-FIVE THOUSAND EIGHT HUNDRED US DOLLARS ONLY.\nDrawn under L/C No. LC-2026-WOORI-7711 dated August 05, 2026 issued by Woori Bank, Seoul Head Office.\n\nTo: WOORI BANK, SEOUL HEAD OFFICE, KOREA\n(Lưu ý: Tuyệt đối ghi Drawee là Woori Bank, KHÔNG ghi tên Applicant CJ CheilJedang).\n\nFor and on behalf of:\nMINH PHU SEAFOOD CORPORATION\nIndustrial Zone Ward 8, Ca Mau City, Ca Mau Province, Vietnam\n(Authorized Signature & Stamp)"
    },
    {
      id: "c6_e8",
      chapter: 6,
      type: "calculation",
      question: "Doanh nghiệp sở hữu một Kỳ phiếu thương mại mệnh giá 500.000 EUR, thời hạn còn lại 120 ngày. Có 2 ngân hàng báo điều kiện chiết khấu (năm tính 360 ngày):\n- Ngân hàng X: Lãi suất chiết khấu 5,8%/năm, phí chiết khấu 0,15% trên mệnh giá.\n- Ngân hàng Y: Lãi suất chiết khấu 5,5%/năm, phí chiết khấu 0,3% trên mệnh giá.\na) Tính số tiền thuần doanh nghiệp nhận được tại mỗi ngân hàng.\nb) Doanh nghiệp nên chọn ngân hàng nào và chênh lệch là bao nhiêu EUR?",
      keywords: ["9.666,67", "750", "489.583,33", "9.166,67", "1.500", "489.333,33", "Ngân hàng X", "250"],
      sampleAnswer: "a) Tính số tiền thuần thực nhận (P = F - D - Phí):\n1. Tại Ngân hàng X:\n   - Lãi chiết khấu D_X = (500.000 × 5,8% × 120) / 360 = 9.666,67 EUR.\n   - Phí dịch vụ f_X = 500.000 × 0,15% = 750 EUR.\n   - Số tiền thuần P_X = 500.000 - 9.666,67 - 750 = 489.583,33 EUR.\n\n2. Tại Ngân hàng Y:\n   - Lãi chiết khấu D_Y = (500.000 × 5,5% × 120) / 360 = 9.166,67 EUR.\n   - Phí dịch vụ f_Y = 500.000 × 0,3% = 1.500 EUR.\n   - Số tiền thuần P_Y = 500.000 - 9.166,67 - 1.500 = 489.333,33 EUR.\n\nb) So sánh và kết luận:\n- Chênh lệch: P_X - P_Y = 489.583,33 - 489.333,33 = 250 EUR.\n→ Doanh nghiệp nên chọn chiết khấu tại Ngân hàng X vì thu về nhiều hơn 250 EUR."
    },
    {
      id: "c6_e9",
      chapter: 6,
      type: "calculation",
      question: "Ngân hàng B nhận chiết khấu một hối phiếu trả chậm mệnh giá 150.000 USD, thời hạn còn lại 60 ngày, lãi suất chiết khấu 7,2%/năm (năm 360 ngày) và thu phí quản lý giao dịch cố định 300 USD.\na) Tính số tiền thực tế ngân hàng giải ngân cho khách hàng.\nb) Tính lãi suất chiết khấu thực tế (Effective Rate, %/năm) mà khách hàng phải chịu.",
      keywords: ["1.800", "147.900", "2.100", "8,52%", "Effective Rate"],
      sampleAnswer: "a) Tính số tiền giải ngân thực tế (P):\n- Tiền lãi chiết khấu D = (150.000 × 7,2% × 60) / 360 = 1.800 USD.\n- Phí dịch vụ f = 300 USD.\n- Tổng chi phí chiết khấu = 1.800 + 300 = 2.100 USD.\n- Số tiền thực tế giải ngân P = 150.000 - 2.100 = 147.900 USD.\n\nb) Tính lãi suất chiết khấu thực tế quy đổi %/năm:\n- r_thực = (Tổng chi phí / Số tiền thực nhận P) × (360 / n)\n- r_thực = (2.100 / 147.900) × (360 / 60) = 0,0141988 × 6 = 0,085193 ≈ 8,52%/năm."
    },
    {
      id: "c6_e10",
      chapter: 6,
      type: "calculation",
      question: "Ngân hàng Thương mại C đã chiết khấu một hối phiếu mệnh giá 1.000.000 USD, thời hạn còn lại 90 ngày cho khách hàng với lãi suất 6,0%/năm. Sau 30 ngày (thời hạn còn lại là 60 ngày), Ngân hàng C đem tái chiết khấu tại Ngân hàng Nhà nước với lãi suất 4,5%/năm (năm 360 ngày).\na) Tính số tiền NH C đã bỏ ra khi chiết khấu cho khách hàng.\nb) Tính số tiền NH C nhận được khi tái chiết khấu.\nc) Tính lợi nhuận gộp NH C thu được từ thương vụ này.",
      keywords: ["15.000", "985.000", "7.500", "992.500", "7.500"],
      sampleAnswer: "a) Số tiền Ngân hàng C bỏ ra khi chiết khấu cho khách hàng (n1 = 90 ngày, r1 = 6%/năm):\n- Tiền lãi chiết khấu D1 = (1.000.000 × 6% × 90) / 360 = 15.000 USD.\n- Số tiền NH C chi ra P1 = 1.000.000 - 15.000 = 985.000 USD.\n\nb) Số tiền Ngân hàng C nhận được khi tái chiết khấu tại NHNN (n2 = 60 ngày, r2 = 4,5%/năm):\n- Tiền lãi tái chiết khấu D2 = (1.000.000 × 4,5% × 60) / 360 = 7.500 USD.\n- Số tiền NH C thu về P2 = 1.000.000 - 7.500 = 992.500 USD.\n\nc) Lợi nhuận gộp của Ngân hàng C:\n- Lợi nhuận gộp = P2 - P1 = 992.500 - 985.000 = 7.500 USD (cho 30 ngày nắm giữ vốn)."
    }
  ]
};
