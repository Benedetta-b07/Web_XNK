window.XNK_DATA = window.XNK_DATA || {};
window.XNK_DATA.chuong3 = {
  id: 3,
  title: "Chương 3: Điều kiện Thương mại Quốc tế Incoterms 2020",
  summary: {
    overview: `
      <h3>1. Mục đích và Phạm vi của Incoterms 2020</h3>
      <ul>
        <li><strong>Mục đích:</strong> Bộ quy tắc chuẩn hóa của Phòng Thương mại Quốc tế (ICC) quy định rõ sự phân chia <strong>Chi phí (Costs)</strong>, <strong>Rủi ro (Risks)</strong> và <strong>Trách nhiệm thông quan/bảo hiểm</strong> giữa người bán và người mua.</li>
        <li><strong>Phạm vi:</strong> Chỉ áp dụng cho <em>hàng hóa hữu hình</em> (không áp dụng cho dịch vụ, phần mềm); dùng được cho cả thương mại quốc tế và nội địa. <em>Lưu ý:</em> Incoterms KHÔNG quy định việc chuyển giao quyền sở hữu hàng hóa hay phương thức thanh toán.</li>
      </ul>

      <h3>2. Nhóm 1: 7 Điều kiện dùng cho MỌI phương thức vận tải</h3>
      <table class="summary-table">
        <thead>
          <tr><th>Điều kiện</th><th>Địa điểm chuyển rủi ro</th><th>Đặc điểm cốt lõi</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>EXW</strong> (Ex Works)</td><td>Tại xưởng/kho người bán (trước khi bốc hàng)</td><td>Nghĩa vụ tối thiểu của người bán. Người mua tự bốc hàng, tự thông quan XK và NK.</td></tr>
          <tr><td><strong>FCA</strong> (Free Carrier)</td><td>Khi giao hàng cho người chuyên chở do người mua chỉ định</td><td>Người bán thông quan XK. Giao tại kho người bán → người bán bốc hàng lên xe; giao nơi khác → người bán không phải dỡ hàng. Cho phép xuất vận đơn On-board (điểm mới 2020).</td></tr>
          <tr><td><strong>CPT</strong> (Carriage Paid To)</td><td>Khi giao hàng cho người chuyên chở đầu tiên tại nơi đi</td><td>Tách biệt điểm chuyển rủi ro (nơi đi) và điểm phân chia chi phí (nơi đến). Người bán trả cước chính.</td></tr>
          <tr><td><strong>CIP</strong> (Carriage &amp; Insurance Paid To)</td><td>Giống CPT (tại nơi đi)</td><td>Giống CPT + Người bán bắt buộc mua bảo hiểm mức tối đa <strong>ICC (A)</strong> (All Risks) theo Incoterms 2020.</td></tr>
          <tr><td><strong>DAP</strong> (Delivered at Place)</td><td>Tại nơi đến quy định (hàng trên phương tiện, sẵn sàng dỡ)</td><td>Người bán thông quan XK, chịu rủi ro tới nơi đến; người mua dỡ hàng và thông quan NK.</td></tr>
          <tr><td><strong>DPU</strong> (Delivered at Place Unloaded)</td><td>Tại nơi đến quy định (SAU KHI đã dỡ hàng xuống)</td><td>Thay thế DAT (2010). Là điều kiện <strong>duy nhất</strong> bắt buộc người bán chịu trách nhiệm dỡ hàng tại nơi đến.</td></tr>
          <tr><td><strong>DDP</strong> (Delivered Duty Paid)</td><td>Tại nơi đến quy định (sẵn sàng dỡ)</td><td>Nghĩa vụ tối đa của người bán: chịu mọi chi phí, rủi ro VÀ làm thủ tục, nộp thuế nhập khẩu.</td></tr>
        </tbody>
      </table>

      <h3>3. Nhóm 2: 4 Điều kiện CHỈ dùng cho vận tải biển &amp; đường thủy nội địa</h3>
      <table class="summary-table">
        <thead>
          <tr><th>Điều kiện</th><th>Địa điểm chuyển rủi ro</th><th>Đặc điểm cốt lõi</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>FAS</strong> (Free Alongside Ship)</td><td>Đặt dọc mạn tàu tại cảng bốc</td><td>Người bán thông quan XK; người mua chịu phí bốc hàng lên tàu và cước chính.</td></tr>
          <tr><td><strong>FOB</strong> (Free On Board)</td><td>Khi hàng đã xếp lên boong tàu (On board) tại cảng bốc</td><td>Người bán thông quan XK và bốc hàng lên tàu; người mua thuê tàu và mua bảo hiểm.</td></tr>
          <tr><td><strong>CFR</strong> (Cost and Freight)</td><td>Giống FOB (trên boong tàu tại cảng bốc)</td><td>Người bán thuê tàu và trả cước chính tới cảng đến, nhưng rủi ro chuyển từ cảng bốc.</td></tr>
          <tr><td><strong>CIF</strong> (Cost, Insurance &amp; Freight)</td><td>Giống CFR (trên boong tàu tại cảng bốc)</td><td>Người bán trả cước chính + bắt buộc mua bảo hiểm mức tối thiểu <strong>ICC (C)</strong> (tối thiểu 110% giá trị CIF).</td></tr>
        </tbody>
      </table>

      <h3>4. Công thức tính giá &amp; Bảo hiểm CIF</h3>
      <ul>
        <li><code>CFR = FOB + F</code> (F: Cước vận tải chặng chính).</li>
        <li><code>CIF = CFR + I = FOB + F + I</code> (I: Phí bảo hiểm).</li>
        <li>Phí bảo hiểm tối thiểu theo UCP 600 / Incoterms (bảo hiểm 110% giá trị CIF, tỷ lệ phí bảo hiểm là R):
          <br><code>I = 110% × CIF × R = 1.1 × R × CIF</code>
          <br>Suy ra công thức quy đổi: <strong><code>CIF = (FOB + F) / (1 - 1.1 × R)</code></strong> (hoặc <code>CFR / (1 - 1.1 × R)</code>).
        </li>
      </ul>
    `,
    keyNotes: [
      "Điểm mới nổi bật của Incoterms 2020: (1) Đổi tên DAT thành DPU; (2) Nâng mức bảo hiểm tối thiểu của CIP lên ICC (A), trong khi CIF vẫn giữ mức tối thiểu ICC (C); (3) Điều kiện FCA bổ sung cơ chế yêu cầu hãng tàu cấp Vận đơn On-board phục vụ thanh toán L/C.",
      "Hàng đóng trong CONTAINER giao tại bãi CY/CFS trước khi lên tàu: ICC khuyến cáo nên dùng FCA, CPT, CIP thay vì FOB, CFR, CIF.",
      "Nhóm C (CFR, CIF, CPT, CIP) là các điều kiện có ĐIỂM CHUYỂN RỦI RO (tại nơi đi) tách biệt với ĐIỂM PHÂN CHIA CHI PHÍ (tại nơi đến).",
      "DPU là điều kiện duy nhất bắt buộc người bán dỡ hàng tại nơi đến; EXW là nghĩa vụ tối thiểu của người bán; DDP là nghĩa vụ tối đa của người bán.",
      "Công thức quy đổi giá CIF (khi bảo hiểm 110% CIF): CIF = (FOB + F) / (1 - 1.1 × R)."
    ]
  },
  mcqs: [
    {
      id: "c3_q1",
      chapter: 3,
      question: "Incoterms 2020 do tổ chức nào ban hành và bao gồm bao nhiêu điều kiện thương mại?",
      options: ["WTO - 10 điều kiện", "ICC - 11 điều kiện", "IMF - 12 điều kiện", "Liên Hợp Quốc - 13 điều kiện"],
      correctIndex: 1,
      explanation: "Incoterms 2020 do Phòng Thương mại Quốc tế (ICC) ban hành gồm 11 điều kiện chia làm 2 nhóm (7 điều kiện mọi phương thức và 4 điều kiện đường biển/thủy nội địa)."
    },
    {
      id: "c3_q2",
      chapter: 3,
      question: "Incoterms 2020 KHÔNG điều chỉnh nội dung nào sau đây?",
      options: ["Phân chia chi phí vận tải và bảo hiểm", "Thời điểm và địa điểm chuyển giao rủi ro hàng hóa", "Trách nhiệm làm thủ tục thông quan xuất nhập khẩu", "Thời điểm chuyển giao quyền sở hữu hàng hóa và phương thức thanh toán"],
      correctIndex: 3,
      explanation: "Incoterms chỉ phân chia chi phí, rủi ro và trách nhiệm giao nhận/thông quan; không quy định chuyển giao quyền sở hữu hay phương thức thanh toán."
    },
    {
      id: "c3_q3",
      chapter: 3,
      question: "Điều kiện nào trong Incoterms 2020 quy định nghĩa vụ TỐI THIỂU cho người bán?",
      options: ["EXW", "FOB", "DDP", "DPU"],
      correctIndex: 0,
      explanation: "EXW (Ex Works - Giao tại xưởng) là điều kiện người bán có nghĩa vụ tối thiểu, chỉ đặt hàng sẵn sàng tại cơ sở mình, không bốc hàng và không thông quan xuất khẩu."
    },
    {
      id: "c3_q4",
      chapter: 3,
      question: "Điều kiện nào trong Incoterms 2020 quy định nghĩa vụ TỐI ĐA cho người bán?",
      options: ["EXW", "CIF", "DAP", "DDP"],
      correctIndex: 3,
      explanation: "DDP (Delivered Duty Paid) yêu cầu người bán chịu mọi chi phí, rủi ro đưa hàng tới điểm đến và phải làm thủ tục, nộp thuế nhập khẩu."
    },
    {
      id: "c3_q5",
      chapter: 3,
      question: "Điều kiện nào là điều kiện DUY NHẤT trong Incoterms 2020 bắt buộc người bán chịu trách nhiệm DỠ HÀNG xuống khỏi phương tiện vận tải tại nơi đến?",
      options: ["DAP", "DPU", "DDP", "CIP"],
      correctIndex: 1,
      explanation: "DPU (Delivered at Place Unloaded - thay thế DAT 2010) là điều kiện duy nhất yêu cầu người bán dỡ hàng tại địa điểm đến."
    },
    {
      id: "c3_q6",
      chapter: 3,
      question: "Bốn điều kiện chỉ áp dụng cho vận tải đường biển và đường thủy nội địa trong Incoterms 2020 là:",
      options: ["EXW, FCA, CPT, CIP", "FAS, FOB, CFR, CIF", "DAP, DPU, DDP, FOB", "FCA, FOB, CIP, CIF"],
      correctIndex: 1,
      explanation: "Nhóm 2 gồm 4 điều kiện chuyên biệt cho đường biển và đường thủy nội địa: FAS, FOB, CFR, CIF."
    },
    {
      id: "c3_q7",
      chapter: 3,
      question: "Theo Incoterms 2020, trong điều kiện FOB, thời điểm chuyển giao rủi ro từ người bán sang người mua là khi nào?",
      options: ["Khi hàng vượt qua lan can tàu", "Khi hàng được xếp yên vị trên boong tàu (On board) tại cảng bốc", "Khi hàng được đặt dọc mạn tàu trên cầu cảng", "Khi hàng cập cảng đến"],
      correctIndex: 1,
      explanation: "Từ Incoterms 2010 và 2020 đã bỏ khái niệm 'lan can tàu'; rủi ro trong FOB chuyển khi hàng đã được xếp lên tàu (on board) tại cảng bốc."
    },
    {
      id: "c3_q8",
      chapter: 3,
      question: "Sự khác biệt quan trọng về mức bảo hiểm tối thiểu bắt buộc giữa CIF và CIP trong Incoterms 2020 là gì?",
      options: ["Cả CIF và CIP đều bắt buộc mức bảo hiểm ICC (C)", "Cả CIF và CIP đều bắt buộc mức bảo hiểm ICC (A)", "CIF giữ mức tối thiểu ICC (C), còn CIP nâng lên mức tối đa ICC (A)", "CIF nâng lên ICC (A), còn CIP giữ mức ICC (C)"],
      correctIndex: 2,
      explanation: "Incoterms 2020 nâng yêu cầu bảo hiểm bắt buộc của CIP lên mức tối đa ICC (A) (All Risks), trong khi CIF vẫn giữ mức tối thiểu ICC (C)."
    },
    {
      id: "c3_q9",
      chapter: 3,
      question: "Trong điều kiện CFR và CIF, rủi ro về tổn thất hàng hóa trong quá trình vận chuyển trên biển thuộc về ai?",
      options: ["Người bán", "Người mua", "Chia đều 50/50 giữa hai bên", "Ngân hàng phát hành L/C"],
      correctIndex: 1,
      explanation: "Trong CFR và CIF, rủi ro chuyển sang người mua ngay khi hàng xếp lên tàu tại cảng bốc, dù người bán là người trả cước vận tải chính."
    },
    {
      id: "c3_q10",
      chapter: 3,
      question: "Đối với hàng hóa đóng trong container giao tại bãi container (CY) trước khi xếp lên tàu, ICC khuyến cáo nên dùng cặp điều kiện nào?",
      options: ["FOB, CFR, CIF", "FCA, CPT, CIP", "FAS, FOB, DDP", "EXW, FAS, CIF"],
      correctIndex: 1,
      explanation: "Khi giao hàng container tại CY/CFS, người bán mất quyền kiểm soát hàng trước khi hàng lên tàu nên ICC khuyến cáo dùng FCA, CPT, CIP thay cho FOB, CFR, CIF."
    },
    {
      id: "c3_q11",
      chapter: 3,
      question: "Trong điều kiện FCA, nếu địa điểm giao hàng là TẠI CƠ SỞ CỦA NGƯỜI BÁN (Seller's premises), ai chịu trách nhiệm bốc hàng lên phương tiện vận tải của người mua?",
      options: ["Người mua", "Người bán", "Hãng tàu", "Cơ quan Hải quan"],
      correctIndex: 1,
      explanation: "Trong FCA, nếu giao tại cơ sở của người bán thì người bán phải bốc hàng lên phương tiện do người mua điều đến; nếu giao tại nơi khác thì người bán không phải dỡ hàng khỏi xe của mình."
    },
    {
      id: "c3_q12",
      chapter: 3,
      question: "Trong điều kiện FCA, nếu địa điểm giao hàng là một điểm khác (không phải kho người bán), rủi ro chuyển sang người mua khi nào?",
      options: ["Khi hàng đã được dỡ xuống mặt đất tại điểm giao", "Khi hàng còn trên phương tiện vận tải của người bán và sẵn sàng để dỡ xuống, đặt dưới quyền định đoạt của người chuyên chở", "Khi hàng cập cảng nhập khẩu", "Khi người mua thanh toán đủ tiền"],
      correctIndex: 1,
      explanation: "Nếu giao FCA tại nơi khác (như bãi CY), người bán giao hàng khi hàng sẵn sàng để dỡ khỏi phương tiện của người bán và người mua chịu trách nhiệm dỡ hàng."
    },
    {
      id: "c3_q13",
      chapter: 3,
      question: "Điểm mới về chứng từ vận tải của điều kiện FCA trong Incoterms 2020 là gì?",
      options: ["Bỏ hoàn toàn hóa đơn thương mại", "Cho phép các bên thỏa thuận người mua chỉ thị hãng tàu cấp Vận đơn On-board (On-board B/L) cho người bán để thanh toán L/C", "Bắt buộc người bán mua bảo hiểm mức A", "Chỉ áp dụng cho vận tải hàng không"],
      correctIndex: 1,
      explanation: "Incoterms 2020 bổ sung tùy chọn cho phép người mua chỉ thị người chuyên chở phát hành Vận đơn có ghi chú On-board cho người bán dưới điều kiện FCA."
    },
    {
      id: "c3_q14",
      chapter: 3,
      question: "Trong điều kiện FAS (Free Alongside Ship), ai là người làm thủ tục thông quan xuất khẩu?",
      options: ["Người mua", "Người bán", "Hãng tàu", "Đại lý bảo hiểm"],
      correctIndex: 1,
      explanation: "Từ Incoterms 2000 trở đi (kể cả 2020), người bán là bên làm thủ tục thông quan xuất khẩu trong điều kiện FAS."
    },
    {
      id: "c3_q15",
      chapter: 3,
      question: "Điều kiện nào trong Incoterms 2020 yêu cầu NGƯỜI MUA phải làm thủ tục thông quan XUẤT KHẨU?",
      options: ["EXW", "FCA", "FOB", "DAP"],
      correctIndex: 0,
      explanation: "EXW là điều kiện duy nhất mà người mua phải tự lo thủ tục thông quan xuất khẩu tại nước người bán."
    },
    {
      id: "c3_q16",
      chapter: 3,
      question: "Điều kiện nào trong Incoterms 2020 yêu cầu NGƯỜI BÁN phải làm thủ tục và nộp thuế NHẬP KHẨU?",
      options: ["DAP", "DPU", "DDP", "CIF"],
      correctIndex: 2,
      explanation: "DDP là điều kiện duy nhất người bán chịu trách nhiệm thông quan nhập khẩu và nộp thuế nhập khẩu tại nước đến."
    },
    {
      id: "c3_q17",
      chapter: 3,
      question: "Điều kiện DPU trong Incoterms 2020 được đổi tên từ điều kiện nào của Incoterms 2010?",
      options: ["DAF", "DES", "DAT", "DEQ"],
      correctIndex: 2,
      explanation: "DAT (Delivered at Terminal) trong Incoterms 2010 được đổi thành DPU (Delivered at Place Unloaded) trong Incoterms 2020 để nhấn mạnh địa điểm đến có thể là bất kỳ đâu, không chỉ nhà ga/bến bãi."
    },
    {
      id: "c3_q18",
      chapter: 3,
      question: "Trong điều kiện CPT (Carriage Paid To), rủi ro hàng hóa được chuyển từ người bán sang người mua khi nào?",
      options: ["Khi hàng đến địa điểm đích quy định", "Khi hàng được giao cho người chuyên chở đầu tiên tại nơi đi", "Khi hàng được dỡ xuống kho người mua", "Khi tàu cập cảng dỡ hàng"],
      correctIndex: 1,
      explanation: "CPT thuộc nhóm C: rủi ro chuyển giao sớm tại nơi đi khi người bán giao hàng cho người chuyên chở đầu tiên, dù người bán trả cước đến nơi đến."
    },
    {
      id: "c3_q19",
      chapter: 3,
      question: "Giá trị bảo hiểm tối thiểu mà người bán phải mua cho lô hàng theo điều kiện CIF và CIP là bao nhiêu?",
      options: ["100% giá trị FOB", "100% giá trị CIF/CIP", "110% giá trị CIF/CIP", "120% giá trị EXW"],
      correctIndex: 2,
      explanation: "Theo Incoterms 2020 (và UCP 600), mức bảo hiểm tối thiểu là 110% giá trị hợp đồng (giá CIF hoặc CIP), trong đó 10% dự phòng lợi nhuận kỳ vọng của người mua."
    },
    {
      id: "c3_q20",
      chapter: 3,
      question: "Một lô hàng có giá FOB = 100.000 USD, cước biển F = 5.000 USD, tỷ lệ phí bảo hiểm R = 0,5%, mua bảo hiểm 110% giá CIF. Giá CIF xấp xỉ bằng bao nhiêu?",
      options: ["105.000,00 USD", "105.580,69 USD", "105.525,00 USD", "110.500,00 USD"],
      correctIndex: 1,
      explanation: "CIF = (FOB + F) / (1 - 1.1 × R) = 105.000 / (1 - 1.1 × 0.005) = 105.000 / 0.9945 ≈ 105.580,69 USD."
    },
    {
      id: "c3_q21",
      chapter: 3,
      question: "Trong hai điều kiện DAP và DDP, điểm khác biệt cơ bản nhất giữa chúng là gì?",
      options: ["DAP chỉ dùng cho đường biển, DDP dùng cho mọi phương thức", "Trong DDP người bán làm thủ tục và nộp thuế nhập khẩu; trong DAP người mua làm thủ tục và nộp thuế nhập khẩu", "Trong DAP người bán phải dỡ hàng, trong DDP thì không", "Trong DDP người mua chịu rủi ro trên đường vận chuyển"],
      correctIndex: 1,
      explanation: "Cả DAP và DDP đều giao hàng trên phương tiện sẵn sàng dỡ tại nơi đến, khác nhau ở nghĩa vụ thông quan và nộp thuế nhập khẩu (DDP do người bán lo, DAP do người mua lo)."
    },
    {
      id: "c3_q22",
      chapter: 3,
      question: "Khi xuất khẩu gạo bằng tàu chuyến rời, người bán giao hàng lên tàu tại cảng bốc, làm thủ tục xuất khẩu; người mua tự thuê tàu và mua bảo hiểm. Điều kiện Incoterms 2020 phù hợp là:",
      options: ["EXW", "FAS", "FOB", "CIF"],
      correctIndex: 2,
      explanation: "Hàng rời vận chuyển đường biển, người bán giao lên tàu tại cảng đi và thông quan XK, người mua thuê tàu và mua bảo hiểm → FOB."
    },
    {
      id: "c3_q23",
      chapter: 3,
      question: "Trong các điều kiện Incoterms 2020, những điều kiện nào bắt buộc một bên (người bán) phải có nghĩa vụ mua bảo hiểm hàng hóa?",
      options: ["FOB và FCA", "CFR và CPT", "CIF và CIP", "DAP và DDP"],
      correctIndex: 2,
      explanation: "Chỉ có 2 điều kiện CIF và CIP quy định nghĩa vụ bắt buộc mua bảo hiểm hàng hóa cho người bán."
    },
    {
      id: "c3_q24",
      chapter: 3,
      question: "Khi một doanh nghiệp Việt Nam nhập khẩu nguyên liệu theo điều kiện FOB, ai là người phải ký hợp đồng thuê tàu chặng chính?",
      options: ["Người bán nước ngoài", "Doanh nghiệp nhập khẩu Việt Nam (Người mua)", "Hải quan cửa khẩu", "Công ty bảo hiểm"],
      correctIndex: 1,
      explanation: "Theo điều kiện FOB, người mua (nhà nhập khẩu) có nghĩa vụ thuê phương tiện vận tải chính và thông báo tên tàu, thời gian cho người bán."
    },
    {
      id: "c3_q25",
      chapter: 3,
      question: "Trong hạch toán kế toán hàng nhập khẩu theo điều kiện CFR, khi hàng đã được xếp lên tàu tại cảng bốc (nhưng chưa về đến cảng nhập khẩu), kế toán người mua ghi nhận hàng hóa vào tài khoản nào?",
      options: ["TK 151 - Hàng mua đang đi đường", "TK 511 - Doanh thu bán hàng", "TK 641 - Chi phí bán hàng", "Chưa được phép ghi nhận vì chưa nhận hàng"],
      correctIndex: 0,
      explanation: "Rủi ro và quyền kiểm soát tài sản trong CFR đã chuyển sang người mua tại cảng bốc, nên kế toán ghi Nợ TK 151 (Hàng mua đang đi đường) / Có TK 331."
    },
    {
      id: "c3_q26",
      chapter: 3,
      question: "Trong Incoterms 2020, phạm vi áp dụng của bộ quy tắc này đối với loại hàng hóa là:",
      options: ["Áp dụng cho cả hàng hóa hữu hình và dịch vụ tư vấn vô hình", "Chỉ áp dụng cho việc mua bán hàng hóa hữu hình", "Chỉ áp dụng cho hàng hóa vận chuyển bằng container", "Chỉ áp dụng cho thương mại quốc tế, không dùng được trong nội địa"],
      correctIndex: 1,
      explanation: "Incoterms chỉ áp dụng cho hàng hóa hữu hình (tangible goods), dùng được cho cả thương mại quốc tế và nội địa."
    },
    {
      id: "c3_q27",
      chapter: 3,
      question: "Nếu hợp đồng ghi 'CIF Hai Phong Port, Incoterms 2020', địa điểm 'Hai Phong Port' là địa điểm gì?",
      options: ["Cảng bốc hàng (nơi chuyển rủi ro)", "Cảng đến quy định (nơi người bán trả cước phí vận tải tới)", "Kho của người bán", "Địa điểm chuyển giao rủi ro hàng hóa"],
      correctIndex: 1,
      explanation: "Trong nhóm C (CFR, CIF, CPT, CIP), địa điểm ghi sau điều kiện Incoterms là địa điểm ĐẾN (nơi phân chia chi phí), không phải nơi chuyển rủi ro."
    },
    {
      id: "c3_q28",
      chapter: 3,
      question: "Trong điều kiện EXW, nếu người bán giúp người mua bốc hàng lên xe tại kho của người bán nhưng hàng bị rơi vỡ trong lúc bốc, ai chịu rủi ro theo quy tắc chuẩn EXW?",
      options: ["Người bán chịu hoàn toàn", "Người mua chịu rủi ro và chi phí (vì nghĩa vụ bốc hàng thuộc về người mua)", "Hãng bảo hiểm tự động bồi thường", "Chính phủ chịu"],
      correctIndex: 1,
      explanation: "Theo EXW, rủi ro chuyển sang người mua trước khi bốc hàng; người mua tự chịu rủi ro bốc hàng tại cơ sở người bán."
    },
    {
      id: "c3_q29",
      chapter: 3,
      question: "Sự thay đổi nào sau đây trong Incoterms 2020 liên quan đến việc vận chuyển bằng phương tiện tự có của người bán hoặc người mua?",
      options: ["Cấm tuyệt đối việc dùng phương tiện tự có", "Cho phép người mua (trong FCA) hoặc người bán (trong DAP, DPU, DDP) dùng phương tiện vận tải của chính mình thay vì phải thuê bên thứ ba", "Chỉ cho phép dùng phương tiện tự có trong điều kiện CIF", "Bắt buộc mọi điều kiện phải thuê hãng tàu quốc tế"],
      correctIndex: 1,
      explanation: "Incoterms 2020 thừa nhận thực tế các bên có thể tự thu xếp vận tải bằng phương tiện riêng trong các điều kiện FCA, DAP, DPU, DDP."
    },
    {
      id: "c3_q30",
      chapter: 3,
      question: "Tại sao thói quen 'Xuất khẩu FOB, Nhập khẩu CIF' lâu nay của doanh nghiệp Việt Nam thường bị đánh giá là làm mất quyền chủ động và chảy máu ngoại tệ dịch vụ?",
      options: ["Vì giá FOB luôn cao hơn giá CIF", "Vì doanh nghiệp Việt Nam nhường quyền thuê tàu và mua bảo hiểm cho đối tác nước ngoài, làm mất cơ hội phát triển ngành logistics và bảo hiểm trong nước", "Vì FOB bị cấm trong Incoterms 2020", "Vì xuất khẩu FOB phải nộp thuế nhập khẩu ở nước ngoài"],
      correctIndex: 1,
      explanation: "Xuất FOB - Nhập CIF khiến quyền thuê tàu và mua bảo hiểm đều rơi vào tay đối tác nước ngoài, doanh nghiệp Việt Nam mất chủ động về lịch tàu, cước phí và không thu được giá trị gia tăng từ dịch vụ logistics/bảo hiểm."
    },
    {
      id: "c3_q31",
      chapter: 3,
      question: "Trong Incoterms 2020, điều kiện nào người bán chịu chi phí vận chuyển chính nhưng không chịu rủi ro trong quá trình vận chuyển chính?",
      options: ["FOB", "CFR, CIF, CPT, CIP", "DAP, DDP", "EXW"],
      correctIndex: 1,
      explanation: "Nhóm C gồm 4 điều kiện CFR, CIF, CPT, CIP có điểm chuyển rủi ro tại nơi đi tách biệt với điểm phân chia chi phí vận chuyển chính tại nơi đến."
    },
    {
      id: "c3_q32",
      chapter: 3,
      question: "Trong điều kiện DDP, người bán KHÔNG có nghĩa vụ nào sau đây?",
      options: ["Dỡ hàng khỏi phương tiện vận tải tại nơi đến (trừ khi có thỏa thuận khác)", "Nộp thuế nhập khẩu", "Vận chuyển hàng đến nơi quy định", "Làm thủ tục thông quan nhập khẩu"],
      correctIndex: 0,
      explanation: "Trong DDP, người bán giao hàng trên phương tiện vận tải sẵn sàng để dỡ tại nơi đến; nghĩa vụ dỡ hàng thuộc về người mua (chỉ có DPU bắt buộc người bán dỡ hàng)."
    },
    {
      id: "c3_q33",
      chapter: 3,
      question: "Trong điều kiện CIP, rủi ro chuyển giao tại nơi giao hàng cho người vận chuyển, nhưng chi phí chuyển giao tại đâu?",
      options: ["Nơi giao hàng cho người vận chuyển", "Nơi đến quy định", "Cảng đi", "Cảng đến"],
      correctIndex: 1,
      explanation: "CIP thuộc nhóm C dùng cho mọi phương thức vận tải: rủi ro chuyển tại nơi đi khi giao cho người chuyên chở đầu tiên, còn chi phí vận tải và bảo hiểm do người bán chịu đến nơi đến quy định."
    },
    {
      id: "c3_q34",
      chapter: 3,
      question: "Trong điều kiện CFR, ai là người thuê tàu và trả cước phí vận tải biển?",
      options: ["Người mua", "Người bán", "Đại lý hải quan", "Người môi giới"],
      correctIndex: 1,
      explanation: "CFR (Cost and Freight) yêu cầu người bán chịu trách nhiệm ký hợp đồng thuê tàu và trả cước phí vận tải biển đưa hàng tới cảng đến quy định."
    },
    {
      id: "c3_q35",
      chapter: 3,
      question: "Chi phí dỡ hàng tại cảng đến trong điều kiện CFR do ai chịu?",
      options: ["Luôn là người bán", "Luôn là người mua", "Người mua, trừ khi hợp đồng vận tải quy định chi phí này do người bán chịu", "Hãng tàu chịu"],
      correctIndex: 2,
      explanation: "Theo CFR Incoterms 2020, người mua chịu chi phí dỡ hàng tại cảng đến, trừ trường hợp chi phí dỡ hàng đã được tính gộp trong hợp đồng vận tải mà người bán ký với hãng tàu."
    }
  ],
  essays: [
    {
      id: "c3_e1",
      chapter: 3,
      type: "theory",
      question: "Trình bày mục đích, phạm vi sử dụng và cách phân loại 11 điều kiện thương mại trong Incoterms 2020.",
      keywords: ["ICC", "chi phí", "rủi ro", "hàng hóa hữu hình", "mọi phương thức vận tải", "đường biển"],
      sampleAnswer: "1. Mục đích: Incoterms 2020 do Phòng Thương mại Quốc tế (ICC) ban hành nhằm chuẩn hóa việc phân chia chi phí, rủi ro và trách nhiệm giao nhận, thông quan, bảo hiểm giữa người bán và người mua.\n2. Phạm vi: Chỉ áp dụng cho mua bán hàng hóa hữu hình; sử dụng được cho cả thương mại quốc tế và nội địa. Không điều chỉnh việc chuyển giao quyền sở hữu hàng hóa hay phương thức thanh toán.\n3. Phân loại 11 điều kiện thành 2 nhóm:\n- Nhóm 1 (7 điều kiện dùng cho mọi phương thức vận tải): EXW, FCA, CPT, CIP, DAP, DPU, DDP.\n- Nhóm 2 (4 điều kiện chỉ dùng cho vận tải đường biển và đường thủy nội địa): FAS, FOB, CFR, CIF."
    },
    {
      id: "c3_e2",
      chapter: 3,
      type: "theory",
      question: "Trình bày nội dung cốt lõi của các điều kiện EXW, DPU và DDP trong Incoterms 2020 (địa điểm chuyển rủi ro, trách nhiệm thông quan, bốc dỡ hàng).",
      keywords: ["EXW", "DPU", "DDP", "tối thiểu", "dỡ hàng", "thuế nhập khẩu"],
      sampleAnswer: "1. EXW (Ex Works - Giao tại xưởng): Nghĩa vụ tối thiểu của người bán. Rủi ro chuyển tại kho/xưởng người bán trước khi bốc hàng lên xe. Người mua chịu rủi ro bốc hàng, tự làm thủ tục thông quan xuất khẩu và nhập khẩu.\n2. DPU (Delivered at Place Unloaded - Giao hàng đã dỡ tại nơi đến): Thay thế DAT 2010. Rủi ro chuyển tại nơi đến SAU KHI hàng hóa đã được dỡ xuống khỏi phương tiện vận tải. Là điều kiện duy nhất yêu cầu người bán dỡ hàng tại nơi đến; người bán thông quan XK, người mua thông quan NK.\n3. DDP (Delivered Duty Paid - Giao hàng đã nộp thuế): Nghĩa vụ tối đa của người bán. Người bán chịu mọi chi phí, rủi ro đưa hàng tới điểm đến (sẵn sàng dỡ) VÀ làm thủ tục, nộp thuế nhập khẩu."
    },
    {
      id: "c3_e3",
      chapter: 3,
      type: "theory",
      question: "Trình bày nội dung quy tắc CIF và CIP trong Incoterms 2020. Nêu rõ sự khác biệt về phương thức vận tải, điểm chuyển rủi ro và nghĩa vụ mua bảo hiểm.",
      keywords: ["CIF", "CIP", "ICC (C)", "ICC (A)", "110%", "cảng bốc", "người chuyên chở đầu tiên"],
      sampleAnswer: "1. Điểm giống nhau: Đều thuộc nhóm C (điểm chuyển rủi ro tại nơi đi tách biệt với điểm phân chia chi phí tại nơi đến); người bán đều trả cước vận tải chính và bắt buộc mua bảo hiểm tối thiểu 110% giá trị hợp đồng.\n2. Điểm khác nhau:\n- Phương thức vận tải: CIF chỉ dùng cho đường biển và đường thủy nội địa; CIP dùng cho mọi phương thức vận tải (bao gồm container, hàng không, đa phương thức).\n- Điểm chuyển rủi ro: CIF chuyển khi hàng xếp lên boong tàu (on board) tại cảng bốc; CIP chuyển khi giao hàng cho người chuyên chở đầu tiên.\n- Mức bảo hiểm tối thiểu (điểm mới Incoterms 2020): CIF giữ mức tối thiểu ICC (C) (phạm vi hẹp); CIP nâng lên mức tối đa ICC (A) (All Risks - mọi rủi ro)."
    },
    {
      id: "c3_e4",
      chapter: 3,
      type: "analysis",
      question: "So sánh cặp điều kiện FOB với FCA, CFR với CPT, CIF với CIP. Giải thích vì sao đối với hàng đóng trong container nên sử dụng FCA, CPT, CIP thay vì FOB, CFR, CIF?",
      keywords: ["container", "bãi CY", "rủi ro", "on board", "người chuyên chở", "kiểm soát hàng"],
      sampleAnswer: "1. So sánh:\n- FOB/CFR/CIF chỉ dùng cho đường biển và chuyển rủi ro khi hàng đã lên boong tàu (on board) tại cảng bốc.\n- FCA/CPT/CIP dùng cho mọi phương thức vận tải và chuyển rủi ro sớm hơn: ngay khi giao hàng cho người chuyên chở (đầu tiên) tại địa điểm chỉ định (ví dụ bãi container CY).\n- Ngoài ra CIP bắt buộc bảo hiểm ICC (A) cao hơn ICC (C) của CIF.\n\n2. Lý do nên dùng FCA/CPT/CIP cho hàng container:\n- Hàng container được người bán giao cho hãng tàu/người chuyên chở tại bãi CY hoặc kho CFS nhiều ngày trước khi xếp lên tàu.\n- Nếu dùng FOB/CFR/CIF, người bán đã mất quyền kiểm soát vật lý đối với container nhưng vẫn phải gánh chịu rủi ro tổn thất cho đến khi container được cẩu lên boong tàu. Dùng FCA/CPT/CIP giúp chuyển rủi ro đúng thời điểm người bán bàn giao hàng thực tế."
    },
    {
      id: "c3_e5",
      chapter: 3,
      type: "analysis",
      question: "Phân tích quan điểm: 'Các doanh nghiệp Việt Nam có nên tiếp tục duy trì thói quen Xuất khẩu theo điều kiện FOB và Nhập khẩu theo điều kiện CIF nữa hay không? Tại sao?'",
      keywords: ["quyền thuê tàu", "bảo hiểm", "chảy máu ngoại tệ", "chủ động", "logistics", "CIF", "FOB"],
      sampleAnswer: "1. Quan điểm: Doanh nghiệp Việt Nam KHÔNG nên tiếp tục phụ thuộc vào thói quen 'Xuất FOB, Nhập CIF' mà cần từng bước chuyển sang 'Xuất CIF/CIP, Nhập FOB/FCA' khi có đủ năng lực.\n2. Lý do:\n- Xuất FOB và Nhập CIF khiến quyền thuê tàu và mua bảo hiểm hoàn toàn thuộc về đối tác nước ngoài, gây chảy máu ngoại tệ dịch vụ và kìm hãm ngành logistics, bảo hiểm nội địa.\n- Doanh nghiệp mất quyền chủ động về lịch tàu, thời gian giao hàng và dễ bị ép phụ phí cảng đích (local charges) bất hợp lý.\n- Tuy nhiên, khi doanh nghiệp còn nhỏ, thiếu kinh nghiệm thuê tàu quốc tế hoặc gặp biến động cước biển cực mạnh thì xuất FOB giúp giảm rủi ro biến động cước vận tải. Do đó cần chuyển đổi có lộ trình, nâng cao năng lực logistics."
    },
    {
      id: "c3_e6",
      chapter: 3,
      type: "analysis",
      question: "Phân tích các điểm thay đổi quan trọng nhất của Incoterms 2020 so với Incoterms 2010.",
      keywords: ["DAT", "DPU", "CIP", "ICC (A)", "FCA", "On-board", "phương tiện tự có"],
      sampleAnswer: "Các điểm thay đổi nổi bật của Incoterms 2020 so với 2010 gồm:\n1. Đổi tên điều kiện DAT (Delivered at Terminal) thành DPU (Delivered at Place Unloaded) để làm rõ địa điểm giao hàng dỡ xuống có thể là bất kỳ đâu chứ không chỉ nhà ga/bến bãi.\n2. Nâng mức bảo hiểm tối thiểu bắt buộc của điều kiện CIP lên mức tối đa ICC (A) (All Risks), trong khi CIF vẫn giữ mức tối thiểu ICC (C).\n3. Điều kiện FCA bổ sung cơ chế cho phép người mua chỉ thị hãng tàu cấp Vận đơn có ghi chú On-board cho người bán nhằm đáp ứng yêu cầu thanh toán L/C.\n4. Thừa nhận việc sử dụng phương tiện vận tải tự có của người mua (FCA) hoặc người bán (DAP, DPU, DDP) thay vì bắt buộc thuê bên thứ ba.\n5. Phân định rõ ràng hơn các yêu cầu liên quan đến an ninh vận tải và phân bổ chi phí giữa hai bên."
    },
    {
      id: "c3_e7",
      chapter: 3,
      type: "analysis",
      question: "Phân tích nhận định: 'Xuất khẩu theo điều kiện FOB an toàn hơn xuất khẩu theo điều kiện CIF'. Nhận định này đúng hay sai? Giải thích.",
      keywords: ["rủi ro vận tải", "cảng bốc", "biến động cước", "quyền kiểm soát", "bảo hiểm", "FOB", "CIF"],
      sampleAnswer: "Nhận định này chỉ ĐÚNG MỘT PHẦN và cần phân tích theo hai khía cạnh:\n1. Về rủi ro tổn thất hàng hóa trên biển: FOB và CIF có ĐỊA ĐIỂM CHUYỂN RỦI RO GIỐNG NHAU (đều tại cảng bốc khi hàng đã xếp lên boong tàu). Do đó nói FOB an toàn hơn CIF về rủi ro vận tải biển là SAI.\n2. Khía cạnh FOB có thể an toàn hơn: Người bán không phải chịu rủi ro biến động tăng giá cước tàu biển và phí bảo hiểm sau khi ký hợp đồng.\n3. Khía cạnh CIF có thể an toàn hơn: Người bán tự thuê tàu uy tín, chủ động lấy Vận đơn gốc sớm để xuất trình thanh toán L/C đúng hạn, tránh tình trạng tàu do người mua chỉ định đến trễ hoặc không có tàu."
    },
    {
      id: "c3_e8",
      chapter: 3,
      type: "calculation",
      question: "Một doanh nghiệp Việt Nam xuất khẩu lô hàng cà phê sang Đức có giá FOB Cảng Cát Lái là 120.000 USD. Cước vận tải biển (F) từ Cát Lái đến Hamburg là 6.500 USD. Tỷ lệ phí bảo hiểm (R) là 0,4% và theo tập quán quốc tế phải mua bảo hiểm bằng 110% giá trị CIF. Hãy tính giá CFR, giá CIF và số tiền phí bảo hiểm (I) của lô hàng.",
      keywords: ["126.500", "127.059", "559", "CIF", "CFR", "110%"],
      sampleAnswer: "Áp dụng công thức quy đổi giá Incoterms:\n1. Giá CFR = FOB + F = 120.000 + 6.500 = 126.500 USD.\n2. Công thức tính giá CIF khi mua bảo hiểm 110% giá trị CIF (R = 0,4% = 0,004):\n   CIF = (FOB + F) / (1 - 1,1 × R)\n   CIF = 126.500 / (1 - 1,1 × 0,004) = 126.500 / (1 - 0,0044) = 126.500 / 0,9956 ≈ 127.059,06 USD.\n3. Số tiền phí bảo hiểm (I):\n   I = CIF - CFR = 127.059,06 - 126.500 = 559,06 USD.\n   (Kiểm tra lại: I = 110% × 127.059,06 × 0,4% = 559,06 USD — Chính xác)."
    },
    {
      id: "c3_e9",
      chapter: 3,
      type: "calculation",
      question: "Một nhà xuất khẩu gạo ở Đồng bằng Sông Cửu Long xuất khẩu 20.000 MT gạo đóng bao cho nhà nhập khẩu Singapore. Hãy chọn điều kiện Incoterms 2020 thích hợp và giải thích ngắn gọn cho 5 tình huống:\n1) Giao tại kho người bán, người mua tự lo thủ tục XK & NK.\n2) Người bán thuê tàu biển và mua bảo hiểm mức tối thiểu cho hàng.\n3) Người bán thuê tàu biển chở tới cảng đến, người mua tự mua bảo hiểm.\n4) Hàng giao cho người vận tải tại kho người bán, người bán thông quan XK, người mua thuê vận tải và mua bảo hiểm.\n5) Người bán giao hàng lên boong tàu tại cảng bốc và thông quan XK, người mua thuê tàu và mua bảo hiểm.",
      keywords: ["EXW", "CIF", "CFR", "FCA", "FOB"],
      sampleAnswer: "Lựa chọn điều kiện Incoterms 2020 phù hợp:\n1. Tình huống 1: EXW (Ex Works) — Người bán giao tại kho, người mua tự bốc hàng và tự làm thủ tục xuất khẩu, nhập khẩu.\n2. Tình huống 2: CIF (Cost, Insurance and Freight) — Vận tải biển, người bán thuê tàu và mua bảo hiểm tối thiểu ICC (C).\n3. Tình huống 3: CFR (Cost and Freight) — Vận tải biển, người bán trả cước tàu đến cảng đích, người mua tự mua bảo hiểm.\n4. Tình huống 4: FCA (Free Carrier) — Giao cho người chuyên chở, người bán làm thủ tục xuất khẩu, người mua thuê phương tiện vận tải chính và mua bảo hiểm.\n5. Tình huống 5: FOB (Free On Board) — Vận tải biển, người bán thông quan XK và xếp hàng lên tàu tại cảng bốc, người mua thuê tàu và mua bảo hiểm."
    },
    {
      id: "c3_e10",
      chapter: 3,
      type: "calculation",
      question: "Công ty A nhập khẩu lô máy móc theo giá EXW tại xưởng người bán ở Tokyo là 80.000 USD. Các chi phí phát sinh tiếp theo gồm: bốc hàng và vận chuyển nội địa ra cảng Tokyo: 1.200 USD; phí thông quan xuất khẩu tại Nhật: 300 USD; phí xếp hàng lên tàu (THC/loading): 500 USD; cước tàu biển từ Tokyo về Hải Phòng: 3.000 USD; tỷ lệ phí bảo hiểm đường biển R = 0,5% (mua bảo hiểm 110% CIF). Hãy tính giá trị lô hàng theo các điều kiện: FAS, FOB, CFR và CIF Cảng Hải Phòng.",
      keywords: ["81.500", "82.000", "85.000", "85.470", "470"],
      sampleAnswer: "Tính giá trị lô hàng theo từng điều kiện Incoterms 2020:\n1. Giá FAS Cảng Tokyo = EXW + Bốc hàng & vận chuyển nội địa + Thông quan XK\n   = 80.000 + 1.200 + 300 = 81.500 USD.\n2. Giá FOB Cảng Tokyo = FAS + Phí xếp hàng lên boong tàu\n   = 81.500 + 500 = 82.000 USD.\n3. Giá CFR Cảng Hải Phòng = FOB + Cước tàu biển\n   = 82.000 + 3.000 = 85.000 USD.\n4. Giá CIF Cảng Hải Phòng (với R = 0,5% = 0,005, bảo hiểm 110% CIF):\n   CIF = CFR / (1 - 1,1 × R) = 85.000 / (1 - 1,1 × 0,005) = 85.000 / 0,9945 ≈ 85.470,09 USD.\n   (Phí bảo hiểm I = 85.470,09 - 85.000 = 470,09 USD)."
    }
  ]
};
