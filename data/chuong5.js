window.XNK_DATA = window.XNK_DATA || {};
window.XNK_DATA.chuong5 = {
  id: 5,
  title: "Chương 5: Tỷ giá Hối đoái",
  summary: {
    overview: `
      <h3>1. Khái niệm &amp; Phương pháp yết tỷ giá</h3>
      <ul>
        <li><strong>Khái niệm:</strong> Tỷ giá hối đoái (TGHĐ) là giá cả của một đơn vị tiền tệ nước này được biểu thị bằng số lượng đơn vị tiền tệ nước khác.</li>
        <li><strong>Cấu trúc cặp tỷ giá (A/B):</strong> <strong>A</strong> là <em>Đồng tiền yết giá</em> (Base Currency, luôn bằng 1 đơn vị); <strong>B</strong> là <em>Đồng tiền định giá</em> (Terms/Counter Currency).</li>
        <li><strong>Hai phương pháp yết giá:</strong>
          <ul>
            <li><strong>Yết giá trực tiếp (Direct):</strong> <code>1 Ngoại tệ = x Nội tệ</code> (áp dụng tại VN, Nhật, đa số các nước). Khi x tăng → ngoại tệ lên giá, nội tệ mất giá.</li>
            <li><strong>Yết giá gián tiếp (Indirect):</strong> <code>1 Nội tệ = y Ngoại tệ</code> (áp dụng tại Anh GBP, Eurozone EUR, Úc AUD, New Zealand NZD). Khi y tăng → nội tệ lên giá.</li>
          </ul>
        </li>
        <li><strong>Tỷ giá Mua (Bid) &amp; Tỷ giá Bán (Ask):</strong> Luôn đứng trên góc độ của <strong>Ngân hàng</strong> đối với <em>đồng tiền yết giá</em>. Quy tắc bất biến: <code>Bid &lt; Ask</code>. Chênh lệch <code>Spread = Ask - Bid</code>.</li>
      </ul>

      <h3>2. Phân loại Tỷ giá &amp; Tỷ giá thực tế (RER)</h3>
      <ul>
        <li>Theo chế độ quản lý: Tỷ giá cố định, Tỷ giá thả nổi hoàn toàn, Tỷ giá thả nổi có quản lý (Việt Nam đang áp dụng).</li>
        <li>Theo kỳ hạn thanh toán: Tỷ giá giao ngay (<strong>Spot</strong> - thanh toán T+2) và Tỷ giá kỳ hạn (<strong>Forward</strong> - phòng ngừa rủi ro tỷ giá).</li>
        <li>Theo lạm phát: Tỷ giá danh nghĩa (NER) và Tỷ giá thực tế: <code>RER = NER × (P* / P)</code>. Khi RER &gt; 1 (hoặc RER tăng) → hàng trong nước rẻ tương đối → tăng sức cạnh tranh xuất khẩu.</li>
      </ul>

      <h3>3. Ba công thức tính Tỷ giá chéo (Cross Rate) — CỰC KỲ QUAN TRỌNG</h3>
      <table class="summary-table">
        <thead>
          <tr><th>Trường hợp</th><th>Cặp đã biết</th><th>Tính Bid(A/B)</th><th>Tính Ask(A/B)</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>TH1: Cùng định giá</strong></td><td>USD/A và USD/B</td><td><code>Bid(USD/B) / Ask(USD/A)</code></td><td><code>Ask(USD/B) / Bid(USD/A)</code></td></tr>
          <tr><td><strong>TH2: Cùng yết giá</strong></td><td>A/USD và B/USD</td><td><code>Bid(A/USD) / Ask(B/USD)</code></td><td><code>Ask(A/USD) / Bid(B/USD)</code></td></tr>
          <tr><td><strong>TH3: Hỗn hợp (khác vị trí)</strong></td><td>A/USD và USD/B</td><td><code>Bid(A/USD) × Bid(USD/B)</code></td><td><code>Ask(A/USD) × Ask(USD/B)</code></td></tr>
        </tbody>
      </table>

      <h3>4. Công thức tính Tỷ giá kỳ hạn (Forward Rate)</h3>
      <ul>
        <li><code>F_mua = S_mua × [1 + (r_định_giá_huy_động - r_yết_giá_cho_vay) × t / 360]</code> (hoặc <code>S_mua × (1 + r_B_mua × t/360) / (1 + r_A_bán × t/360)</code>).</li>
        <li><code>F_bán = S_bán × [1 + (r_định_giá_cho_vay - r_yết_giá_huy_động) × t / 360]</code> (hoặc <code>S_bán × (1 + r_B_bán × t/360) / (1 + r_A_mua × t/360)</code>).</li>
      </ul>

      <h3>5. Các nhân tố ảnh hưởng &amp; Biện pháp điều chỉnh TGHĐ của NHTW</h3>
      <ul>
        <li><strong>Nhân tố ảnh hưởng:</strong> Chênh lệch lạm phát (Thuyết PPP: lạm phát cao → nội tệ mất giá → tỷ giá trực tiếp tăng); Chênh lệch lãi suất thực (lãi suất cao → hút vốn FPI → nội tệ lên giá); Cán cân thanh toán BOP (bội thu → tỷ giá giảm; bội chi → tỷ giá tăng); Tăng trưởng kinh tế; Tâm lý/đầu cơ; Can thiệp của NHTW.</li>
        <li><strong>Biện pháp điều chỉnh của NHTW:</strong> Chính sách chiết khấu (lãi suất); Chính sách hối đoái (mua/bán trực tiếp ngoại tệ); Quỹ bình ổn hối đoái; Phá giá tiền tệ (chủ động làm giảm giá nội tệ → khuyến khích XK); Nâng giá tiền tệ (chủ động tăng giá nội tệ).</li>
      </ul>
    `,
    keyNotes: [
      "MẸO NHỚ 3 CÔNG THỨC TỶ GIÁ CHÉO: 'CÙNG vị trí thì CHIA CHÉO (Bid/Ask và Ask/Bid); KHÁC vị trí thì NHÂN THUẬN (Bid×Bid và Ask×Ask)'.",
      "Luôn kiểm tra lại kết quả tính tỷ giá chéo: Bid(A/B) BẮT BUỘC phải nhỏ hơn Ask(A/B)!",
      "Khi Khách hàng BÁN đồng tiền yết giá → Ngân hàng MUA vào → Dùng tỷ giá BID. Khi Khách hàng MUA đồng tiền yết giá → Ngân hàng BÁN ra → Dùng tỷ giá ASK.",
      "Giao dịch giao ngay (Spot) thanh toán chậm nhất sau 2 ngày làm việc (T+2).",
      "Phá giá tiền tệ làm giảm giá trị đồng nội tệ (tỷ giá trực tiếp tăng) → hàng xuất khẩu rẻ hơn bằng ngoại tệ → kích thích xuất khẩu, hạn chế nhập khẩu."
    ]
  },
  mcqs: [
    {
      id: "c5_q1",
      chapter: 5,
      question: "Trong cặp tỷ giá niêm yết USD/VND = 25.100 - 25.480, đồng tiền nào là đồng tiền yết giá (Base Currency) và đồng tiền nào là đồng tiền định giá?",
      options: ["VND là yết giá, USD là định giá", "USD là yết giá, VND là định giá", "Cả hai đều là đồng tiền yết giá", "Cả hai đều là đồng tiền định giá"],
      correctIndex: 1,
      explanation: "Đồng tiền đứng trước dấu gạch chéo (USD) là đồng tiền yết giá (cố định 1 đơn vị); đồng tiền đứng sau (VND) là đồng tiền định giá."
    },
    {
      id: "c5_q2",
      chapter: 5,
      question: "Tại Việt Nam, việc ngân hàng niêm yết 1 USD = 25.400 VND thuộc phương pháp yết giá nào?",
      options: ["Yết giá gián tiếp (Indirect Quotation)", "Yết giá trực tiếp (Direct Quotation)", "Yết giá chéo", "Yết giá kỳ hạn"],
      correctIndex: 1,
      explanation: "Yết giá trực tiếp biểu thị 1 đơn vị ngoại tệ bằng bao nhiêu đơn vị nội tệ (1 Ngoại tệ = x Nội tệ)."
    },
    {
      id: "c5_q3",
      chapter: 5,
      question: "Những đồng tiền nào sau đây theo thông lệ thị trường ngoại hối quốc tế thường áp dụng phương pháp yết giá GIÁN TIẾP với USD?",
      options: ["JPY, VND, CAD, CHF", "GBP, EUR, AUD, NZD", "CNY, THB, SGD, KRW", "VND, THB, IDR, MYR"],
      correctIndex: 1,
      explanation: "GBP, EUR, AUD, NZD là các đồng tiền áp dụng yết giá gián tiếp (đứng trước USD: GBP/USD, EUR/USD, AUD/USD, NZD/USD)."
    },
    {
      id: "c5_q4",
      chapter: 5,
      question: "Tỷ giá mua (Bid Rate) và Tỷ giá bán (Ask Rate) luôn được xác định đứng trên góc độ của chủ thể nào?",
      options: ["Khách hàng cá nhân", "Doanh nghiệp xuất khẩu", "Ngân hàng niêm yết tỷ giá", "Cơ quan Hải quan"],
      correctIndex: 2,
      explanation: "Bid là giá ngân hàng mua vào đồng tiền yết giá; Ask là giá ngân hàng bán ra đồng tiền yết giá; luôn thỏa mãn Bid < Ask."
    },
    {
      id: "c5_q5",
      chapter: 5,
      question: "Một doanh nghiệp xuất khẩu Việt Nam muốn BÁN 100.000 USD lấy VND. Ngân hàng niêm yết USD/VND = 25.100 - 25.480. Ngân hàng sẽ áp dụng tỷ giá nào?",
      options: ["25.100 (Tỷ giá Mua - Bid)", "25.480 (Tỷ giá Bán - Ask)", "25.290 (Tỷ giá bình quân)", "25.000"],
      correctIndex: 0,
      explanation: "Khách hàng bán USD (đồng yết giá) nghĩa là Ngân hàng MUA USD → áp dụng tỷ giá Bid = 25.100."
    },
    {
      id: "c5_q6",
      chapter: 5,
      question: "Một doanh nghiệp nhập khẩu cần MUA 50.000 USD bằng VND để trả tiền hàng. Ngân hàng niêm yết USD/VND = 25.100 - 25.480. Doanh nghiệp phải chi bao nhiêu VND?",
      options: ["1.255.000.000 VND", "1.274.000.000 VND", "1.264.500.000 VND", "1.250.000.000 VND"],
      correctIndex: 1,
      explanation: "Khách hàng mua USD nghĩa là Ngân hàng BÁN USD → áp dụng tỷ giá Ask = 25.480. Số tiền VND = 50.000 × 25.480 = 1.274.000.000 VND."
    },
    {
      id: "c5_q7",
      chapter: 5,
      question: "Khoản chênh lệch giữa tỷ giá bán (Ask) và tỷ giá mua (Bid) của ngân hàng được gọi là gì?",
      options: ["Arbitrage", "Spread", "Swap", "Hedging"],
      correctIndex: 1,
      explanation: "Spread = Ask - Bid là chênh lệch tỷ giá mua bán, là nguồn thu bù đắp chi phí và tạo lợi nhuận cho ngân hàng."
    },
    {
      id: "c5_q8",
      chapter: 5,
      question: "Trong giao dịch ngoại hối giao ngay (Spot Transaction), thời hạn thanh toán thực tế chậm nhất theo thông lệ quốc tế là bao lâu?",
      options: ["Ngay trong vòng 1 giờ", "Trong vòng 2 ngày làm việc tiếp theo (T+2)", "Sau 30 ngày kể từ ngày ký", "Sau 90 ngày kể từ ngày ký"],
      correctIndex: 1,
      explanation: "Giao dịch giao ngay (Spot) hoàn tất thanh toán chậm nhất vào ngày làm việc thứ hai (T+2) kể từ ngày giao dịch."
    },
    {
      id: "c5_q9",
      chapter: 5,
      question: "Cho biết EUR/USD = 1,0820 - 1,0870 và USD/JPY = 155,20 - 155,80. Công thức tính tỷ giá chéo Bid(EUR/JPY) và Ask(EUR/JPY) là:",
      options: ["Bid = 1,0820 / 155,80; Ask = 1,0870 / 155,20", "Bid = 1,0820 × 155,20; Ask = 1,0870 × 155,80", "Bid = 155,20 / 1,0870; Ask = 155,80 / 1,0820", "Bid = 1,0820 × 155,80; Ask = 1,0870 × 155,20"],
      correctIndex: 1,
      explanation: "EUR và JPY ở hai vị trí khác nhau so với USD (TH3: EUR/USD và USD/JPY) → áp dụng quy tắc nhân thuận: Bid = Bid × Bid; Ask = Ask × Ask."
    },
    {
      id: "c5_q10",
      chapter: 5,
      question: "Với EUR/USD = 1,0820 - 1,0870 và USD/JPY = 155,20 - 155,80, tỷ giá chéo EUR/JPY bằng bao nhiêu (làm tròn 2 chữ số thập phân)?",
      options: ["167,93 - 169,35", "168,58 - 168,70", "142,78 - 144,00", "167,10 - 170,20"],
      correctIndex: 0,
      explanation: "Bid(EUR/JPY) = 1,0820 × 155,20 = 167,9264 ≈ 167,93; Ask(EUR/JPY) = 1,0870 × 155,80 = 169,3546 ≈ 169,35."
    },
    {
      id: "c5_q11",
      chapter: 5,
      question: "Cho biết USD/VND = 25.100 - 25.480 và USD/CAD = 1,3620 - 1,3670. Công thức tính tỷ giá mua Bid(CAD/VND) là:",
      options: ["25.100 × 1,3620", "25.100 / 1,3670", "25.480 / 1,3620", "1,3620 / 25.480"],
      correctIndex: 1,
      explanation: "CAD và VND cùng là đồng tiền định giá (TH1: USD/CAD và USD/VND) → Bid(CAD/VND) = Bid(USD/VND) / Ask(USD/CAD) = 25.100 / 1,3670 ≈ 18.361,38."
    },
    {
      id: "c5_q12",
      chapter: 5,
      question: "Cho biết GBP/USD = 1,2650 - 1,2700 và AUD/USD = 0,6620 - 0,6660. Công thức tính tỷ giá bán Ask(GBP/AUD) là:",
      options: ["1,2650 / 0,6660", "1,2700 / 0,6620", "1,2700 × 0,6660", "0,6660 / 1,2650"],
      correctIndex: 1,
      explanation: "GBP và AUD cùng là đồng tiền yết giá (TH2: GBP/USD và AUD/USD) → Ask(GBP/AUD) = Ask(GBP/USD) / Bid(AUD/USD) = 1,2700 / 0,6620 ≈ 1,9184."
    },
    {
      id: "c5_q13",
      chapter: 5,
      question: "Cơ chế tỷ giá hối đoái mà Việt Nam hiện nay đang áp dụng là cơ chế nào?",
      options: ["Tỷ giá cố định hoàn toàn theo bản vị vàng", "Tỷ giá thả nổi hoàn toàn không can thiệp", "Tỷ giá thả nổi có quản lý (tỷ giá trung tâm có biên độ dao động)", "Cố định tỷ giá 1 USD = 10.000 VND"],
      correctIndex: 2,
      explanation: "Việt Nam áp dụng cơ chế tỷ giá thả nổi có quản lý (NHNN công bố tỷ giá trung tâm hàng ngày với biên độ giao dịch quy định)."
    },
    {
      id: "c5_q14",
      chapter: 5,
      question: "Theo công thức Tỷ giá thực tế RER = NER × (P* / P), khi RER tăng lên (khấu hao thực tế) thì điều gì xảy ra với sức cạnh tranh hàng xuất khẩu trong nước?",
      options: ["Hàng trong nước đắt hơn tương đối, sức cạnh tranh xuất khẩu giảm", "Hàng trong nước rẻ hơn tương đối so với hàng nước ngoài, sức cạnh tranh xuất khẩu tăng", "Không ảnh hưởng đến xuất nhập khẩu", "Nhập khẩu tăng vọt"],
      correctIndex: 1,
      explanation: "RER tăng có nghĩa là hàng nước ngoài đắt hơn tương đối so với hàng nội địa, giúp hàng nội địa cạnh tranh hơn và thúc đẩy xuất khẩu."
    },
    {
      id: "c5_q15",
      chapter: 5,
      question: "Theo Thuyết Ngang giá Sức mua (PPP), nếu tỷ lệ lạm phát ở Việt Nam cao hơn hẳn tỷ lệ lạm phát ở Mỹ thì trong dài hạn tỷ giá USD/VND sẽ biến động như thế nào?",
      options: ["Giảm xuống (VND lên giá)", "Tăng lên (VND mất giá so với USD)", "Không đổi", "Giảm về 0"],
      correctIndex: 1,
      explanation: "Quốc gia có lạm phát cao hơn thì đồng tiền quốc gia đó có xu hướng mất giá → cần nhiều VND hơn để đổi 1 USD → tỷ giá USD/VND tăng."
    },
    {
      id: "c5_q16",
      chapter: 5,
      question: "Khi cán cân thanh toán quốc tế (BOP) của một quốc gia ở trạng thái BỘI THU (thặng dư lớn), tỷ giá hối đoái theo phương pháp yết giá trực tiếp có xu hướng biến động ra sao?",
      options: ["Tỷ giá tăng mạnh (nội tệ mất giá)", "Tỷ giá giảm (nội tệ lên giá do cung ngoại tệ dồi dào)", "Không thay đổi", "Ngân hàng Trung ương bắt buộc phá giá nội tệ"],
      correctIndex: 1,
      explanation: "BOP bội thu mang lại nguồn cung ngoại tệ lớn chảy vào trong nước → cung ngoại tệ vượt cầu → ngoại tệ giảm giá, nội tệ lên giá (tỷ giá trực tiếp giảm)."
    },
    {
      id: "c5_q17",
      chapter: 5,
      question: "Trong ngắn hạn, khi Ngân hàng Trung ương tăng mạnh lãi suất thực của đồng nội tệ, điều gì thường xảy ra với đồng nội tệ?",
      options: ["Thu hút dòng vốn đầu tư ngắn hạn (FPI) chảy vào, làm đồng nội tệ lên giá", "Làm dòng vốn tháo chạy, đồng nội tệ mất giá ngay lập tức", "Không ảnh hưởng gì đến thị trường ngoại hối", "Làm ngừng toàn bộ hoạt động xuất khẩu"],
      correctIndex: 0,
      explanation: "Lãi suất thực cao hấp dẫn dòng vốn đầu tư gián tiếp quốc tế chảy vào, tăng cầu nội tệ và làm đồng nội tệ lên giá trong ngắn hạn."
    },
    {
      id: "c5_q18",
      chapter: 5,
      question: "Biện pháp 'Phá giá tiền tệ' (Devaluation) của Ngân hàng Trung ương có bản chất và mục tiêu kinh tế chính là gì?",
      options: ["Chủ động tăng giá đồng nội tệ để khuyến khích nhập khẩu", "Chủ động làm giảm giá trị đồng nội tệ so với ngoại tệ nhằm khuyến khích xuất khẩu và hạn chế nhập khẩu", "Cấm toàn bộ doanh nghiệp mua bán ngoại tệ", "Tăng dự trữ vàng bằng cách phát hành cổ phiếu"],
      correctIndex: 1,
      explanation: "Phá giá tiền tệ làm giảm giá trị nội tệ (tỷ giá trực tiếp tăng), giúp hàng xuất khẩu rẻ hơn tính bằng ngoại tệ, qua đó kích thích xuất khẩu."
    },
    {
      id: "c5_q19",
      chapter: 5,
      question: "Khi tỷ giá USD/VND đang tăng quá nóng và đe dọa ổn định vĩ mô, để CAN THIỆP TRỰC TIẾP kìm hãm đà tăng tỷ giá, Ngân hàng Nhà nước sẽ làm gì?",
      options: ["Mua gom thêm USD vào dự trữ ngoại hối", "Bán USD từ quỹ dự trữ ngoại hối ra thị trường để tăng cung ngoại tệ", "Giảm lãi suất VND về 0%", "In thêm thật nhiều VND đưa ra lưu thông"],
      correctIndex: 1,
      explanation: "Bán ngoại tệ từ dự trữ ngoại hối ra thị trường làm tăng cung USD, giúp hạ nhiệt tỷ giá USD/VND."
    },
    {
      id: "c5_q20",
      chapter: 5,
      question: "Hợp đồng ngoại hối kỳ hạn (Forward Contract) được doanh nghiệp XNK sử dụng chủ yếu nhằm mục đích gì?",
      options: ["Đầu cơ siêu lợi nhuận không rủi ro", "Phòng ngừa rủi ro biến động tỷ giá bằng cách cố định trước tỷ giá quy đổi trong tương lai", "Thay thế hoàn toàn hợp đồng mua bán hàng hóa", "Tránh nộp thuế nhập khẩu"],
      correctIndex: 1,
      explanation: "Hợp đồng kỳ hạn giúp cố định trước tỷ giá mua/bán ngoại tệ cho một ngày xác định trong tương lai, là công cụ phòng hộ (hedging) phổ biến."
    },
    {
      id: "c5_q21",
      chapter: 5,
      question: "Đâu KHÔNG phải là yếu tố khiến ngân hàng mở rộng mức chênh lệch tỷ giá (Spread)?",
      options: ["Thị trường tài chính khủng hoảng, biến động rủi ro cao", "Đồng tiền có tính thanh khoản thấp, ít người giao dịch", "Giao dịch bán lẻ giá trị nhỏ tại quầy", "Đồng tiền cực kỳ phổ biến (USD/EUR) với khối lượng giao dịch liên ngân hàng khổng lồ"],
      correctIndex: 3,
      explanation: "Các cặp tiền có thanh khoản cực lớn như EUR/USD thường có mức Spread rất hẹp."
    },
    {
      id: "c5_q22",
      chapter: 5,
      question: "Kinh doanh chênh lệch tỷ giá (Arbitrage) trên thị trường ngoại hối là gì?",
      options: ["Mua ngoại tệ ở thị trường có giá thấp và đồng thời bán ở thị trường có giá cao hơn để hưởng lợi nhuận phi rủi ro", "Gửi tiết kiệm VND kỳ hạn 12 tháng", "Vay vốn ngân hàng để xây dựng nhà xưởng", "Ký hợp đồng gia công quốc tế"],
      correctIndex: 0,
      explanation: "Arbitrage (kinh doanh chênh lệch giá) lợi dụng sự bất cân xứng tạm thời của tỷ giá giữa các thị trường/ngân hàng để kiếm lợi nhuận gần như không rủi ro."
    },
    {
      id: "c5_q23",
      chapter: 5,
      question: "Cho tỷ giá USD/VND = 25.100 - 25.480 và USD/CNY = 7,2350 - 7,2650. Doanh nghiệp VN muốn MUA CNY bằng VND để trả nợ nhập khẩu, ngân hàng áp dụng tỷ giá Ask(CNY/VND) bằng bao nhiêu?",
      options: ["3.454,92 VND/CNY", "3.521,77 VND/CNY", "3.507,23 VND/CNY", "3.469,25 VND/CNY"],
      correctIndex: 1,
      explanation: "Ask(CNY/VND) = Ask(USD/VND) / Bid(USD/CNY) = 25.480 / 7,2350 ≈ 3.521,77 VND/CNY."
    },
    {
      id: "c5_q24",
      chapter: 5,
      question: "Theo tiêu chuẩn quốc tế ISO 4217, mã tiền tệ của Đồng Franc Thụy Sĩ và Đô la Úc lần lượt là:",
      options: ["SFC và AUS", "CHF và AUD", "SWF và ADL", "FRH và UAD"],
      correctIndex: 1,
      explanation: "Theo ISO 4217, Franc Thụy Sĩ là CHF và Đô la Úc là AUD."
    },
    {
      id: "c5_q25",
      chapter: 5,
      question: "Tại Vương quốc Anh (áp dụng yết giá gián tiếp: 1 GBP = y USD), nếu tỷ giá GBP/USD tăng từ 1,2500 lên 1,3000 thì điều đó có nghĩa là gì?",
      options: ["Đồng GBP mất giá, đồng USD lên giá", "Đồng GBP lên giá, đồng USD mất giá", "Cả hai đồng tiền đều mất giá", "Giá trị hai đồng tiền không đổi"],
      correctIndex: 1,
      explanation: "Với yết giá gián tiếp (GBP/USD), tỷ giá tăng nghĩa là 1 GBP đổi được nhiều USD hơn → GBP lên giá và USD mất giá."
    },
    {
      id: "c5_q26",
      chapter: 5,
      question: "Thị trường ngoại hối quốc tế (FOREX) có đặc điểm nổi bật nào sau đây?",
      options: ["Chỉ hoạt động từ 8h đến 17h theo giờ Việt Nam", "Hoạt động liên tục 24/24 giờ các ngày làm việc trong tuần, không có sàn giao dịch vật lý tập trung duy nhất", "Chỉ cho phép các cá nhân mua bán tiền mặt", "Do một quốc gia duy nhất kiểm soát"],
      correctIndex: 1,
      explanation: "FOREX là thị trường phi tập trung (OTC) kết nối toàn cầu qua mạng viễn thông, hoạt động liên tục 24/5 qua các trung tâm tài chính lớn (Sydney, Tokyo, London, New York)."
    },
    {
      id: "c5_q27",
      chapter: 5,
      question: "Nếu một doanh nghiệp Việt Nam có khoản phải thu 200.000 USD sau 3 tháng nữa, doanh nghiệp chịu rủi ro tỷ giá theo chiều hướng nào?",
      options: ["Rủi ro tỷ giá USD/VND tăng lên", "Rủi ro tỷ giá USD/VND giảm xuống (USD mất giá, thu về ít VND hơn)", "Không chịu bất kỳ rủi ro tỷ giá nào", "Rủi ro đồng EUR tăng giá"],
      correctIndex: 1,
      explanation: "Doanh nghiệp xuất khẩu sắp nhận USD sẽ bị thiệt nếu tỷ giá USD/VND giảm xuống vì khi đổi sang VND sẽ thu về ít tiền hơn."
    },
    {
      id: "c5_q28",
      chapter: 5,
      question: "Biện pháp 'Can thiệp bằng lời nói' (Moral Suasion) của Ngân hàng Trung ương tác động đến tỷ giá thông qua yếu tố nào?",
      options: ["Thay đổi ngay lập tức thuế nhập khẩu", "Định hướng kỳ vọng và ổn định tâm lý của các nhà đầu tư trên thị trường", "Bán toàn bộ dự trữ vàng quốc gia", "Cấm các doanh nghiệp ký hợp đồng ngoại thương"],
      correctIndex: 1,
      explanation: "Thông điệp chính sách của NHTW giúp dẫn dắt kỳ vọng thị trường, hạn chế tâm lý hoảng loạn và hành vi đầu cơ ngoại tệ."
    },
    {
      id: "c5_q29",
      chapter: 5,
      question: "Cho USD/VND = 25.100 - 25.480 và USD/THB = 36,40 - 36,80. Một công ty du lịch thu 450.000 THB muốn bán lấy VND. Tỷ giá mua Bid(THB/VND) của ngân hàng là:",
      options: ["682,07 VND/THB", "700,00 VND/THB", "689,56 VND/THB", "692,39 VND/THB"],
      correctIndex: 0,
      explanation: "Bid(THB/VND) = Bid(USD/VND) / Ask(USD/THB) = 25.100 / 36,80 ≈ 682,065 ≈ 682,07 VND/THB."
    },
    {
      id: "c5_q30",
      chapter: 5,
      question: "Sự khác biệt giữa 'Tỷ giá danh nghĩa' (NER) và 'Tỷ giá thực tế' (RER) là gì?",
      options: ["NER tính theo USD còn RER tính theo EUR", "NER chưa điều chỉnh theo tương quan lạm phát/mức giá giữa hai nước, còn RER đã điều chỉnh theo tương quan lạm phát", "RER chỉ dùng cho ngân hàng trung ương, không liên quan đến xuất khẩu", "NER luôn nhỏ hơn RER"],
      correctIndex: 1,
      explanation: "RER = NER × (P*/P) điều chỉnh tỷ giá danh nghĩa theo mức giá cả (lạm phát) hai nước, phản ánh chính xác sức cạnh tranh hàng hóa quốc tế."
    },
    {
      id: "c5_q31",
      chapter: 5,
      question: "Biết tỷ giá EUR/USD = 1.1000 và GBP/USD = 1.3000. Tỷ giá chéo EUR/GBP là bao nhiêu?",
      options: ["1.1818", "1.4300", "0.8462", "0.2000"],
      correctIndex: 2,
      explanation: "EUR và GBP cùng là đồng tiền yết giá (đứng trước USD) → EUR/GBP = (EUR/USD) / (GBP/USD) = 1.1000 / 1.3000 ≈ 0.8462."
    },
    {
      id: "c5_q32",
      chapter: 5,
      question: "Tỷ giá mua tiền mặt (Cash buying rate) của ngân hàng so với Tỷ giá mua chuyển khoản (Telegraphic transfer buying rate) thường như thế nào?",
      options: ["Cao hơn", "Thấp hơn (do chi phí kiểm đếm, lưu kho tiền mặt)", "Bằng nhau", "Không liên quan"],
      correctIndex: 1,
      explanation: "Khi mua ngoại tệ tiền mặt, ngân hàng chịu thêm chi phí kiểm đếm, bảo quản, vận chuyển và rủi ro tiền giả nên tỷ giá mua tiền mặt luôn thấp hơn tỷ giá mua chuyển khoản."
    },
    {
      id: "c5_q33",
      chapter: 5,
      question: "Tổn thất giao dịch (Transaction exposure) là gì?",
      options: ["Rủi ro khi chuyển đổi báo cáo tài chính", "Rủi ro phát sinh từ các khoản phải thu, phải trả bằng ngoại tệ đã cam kết khi tỷ giá biến động", "Rủi ro cạnh tranh dài hạn", "Rủi ro mất hàng"],
      correctIndex: 1,
      explanation: "Tổn thất/rủi ro giao dịch (Transaction Exposure) phát sinh khi tỷ giá thay đổi giữa thời điểm ký hợp đồng cam kết thu/chi ngoại tệ và thời điểm thanh toán thực tế."
    },
    {
      id: "c5_q34",
      chapter: 5,
      question: "Nghiệp vụ Swap (Hoán đổi) tiền tệ là sự kết hợp của?",
      options: ["Hai giao dịch giao ngay", "Một giao dịch giao ngay và một giao dịch kỳ hạn (ngược chiều)", "Hai giao dịch kỳ hạn cùng chiều", "Mua và bán quyền chọn"],
      correctIndex: 1,
      explanation: "Hoán đổi ngoại tệ (FX Swap) kết hợp đồng thời một giao dịch mua/bán giao ngay (Spot) và một giao dịch bán/mua kỳ hạn (Forward) ngược chiều của cùng một cặp tiền tệ."
    },
    {
      id: "c5_q35",
      chapter: 5,
      question: "Biết tỷ giá GBP/USD = 1.3000 và USD/CAD = 1.2500. Tỷ giá chéo GBP/CAD là bao nhiêu?",
      options: ["1.6250", "1.3541", "0.9615", "1.7875"],
      correctIndex: 0,
      explanation: "GBP đứng trước USD, CAD đứng sau USD (khác vị trí) → nhân thuận: GBP/CAD = 1.3000 × 1.2500 = 1.6250."
    },
    {
      id: "c5_q36",
      chapter: 5,
      question: "Biết USD/CHF = 0.9000/0.9100 và USD/JPY = 145.00/146.00. Tỷ giá mua (Bid rate) của CHF/JPY là bao nhiêu?",
      options: ["159.34", "161.11", "162.22", "160.44"],
      correctIndex: 0,
      explanation: "CHF và JPY cùng là đồng định giá (TH1) → Bid(CHF/JPY) = Bid(USD/JPY) / Ask(USD/CHF) = 145.00 / 0.9100 ≈ 159.34."
    },
    {
      id: "c5_q37",
      chapter: 5,
      question: "Tỷ giá thị trường: GBP/USD = 1.3000, USD/VND = 24,000. Tại một ngân hàng thương mại A, tỷ giá niêm yết GBP/VND là 31,000. Hành động kinh doanh chênh lệch giá (Arbitrage) nào sau đây là hợp lý?",
      options: ["Mua GBP bằng VND tại NH A, bán GBP lấy USD trên thị trường rồi đổi sang VND", "Bán GBP tại NH A, mua lại trên thị trường quốc tế", "Không có cơ hội kinh doanh chênh lệch giá", "Mua USD tại NH A"],
      correctIndex: 0,
      explanation: "Tỷ giá chéo thị trường GBP/VND = 1.3000 × 24,000 = 31,200 VND/GBP > 31,000 tại NH A. Do đó mua rẻ GBP tại NH A (31,000 VND) rồi bán trên thị trường (thu 31,200 VND) sẽ lãi 200 VND/GBP."
    },
    {
      id: "c5_q38",
      chapter: 5,
      question: "Biết tỷ giá USD/CAD = 1.3000/1.3100. Tỷ giá niêm yết của CAD/USD (Bid/Ask) sẽ là:",
      options: ["0.7634/0.7692", "0.7692/0.7634", "1.3100/1.3000", "0.7634/0.7634"],
      correctIndex: 0,
      explanation: "Tỷ giá nghịch đảo: Bid(CAD/USD) = 1 / Ask(USD/CAD) = 1 / 1.3100 ≈ 0.7634; Ask(CAD/USD) = 1 / Bid(USD/CAD) = 1 / 1.3000 ≈ 0.7692."
    },
    {
      id: "c5_q39",
      chapter: 5,
      question: "Biết USD/VND = 24,000/24,100 và EUR/USD = 1.0500/1.0600. Tỷ giá mua (Bid rate) của EUR/VND là bao nhiêu?",
      options: ["25,200", "25,546", "25,305", "25,440"],
      correctIndex: 0,
      explanation: "EUR và VND ở hai vị trí khác nhau so với USD (TH3: nhân thuận) → Bid(EUR/VND) = Bid(EUR/USD) × Bid(USD/VND) = 1.0500 × 24,000 = 25,200."
    }
  ],
  essays: [
    {
      id: "c5_e1",
      chapter: 5,
      type: "theory",
      question: "Trình bày khái niệm Tỷ giá hối đoái, phân biệt phương pháp yết giá trực tiếp và yết giá gián tiếp, và giải thích ý nghĩa của Tỷ giá Mua (Bid), Tỷ giá Bán (Ask), Spread.",
      keywords: ["yết giá trực tiếp", "yết giá gián tiếp", "đồng tiền yết giá", "Bid", "Ask", "Spread"],
      sampleAnswer: "1. Khái niệm: Tỷ giá hối đoái là giá cả của một đơn vị tiền tệ nước này biểu thị qua số lượng đơn vị tiền tệ nước khác.\n2. Phân biệt 2 phương pháp yết giá:\n- Yết giá trực tiếp (Direct): 1 Ngoại tệ = x Nội tệ (áp dụng tại Việt Nam, Nhật...). Khi x tăng → ngoại tệ lên giá, nội tệ mất giá.\n- Yết giá gián tiếp (Indirect): 1 Nội tệ = y Ngoại tệ (áp dụng tại Anh GBP, Eurozone EUR, Úc AUD). Khi y tăng → nội tệ lên giá.\n3. Bid, Ask và Spread:\n- Tỷ giá Mua (Bid): Giá ngân hàng mua vào đồng tiền yết giá.\n- Tỷ giá Bán (Ask): Giá ngân hàng bán ra đồng tiền yết giá. Luôn có Bid < Ask.\n- Spread = Ask - Bid là khoản chênh lệch tạo doanh thu và lợi nhuận kinh doanh ngoại hối cho ngân hàng."
    },
    {
      id: "c5_e2",
      chapter: 5,
      type: "theory",
      question: "Trình bày 3 trường hợp và công thức tính Tỷ giá chéo (Bid và Ask) giữa hai đồng tiền A và B thông qua đồng tiền trung gian USD.",
      keywords: ["cùng định giá", "cùng yết giá", "khác vị trí", "chia chéo", "nhân thuận", "Bid", "Ask"],
      sampleAnswer: "Ba trường hợp tính tỷ giá chéo A/B thông qua USD:\n1. TH1: A và B cùng là đồng tiền định giá (biết USD/A và USD/B) — Quy tắc chia nghịch đảo:\n   - Bid(A/B) = Bid(USD/B) / Ask(USD/A)\n   - Ask(A/B) = Ask(USD/B) / Bid(USD/A)\n2. TH2: A và B cùng là đồng tiền yết giá (biết A/USD và B/USD) — Quy tắc chia thẳng chéo:\n   - Bid(A/B) = Bid(A/USD) / Ask(B/USD)\n   - Ask(A/B) = Ask(A/USD) / Bid(B/USD)\n3. TH3: A là đồng tiền yết giá, B là đồng tiền định giá (biết A/USD và USD/B) — Quy tắc nhân thuận:\n   - Bid(A/B) = Bid(A/USD) × Bid(USD/B)\n   - Ask(A/B) = Ask(A/USD) × Ask(USD/B)"
    },
    {
      id: "c5_e3",
      chapter: 5,
      type: "analysis",
      question: "Phân tích các nhân tố kinh tế vĩ mô chủ yếu ảnh hưởng đến sự biến động của Tỷ giá hối đoái (Lạm phát, Lãi suất, Cán cân thanh toán, Tâm lý & Can thiệp của NHTW).",
      keywords: ["lạm phát", "PPP", "lãi suất thực", "cán cân thanh toán", "BOP", "can thiệp", "tâm lý"],
      sampleAnswer: "Các nhân tố chủ yếu tác động đến TGHĐ gồm:\n1. Chênh lệch lạm phát (Thuyết PPP): Quốc gia có lạm phát cao hơn làm giảm sức mua nội tệ, tăng nhập khẩu, giảm xuất khẩu → cầu ngoại tệ tăng → nội tệ mất giá (tỷ giá trực tiếp tăng).\n2. Chênh lệch lãi suất thực: Quốc gia tăng lãi suất thực sẽ thu hút dòng vốn ngắn hạn (FPI) chảy vào → tăng cầu nội tệ → nội tệ lên giá trong ngắn hạn.\n3. Cán cân thanh toán (BOP): BOP bội thu (thặng dư thương mại X > M hoặc hút vốn FDI) → cung ngoại tệ dồi dào → nội tệ lên giá (tỷ giá giảm); BOP bội chi → tỷ giá tăng.\n4. Tăng trưởng kinh tế: Tác động hai chiều (tăng nhập khẩu làm tăng tỷ giá, nhưng thu hút vốn đầu tư lại làm giảm tỷ giá).\n5. Tâm lý kỳ vọng, đầu cơ và sự can thiệp của NHTW: Tin tức chính trị, đầu cơ có thể gây biến động mạnh ngắn hạn, còn NHTW can thiệp mua/bán ngoại tệ để bình ổn."
    },
    {
      id: "c5_e4",
      chapter: 5,
      type: "analysis",
      question: "Phân tích các biện pháp điều chỉnh Tỷ giá hối đoái của Ngân hàng Trung ương. Phân biệt tác động kinh tế của Phá giá tiền tệ và Nâng giá tiền tệ.",
      keywords: ["chính sách chiết khấu", "chính sách hối đoái", "quỹ bình ổn", "phá giá tiền tệ", "nâng giá tiền tệ", "xuất khẩu"],
      sampleAnswer: "1. Các biện pháp điều chỉnh TGHĐ của NHTW:\n- Chính sách chiết khấu: Thay đổi lãi suất điều hành để tác động lên dòng vốn quốc tế và cung cầu tiền.\n- Chính sách hối đoái: Mua/bán trực tiếp ngoại tệ trên thị trường liên ngân hàng.\n- Quỹ bình ổn hối đoái: Dùng nguồn dự trữ chuyên biệt can thiệp khi tỷ giá biến động vượt biên độ.\n- Phá giá tiền tệ và Nâng giá tiền tệ.\n\n2. Phân biệt Phá giá và Nâng giá tiền tệ:\n- Phá giá tiền tệ: Chủ động làm giảm giá trị nội tệ (tỷ giá trực tiếp tăng) → hàng hóa trong nước rẻ hơn tính bằng ngoại tệ → khuyến khích xuất khẩu, hạn chế nhập khẩu, cải thiện cán cân thương mại (nhưng có nguy cơ gây lạm phát nhập khẩu và tăng gánh nặng nợ nước ngoài).\n- Nâng giá tiền tệ: Chủ động tăng giá trị nội tệ (tỷ giá trực tiếp giảm) → giảm chi phí nhập khẩu, kìm chế lạm phát nhưng làm giảm sức cạnh tranh của hàng xuất khẩu."
    },
    {
      id: "c5_e5",
      chapter: 5,
      type: "analysis",
      question: "Rủi ro tỷ giá là gì? Phân tích tác động của rủi ro tỷ giá đối với doanh nghiệp xuất nhập khẩu và đề xuất các biện pháp phòng ngừa hiệu quả.",
      keywords: ["rủi ro tỷ giá", "xuất khẩu", "nhập khẩu", "Forward", "Option", "đảm bảo hối đoái", "cân bằng"],
      sampleAnswer: "1. Khái niệm: Rủi ro tỷ giá là khả năng phát sinh tổn thất tài chính do sự biến động bất lợi của tỷ giá hối đoái giữa thời điểm ký hợp đồng và thời điểm thanh toán.\n2. Tác động:\n- Doanh nghiệp xuất khẩu (thu ngoại tệ): Bị lỗ nếu ngoại tệ mất giá (tỷ giá giảm).\n- Doanh nghiệp nhập khẩu (chi ngoại tệ): Bị lỗ nếu ngoại tệ tăng giá (tỷ giá tăng).\n3. Biện pháp phòng ngừa:\n- Biện pháp nội sinh: Lựa chọn đồng tiền ổn định, chèn điều khoản đảm bảo hối đoái trong hợp đồng, cân bằng dòng thu - chi cùng một loại ngoại tệ (Natural Hedging), đẩy nhanh/chậm thanh toán (Leading & Lagging).\n- Biện pháp thị trường (phái sinh): Sử dụng hợp đồng kỳ hạn (Forward), hợp đồng quyền chọn (Currency Option), hợp đồng hoán đổi (Swap) tại ngân hàng thương mại."
    },
    {
      id: "c5_e6",
      chapter: 5,
      type: "calculation",
      question: "Một ngân hàng niêm yết tỷ giá giao ngay: EUR/USD = 1,0820 - 1,0870 và USD/JPY = 155,20 - 155,80.\na) Xác định tỷ giá chéo EUR/JPY (Bid và Ask) của ngân hàng.\nb) Doanh nghiệp A muốn bán 200.000 EUR lấy JPY. Hỏi doanh nghiệp thu về bao nhiêu JPY?",
      keywords: ["167,93", "169,35", "33.585.280", "nhân thuận", "Bid"],
      sampleAnswer: "a) Tính tỷ giá chéo EUR/JPY (TH3: EUR đứng trước USD, JPY đứng sau USD → quy tắc nhân thuận):\n- Bid(EUR/JPY) = Bid(EUR/USD) × Bid(USD/JPY) = 1,0820 × 155,20 = 167,9264 (≈ 167,93).\n- Ask(EUR/JPY) = Ask(EUR/USD) × Ask(USD/JPY) = 1,0870 × 155,80 = 169,3546 (≈ 169,35).\n→ Vậy EUR/JPY = 167,9264 - 169,3546 (hay 167,93 - 169,35).\n\nb) Doanh nghiệp bán 200.000 EUR (đồng yết giá) → Ngân hàng MUA EUR → áp dụng tỷ giá Bid(EUR/JPY) = 167,9264:\n- Số JPY doanh nghiệp thu về = 200.000 × 167,9264 = 33.585.280 JPY (nếu làm tròn tỷ giá 167,93 là 33.586.000 JPY)."
    },
    {
      id: "c5_e7",
      chapter: 5,
      type: "calculation",
      question: "Doanh nghiệp Việt Nam nhập khẩu linh kiện từ Trung Quốc. Đối tác đưa ra 2 phương án thanh toán:\n- Phương án 1: Thanh toán 1.000.000 CNY.\n- Phương án 2: Thanh toán 138.000 USD.\nBiết ngân hàng niêm yết: USD/VND = 25.100 - 25.480; USD/CNY = 7,2350 - 7,2650.\na) Tính tỷ giá chéo CNY/VND bán ra của ngân hàng.\nb) Doanh nghiệp Việt Nam nên chọn phương án nào để tiết kiệm chi phí tính theo VND?",
      keywords: ["3.521,77", "3.521.769.178", "3.516.240.000", "Phương án 2", "USD"],
      sampleAnswer: "a) Tính tỷ giá bán ra Ask(CNY/VND) (TH1: CNY và VND cùng là đồng định giá → chia nghịch đảo):\n- Ask(CNY/VND) = Ask(USD/VND) / Bid(USD/CNY) = 25.480 / 7,2350 ≈ 3.521,7692 VND/CNY (≈ 3.521,77).\n\nb) So sánh chi phí VND giữa 2 phương án:\n- Phương án 1 (Mua 1.000.000 CNY): 1.000.000 × 3.521,7692 = 3.521.769.178 VND.\n- Phương án 2 (Mua 138.000 USD theo Ask USD/VND = 25.480): 138.000 × 25.480 = 3.516.240.000 VND.\n→ Kết luận: Doanh nghiệp nên chọn Phương án 2 (thanh toán bằng 138.000 USD) vì tiết kiệm được khoảng 5.529.178 VND."
    },
    {
      id: "c5_e8",
      chapter: 5,
      type: "calculation",
      question: "Doanh nghiệp dệt may Việt Nam xuất khẩu sang Châu Âu nhận được 2 chào giá mua:\n- Chào giá A: 200.000 GBP.\n- Chào giá B: 235.000 EUR.\nBiết tỷ giá niêm yết: USD/VND = 25.100 - 25.480; GBP/USD = 1,2650 - 1,2700; EUR/USD = 1,0820 - 1,0870.\na) Tính tỷ giá mua vào GBP/VND và EUR/VND của ngân hàng.\nb) Doanh nghiệp nên chấp nhận chào giá nào để thu về nhiều VND nhất?",
      keywords: ["31.751,5", "27.158,2", "6.350.300.000", "6.382.177.000", "Chào giá B", "EUR"],
      sampleAnswer: "a) Tính tỷ giá mua vào của ngân hàng (TH3: nhân thuận Bid × Bid):\n- Bid(GBP/VND) = Bid(GBP/USD) × Bid(USD/VND) = 1,2650 × 25.100 = 31.751,5 VND/GBP.\n- Bid(EUR/VND) = Bid(EUR/USD) × Bid(USD/VND) = 1,0820 × 25.100 = 27.158,2 VND/EUR.\n\nb) Tính doanh thu quy đổi ra VND (Khách hàng bán ngoại tệ cho ngân hàng):\n- Chào giá A (200.000 GBP): 200.000 × 31.751,5 = 6.350.300.000 VND.\n- Chào giá B (235.000 EUR): 235.000 × 27.158,2 = 6.382.177.000 VND.\n→ Kết luận: Doanh nghiệp nên chọn Chào giá B (235.000 EUR) vì thu về nhiều hơn 31.877.000 VND."
    },
    {
      id: "c5_e9",
      chapter: 5,
      type: "calculation",
      question: "Một đơn vị có nguồn thu 100.000 USD, đồng thời phải trả nợ vay 52.000 EUR, số còn lại chuyển ra VND để đầu tư. Biết tỷ giá công bố: USD/VND = 23.130 - 23.250; USD/EUR = 0,8640 - 0,8642.\nTính số tiền VND đơn vị nhận được sau khi thanh toán nợ EUR và đổi phần USD dư ra VND.",
      keywords: ["60.185,19", "39.814,81", "920.916.667", "0,8640", "23.130"],
      sampleAnswer: "1. Tính số USD cần bán để mua đủ 52.000 EUR:\n- Khách hàng bán USD lấy EUR nghĩa là Ngân hàng MUA USD (đồng yết giá) → áp dụng Bid(USD/EUR) = 0,8640.\n- Số USD cần dùng = 52.000 / 0,8640 ≈ 60.185,19 USD.\n\n2. Số USD còn lại sau khi trả nợ:\n- USD còn lại = 100.000 - 60.185,19 = 39.814,81 USD.\n\n3. Đổi số USD còn lại sang VND:\n- Khách hàng bán USD cho ngân hàng → áp dụng Bid(USD/VND) = 23.130.\n- Số VND nhận được = 39.814,81 × 23.130 ≈ 920.916.667 VND (≈ 920,92 triệu VND)."
    },
    {
      id: "c5_e10",
      chapter: 5,
      type: "calculation",
      question: "Một công ty XNK đồng thời có khoản thu 100.000 GBP và phải trả cước logistics 60.000 SGD, phần GBP còn lại đổi sang VND. Biết: GBP/USD = 1,2650 - 1,2700; USD/SGD = 1,3480 - 1,3530; USD/VND = 25.100 - 25.480.\na) Tính tỷ giá chéo mua GBP/SGD và số GBP cần bán để lấy đủ 60.000 SGD.\nb) Tính số tiền VND thu được từ lượng GBP còn lại.",
      keywords: ["1,7052", "35.186", "64.814", "2.057.9", "31.751,5"],
      sampleAnswer: "a) Tính tỷ giá mua vào Bid(GBP/SGD) (TH3: nhân thuận):\n- Bid(GBP/SGD) = Bid(GBP/USD) × Bid(USD/SGD) = 1,2650 × 1,3480 = 1,70522 SGD/GBP.\n- Khách hàng bán GBP lấy SGD → Ngân hàng mua GBP với tỷ giá 1,70522.\n- Số GBP cần bán để có 60.000 SGD = 60.000 / 1,70522 ≈ 35.186,08 GBP.\n\nb) Tính số VND từ lượng GBP còn lại:\n- Số GBP còn lại = 100.000 - 35.186,08 = 64.813,92 GBP.\n- Tỷ giá mua vào Bid(GBP/VND) = 1,2650 × 25.100 = 31.751,5 VND/GBP.\n- Số tiền VND thu được = 64.813,92 × 31.751,5 ≈ 2.057.939.181 VND (≈ 2,058 tỷ VND)."
    }
  ]
};
