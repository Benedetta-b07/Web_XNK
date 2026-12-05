window.XNK_DATA = window.XNK_DATA || {};
window.XNK_DATA.chuong4 = {
  id: 4,
  title: "Chương 4: Tổng quan về Thanh toán Quốc tế",
  summary: {
    overview: `
      <h3>1. Khái niệm &amp; Phân loại Thanh toán quốc tế (TTQT)</h3>
      <ul>
        <li><strong>Khái niệm:</strong> TTQT là việc thực hiện các nghĩa vụ chi trả và thụ hưởng quyền lợi về tiền tệ phát sinh trên cơ sở các quan hệ kinh tế (mậu dịch) và phi kinh tế (phi mậu dịch) giữa các tổ chức, cá nhân ở các quốc gia khác nhau thông qua hệ thống ngân hàng.</li>
        <li><strong>Phân loại:</strong>
          <ul>
            <li><em>Thanh toán mậu dịch:</em> Liên quan đến xuất nhập khẩu hàng hóa và cung ứng dịch vụ quốc tế.</li>
            <li><em>Thanh toán phi mậu dịch:</em> Kiều hối, du lịch, học tập, công tác, viện trợ, ngoại giao...</li>
          </ul>
        </li>
      </ul>

      <h3>2. Đặc điểm &amp; Tài khoản Ngân hàng Đại lý (Nostro / Vostro)</h3>
      <ul>
        <li>Chủ thể đa dạng (người cư trú và người không cư trú); sử dụng ngoại tệ mạnh tự do chuyển đổi (USD, EUR, GBP, JPY, CHF); thực hiện chủ yếu bằng chuyển khoản qua mạng lưới <strong>SWIFT</strong> (và xu hướng Fintech: SWIFT gpi, Blockchain, CBDC).</li>
        <li><strong>Quan hệ ngân hàng đại lý &amp; Tài khoản:</strong>
          <table class="summary-table">
            <thead>
              <tr><th>Loại tài khoản</th><th>Bản chất</th><th>Ví dụ (đứng trên góc độ Vietcombank - VN)</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Tài khoản Nostro</strong> ("Của chúng tôi tại quý vị")</td><td>Tài khoản tiền gửi của ngân hàng trong nước mở tại ngân hàng đại lý ở nước ngoài (bằng ngoại tệ).</td><td>Tài khoản USD của Vietcombank mở tại JPMorgan Chase (Mỹ).</td></tr>
              <tr><td><strong>Tài khoản Vostro / Loro</strong> ("Của quý vị tại chúng tôi")</td><td>Tài khoản tiền gửi của ngân hàng nước ngoài mở tại ngân hàng trong nước (bằng nội tệ).</td><td>Tài khoản VND của JPMorgan Chase mở tại Vietcombank (VN).</td></tr>
            </tbody>
          </table>
        </li>
      </ul>

      <h3>3. Các chủ thể tham gia TTQT</h3>
      <ul>
        <li><strong>Người cư trú &amp; Người không cư trú:</strong> Phân biệt theo thời gian cư trú (từ 12 tháng trở lên theo Pháp lệnh Ngoại hối VN) và trụ sở hoạt động.</li>
        <li><strong>Ngân hàng Trung ương (NHTW):</strong> Quản lý ngoại hối, điều hành chính sách tỷ giá và quản lý dự trữ ngoại hối quốc gia.</li>
        <li><strong>Ngân hàng Thương mại (NHTM):</strong> Đóng 2 vai trò cốt lõi là <em>Trung gian thanh toán</em> và <em>Trung gian tín dụng</em> (tài trợ thương mại).</li>
        <li><strong>Nhà xuất khẩu &amp; Nhà nhập khẩu:</strong> Chủ thể trực tiếp tạo ra nhu cầu thanh toán mậu dịch.</li>
      </ul>

      <h3>4. Các điều kiện thanh toán trong TTQT</h3>
      <ul>
        <li><strong>Điều kiện tiền tệ:</strong> Phân biệt <em>Đồng tiền tính toán/tính giá</em> (Currency of Price) và <em>Đồng tiền thanh toán</em> (Currency of Payment). Nếu khác nhau cần thỏa thuận rõ tỷ giá quy đổi.</li>
        <li><strong>Điều kiện đảm bảo hối đoái (phòng ngừa rủi ro tỷ giá):</strong> Đảm bảo vàng; Đảm bảo ngoại hối giản đơn (gắn với 1 ngoại tệ mạnh); Đảm bảo theo rổ ngoại hối (như SDR).</li>
        <li><strong>Điều kiện thời gian thanh toán:</strong>
          <ul>
            <li><em>Thanh toán trước (Prepayment / Advance Payment):</em> Có lợi cho người bán, rủi ro cho người mua.</li>
            <li><em>Thanh toán ngay (At sight / Prompt Payment):</em> Trả tiền ngay khi nhận hàng hoặc bộ chứng từ hợp lệ.</li>
            <li><em>Thanh toán sau (Deferred / Trả chậm):</em> Có lợi cho người mua (tín dụng thương mại), rủi ro cho người bán.</li>
          </ul>
        </li>
      </ul>

      <h3>5. Cơ sở pháp lý điều chỉnh TTQT</h3>
      <ul>
        <li><strong>Công ước quốc tế:</strong> Công ước Geneve 1930 về Hối phiếu và Kỳ phiếu (ULB 1930); Công ước Geneve 1931 về Séc.</li>
        <li><strong>Luật quốc gia:</strong> Luật Ngân hàng, Luật các TCTD, Pháp lệnh Ngoại hối (Nghị định 70/2014/NĐ-CP), Luật Các công cụ chuyển nhượng 2005.</li>
        <li><strong>Tập quán quốc tế của ICC:</strong> UCP 600 (Tín dụng chứng từ), URR 725 (Hoàn trả liên ngân hàng), URC 522 (Nhờ thu), ISBP 745/821 (Kiểm tra chứng từ L/C), eUCP, Incoterms 2020.</li>
      </ul>
    `,
    keyNotes: [
      "Mẹo nhớ Nostro & Vostro: NOSTRO = 'của chúng tôi' (tiền gửi của NH mình ở nước ngoài); VOSTRO = 'của quý vị' (tiền gửi của NH nước ngoài đặt tại NH mình).",
      "Phân biệt Đồng tiền tính giá (ghi giá hàng trong hợp đồng) và Đồng tiền thanh toán (đồng tiền thực tế chuyển trả).",
      "Công ước Geneve 1930 điều chỉnh Hối phiếu & Kỳ phiếu; Công ước Geneve 1931 điều chỉnh Séc.",
      "Mạng lưới SWIFT (Society for Worldwide Interbank Financial Telecommunication) là hạ tầng điện tín liên ngân hàng chuẩn hóa toàn cầu; SWIFT gpi giúp theo dõi dòng tiền xuyên biên giới theo thời gian thực.",
      "Hai vai trò lớn nhất của Ngân hàng thương mại trong TTQT là: (1) Trung gian thanh toán và (2) Trung gian tín dụng (tài trợ thương mại)."
    ]
  },
  mcqs: [
    {
      id: "c4_q1",
      chapter: 4,
      question: "Thanh toán quốc tế (TTQT) được phân loại thành hai nhóm lớn nào dựa trên tính chất giao dịch?",
      options: ["Thanh toán tiền mặt và thanh toán thẻ", "Thanh toán mậu dịch và thanh toán phi mậu dịch", "Thanh toán nội địa và thanh toán biên giới", "Thanh toán ngắn hạn và thanh toán dài hạn"],
      correctIndex: 1,
      explanation: "TTQT gồm thanh toán mậu dịch (liên quan đến XNK hàng hóa, dịch vụ) và thanh toán phi mậu dịch (kiều hối, du lịch, viện trợ, ngoại giao...)."
    },
    {
      id: "c4_q2",
      chapter: 4,
      question: "Khoản tiền kiều hối do người Việt Nam ở nước ngoài gửi về cho gia đình trong nước thuộc loại thanh toán nào?",
      options: ["Thanh toán mậu dịch", "Thanh toán phi mậu dịch", "Thanh toán gia công quốc tế", "Thanh toán tái xuất"],
      correctIndex: 1,
      explanation: "Kiều hối không gắn với việc mua bán hàng hóa hay dịch vụ thương mại nên thuộc nhóm thanh toán phi mậu dịch."
    },
    {
      id: "c4_q3",
      chapter: 4,
      question: "Tài khoản USD mà Vietcombank (Việt Nam) mở tại Ngân hàng Citibank (New York, Mỹ) được Vietcombank gọi là tài khoản gì?",
      options: ["Tài khoản Vostro", "Tài khoản Nostro", "Tài khoản thanh toán nội bộ", "Tài khoản dự trữ bắt buộc"],
      correctIndex: 1,
      explanation: "Tài khoản tiền gửi của ngân hàng mình mở tại ngân hàng đại lý nước ngoài gọi là tài khoản Nostro ('của chúng tôi tại quý vị')."
    },
    {
      id: "c4_q4",
      chapter: 4,
      question: "Tài khoản VND mà Ngân hàng MUFG (Nhật Bản) mở tại BIDV (Việt Nam) được BIDV gọi là tài khoản gì?",
      options: ["Tài khoản Nostro", "Tài khoản Vostro", "Tài khoản vãng lai cá nhân", "Tài khoản ký quỹ L/C"],
      correctIndex: 1,
      explanation: "Tài khoản tiền gửi của ngân hàng nước ngoài mở tại ngân hàng mình gọi là tài khoản Vostro ('của quý vị tại chúng tôi')."
    },
    {
      id: "c4_q5",
      chapter: 4,
      question: "Hai vai trò cơ bản nhất của Ngân hàng Thương mại (NHTM) trong hoạt động Thanh toán quốc tế là gì?",
      options: ["In tiền và thu thuế xuất nhập khẩu", "Trung gian thanh toán và trung gian tín dụng", "Vận tải biển và giám định hàng hóa", "Ban hành Incoterms và giải quyết tranh chấp WTO"],
      correctIndex: 1,
      explanation: "NHTM thực hiện 2 chức năng cốt lõi: trung gian thanh toán (chuyển tiền, nhờ thu, L/C) và trung gian tín dụng (tài trợ XNK, chiết khấu, bảo lãnh)."
    },
    {
      id: "c4_q6",
      chapter: 4,
      question: "Trong hệ thống các chủ thể tham gia TTQT, cơ quan nào chịu trách nhiệm quản lý ngoại hối, điều hành tỷ giá và quản lý dự trữ ngoại hối quốc gia?",
      options: ["Ngân hàng Thương mại cổ phần", "Ngân hàng Trung ương (NHNN Việt Nam)", "Phòng Thương mại Quốc tế (ICC)", "Tổng cục Hải quan"],
      correctIndex: 1,
      explanation: "Ngân hàng Trung ương (tại Việt Nam là Ngân hàng Nhà nước) giữ vai trò quản lý ngoại hối, tỷ giá và dự trữ ngoại hối quốc gia."
    },
    {
      id: "c4_q7",
      chapter: 4,
      question: "Công ước Geneve năm 1930 (ULB 1930) là nguồn luật quốc tế điều chỉnh trực tiếp phương tiện thanh toán nào?",
      options: ["Séc quốc tế", "Hối phiếu và Kỳ phiếu (Lệnh phiếu)", "Thẻ tín dụng quốc tế", "Tiền điện tử CBDC"],
      correctIndex: 1,
      explanation: "Công ước Geneve 1930 ban hành Luật thống nhất về Hối phiếu và Kỳ phiếu (ULB 1930); còn Công ước Geneve 1931 điều chỉnh về Séc."
    },
    {
      id: "c4_q8",
      chapter: 4,
      question: "Công ước Geneve năm 1931 là nguồn luật quốc tế điều chỉnh trực tiếp phương tiện thanh toán nào?",
      options: ["Hối phiếu thương mại", "Séc (Cheque)", "Thư tín dụng L/C", "Vận đơn đường biển"],
      correctIndex: 1,
      explanation: "Công ước Geneve 1931 (Uniform Law for Cheques) là văn bản pháp lý quốc tế quan trọng điều chỉnh về Séc."
    },
    {
      id: "c4_q9",
      chapter: 4,
      question: "Quy tắc thống nhất về hoàn trả liên ngân hàng trong tín dụng chứng từ do ICC ban hành có tên viết tắt là gì?",
      options: ["URC", "URR", "UCP", "ISBP"],
      correctIndex: 1,
      explanation: "URR (Uniform Rules for Bank-to-Bank Reimbursements - hiện hành là URR 725) điều chỉnh việc hoàn trả tiền giữa các ngân hàng trong L/C."
    },
    {
      id: "c4_q10",
      chapter: 4,
      question: "Tổ chức SWIFT là viết tắt của cụm từ nào và có chức năng gì trong TTQT?",
      options: ["Hệ thống vận tải biển nhanh toàn cầu", "Hiệp hội Viễn thông Tài chính Liên ngân hàng Toàn cầu — truyền tải điện tín thanh toán chuẩn hóa và bảo mật", "Quỹ bảo hiểm hàng hải quốc tế", "Sàn giao dịch ngoại hối tập trung tại Mỹ"],
      correctIndex: 1,
      explanation: "SWIFT (Society for Worldwide Interbank Financial Telecommunication) là mạng lưới điện tín ngân hàng toàn cầu giúp chuẩn hóa và bảo mật giao dịch TTQT."
    },
    {
      id: "c4_q11",
      chapter: 4,
      question: "Cải tiến nào của hệ thống SWIFT giúp các ngân hàng và doanh nghiệp theo dõi trạng thái dòng tiền xuyên biên giới theo thời gian thực (real-time)?",
      options: ["SWIFT MT100", "SWIFT gpi (Global Payments Innovation)", "URC 522", "Incoterms 2020"],
      correctIndex: 1,
      explanation: "SWIFT gpi cải thiện tốc độ, tính minh bạch phí và cho phép theo dõi dòng tiền thanh toán quốc tế theo thời gian thực."
    },
    {
      id: "c4_q12",
      chapter: 4,
      question: "Trong điều kiện tiền tệ của hợp đồng ngoại thương, 'Đồng tiền tính giá' (Currency of Price) là gì?",
      options: ["Đồng tiền dùng để chuyển khoản thực tế qua ngân hàng", "Đồng tiền dùng để biểu thị và định giá hàng hóa trong hợp đồng", "Đồng nội tệ của nước nhập khẩu", "Đồng tiền có tỷ giá thấp nhất trên thị trường"],
      correctIndex: 1,
      explanation: "Đồng tiền tính giá là đồng tiền quy định đơn giá và tổng trị giá hợp đồng; còn đồng tiền thực tế dùng để trả tiền là đồng tiền thanh toán."
    },
    {
      id: "c4_q13",
      chapter: 4,
      question: "Điều kiện đảm bảo hối đoái nào dựa trên việc gắn giá trị hợp đồng với một nhóm gồm nhiều ngoại tệ mạnh (ví dụ: quyền rút vốn đặc biệt SDR của IMF)?",
      options: ["Đảm bảo vàng", "Đảm bảo ngoại hối giản đơn", "Đảm bảo theo rổ ngoại hối", "Đảm bảo bằng bất động sản"],
      correctIndex: 2,
      explanation: "Đảm bảo theo rổ ngoại hối phân tán rủi ro biến động tỷ giá bằng cách gắn giá trị hợp đồng với bình quân gia quyền của nhiều đồng tiền mạnh (như SDR)."
    },
    {
      id: "c4_q14",
      chapter: 4,
      question: "Điều kiện thời gian thanh toán 'Thanh toán trước' (Prepayment) mang lại lợi thế lớn nhất cho bên nào?",
      options: ["Người nhập khẩu (Người mua)", "Người xuất khẩu (Người bán)", "Hãng tàu vận chuyển", "Cơ quan Hải quan"],
      correctIndex: 1,
      explanation: "Thanh toán trước giúp người bán nhận tiền trước khi giao hàng, có nguồn vốn sản xuất và loại bỏ hoàn toàn rủi ro người mua bùng nợ."
    },
    {
      id: "c4_q15",
      chapter: 4,
      question: "Điều kiện thời gian thanh toán 'Thanh toán sau / Trả chậm' (Deferred Payment) thực chất chứa đựng hình thức cấp tín dụng nào?",
      options: ["Người mua cấp tín dụng cho người bán", "Người bán cấp tín dụng thương mại cho người mua", "Hải quan cấp tín dụng cho ngân hàng", "Không chứa yếu tố tín dụng nào"],
      correctIndex: 1,
      explanation: "Trong thanh toán trả chậm, người mua nhận hàng trước và trả tiền sau một kỳ hạn (30, 60, 90 ngày...), thực chất là người bán cấp tín dụng thương mại cho người mua."
    },
    {
      id: "c4_q16",
      chapter: 4,
      question: "Tiêu chuẩn thực hành ngân hàng quốc tế về kiểm tra chứng từ theo Thư tín dụng (L/C) do ICC ban hành có tên viết tắt là gì?",
      options: ["ISBP (ISBP 745 / ISBP 821)", "URC 522", "CISG 1980", "WTO"],
      correctIndex: 0,
      explanation: "ISBP (International Standard Banking Practice - phiên bản 745 và mới nhất là 821) là cẩm nang hướng dẫn chi tiết cách kiểm tra chứng từ trong L/C bổ trợ cho UCP 600."
    },
    {
      id: "c4_q17",
      chapter: 4,
      question: "Phiên bản điện tử của bộ quy tắc UCP nhằm hỗ trợ việc xuất trình bộ chứng từ số hóa trong thanh toán L/C là gì?",
      options: ["eUCP", "eURC", "eIncoterms", "eCISG"],
      correctIndex: 0,
      explanation: "eUCP là bản phụ lục điện tử của UCP do ICC ban hành nhằm điều chỉnh việc xuất trình chứng từ điện tử hoặc kết hợp giấy/điện tử trong L/C."
    },
    {
      id: "c4_q18",
      chapter: 4,
      question: "Đâu KHÔNG phải là một đồng tiền mạnh tự do chuyển đổi (Hard Currency) phổ biến trong TTQT?",
      options: ["USD (Đô la Mỹ)", "EUR (Euro)", "JPY (Yên Nhật)", "VND (Việt Nam Đồng)"],
      correctIndex: 3,
      explanation: "Các đồng tiền mạnh tự do chuyển đổi phổ biến là USD, EUR, GBP, JPY, CHF. VND chưa phải đồng tiền tự do chuyển đổi hoàn toàn trên thị trường quốc tế."
    },
    {
      id: "c4_q19",
      chapter: 4,
      question: "Rủi ro nào sau đây thuộc nhóm 'Rủi ro quốc gia / chính trị' trong hoạt động TTQT?",
      options: ["Người mua quên ký tên lên hóa đơn", "Quốc gia nhập khẩu xảy ra chiến tranh, cấm vận hoặc áp đặt lệnh phong tỏa kiểm soát ngoại hối", "Hàng hóa bị rơi vỡ khi bốc xếp", "Ngân hàng in sai số tài khoản"],
      correctIndex: 1,
      explanation: "Rủi ro quốc gia/chính trị phát sinh từ chiến tranh, cấm vận thương mại, đảo chính hoặc chính sách kiểm soát ngoại hối ngăn cản việc chuyển ngoại tệ ra nước ngoài."
    },
    {
      id: "c4_q20",
      chapter: 4,
      question: "Trong góc nhìn của chuyên ngành Kế toán, nhiệm vụ trọng tâm khi xử lý nghiệp vụ TTQT là gì?",
      options: ["Trực tiếp lái tàu chở hàng xuất khẩu", "Quản lý dòng tiền ngoại tệ, ghi nhận chênh lệch tỷ giá hối đoái và đối soát chứng từ phục vụ báo cáo tài chính", "Thiết kế mẫu bao bì sản phẩm", "Cấp giấy chứng nhận xuất xứ C/O"],
      correctIndex: 1,
      explanation: "Kế toán quốc tế tập trung hạch toán dòng tiền ngoại tệ, xử lý chênh lệch tỷ giá (theo chuẩn mực kế toán VN và IFRS) và đối soát bộ chứng từ tài chính."
    },
    {
      id: "c4_q21",
      chapter: 4,
      question: "Ứng dụng công nghệ Fintech (như Blockchain, Ripple, Smart Contract) mang lại tác động gì đối với hạ tầng TTQT hiện đại?",
      options: ["Làm tăng chi phí trung gian và kéo dài thời gian xử lý lên 10 ngày", "Tối ưu chi phí giao dịch, tăng tốc độ thanh toán xuyên biên giới và giảm sự phụ thuộc vào nhiều khâu trung gian truyền thống", "Loại bỏ hoàn toàn nhu cầu xuất nhập khẩu hàng hóa", "Cấm sử dụng đồng USD"],
      correctIndex: 1,
      explanation: "Blockchain, Ripple và Smart Contract giúp tăng tốc độ thanh toán xuyên biên giới gần như tức thời, minh bạch và giảm phí trung gian ngân hàng đại lý."
    },
    {
      id: "c4_q22",
      chapter: 4,
      question: "Nếu là NGƯỜI XUẤT KHẨU (người được thanh toán), khi đàm phán điều kiện tiền tệ trong hợp đồng, bạn nên ưu tiên chọn đồng tiền có xu hướng gì?",
      options: ["Đồng tiền có xu hướng mất giá mạnh", "Đồng tiền mạnh, ổn định hoặc có xu hướng lên giá", "Đồng tiền không thể chuyển đổi", "Bất kỳ đồng tiền nào có lạm phát trên 50%/năm"],
      correctIndex: 1,
      explanation: "Người xuất khẩu (chủ nợ ngoại tệ) muốn nhận thanh toán bằng đồng tiền mạnh, ổn định hoặc có xu hướng lên giá để tránh tổn thất khi quy đổi ra nội tệ."
    },
    {
      id: "c4_q23",
      chapter: 4,
      question: "Ngược lại, nếu là NGƯỜI NHẬP KHẨU (người phải thanh toán), bạn thường ưu tiên chọn đồng tiền thanh toán có xu hướng như thế nào?",
      options: ["Đồng tiền có xu hướng tăng giá phi mã", "Đồng tiền ổn định hoặc có xu hướng giảm giá nhẹ so với nội tệ", "Đồng tiền khó mua trên thị trường ngoại hối", "Vàng vật chất"],
      correctIndex: 1,
      explanation: "Người nhập khẩu (con nợ ngoại tệ) có lợi khi đồng tiền thanh toán ổn định hoặc giảm giá nhẹ so với nội tệ vì tốn ít nội tệ hơn để mua ngoại tệ trả nợ."
    },
    {
      id: "c4_q24",
      chapter: 4,
      question: "Nghị định nào của Chính phủ Việt Nam hướng dẫn chi tiết thi hành Pháp lệnh Ngoại hối trong các giao dịch thanh toán quốc tế?",
      options: ["Nghị định 70/2014/NĐ-CP", "Nghị định 100/2019/NĐ-CP", "Luật Giao thông đường bộ", "Quyết định 493/QĐ-TTg"],
      correctIndex: 0,
      explanation: "Nghị định 70/2014/NĐ-CP quy định chi tiết thi hành một số điều của Pháp lệnh Ngoại hối và Pháp lệnh sửa đổi, bổ sung Pháp lệnh Ngoại hối."
    },
    {
      id: "c4_q25",
      chapter: 4,
      question: "Trong TTQT, khái niệm 'Tiền tệ kỹ thuật số của Ngân hàng Trung ương' được viết tắt là gì?",
      options: ["SWIFT", "CBDC (Central Bank Digital Currency)", "AML", "URC"],
      correctIndex: 1,
      explanation: "CBDC (Central Bank Digital Currency) là đồng tiền kỹ thuật số do Ngân hàng Trung ương phát hành, đang được nghiên cứu ứng dụng trong thanh toán xuyên biên giới."
    },
    {
      id: "c4_q26",
      chapter: 4,
      question: "Trong điều kiện đảm bảo ngoại hối giản đơn, giá trị khoản thanh toán được bảo vệ bằng cách nào?",
      options: ["Gắn đồng tiền thanh toán (có nguy cơ biến động) với một ngoại tệ mạnh ổn định hơn; nếu tỷ giá giữa hai đồng tiền biến động thì điều chỉnh số tiền thanh toán tương ứng", "Chôn vàng tại ngân hàng trung ương", "Chỉ thanh toán bằng tiền mặt tại cửa khẩu", "Hủy hợp đồng ngay khi tỷ giá thay đổi 0,01%"],
      correctIndex: 0,
      explanation: "Đảm bảo ngoại hối giản đơn neo giá trị đồng tiền thanh toán vào một ngoại tệ mạnh hơn để điều chỉnh số tiền phải trả khi tỷ giá biến động."
    },
    {
      id: "c4_q27",
      chapter: 4,
      question: "Tại sao hệ thống ngân hàng khi thực hiện TTQT bắt buộc phải tuân thủ nghiêm ngặt quy trình AML và kiểm soát cấm vận?",
      options: ["Để tăng thời gian giữ tiền của khách hàng", "Để phòng chống rửa tiền (Anti-Money Laundering), tài trợ khủng bố và tránh bị phạt bởi các định chế tài chính quốc tế", "Để giảm số lượng hợp đồng ngoại thương", "Vì SWIFT yêu cầu thu thêm phí"],
      correctIndex: 1,
      explanation: "AML (chống rửa tiền) và kiểm tra danh sách cấm vận (Sanctions Screening) là yêu cầu tuân thủ bắt buộc toàn cầu trong hệ thống ngân hàng đại lý."
    },
    {
      id: "c4_q28",
      chapter: 4,
      question: "Theo quy định quản lý ngoại hối tại Việt Nam, cá nhân nước ngoài cư trú tại Việt Nam từ bao nhiêu tháng trở lên thường được coi là Người cư trú?",
      options: ["Từ 1 tháng trở lên", "Từ 3 tháng trở lên", "Từ 12 tháng trở lên", "Từ 5 năm trở lên"],
      correctIndex: 2,
      explanation: "Theo Pháp lệnh Ngoại hối, cá nhân nước ngoài được phép cư trú tại Việt Nam với thời hạn từ 12 tháng trở lên được xác định là Người cư trú."
    },
    {
      id: "c4_q29",
      chapter: 4,
      question: "Khi ngân hàng A (Việt Nam) mở tài khoản USD tại ngân hàng B (Mỹ), đối với ngân hàng B thì tài khoản đó được gọi là gì?",
      options: ["Tài khoản Nostro của ngân hàng B", "Tài khoản Vostro của ngân hàng B", "Tài khoản tiết kiệm cá nhân", "Tài khoản nợ xấu"],
      correctIndex: 1,
      explanation: "Cùng một tài khoản USD của NH A đặt tại NH B: NH A gọi là Nostro ('của chúng tôi'), còn NH B gọi là Vostro ('của quý vị')."
    },
    {
      id: "c4_q30",
      chapter: 4,
      question: "Trong TTQT, thanh toán dựa trên 'Chứng từ' thay vì hàng hóa vật chất có ý nghĩa quan trọng nhất là gì?",
      options: ["Giúp ngân hàng không cần phải đi kiểm tra hàng hóa thực tế tại cảng mà vẫn đảm bảo tốc độ và tính khách quan khi xử lý thanh toán", "Cho phép người bán gửi giấy trắng vẫn được nhận tiền", "Giúp người mua không phải làm thủ tục hải quan", "Loại bỏ hoàn toàn nhu cầu vận tải biển"],
      correctIndex: 0,
      explanation: "Ngân hàng chỉ có chuyên môn về tài chính/chứng từ chứ không chuyên về hàng hóa; giao dịch trên chứng từ giúp chuẩn hóa, nhanh chóng và khách quan."
    },
    {
      id: "c4_q31",
      chapter: 4,
      question: "Trong hợp đồng thương mại, điều kiện thanh toán 'Trả ngay' (At sight) có nghĩa là gì?",
      options: ["Trả tiền trước khi giao hàng", "Trả tiền ngay khi người bán hoàn thành nghĩa vụ giao hàng hoặc xuất trình bộ chứng từ hợp lệ", "Trả tiền sau 30 ngày", "Trả tiền vào cuối năm"],
      correctIndex: 1,
      explanation: "Thanh toán ngay (At sight) yêu cầu người mua/ngân hàng trả tiền ngay khi người bán hoàn thành giao hàng hoặc xuất trình bộ chứng từ/hối phiếu trả ngay hợp lệ."
    },
    {
      id: "c4_q32",
      chapter: 4,
      question: "Thanh toán quốc tế là hoạt động phục vụ trực tiếp cho lĩnh vực nào?",
      options: ["Sản xuất nội địa", "Thương mại quốc tế (Xuất nhập khẩu, đầu tư và các quan hệ kinh tế đối ngoại)", "Tiết kiệm dân cư", "Quản lý hành chính"],
      correctIndex: 1,
      explanation: "Thanh toán quốc tế là mạch máu phục vụ trực tiếp cho thương mại quốc tế (XNK hàng hóa, dịch vụ), đầu tư quốc tế và các quan hệ kinh tế đối ngoại."
    },
    {
      id: "c4_q33",
      chapter: 4,
      question: "SWIFT Code dùng để làm gì trong thanh toán quốc tế?",
      options: ["Mã hóa hàng hóa", "Định danh ngân hàng để thực hiện chuyển tiền điện tín an toàn", "Mã bưu chính", "Mã số thuế"],
      correctIndex: 1,
      explanation: "SWIFT Code (BIC - Bank Identifier Code) là mã định danh duy nhất của từng ngân hàng/chi nhánh trên toàn cầu giúp định tuyến điện chuyển tiền và L/C chính xác, bảo mật."
    },
    {
      id: "c4_q34",
      chapter: 4,
      question: "'Người không cư trú' (Non-resident) giao dịch với 'Người cư trú' là bản chất của quan hệ nào?",
      options: ["Thanh toán nội địa", "Thanh toán quốc tế", "Chuyển tiền nội bộ", "Gửi tiết kiệm"],
      correctIndex: 1,
      explanation: "Theo Pháp lệnh Ngoại hối và thông lệ quốc tế, giao dịch thanh toán phát sinh giữa Người cư trú và Người không cư trú mang bản chất của quan hệ Thanh toán quốc tế."
    }
  ],
  essays: [
    {
      id: "c4_e1",
      chapter: 4,
      type: "theory",
      question: "Trình bày khái niệm, phân loại và các đặc điểm cơ bản của Thanh toán quốc tế (TTQT).",
      keywords: ["nghĩa vụ chi trả", "mậu dịch", "phi mậu dịch", "ngoại tệ mạnh", "ngân hàng", "SWIFT", "rủi ro cao"],
      sampleAnswer: "1. Khái niệm: TTQT là việc thực hiện các nghĩa vụ chi trả và thụ hưởng quyền lợi về tiền tệ phát sinh từ các hoạt động kinh tế và phi kinh tế giữa các chủ thể ở các quốc gia khác nhau thông qua hệ thống ngân hàng.\n2. Phân loại: Thanh toán mậu dịch (hàng hóa, dịch vụ XNK) và Thanh toán phi mậu dịch (kiều hối, du lịch, viện trợ...).\n3. Đặc điểm cơ bản:\n- Tính vượt biên giới, chủ thể đa dạng (người cư trú và không cư trú).\n- Sử dụng ngoại tệ mạnh tự do chuyển đổi (USD, EUR, JPY...), chịu rủi ro tỷ giá cao.\n- Thực hiện chuyển khoản qua hệ thống ngân hàng đại lý (tài khoản Nostro/Vostro) và mạng SWIFT.\n- Phức tạp về pháp lý (chịu điều chỉnh của luật quốc gia, công ước quốc tế và tập quán ICC).\n- Thanh toán chủ yếu dựa trên bộ chứng từ hợp lệ."
    },
    {
      id: "c4_e2",
      chapter: 4,
      type: "theory",
      question: "Phân biệt tài khoản Nostro và tài khoản Vostro trong quan hệ ngân hàng đại lý. Cho ví dụ minh họa cụ thể.",
      keywords: ["Nostro", "Vostro", "ngân hàng đại lý", "nước ngoài", "ngoại tệ", "nội tệ"],
      sampleAnswer: "1. Tài khoản Nostro ('của chúng tôi tại quý vị'): Là tài khoản tiền gửi của ngân hàng trong nước mở tại ngân hàng đại lý ở nước ngoài, thường ghi bằng ngoại tệ.\n- Ví dụ: Tài khoản USD của Vietcombank mở tại JPMorgan Chase (Mỹ). Trên sổ sách của Vietcombank, đây là tài khoản Nostro.\n\n2. Tài khoản Vostro ('của quý vị tại chúng tôi'): Là tài khoản tiền gửi của ngân hàng nước ngoài mở tại ngân hàng trong nước, thường ghi bằng nội tệ.\n- Ví dụ: Tài khoản VND của JPMorgan Chase mở tại Vietcombank (Việt Nam). Trên sổ sách của Vietcombank, đây là tài khoản Vostro.\n\n3. Lưu ý: Cùng một tài khoản, đứng ở góc độ ngân hàng gửi tiền là Nostro, còn đứng ở góc độ ngân hàng giữ tiền là Vostro. Nhờ hệ thống tài khoản này, các ngân hàng thanh toán bù trừ quốc tế nhanh chóng mà không cần vận chuyển tiền mặt qua biên giới."
    },
    {
      id: "c4_e3",
      chapter: 4,
      type: "theory",
      question: "Trình bày vai trò của các chủ thể tham gia vào hoạt động Thanh toán quốc tế (NHTW, NHTM, Nhà XK và Nhà NK).",
      keywords: ["Ngân hàng Trung ương", "ngoại hối", "Ngân hàng Thương mại", "trung gian thanh toán", "trung gian tín dụng", "nhà xuất khẩu"],
      sampleAnswer: "1. Ngân hàng Trung ương (NHTW): Quản lý nhà nước về ngoại hối, điều hành chính sách tỷ giá hối đoái và quản lý quỹ dự trữ ngoại hối quốc gia.\n2. Ngân hàng Thương mại (NHTM): Giữ hai vai trò cốt lõi:\n   - Trung gian thanh toán: Thực hiện chuyển tiền, nhờ thu, phát hành/thông báo L/C qua mạng SWIFT.\n   - Trung gian tín dụng: Cung cấp dịch vụ tài trợ thương mại (chiết khấu chứng từ, bảo lãnh ngân hàng, cho vay XNK).\n3. Nhà xuất khẩu và Nhà nhập khẩu: Là các chủ thể trực tiếp ký hợp đồng ngoại thương, tạo ra nhu cầu thanh toán mậu dịch và lựa chọn đồng tiền, phương thức, thời hạn thanh toán."
    },
    {
      id: "c4_e4",
      chapter: 4,
      type: "theory",
      question: "Trình bày hệ thống các văn bản pháp lý và tập quán quốc tế chủ yếu điều chỉnh hoạt động Thanh toán quốc tế.",
      keywords: ["Geneve 1930", "Geneve 1931", "UCP 600", "URC 522", "URR", "ISBP", "Pháp lệnh Ngoại hối"],
      sampleAnswer: "Hệ thống pháp lý điều chỉnh TTQT gồm 3 tầng:\n1. Công ước quốc tế: Công ước Geneve 1930 (ULB 1930) về Hối phiếu và Kỳ phiếu; Công ước Geneve 1931 về Séc.\n2. Luật quốc gia: Luật Ngân hàng Nhà nước, Luật các TCTD, Pháp lệnh Ngoại hối (Nghị định 70/2014/NĐ-CP), Luật Các công cụ chuyển nhượng 2005.\n3. Tập quán quốc tế (do ICC ban hành, mang tính tự nguyện khi được dẫn chiếu):\n   - UCP 600 (và eUCP): Quy tắc thực hành thống nhất về Tín dụng chứng từ.\n   - URR 725: Quy tắc thống nhất về hoàn trả liên ngân hàng.\n   - URC 522: Quy tắc thống nhất về Nhờ thu.\n   - ISBP 745/821: Tiêu chuẩn thực hành ngân hàng quốc tế về kiểm tra chứng từ L/C.\n   - Incoterms 2020: Điều kiện thương mại quốc tế."
    },
    {
      id: "c4_e5",
      chapter: 4,
      type: "analysis",
      question: "Phân tích các điều kiện thanh toán trong TTQT (tiền tệ, đảm bảo hối đoái, thời gian thanh toán). Nếu bạn là người xuất khẩu (người được thanh toán), bạn nên đàm phán các điều kiện này như thế nào để có lợi nhất?",
      keywords: ["đồng tiền tính giá", "đồng tiền thanh toán", "đảm bảo hối đoái", "rổ ngoại hối", "trả trước", "trả ngay", "trả chậm"],
      sampleAnswer: "1. Ba nhóm điều kiện thanh toán:\n- Điều kiện tiền tệ: Chọn đồng tiền tính giá và đồng tiền thanh toán.\n- Điều kiện đảm bảo hối đoái: Phòng ngừa rủi ro biến động tỷ giá bằng đảm bảo vàng, đảm bảo ngoại hối giản đơn hoặc đảm bảo theo rổ ngoại hối (SDR).\n- Điều kiện thời gian thanh toán: Trả trước (Prepayment), Trả ngay (At sight), Trả chậm (Deferred).\n\n2. Chiến lược đàm phán có lợi cho Người xuất khẩu:\n- Tiền tệ: Chọn đồng tiền mạnh, ổn định hoặc có xu hướng lên giá (USD, EUR) để tối đa hóa giá trị quy đổi sang VND.\n- Bảo đảm hối đoái: Nếu buộc phải dùng đồng tiền yếu/biến động, nên chèn điều khoản đảm bảo ngoại hối hoặc dùng hợp đồng kỳ hạn (Forward).\n- Thời gian: Ưu tiên trả trước (hoặc đặt cọc một phần) và trả ngay (At sight) để thu hồi vốn nhanh, giảm rủi ro tín dụng."
    },
    {
      id: "c4_e6",
      chapter: 4,
      type: "analysis",
      question: "Phân tích vai trò của Thanh toán quốc tế đối với hoạt động ngoại thương và nền kinh tế quốc dân.",
      keywords: ["mạch máu", "kết thúc chu kỳ", "vòng quay vốn", "tài trợ thương mại", "hội nhập", "ngoại tệ"],
      sampleAnswer: "TTQT được ví là 'mạch máu' của thương mại quốc tế với các vai trò sau:\n1. Đối với doanh nghiệp XNK: Giúp kết thúc chu kỳ kinh doanh của nhà xuất khẩu (thu tiền) và giúp nhà nhập khẩu nhận bộ chứng từ sở hữu hàng hóa; hóa giải mâu thuẫn rủi ro giữa hai bên; tăng tốc độ lưu thông hàng hóa và vòng quay vốn nhờ dịch vụ tài trợ thương mại của ngân hàng.\n2. Đối với hệ thống ngân hàng: Mở rộng nguồn thu dịch vụ, tăng cường kết nối mạng lưới ngân hàng đại lý toàn cầu.\n3. Đối với nền kinh tế: Thúc đẩy kim ngạch ngoại thương, thu hút vốn đầu tư nước ngoài (FDI, FPI), quản lý hiệu quả dòng ngoại tệ và tăng cường hội nhập kinh tế quốc tế."
    },
    {
      id: "c4_e7",
      chapter: 4,
      type: "analysis",
      question: "Phân tích các loại rủi ro chủ yếu trong Thanh toán quốc tế (rủi ro tỷ giá, rủi ro tín dụng, rủi ro quốc gia/chính trị) và đề xuất biện pháp phòng ngừa tương ứng.",
      keywords: ["rủi ro tỷ giá", "rủi ro tín dụng", "rủi ro quốc gia", "phái sinh", "L/C", "bảo hiểm tín dụng"],
      sampleAnswer: "1. Rủi ro tỷ giá: Biến động tỷ giá giữa thời điểm ký hợp đồng và thanh toán làm giảm lợi nhuận.\n   - Phòng ngừa: Chọn đồng tiền ổn định, chèn điều khoản đảm bảo hối đoái, sử dụng công cụ phái sinh (Forward, Option, Swap).\n2. Rủi ro tín dụng (rủi ro đối tác): Người mua không trả tiền/phá sản hoặc người bán không giao hàng.\n   - Phòng ngừa: Thẩm định đối tác, dùng phương thức thanh toán an toàn (L/C không hủy ngang, L/C có xác nhận), yêu cầu bảo lãnh ngân hàng hoặc mua bảo hiểm tín dụng xuất khẩu.\n3. Rủi ro quốc gia/chính trị: Chiến tranh, cấm vận, kiểm soát ngoại hối làm đóng băng thanh toán.\n   - Phòng ngừa: Theo dõi cảnh báo chính trị, chọn ngân hàng xác nhận (Confirming Bank) ở nước thứ ba có xếp hạng tín nhiệm cao."
    },
    {
      id: "c4_e8",
      chapter: 4,
      type: "analysis",
      question: "Phân tích vai trò của mạng lưới SWIFT truyền thống và xu hướng ứng dụng Fintech (SWIFT gpi, Blockchain, eUCP, CBDC) trong Thanh toán quốc tế hiện nay.",
      keywords: ["SWIFT", "SWIFT gpi", "Blockchain", "eUCP", "CBDC", "thời gian thực", "chi phí"],
      sampleAnswer: "1. Mạng lưới SWIFT: Là hạ tầng cốt lõi chuẩn hóa điện tín liên ngân hàng toàn cầu với độ bảo mật cao; tuy nhiên quy trình qua nhiều ngân hàng trung gian đại lý đôi khi tốn phí cao và mất 2-5 ngày.\n2. Xu hướng Fintech cải tiến TTQT:\n- SWIFT gpi: Nâng cấp tốc độ thanh toán trong ngày, minh bạch phí và theo dõi trạng thái dòng tiền theo thời gian thực.\n- Blockchain & Smart Contract (ví dụ Ripple): Chuyển tiền xuyên biên giới gần như tức thời, giảm sự phụ thuộc vào chuỗi ngân hàng đại lý trung gian, giảm chi phí và tăng minh bạch.\n- eUCP & Chứng từ số: Số hóa bộ chứng từ L/C giúp loại bỏ rủi ro thất lạc giấy tờ và rút ngắn thời gian kiểm tra chứng từ.\n- CBDC: Tiền kỹ thuật số của NHTW mở ra triển vọng thanh toán liên quốc gia trực tiếp giữa các NHTW."
    },
    {
      id: "c4_e9",
      chapter: 4,
      type: "analysis",
      question: "Từ góc nhìn Kế toán doanh nghiệp, hoạt động Thanh toán quốc tế đặt ra những yêu cầu nghiệp vụ đặc thù nào so với thanh toán nội địa?",
      keywords: ["ngoại tệ", "chênh lệch tỷ giá", "tỷ giá giao dịch thực tế", "đối soát chứng từ", "IFRS", "khấu trừ thuế"],
      sampleAnswer: "1. Hạch toán đa tiền tệ và Chênh lệch tỷ giá: Kế toán phải quy đổi giao dịch ngoại tệ sang đồng tiền ghi sổ (VND) theo tỷ giá giao dịch thực tế (tỷ giá mua/bán của NHTM), đồng thời đánh giá lại các khoản mục tiền tệ có gốc ngoại tệ cuối kỳ và hạch toán lãi/lỗ chênh lệch tỷ giá (TK 515 / TK 635).\n2. Đối soát bộ chứng từ gốc chặt chẽ: Phải kiểm tra sự khớp đúng giữa Hợp đồng, Hóa đơn thương mại, Tờ khai hải quan và Chứng từ thanh toán qua ngân hàng.\n3. Yêu cầu về thuế: Chứng từ thanh toán không dùng tiền mặt qua ngân hàng là điều kiện bắt buộc để doanh nghiệp được hưởng thuế suất GTGT 0% cho hàng xuất khẩu và khấu trừ thuế đầu vào.\n4. Tuân thủ chuẩn mực báo cáo tài chính quốc tế (IFRS) khi giao dịch với đối tác/tập đoàn đa quốc gia."
    },
    {
      id: "c4_e10",
      chapter: 4,
      type: "analysis",
      question: "So sánh quyền lợi và rủi ro của Người xuất khẩu và Người nhập khẩu dưới 3 điều kiện thời gian thanh toán: Thanh toán trước, Thanh toán ngay và Thanh toán sau.",
      keywords: ["trả trước", "trả ngay", "trả chậm", "chiếm dụng vốn", "rủi ro", "cân bằng"],
      sampleAnswer: "1. Thanh toán trước (Prepayment):\n- Người XK: An toàn tuyệt đối, có vốn sản xuất.\n- Người NK: Rủi ro cao nhất (mất tiền cọc, hàng trễ hoặc sai chất lượng), bị chiếm dụng vốn.\n2. Thanh toán ngay (At sight):\n- Cân bằng hơn giữa hai bên: Người NK trả tiền ngay khi nhận hàng hoặc bộ chứng từ hợp lệ (qua D/P hoặc L/C trả ngay); giảm thiểu thời gian đọng vốn và rủi ro tín dụng dài hạn.\n3. Thanh toán sau / Trả chậm (Deferred):\n- Người NK: Lợi thế lớn nhất (nhận hàng bán trước, trả tiền sau — hưởng tín dụng thương mại).\n- Người XK: Rủi ro cao nhất (bị bùng nợ, đọng vốn, chịu rủi ro tỷ giá kéo dài) trừ khi có L/C trả chậm hoặc bảo lãnh ngân hàng (Aval)."
    }
  ]
};
