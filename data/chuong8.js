window.XNK_DATA = window.XNK_DATA || {};
window.XNK_DATA.chuong8 = {
  id: 8,
  title: "Chương 8: Phương thức Thanh toán Quốc tế Có Tập quán Quốc tế điều chỉnh",
  summary: {
    overview: `
      <h3>1. Phương thức Nhờ thu (Collection) — Tập quán: URC 522 (ICC)</h3>
      <ul>
        <li><strong>Khái niệm:</strong> Người xuất khẩu (Principal) sau khi giao hàng ủy thác cho Ngân hàng của mình (Remitting Bank) thu hộ tiền từ người nhập khẩu (Drawee) thông qua Ngân hàng thu hộ/xuất trình (Collecting/Presenting Bank).</li>
        <li><strong>Bản chất:</strong> Ngân hàng chỉ là trung gian thu hộ và khống chế chứng từ, <strong>KHÔNG cam kết thanh toán</strong> thay người mua.</li>
        <li><strong>Phân loại:</strong>
          <ul>
            <li><em>Nhờ thu trơn (Clean Collection):</em> Chỉ nhờ thu chứng từ tài chính (Hối phiếu); chứng từ hàng hóa gửi thẳng cho người mua → Rủi ro cực cao cho người bán.</li>
            <li><em>Nhờ thu kèm chứng từ (Documentary Collection):</em> Ngân hàng khống chế bộ chứng từ gốc (B/L), gồm 2 điều kiện:
              <ul>
                <li><strong>D/P (Documents against Payment):</strong> Giao chứng từ khi người mua <em>trả tiền ngay</em> (100%).</li>
                <li><strong>D/A (Documents against Acceptance):</strong> Giao chứng từ khi người mua <em>ký chấp nhận</em> hối phiếu trả chậm (rủi ro cao hơn D/P vì người mua có thể nhận hàng xong rồi bùng nợ khi đáo hạn).</li>
              </ul>
            </li>
          </ul>
        </li>
        <li><strong>Miễn trách ngân hàng (URC 522):</strong> Điều 9 (hành xử thiện chí, tuân thủ đúng chỉ thị nhờ thu), Điều 13/14 (miễn trách do bất khả kháng hoặc thất lạc chứng từ qua bưu điện/DHL), Điều 26 (không có nghĩa vụ xử lý hàng bị bỏ rơi tại cảng).</li>
      </ul>

      <h3>2. Phương thức Tín dụng chứng từ (L/C) — Tập quán: UCP 600 &amp; ISBP 745/821</h3>
      <ul>
        <li><strong>Khái niệm (Điều 2 UCP 600):</strong> Là một cam kết thanh toán <strong>không thể hủy ngang</strong> của <strong>Ngân hàng phát hành (Issuing Bank)</strong>, theo yêu cầu của người mua (Applicant), cam kết trả tiền cho người bán (Beneficiary) khi người bán xuất trình một <strong>bộ chứng từ phù hợp (Complying Presentation)</strong>.</li>
        <li><strong>2 Nguyên tắc vàng của L/C:</strong>
          <ol>
            <li><em>Nguyên tắc Độc lập (Điều 4 UCP 600):</em> L/C hoàn toàn độc lập với hợp đồng mua bán gốc.</li>
            <li><em>Nguyên tắc Giao dịch bằng chứng từ (Điều 5 UCP 600):</em> Ngân hàng chỉ giao dịch trên cơ sở chứng từ, không liên quan đến hàng hóa thực tế.</li>
          </ol>
        </li>
        <li><strong>Các bên tham gia:</strong> Applicant (Người xin mở/Mua), Issuing Bank (NH phát hành), Advising Bank (NH thông báo - kiểm tra tính chân thật bề ngoài của L/C), Beneficiary (Người hưởng lợi/Bán), Confirming Bank (NH xác nhận - bổ sung cam kết thanh toán thứ hai), Nominated Bank (NH chỉ định).</li>
        <li><strong>Quy định quan trọng của UCP 600:</strong>
          <ul>
            <li>Thời hạn kiểm tra chứng từ tối đa của ngân hàng: <strong>5 ngày làm việc ngân hàng</strong> tiếp theo ngày xuất trình (Điều 14b).</li>
            <li>Thời hạn xuất trình chứng từ mặc định: <strong>21 ngày theo lịch</strong> sau ngày giao hàng (nhưng không quá ngày hết hạn L/C).</li>
            <li>Dung sai số tiền/số lượng khi dùng từ <code>about</code> / <code>approximately</code>: <strong>±10%</strong> (Điều 30a). Dung sai mặc định về số lượng (nếu không tính theo đơn vị chiếc/cái/bao kiện): <strong>±5%</strong> nhưng tổng trị giá không vượt số tiền L/C (Điều 30b).</li>
          </ul>
        </li>
      </ul>

      <h3>3. Bảo lãnh ngân hàng (Bank Guarantee) &amp; Tài trợ ngoại thương</h3>
      <ul>
        <li><strong>Bảo lãnh ngân hàng:</strong> Cam kết bằng văn bản của ngân hàng thực hiện nghĩa vụ tài chính thay khách hàng nếu khách hàng vi phạm nghĩa vụ (tính độc lập tương đối với hợp đồng gốc).</li>
        <li><strong>Phân loại theo mục đích:</strong> Bảo lãnh dự thầu (Tender), Bảo lãnh thực hiện hợp đồng (Performance), Bảo lãnh tiền ứng trước (Advance Payment), Bảo lãnh thanh toán (Payment), Bảo lãnh bảo hành (Maintenance).</li>
        <li><strong>Tài trợ ngoại thương:</strong> Tài trợ trước khi giao hàng (cho vay sản xuất/thu mua theo L/C) và Tài trợ sau khi giao hàng (<strong>Chiết khấu bộ chứng từ</strong>):
          <ul>
            <li><em>Chiết khấu có truy đòi (With Recourse):</em> Nếu NH không đòi được tiền từ NHPH/người mua thì có quyền đòi lại từ nhà XK.</li>
            <li><em>Chiết khấu miễn truy đòi (Without Recourse):</em> NH mua đứt bộ chứng từ và tự chịu rủi ro (thường yêu cầu L/C hoàn hảo, NHPH uy tín cao).</li>
          </ul>
        </li>
      </ul>
    `,
    keyNotes: [
      "Nhờ thu điều chỉnh bởi URC 522 (ngân hàng KHÔNG cam kết trả tiền); L/C điều chỉnh bởi UCP 600 (ngân hàng phát hành CAM KẾT trả tiền không thể hủy ngang).",
      "Theo UCP 600: Mọi L/C đều mặc định là KHÔNG THỂ HỦY NGANG (Irrevocable); thời hạn kiểm tra chứng từ tối đa là 5 NGÀY LÀM VIỆC NGÂN HÀNG; thời hạn xuất trình mặc định là 21 NGÀY sau ngày giao hàng.",
      "Dung sai L/C (Điều 30 UCP 600): Các từ 'about', 'approximately' cho phép dung sai ±10% về số tiền/số lượng/đơn giá.",
      "Trong Nhờ thu D/P, nếu Ngân hàng thu hộ giao sai điều kiện (giao chứng từ khi người mua mới ký chấp nhận D/A chưa trả tiền) thì Ngân hàng thu hộ vi phạm chỉ thị nhờ thu (Điều 9 URC 522) và phải bồi thường 100%.",
      "L/C KHÔNG an toàn tuyệt đối: Nhà XK sợ lập chứng từ có bất hợp lệ (Discrepancy) bị từ chối thanh toán; Nhà NK sợ nhận bộ chứng từ hoàn hảo nhưng hàng hóa thực tế bị giả mạo/kém chất lượng (vì ngân hàng chỉ kiểm tra chứng từ)."
    ]
  },
  mcqs: [
    {
      id: "c8_q1",
      chapter: 8,
      question: "Tập quán quốc tế của ICC điều chỉnh phương thức thanh toán Nhờ thu (Collection) hiện hành là gì?",
      options: ["UCP 600", "URC 522", "URR 725", "Incoterms 2020"],
      correctIndex: 1,
      explanation: "URC 522 (Uniform Rules for Collections) là Quy tắc thống nhất về Nhờ thu do ICC ban hành."
    },
    {
      id: "c8_q2",
      chapter: 8,
      question: "Bản chất vai trò của Ngân hàng trong phương thức thanh toán Nhờ thu (Collection) là gì?",
      options: ["Cam kết thanh toán độc lập thay cho người nhập khẩu", "Chỉ đóng vai trò trung gian chuyển giao chứng từ và thu hộ tiền, KHÔNG cam kết thanh toán", "Bảo lãnh 100% khả năng thanh toán của người mua", "Trực tiếp kiểm tra chất lượng hàng hóa tại cảng"],
      correctIndex: 1,
      explanation: "Trong nhờ thu, ngân hàng chỉ thu hộ theo chỉ thị nhờ thu (Collection Instruction) và không chịu trách nhiệm nếu người mua từ chối trả tiền."
    },
    {
      id: "c8_q3",
      chapter: 8,
      question: "Điểm khác biệt cốt lõi giữa Nhờ thu trơn (Clean Collection) và Nhờ thu kèm chứng từ (Documentary Collection) là gì?",
      options: ["Nhờ thu trơn chỉ nhờ thu chứng từ tài chính (hối phiếu), chứng từ thương mại gửi thẳng cho người mua; Nhờ thu kèm chứng từ gửi cả chứng từ thương mại qua ngân hàng để khống chế hàng", "Nhờ thu trơn an toàn hơn nhờ thu kèm chứng từ", "Nhờ thu trơn do UCP 600 điều chỉnh", "Nhờ thu kèm chứng từ không dùng hối phiếu"],
      correctIndex: 0,
      explanation: "Nhờ thu kèm chứng từ giúp ngân hàng khống chế bộ chứng từ gốc nhận hàng (B/L), an toàn hơn rất nhiều so với nhờ thu trơn."
    },
    {
      id: "c8_q4",
      chapter: 8,
      question: "Trong Nhờ thu kèm chứng từ, điều kiện D/P (Documents against Payment) quy định ngân hàng xuất trình chỉ được giao bộ chứng từ gốc cho người mua khi nào?",
      options: ["Khi người mua ký chấp nhận hối phiếu trả chậm", "Khi người mua đã thanh toán đủ 100% số tiền nhờ thu", "Ngay khi tàu cập cảng", "Khi người mua hứa sẽ trả sau 30 ngày"],
      correctIndex: 1,
      explanation: "D/P (Trả tiền đổi chứng từ) yêu cầu người mua thanh toán đủ tiền ngay thì mới được nhận bộ chứng từ thương mại gốc."
    },
    {
      id: "c8_q5",
      chapter: 8,
      question: "Trong Nhờ thu kèm chứng từ, rủi ro lớn nhất đối với nhà xuất khẩu khi áp dụng điều kiện D/A (Documents against Acceptance) là gì?",
      options: ["Người mua nhận chứng từ đi lấy hàng và tiêu thụ xong, nhưng đến ngày đáo hạn hối phiếu lại từ chối thanh toán hoặc phá sản", "Phí ngân hàng cao hơn L/C xác nhận", "Người mua không thể lấy hàng tại cảng", "Ngân hàng thu hộ bị mất quyền kiểm soát hóa đơn"],
      correctIndex: 0,
      explanation: "Với D/A, người mua chỉ cần ký chấp nhận hối phiếu kỳ hạn là được lấy chứng từ nhận hàng, do đó rủi ro bùng nợ khi đáo hạn rất cao."
    },
    {
      id: "c8_q6",
      chapter: 8,
      question: "Theo Điều 14 URC 522, nếu bộ chứng từ gốc (gồm 3/3 B/L gốc) gửi nhờ thu bị thất lạc trên đường chuyển phát nhanh quốc tế (DHL), ai chịu trách nhiệm bồi thường?",
      options: ["Ngân hàng chuyển chứng từ bồi thường 100%", "Ngân hàng thu hộ bồi thường 100%", "Các ngân hàng hoàn toàn được miễn trách nhiệm đối với hậu quả chậm trễ hoặc thất lạc chứng từ trong quá trình chuyển phát", "Phòng Thương mại Quốc tế (ICC) bồi thường"],
      correctIndex: 2,
      explanation: "Điều 14 URC 522 quy định miễn trách cho ngân hàng trước sự chậm trễ, mất mát chứng từ trên đường vận chuyển bưu điện/chuyển phát."
    },
    {
      id: "c8_q7",
      chapter: 8,
      question: "Nếu chỉ thị nhờ thu ghi rõ D/P at sight, nhưng nhân viên Ngân hàng thu hộ lại sơ suất giao bộ chứng từ gốc cho người mua chỉ sau khi họ ký chấp nhận nợ (như D/A) và người mua bùng nợ, ai phải chịu trách nhiệm bồi thường?",
      options: ["Người xuất khẩu tự chịu rủi ro", "Ngân hàng thu hộ phải bồi thường toàn bộ trị giá hóa đơn vì vi phạm nghiêm trọng chỉ thị nhờ thu (Điều 9 URC 522)", "Hãng tàu bồi thường", "Ngân hàng chuyển chứng từ bồi thường"],
      correctIndex: 1,
      explanation: "Ngân hàng thu hộ bắt buộc tuân thủ đúng chỉ thị nhờ thu; giao chứng từ sai điều kiện (D/P giao thành D/A) là lỗi của ngân hàng thu hộ và phải bồi thường."
    },
    {
      id: "c8_q8",
      chapter: 8,
      question: "Trong Nhờ thu D/P, nếu hàng đã đến cảng nhưng giá thị trường giảm mạnh khiến người mua cố tình không ra ngân hàng trả tiền nhận chứng từ, theo Điều 26 URC 522 ngân hàng thu hộ có nghĩa vụ gì đối với hàng hóa?",
      options: ["Bắt buộc phải đi dỡ hàng, lưu kho và bán thanh lý giúp người bán", "Không có nghĩa vụ thực hiện bất kỳ hành động bảo quản hay xử lý hàng hóa nào; chỉ có nghĩa vụ thông báo kịp thời việc từ chối thanh toán cho Ngân hàng chuyển", "Phải trả tiền thay người mua", "Phải thuê tàu chở hàng trả về nước xuất khẩu"],
      correctIndex: 1,
      explanation: "Theo URC 522, ngân hàng không có trách nhiệm xử lý hàng hóa bị bỏ rơi tại cảng mà chỉ thông báo không thanh toán (Notice of Non-payment) cho ngân hàng chuyển."
    },
    {
      id: "c8_q9",
      chapter: 8,
      question: "Theo Điều 2 và Điều 3 UCP 600, mọi Thư tín dụng (L/C) phát hành theo UCP 600 đều mang tính chất mặc định là gì?",
      options: ["Có thể hủy ngang bất cứ lúc nào", "Không thể hủy ngang (Irrevocable) ngay cả khi không ghi rõ chữ này trên L/C", "Phụ thuộc hoàn toàn vào hợp đồng mua bán", "Chỉ dùng cho giao dịch nội địa"],
      correctIndex: 1,
      explanation: "UCP 600 quy định mọi L/C đều là không thể hủy ngang (Irrevocable), không thể sửa đổi hay hủy bỏ nếu không có sự đồng ý của NHPH, NH xác nhận (nếu có) và Người hưởng lợi."
    },
    {
      id: "c8_q10",
      chapter: 8,
      question: "Hai nguyên tắc nền tảng cốt lõi của phương thức Tín dụng chứng từ (L/C) theo Điều 4 và Điều 5 UCP 600 là gì?",
      options: ["Nguyên tắc Độc lập với hợp đồng gốc và Nguyên tắc Ngân hàng chỉ giao dịch trên cơ sở chứng từ", "Nguyên tắc Phụ thuộc hợp đồng và Nguyên tắc Kiểm tra hàng hóa thực tế", "Nguyên tắc Ký quỹ 100% và Nguyên tắc Trả chậm", "Nguyên tắc Tự do hủy ngang và Nguyên tắc Miễn chứng từ"],
      correctIndex: 0,
      explanation: "Điều 4 UCP 600 quy định L/C độc lập với hợp đồng gốc; Điều 5 quy định các ngân hàng chỉ giao dịch trên chứng từ chứ không giao dịch bằng hàng hóa."
    },
    {
      id: "c8_q11",
      chapter: 8,
      question: "Theo Điều 14b UCP 600, Ngân hàng phát hành (hoặc Ngân hàng chỉ định/xác nhận) có thời gian tối đa bao nhiêu ngày để kiểm tra bộ chứng từ xuất trình và quyết định thanh toán hay từ chối?",
      options: ["3 ngày theo lịch", "5 ngày làm việc ngân hàng tiếp theo ngày xuất trình", "7 ngày làm việc ngân hàng", "21 ngày theo lịch"],
      correctIndex: 1,
      explanation: "UCP 600 (Điều 14b) rút ngắn thời hạn kiểm tra chứng từ từ 7 ngày (UCP 500) xuống tối đa 5 ngày làm việc ngân hàng tiếp theo ngày xuất trình."
    },
    {
      id: "c8_q12",
      chapter: 8,
      question: "Nếu L/C không quy định cụ thể thời hạn xuất trình chứng từ (Trường 48), thì theo UCP 600 thời hạn xuất trình mặc định là bao lâu?",
      options: ["7 ngày sau ngày giao hàng", "14 ngày sau ngày giao hàng", "21 ngày theo lịch sau ngày giao hàng, nhưng không được muộn hơn ngày hết hạn hiệu lực của L/C", "30 ngày sau ngày ký hợp đồng"],
      correctIndex: 2,
      explanation: "Điều 14c UCP 600 quy định thời hạn xuất trình chứng từ vận tải gốc mặc định không muộn hơn 21 ngày theo lịch sau ngày giao hàng và phải trong hiệu lực L/C."
    },
    {
      id: "c8_q13",
      chapter: 8,
      question: "Theo Điều 30a UCP 600, khi trên L/C ghi số tiền hoặc số lượng kèm theo từ 'about' hoặc 'approximately' (khoảng), mức dung sai cho phép là bao nhiêu?",
      options: ["± 3%", "± 5%", "± 10%", "± 15%"],
      correctIndex: 2,
      explanation: "Các từ 'about' hoặc 'approximately' trước số tiền, số lượng hoặc đơn giá trong L/C cho phép dung sai không vượt quá ±10%."
    },
    {
      id: "c8_q14",
      chapter: 8,
      question: "Trong phương thức L/C, trách nhiệm chính của Ngân hàng thông báo (Advising Bank) khi nhận được L/C từ Ngân hàng phát hành là gì?",
      options: ["Cam kết trả tiền thay cho Ngân hàng phát hành", "Kiểm tra tính chân thật bề ngoài của L/C (chữ ký, mã khóa điện SWIFT) và thông báo chính xác nội dung L/C cho người hưởng lợi", "Đóng gói hàng hóa giúp người bán", "Làm thủ tục hải quan xuất khẩu"],
      correctIndex: 1,
      explanation: "Advising Bank không cam kết trả tiền mà có trách nhiệm kiểm tra tính chân thật bề ngoài của L/C và chuyển nguyên văn tới người hưởng lợi."
    },
    {
      id: "c8_q15",
      chapter: 8,
      question: "Khi nào nhà xuất khẩu nên yêu cầu sử dụng Thư tín dụng có xác nhận (Confirmed L/C)?",
      options: ["Khi Ngân hàng phát hành L/C ở nước nhập khẩu có uy tín thấp hoặc quốc gia nhập khẩu có rủi ro chính trị/ngoại hối cao", "Khi muốn giảm tối đa phí ngân hàng", "Khi giao dịch với công ty con trong cùng tập đoàn", "Khi không muốn xuất trình chứng từ"],
      correctIndex: 0,
      explanation: "Confirmed L/C bổ sung thêm cam kết thanh toán độc lập của một Ngân hàng xác nhận (Confirming Bank) có uy tín cao hơn, bảo vệ nhà XK trước rủi ro NHPH phá sản hoặc rủi ro quốc gia."
    },
    {
      id: "c8_q16",
      chapter: 8,
      question: "Rủi ro lớn nhất đối với NHÀ NHẬP KHẨU khi thanh toán bằng phương thức Tín dụng chứng từ (L/C) là gì?",
      options: ["Người bán xuất trình bộ chứng từ hoàn hảo trên bề mặt nên NHPH buộc phải trả tiền, nhưng hàng hóa thực tế nhận được lại kém chất lượng hoặc bị gian lận", "Ngân hàng phát hành từ chối kiểm tra chứng từ", "Không thể mua bảo hiểm cho lô hàng", "Phải trả tiền trước khi người bán giao hàng lên tàu"],
      correctIndex: 0,
      explanation: "Vì ngân hàng chỉ giao dịch trên chứng từ (Điều 5 UCP 600), nhà NK chịu rủi ro hàng thực tế không đúng như mô tả trên chứng từ (cần phòng ngừa bằng yêu cầu Chứng thư giám định độc lập của SGS/Vinacontrol trong L/C)."
    },
    {
      id: "c8_q17",
      chapter: 8,
      question: "Rủi ro lớn nhất đối với NHÀ XUẤT KHẨU khi thanh toán bằng L/C là gì?",
      options: ["Không nhận được vận đơn từ hãng tàu", "Bộ chứng từ xuất trình có bất hợp lệ (Discrepancy) dẫn đến bị Ngân hàng phát hành từ chối thanh toán hoặc trừ phí bất hợp lệ", "Ngân hàng thông báo hủy L/C mà không cần lý do", "Không được phép mua ngoại tệ"],
      correctIndex: 1,
      explanation: "L/C đòi hỏi xuất trình bộ chứng từ phù hợp nghiêm ngặt; chỉ cần sai sót nhỏ (bất hợp lệ) là NHPH có quyền từ chối thanh toán."
    },
    {
      id: "c8_q18",
      chapter: 8,
      question: "Ngay sau khi nhận được L/C từ Ngân hàng thông báo, việc đầu tiên và quan trọng nhất mà Người xuất khẩu phải làm trước khi giao hàng là gì?",
      options: ["Giao hàng ngay lập tức không cần đọc L/C", "Kiểm tra kỹ toàn bộ điều khoản của L/C xem có khớp với hợp đồng và có khả năng thực hiện được không; nếu có sai lệch phải yêu cầu sửa đổi L/C (Amendment) trước khi giao hàng", "Tự ý sửa chữ trên bản L/C bằng bút bi", "Đòi ngân hàng thông báo trả tiền ngay"],
      correctIndex: 1,
      explanation: "Người xuất khẩu phải rà soát kỹ mọi trường thông tin của L/C (tên, số tiền, ngày giao hàng, chứng từ yêu cầu...) và yêu cầu tu chỉnh L/C (MT707) nếu có điểm không thể đáp ứng."
    },
    {
      id: "c8_q19",
      chapter: 8,
      question: "Loại L/C nào cho phép người hưởng lợi đầu tiên (thường là nhà trung gian) chuyển nhượng một phần hoặc toàn bộ giá trị L/C sang cho người hưởng lợi thứ hai (nhà sản xuất thực tế)?",
      options: ["L/C tuần hoàn (Revolving L/C)", "L/C chuyển nhượng (Transferable L/C)", "L/C điều khoản đỏ (Red Clause L/C)", "L/C dự phòng (Standby L/C)"],
      correctIndex: 1,
      explanation: "Transferable L/C (Điều 38 UCP 600) cho phép người hưởng lợi thứ nhất chuyển nhượng L/C cho một hoặc nhiều người hưởng lợi thứ hai (chỉ được chuyển nhượng 1 lần)."
    },
    {
      id: "c8_q20",
      chapter: 8,
      question: "Loại L/C nào có điều khoản đặc biệt cho phép ngân hàng ứng trước một khoản tiền cho nhà xuất khẩu trước khi giao hàng để thu mua nguyên liệu/sản xuất?",
      options: ["L/C giáp lưng (Back-to-back L/C)", "L/C điều khoản đỏ (Red Clause L/C)", "L/C trả chậm (Usance L/C)", "L/C đối ứng (Reciprocal L/C)"],
      correctIndex: 1,
      explanation: "Red Clause L/C (L/C điều khoản đỏ) cho phép nhà xuất khẩu được ứng trước một phần tiền hàng trước khi xuất trình chứng từ giao hàng."
    },
    {
      id: "c8_q21",
      chapter: 8,
      question: "Loại Bảo lãnh ngân hàng nào nhằm đảm bảo bên trúng thầu sẽ ký hợp đồng và nộp bảo lãnh thực hiện hợp đồng nếu trúng thầu?",
      options: ["Bảo lãnh bảo hành (Maintenance Guarantee)", "Bảo lãnh dự thầu (Tender / Bid Bond)", "Bảo lãnh tiền ứng trước (Advance Payment Guarantee)", "Bảo lãnh thanh toán (Payment Guarantee)"],
      correctIndex: 1,
      explanation: "Bảo lãnh dự thầu (Tender Guarantee / Bid Bond) đảm bảo nhà thầu không rút lui sau khi trúng thầu."
    },
    {
      id: "c8_q22",
      chapter: 8,
      question: "Loại Bảo lãnh ngân hàng nào bảo vệ quyền lợi người mua, đảm bảo người bán/nhà thầu sẽ hoàn thành đúng tiến độ và chất lượng theo hợp đồng đã ký?",
      options: ["Bảo lãnh thực hiện hợp đồng (Performance Guarantee / Bond)", "Bảo lãnh dự thầu", "Bảo lãnh vay vốn", "Bảo lãnh thuế quan"],
      correctIndex: 0,
      explanation: "Performance Guarantee (Bảo lãnh thực hiện hợp đồng) cam kết bồi thường cho người mua nếu người bán vi phạm nghĩa vụ thực hiện hợp đồng."
    },
    {
      id: "c8_q23",
      chapter: 8,
      question: "Điểm khác biệt cốt lõi giữa 'Chiết khấu có truy đòi' (With Recourse) và 'Chiết khấu miễn truy đòi' (Without Recourse) bộ chứng từ xuất khẩu là gì?",
      options: ["Trong chiết khấu có truy đòi, nếu NH không đòi được tiền từ NHPH thì có quyền đòi lại từ nhà XK; còn miễn truy đòi thì NH tự chịu mọi rủi ro", "Chiết khấu miễn truy đòi có phí rẻ hơn chiết khấu có truy đòi", "Chiết khấu có truy đòi chỉ áp dụng cho Nhờ thu trơn", "Cả hai đều không cho phép đòi lại tiền nhà XK"],
      correctIndex: 0,
      explanation: "Chiết khấu miễn truy đòi (Without Recourse) chuyển toàn bộ rủi ro tín dụng sang ngân hàng chiết khấu, nên phí cao hơn và đòi hỏi bộ chứng từ hoàn hảo, NHPH uy tín."
    },
    {
      id: "c8_q24",
      chapter: 8,
      question: "Nghiệp vụ ngân hàng cấp vốn cho nhà xuất khẩu để thu mua nguyên liệu, sản xuất hàng hóa dựa trên hợp đồng ngoại thương hoặc L/C đã mở thuộc nhóm tài trợ nào?",
      options: ["Tài trợ trước khi giao hàng (Pre-shipment Finance)", "Tài trợ sau khi giao hàng (Post-shipment Finance)", "Bao thanh toán nhập khẩu", "Chiết khấu hối phiếu quá hạn"],
      correctIndex: 0,
      explanation: "Tài trợ trước khi giao hàng (Pre-shipment Finance) hỗ trợ vốn lưu động cho giai đoạn sản xuất, thu mua và đóng gói hàng xuất khẩu."
    },
    {
      id: "c8_q25",
      chapter: 8,
      question: "Trong bảo lãnh ngân hàng gián tiếp (Indirect Guarantee) có sự tham gia của ngân hàng địa phương ở nước người thụ hưởng, cam kết của ngân hàng phát hành ban đầu gửi cho ngân hàng địa phương gọi là gì?",
      options: ["Thư tín dụng dự phòng", "Bảo lãnh đối ứng (Counter Guarantee)", "Hối phiếu trơn", "Vận đơn chủ"],
      correctIndex: 1,
      explanation: "Trong bảo lãnh gián tiếp, ngân hàng của bên xin bảo lãnh phát hành Bảo lãnh đối ứng (Counter Guarantee) để ngân hàng địa phương phát hành thư bảo lãnh trực tiếp cho người thụ hưởng."
    },
    {
      id: "c8_q26",
      chapter: 8,
      question: "Bức điện SWIFT nào được Ngân hàng phát hành sử dụng để phát hành một Thư tín dụng (L/C) thương mại mới?",
      options: ["MT103", "MT700", "MT400", "MT940"],
      correctIndex: 1,
      explanation: "MT700 là điện chuẩn SWIFT dùng để phát hành L/C (MT707 dùng để sửa đổi/tu chỉnh L/C)."
    },
    {
      id: "c8_q27",
      chapter: 8,
      question: "Khi kiểm tra bộ chứng từ L/C, nếu phát hiện bất hợp lệ (Discrepancies) và quyết định từ chối thanh toán, theo Điều 16 UCP 600 Ngân hàng phát hành phải làm gì?",
      options: ["Gửi một thông báo từ chối duy nhất nêu rõ tất cả các điểm bất hợp lệ và tình trạng xử lý chứng từ trong vòng 5 ngày làm việc ngân hàng", "Im lặng không thông báo trong 1 tháng", "Gửi nhiều thông báo lẻ tẻ mỗi tuần một lỗi", "Tự ý hủy bỏ hàng hóa tại cảng"],
      correctIndex: 0,
      explanation: "Điều 16 UCP 600 quy định NHPH chỉ được gửi MỘT thông báo từ chối duy nhất liệt kê đầy đủ mọi bất hợp lệ trong vòng 5 ngày làm việc; nếu quá hạn sẽ mất quyền từ chối."
    },
    {
      id: "c8_q28",
      chapter: 8,
      question: "Nếu một L/C quy định giao hàng 'about 1,000 MT' với tổng trị giá 'about USD 500,000', người xuất khẩu giao 1,080 MT với trị giá USD 540,000 thì bộ chứng từ có hợp lệ về số lượng và giá trị không?",
      options: ["Không hợp lệ vì vượt 1,000 MT và 500,000 USD", "Hợp lệ vì từ 'about' cho phép dung sai ±10% (900-1,100 MT và 450,000-550,000 USD)", "Chỉ hợp lệ nếu người mua ký giấy đồng ý", "Không hợp lệ vì dung sai tối đa chỉ là ±5%"],
      correctIndex: 1,
      explanation: "Theo Điều 30a UCP 600, từ 'about' cho phép dung sai ±10%. 1,080 MT (+8%) và 540,000 USD (+8%) đều nằm trong giới hạn cho phép."
    },
    {
      id: "c8_q29",
      chapter: 8,
      question: "Trong phương thức Nhờ thu D/A, để giảm thiểu rủi ro người mua nhận hàng xong rồi bùng nợ khi hối phiếu đáo hạn, nhà xuất khẩu nên yêu cầu biện pháp phòng vệ nào?",
      options: ["Yêu cầu một ngân hàng uy tín ký Bảo lãnh thanh toán hối phiếu (Aval) hoặc chuyển sang L/C trả chậm", "Chuyển sang Nhờ thu trơn", "Chuyển sang Ghi sổ", "Không gửi hóa đơn thương mại"],
      correctIndex: 0,
      explanation: "Yêu cầu ngân hàng thu hộ/ngân hàng uy tín ký bảo lãnh (Aval) lên hối phiếu kỳ hạn trong D/A sẽ đảm bảo nguồn trả nợ khi đến hạn."
    },
    {
      id: "c8_q30",
      chapter: 8,
      question: "Nếu L/C không ghi từ 'about' và quy định giao 500 tấn gạo rời (không tính theo đơn vị chiếc/cái/kiện) với trị giá USD 300,000, theo Điều 30b UCP 600 dung sai mặc định về số lượng là bao nhiêu?",
      options: ["Không được phép có dung sai (0%)", "± 5% về số lượng nhưng tổng số tiền thanh toán không được vượt quá USD 300,000", "± 10% về cả số lượng và số tiền", "± 20% về số lượng"],
      correctIndex: 1,
      explanation: "Điều 30b UCP 600 cho phép dung sai mặc định ±5% về số lượng đối với hàng rời (không quy định theo đơn vị bao kiện/chiếc), với điều kiện tổng số tiền đòi thanh toán không vượt quá trị giá L/C."
    },
    {
      id: "c8_q31",
      chapter: 8,
      question: "Nguyên tắc 'Tuân thủ nghiêm ngặt' (Strict Compliance) trong L/C nghĩa là gì?",
      options: ["Hàng hóa phải đúng chất lượng tuyệt đối", "Bộ chứng từ xuất trình phải hoàn toàn phù hợp với các điều khoản của L/C và quy tắc UCP", "Người mua phải trả tiền đúng hạn", "Tàu phải chạy đúng lịch"],
      correctIndex: 1,
      explanation: "Nguyên tắc Tuân thủ nghiêm ngặt đòi hỏi bộ chứng từ xuất trình (Complying Presentation) phải tuân thủ chính xác các điều khoản của L/C, UCP 600 và tập quán ISBP."
    },
    {
      id: "c8_q32",
      chapter: 8,
      question: "Trong thanh toán quốc tế, 'Người hưởng lợi' (Beneficiary) trong L/C thường là ai?",
      options: ["Người nhập khẩu", "Người xuất khẩu", "Ngân hàng mở L/C", "Công ty bảo hiểm"],
      correctIndex: 1,
      explanation: "Beneficiary (Người hưởng lợi) trong L/C là người xuất khẩu (người bán) — chủ thể được hưởng khoản tiền thanh toán từ Ngân hàng phát hành khi xuất trình bộ chứng từ phù hợp."
    },
    {
      id: "c8_q33",
      chapter: 8,
      question: "Thư tín dụng (L/C) là cam kết thanh toán của ai?",
      options: ["Người nhập khẩu", "Ngân hàng phát hành (Issuing Bank)", "Ngân hàng thông báo", "Người xuất khẩu"],
      correctIndex: 1,
      explanation: "Theo Điều 2 UCP 600, L/C là cam kết thanh toán không thể hủy ngang và độc lập của Ngân hàng phát hành (Issuing Bank)."
    },
    {
      id: "c8_q34",
      chapter: 8,
      question: "Trong L/C giáp lưng (Back-to-Back L/C), L/C thứ hai được mở dựa trên cơ sở nào?",
      options: ["Tài sản thế chấp của người trung gian", "L/C gốc (L/C thứ nhất) do người mua cuối cùng mở", "Uy tín của người bán", "Vốn nhà nước"],
      correctIndex: 1,
      explanation: "Trong giao dịch qua trung gian, người trung gian dùng L/C gốc (Master L/C) do người mua cuối mở làm cơ sở đảm bảo để yêu cầu ngân hàng mở L/C thứ hai (Back-to-Back L/C) cho nhà cung cấp thực tế."
    }
  ],
  essays: [
    {
      id: "c8_e1",
      chapter: 8,
      type: "theory",
      question: "Trình bày bản chất của phương thức Nhờ thu (theo URC 522). Phân biệt Nhờ thu trơn, Nhờ thu D/P và Nhờ thu D/A.",
      keywords: ["URC 522", "không cam kết thanh toán", "nhờ thu trơn", "D/P", "D/A", "khống chế chứng từ"],
      sampleAnswer: "1. Bản chất Nhờ thu (URC 522): Người xuất khẩu sau khi giao hàng ủy thác cho ngân hàng thu hộ tiền từ người nhập khẩu. Ngân hàng chỉ là trung gian thu hộ và giao chứng từ theo chỉ thị, KHÔNG cam kết thanh toán thay người mua.\n2. Phân biệt:\n- Nhờ thu trơn (Clean Collection): Ngân hàng chỉ thu hộ chứng từ tài chính (hối phiếu); chứng từ thương mại người bán gửi thẳng cho người mua → Rủi ro cực cao cho người bán.\n- Nhờ thu kèm chứng từ (Documentary Collection): Ngân hàng khống chế bộ chứng từ gốc (B/L):\n  + D/P (Documents against Payment): Ngân hàng chỉ giao bộ chứng từ gốc khi người mua thanh toán đủ tiền ngay.\n  + D/A (Documents against Acceptance): Ngân hàng giao bộ chứng từ gốc khi người mua ký chấp nhận hối phiếu kỳ hạn (nhận hàng trước, trả tiền sau → rủi ro bùng nợ cao hơn D/P)."
    },
    {
      id: "c8_e2",
      chapter: 8,
      type: "theory",
      question: "Trình bày khái niệm Thư tín dụng (L/C), 2 nguyên tắc pháp lý cốt lõi theo UCP 600 và các bên tham gia chính trong quy trình thanh toán L/C.",
      keywords: ["UCP 600", "không thể hủy ngang", "độc lập", "chỉ bằng chứng từ", "Applicant", "Issuing Bank", "Advising Bank", "Beneficiary"],
      sampleAnswer: "1. Khái niệm (Điều 2 UCP 600): L/C là cam kết thanh toán không thể hủy ngang của Ngân hàng phát hành (Issuing Bank), theo yêu cầu của người mua, cam kết trả tiền cho người bán khi người bán xuất trình bộ chứng từ phù hợp.\n2. Hai nguyên tắc cốt lõi:\n- Nguyên tắc Độc lập (Điều 4): L/C độc lập với hợp đồng mua bán gốc.\n- Nguyên tắc Giao dịch bằng chứng từ (Điều 5): Các ngân hàng chỉ giao dịch trên chứng từ, không liên quan đến hàng hóa thực tế.\n3. Các bên tham gia chính: Người xin mở L/C (Applicant - Người mua), Ngân hàng phát hành (Issuing Bank), Ngân hàng thông báo (Advising Bank), Người hưởng lợi (Beneficiary - Người bán). Ngoài ra có thể có Ngân hàng xác nhận (Confirming Bank), Ngân hàng chỉ định (Nominated Bank)."
    },
    {
      id: "c8_e3",
      chapter: 8,
      type: "theory",
      question: "Trình bày quy trình nghiệp vụ cơ bản của phương thức Tín dụng chứng từ (L/C) từ lúc ký hợp đồng đến khi hoàn tất thanh toán.",
      keywords: ["xin mở L/C", "phát hành L/C", "thông báo L/C", "kiểm tra L/C", "giao hàng", "xuất trình chứng từ", "5 ngày làm việc"],
      sampleAnswer: "Quy trình nghiệp vụ L/C gồm các bước chính:\n1. Người bán và Người mua ký hợp đồng ngoại thương quy định thanh toán bằng L/C.\n2. Người mua (Applicant) làm đơn xin mở L/C (kèm ký quỹ) gửi Ngân hàng phát hành (Issuing Bank).\n3. Ngân hàng phát hành mở L/C và gửi qua SWIFT (MT700) tới Ngân hàng thông báo (Advising Bank).\n4. Ngân hàng thông báo kiểm tra tính chân thật bề ngoài và thông báo L/C cho Người bán (Beneficiary).\n5. Người bán kiểm tra kỹ nội dung L/C (yêu cầu sửa đổi nếu cần) rồi tiến hành giao hàng.\n6. Người bán lập bộ chứng từ theo đúng yêu cầu L/C và xuất trình qua ngân hàng (trong vòng 21 ngày sau ngày giao hàng và trong hiệu lực L/C).\n7. Ngân hàng phát hành kiểm tra bộ chứng từ (tối đa 5 ngày làm việc ngân hàng).\n8. Nếu chứng từ phù hợp (Complying Presentation), NHPH thanh toán cho người bán (qua ngân hàng đại lý), đồng thời thu tiền từ người mua và giao bộ chứng từ gốc để người mua đi nhận hàng."
    },
    {
      id: "c8_e4",
      chapter: 8,
      type: "analysis",
      question: "Phương thức Tín dụng chứng từ (L/C) có phải là phương thức thanh toán an toàn tuyệt đối đối với Nhà xuất khẩu và Nhà nhập khẩu không? Phân tích rủi ro của từng bên và cách phòng ngừa.",
      keywords: ["không an toàn tuyệt đối", "bất hợp lệ", "Discrepancy", "kiểm tra L/C", "giả mạo hàng hóa", "giám định độc lập", "L/C xác nhận"],
      sampleAnswer: "L/C là phương thức cân bằng rủi ro tốt nhất nhưng KHÔNG an toàn tuyệt đối cho cả hai bên:\n1. Rủi ro đối với Nhà xuất khẩu:\n- Rủi ro lập bộ chứng từ có bất hợp lệ (Discrepancy) dẫn đến bị NHPH từ chối thanh toán.\n- Rủi ro Ngân hàng phát hành mất khả năng thanh toán hoặc rủi ro chính trị tại nước nhập khẩu.\n→ Phòng ngừa: Kiểm tra kỹ L/C trước khi giao hàng, lập chứng từ chuẩn ISBP 745/821, yêu cầu L/C xác nhận (Confirmed L/C) nếu NHPH yếu.\n\n2. Rủi ro đối với Nhà nhập khẩu:\n- Do ngân hàng chỉ giao dịch trên chứng từ (Điều 5 UCP 600), người bán có thể lập bộ chứng từ bề mặt hoàn hảo nhưng giao hàng kém chất lượng, thiếu số lượng hoặc gian lận.\n→ Phòng ngừa: Quy định chặt chẽ trong L/C yêu cầu Chứng thư giám định chất lượng/số lượng do tổ chức độc lập uy tín (SGS, Vinacontrol) cấp trước khi giao hàng."
    },
    {
      id: "c8_e5",
      chapter: 8,
      type: "analysis",
      question: "Phân tích những rủi ro mà nhà xuất khẩu thường gặp trong phương thức Nhờ thu (D/P và D/A) và đề xuất các biện pháp hạn chế rủi ro.",
      keywords: ["không cam kết thanh toán", "từ chối nhận hàng", "lưu kho bãi", "bùng nợ", "đặt cọc T/T", "Aval"],
      sampleAnswer: "1. Rủi ro của nhà xuất khẩu trong Nhờ thu:\n- Trong D/P: Hàng đã cập cảng nước ngoài nhưng giá thị trường giảm hoặc người mua đổi ý không ra ngân hàng trả tiền lấy chứng từ → hàng tồn cảng chịu phí lưu container/lưu bãi (Demurrage/Detention) rất lớn, phải bán thanh lý lỗ hoặc chở hàng về.\n- Trong D/A: Người mua ký chấp nhận hối phiếu kỳ hạn để lấy chứng từ nhận hàng, nhưng khi đến ngày đáo hạn lại phá sản hoặc cố tình bùng nợ.\n- Rủi ro chung: Ngân hàng không cam kết trả tiền và được miễn trách nếu chứng từ thất lạc trên đường chuyển phát (Điều 14 URC 522).\n\n2. Biện pháp hạn chế rủi ro:\n- Yêu cầu người mua đặt cọc trước 20-30% bằng T/T (đủ bù phí vận chuyển 2 chiều nếu bị từ chối hàng).\n- Với D/A, yêu cầu ngân hàng uy tín ký Bảo lãnh hối phiếu (Aval) hoặc mua bảo hiểm tín dụng xuất khẩu.\n- Lập vận đơn theo lệnh của ngân hàng thu hộ (To order of Collecting Bank) để khống chế quyền nhận hàng chặt chẽ."
    },
    {
      id: "c8_e6",
      chapter: 8,
      type: "theory",
      question: "Trình bày khái niệm, đặc điểm và các loại Bảo lãnh ngân hàng phổ biến theo mục đích trong hoạt động xuất nhập khẩu.",
      keywords: ["Bảo lãnh ngân hàng", "độc lập tương đối", "dự thầu", "thực hiện hợp đồng", "tiền ứng trước", "thanh toán", "bảo hành"],
      sampleAnswer: "1. Khái niệm: Bảo lãnh ngân hàng là cam kết bằng văn bản của ngân hàng về việc thực hiện nghĩa vụ tài chính thay cho khách hàng (bên được bảo lãnh) khi khách hàng không thực hiện hoặc thực hiện không đúng nghĩa vụ với bên thụ hưởng.\n2. Đặc điểm: Có tính độc lập tương đối so với hợp đồng gốc; gồm bảo lãnh trực tiếp và bảo lãnh gián tiếp (phát sinh Bảo lãnh đối ứng - Counter Guarantee).\n3. Phân loại theo mục đích:\n- Bảo lãnh dự thầu (Tender Guarantee / Bid Bond)\n- Bảo lãnh thực hiện hợp đồng (Performance Guarantee)\n- Bảo lãnh hoàn trả tiền ứng trước (Advance Payment Guarantee)\n- Bảo lãnh thanh toán (Payment Guarantee)\n- Bảo lãnh bảo hành (Maintenance Guarantee)."
    },
    {
      id: "c8_e7",
      chapter: 8,
      type: "analysis",
      question: "Trình bày các hình thức Tài trợ ngoại thương (trước và sau khi giao hàng) và phân biệt Chiết khấu có truy đòi (With Recourse) với Chiết khấu miễn truy đòi (Without Recourse).",
      keywords: ["trước khi giao hàng", "sau khi giao hàng", "chiết khấu", "có truy đòi", "miễn truy đòi", "rủi ro tín dụng"],
      sampleAnswer: "1. Hai giai đoạn Tài trợ ngoại thương:\n- Tài trợ trước khi giao hàng (Pre-shipment): Ngân hàng cấp vốn lưu động cho nhà XK mua nguyên liệu, sản xuất, đóng gói hàng hóa căn cứ vào hợp đồng hoặc L/C đã mở.\n- Tài trợ sau khi giao hàng (Post-shipment): Phổ biến nhất là Chiết khấu bộ chứng từ xuất khẩu (hoặc bao thanh toán) để nhà XK nhận tiền ngay thay vì chờ NHPH thanh toán hoặc chờ hết kỳ hạn trả chậm.\n\n2. Phân biệt Chiết khấu có truy đòi và miễn truy đòi:\n- Chiết khấu có truy đòi (With Recourse): Nếu ngân hàng chiết khấu không đòi được tiền từ NHPH/người mua thì có quyền truy đòi lại toàn bộ gốc và lãi từ nhà xuất khẩu. Phí thấp hơn.\n- Chiết khấu miễn truy đòi (Without Recourse): Ngân hàng mua đứt bộ chứng từ và tự chịu mọi rủi ro nếu không đòi được tiền. Điều kiện khắt khe (L/C hoàn hảo, NHPH uy tín cao) và mức phí cao hơn."
    },
    {
      id: "c8_e8",
      chapter: 8,
      type: "analysis",
      question: "Phân tích những điểm cần lưu ý đặc biệt khi thực hiện phương thức L/C đứng trên vai trò của: (a) Nhà xuất khẩu và (b) Nhân viên thanh toán quốc tế tại Ngân hàng phát hành L/C.",
      keywords: ["kiểm tra L/C", "tu chỉnh L/C", "thời hạn giao hàng", "chứng từ", "ký quỹ", "5 ngày làm việc", "Điều 16 UCP 600"],
      sampleAnswer: "a) Đứng trên vai trò Nhà xuất khẩu:\n- Kiểm tra kỹ mọi trường thông tin của L/C ngay khi nhận được (tên/địa chỉ các bên, số tiền, dung sai, ngày giao hàng muộn nhất, thời hạn xuất trình, danh mục chứng từ).\n- Yêu cầu tu chỉnh L/C (Amendment) trước khi giao hàng nếu có điều khoản bất khả thi.\n- Chuẩn bị bộ chứng từ đồng nhất tuyệt đối theo UCP 600 & ISBP 745/821 và xuất trình sớm để kịp sửa sai nếu có lỗi.\n\nb) Đứng trên vai trò Ngân hàng phát hành L/C:\n- Thẩm định kỹ năng lực tài chính của Applicant, yêu cầu mức ký quỹ/tài sản bảo đảm phù hợp.\n- Soạn thảo điện MT700 rõ ràng, không mâu thuẫn.\n- Kiểm tra chứng từ chuẩn xác trong vòng tối đa 5 ngày làm việc ngân hàng; nếu từ chối phải gửi MỘT thông báo duy nhất nêu đủ mọi bất hợp lệ theo Điều 16 UCP 600."
    },
    {
      id: "c8_e9",
      chapter: 8,
      type: "calculation",
      question: "Một L/C theo UCP 600 được phát hành ngày 01/08/2026 với các điều kiện sau:\n- Số tiền (:32B:): ABOUT USD 200,000.00\n- Hàng hóa: 400 MT cà phê Robusta (đơn giá USD 500/MT, không ghi từ 'about' trước số lượng).\n- Ngày giao hàng muộn nhất (:44C:): 15/09/2026 | Ngày hết hạn L/C (:31D:): 01/10/2026.\n- Thời hạn xuất trình (:48:): Không quy định trong L/C.\nThực tế nhà xuất khẩu giao 415 MT vào ngày 14/09/2026 với tổng trị giá hóa đơn là USD 207,500.00 và xuất trình bộ chứng từ vào ngày 30/09/2026.\nHãy tính toán và kết luận bộ chứng từ có hợp lệ về: (1) Số lượng, (2) Số tiền, (3) Ngày giao hàng và (4) Thời hạn xuất trình hay không?",
      keywords: ["±5%", "420 MT", "±10%", "220.000", "21 ngày", "hợp lệ"],
      sampleAnswer: "Kiểm tra từng tiêu chí theo UCP 600:\n1. Số lượng (Điều 30b UCP 600): Hàng rời (tấn - MT), không ghi 'about' nên được dung sai mặc định ±5% → Khoảng cho phép: 380 MT đến 420 MT. Giao thực tế 415 MT (+3,75%) → HỢP LỆ.\n2. Số tiền (Điều 30a UCP 600): Ghi 'ABOUT USD 200,000.00' nên được dung sai ±10% → Khoảng cho phép: USD 180,000 đến USD 220,000. Trị giá hóa đơn USD 207,500 (+3,75%) nằm trong giới hạn → HỢP LỆ.\n3. Ngày giao hàng: Giao ngày 14/09/2026 ≤ Ngày giao muộn nhất 15/09/2026 → HỢP LỆ.\n4. Thời hạn xuất trình (Điều 14c UCP 600): L/C không quy định trường 48 nên mặc định là 21 ngày sau ngày giao hàng (14/09 + 21 ngày = 05/10/2026), NHƯNG không được quá ngày hết hạn L/C (01/10/2026). Xuất trình ngày 30/09/2026 (sau 16 ngày và trước 01/10/2026) → HỢP LỆ.\n→ Kết luận: Bộ chứng từ HỢP LỆ cả 4 tiêu chí."
    },
    {
      id: "c8_e10",
      chapter: 8,
      type: "calculation",
      question: "Nhà xuất khẩu xuất trình bộ chứng từ hoàn hảo theo L/C trả chậm 90 ngày sau ngày giao hàng (B/L date: 01/05/2026) trị giá 360.000 USD. Ngày 11/05/2026 (còn lại 80 ngày đến đáo hạn), doanh nghiệp mang bộ chứng từ đến chiết khấu miễn truy đòi tại ngân hàng với các điều kiện: Lãi suất chiết khấu 6,3%/năm (năm 360 ngày), phí chiết khấu 0,25% mệnh giá và phí xác nhận/bảo hiểm miễn truy đòi 0,15% mệnh giá.\na) Xác định ngày đáo hạn của bộ chứng từ.\nb) Tính tổng chi phí chiết khấu và số tiền thuần nhà xuất khẩu thực nhận.",
      keywords: ["30/07/2026", "5.040", "900", "540", "6.480", "353.520"],
      sampleAnswer: "a) Ngày đáo hạn (90 ngày kể từ ngày 01/05/2026):\n- Tháng 5 còn 30 ngày (31 - 1), tháng 6 có 30 ngày, tháng 7 thêm 30 ngày → Ngày đáo hạn là 30/07/2026.\n\nb) Tính chi phí và số tiền thực nhận (n = 80 ngày):\n- Tiền lãi chiết khấu D = (360.000 × 6,3% × 80) / 360 = 5.040 USD.\n- Phí chiết khấu = 360.000 × 0,25% = 900 USD.\n- Phí miễn truy đòi = 360.000 × 0,15% = 540 USD.\n- Tổng chi phí chiết khấu = 5.040 + 900 + 540 = 6.480 USD.\n- Số tiền thuần nhà xuất khẩu thực nhận P = 360.000 - 6.480 = 353.520 USD."
    }
  ]
};
