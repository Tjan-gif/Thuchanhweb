/* Dữ liệu nội dung — lấy từ content.md. Mục [ĐIỀN]/[GIẢ ĐỊNH] hãy thay bằng thông tin thật. */
const SITE = {
  name: 'AgentLab',
  email: 'hello@agentlab.vn', // [ĐIỀN]
  social: { Facebook: '#', YouTube: '#', GitHub: '#' }, // [ĐIỀN]
  community: { Discord: '#', Zalo: '#', Facebook: '#' } // [ĐIỀN]
};

const NAV = [
  ['index.html', 'Trang chủ'], ['lo-trinh.html', 'Lộ trình'], ['bai-hoc.html', 'Bài học'],
  ['du-an.html', 'Dự án'], ['blog.html', 'Blog'], ['cong-cu.html', 'Công cụ'],
  ['faq.html', 'FAQ'], ['ve-toi.html', 'Về tôi'], ['lien-he.html', 'Liên hệ']
];

const LEVELS = [
  { id: 1, name: 'Cấp 1 — Người mới', icon: '🌱', time: '≈ 2 tuần · 10–15 phút/ngày', goal: 'Hiểu đúng về AI và tự làm ra sản phẩm đầu tiên.', badge: 'b-1', steps: [
    ['AI là gì & Agent là gì', 'Nắm khái niệm cốt lõi bằng ví dụ đời thường', '2 ngày', 'Tự giải thích được AI Agent cho người khác'],
    ['Làm chủ Prompt', 'Viết prompt rõ ràng, có cấu trúc (vai trò – bối cảnh – yêu cầu – định dạng)', '3 ngày', 'Bộ 10 prompt cá nhân dùng hằng ngày'],
    ['Làm quen công cụ AI', 'Biết dùng chatbot AI, trình soạn code AI, tài khoản & thiết lập', '2 ngày', 'Môi trường làm việc sẵn sàng'],
    ['Vibe Coding căn bản', 'Mô tả ý tưởng → AI viết code → chạy thử → sửa lỗi', '4 ngày', 'Landing page đầu tiên chạy được'],
    ['Dự án Cấp 1', 'Gộp kiến thức làm sản phẩm hoàn chỉnh', '3 ngày', 'Chatbot trả lời theo tài liệu của bạn']
  ]},
  { id: 2, name: 'Cấp 2 — Trung cấp', icon: '🌸', time: '≈ 4 tuần · 20–30 phút/ngày', goal: 'Xây Agent biết dùng công cụ, dữ liệu và làm việc thay bạn.', badge: 'b-2', steps: [
    ['Cách Agent "suy nghĩ"', 'Hiểu vòng lặp: nhận nhiệm vụ → lập kế hoạch → dùng công cụ → kiểm tra', '3 ngày', 'Sơ đồ luồng một Agent đơn giản'],
    ['Tool & API cơ bản', 'Cho Agent gọi công cụ: tìm web, đọc file, gửi email', '5 ngày', 'Agent tìm kiếm & tóm tắt thông tin'],
    ['Bộ nhớ & Dữ liệu (RAG)', 'Cho Agent "đọc" tài liệu riêng của bạn', '5 ngày', 'Agent hỏi đáp trên kho tài liệu'],
    ['Tự động hóa quy trình', 'Kết nối Agent với lịch, email, bảng tính', '5 ngày', 'Quy trình tự chạy mỗi ngày'],
    ['Dự án Cấp 2', 'Làm sản phẩm dùng được trong công việc thật', '7 ngày', 'Agent tổng hợp tin & gửi bản tin mỗi sáng']
  ]},
  { id: 3, name: 'Cấp 3 — Nâng cao', icon: '🏯', time: '≈ 6 tuần · 30–45 phút/ngày', goal: 'Thiết kế hệ thống nhiều Agent và đưa lên chạy thật.', badge: 'b-3', steps: [
    ['Kiến trúc đa Agent', 'Chia vai trò: lập kế hoạch, thực thi, kiểm duyệt', '5 ngày', 'Bản thiết kế hệ thống đa Agent'],
    ['Framework Agent', 'Dùng framework phổ biến để dựng nhanh, dễ mở rộng', '7 ngày', 'Hệ thống 2–3 Agent phối hợp'],
    ['Đánh giá & Kiểm thử', 'Đo chất lượng, giảm "ảo giác", xử lý lỗi', '5 ngày', 'Bộ test cho Agent'],
    ['An toàn & Chi phí', 'Bảo mật khóa API, giới hạn quyền, tối ưu chi phí', '5 ngày', 'Checklist an toàn & ngân sách'],
    ['Triển khai (Deploy)', 'Đưa Agent lên mạng cho người khác dùng', '7 ngày', 'Ứng dụng có link công khai'],
    ['Dự án Capstone', 'Giải bài toán thực tế của chính bạn', '10 ngày', 'Sản phẩm AI Agent hoàn chỉnh + case study']
  ]}
];

const CATS = ['Nền tảng AI', 'Prompt', 'Vibe Coding', 'AI Agent', 'Tự động hóa', 'Triển khai'];
const LESSONS = [
  [1, 'AI Agent là gì? Giải thích bằng ví dụ quán cà phê', 1, 'Nền tảng AI', '8 phút', 'Hiểu Agent khác chatbot ở đâu.'],
  [2, 'Công thức Prompt 4 phần', 1, 'Prompt', '12 phút', 'Vai trò – Bối cảnh – Yêu cầu – Định dạng.'],
  [3, 'Cài đặt môi trường Vibe Coding trong 15 phút', 1, 'Vibe Coding', '15 phút', 'Chuẩn bị công cụ không cần biết code.'],
  [4, 'Tạo landing page đầu tiên bằng một câu lệnh', 1, 'Vibe Coding', '20 phút', 'Từ ý tưởng đến trang web chạy được.'],
  [5, 'Khi AI viết code lỗi: 5 cách tự sửa', 1, 'Vibe Coding', '15 phút', 'Đọc lỗi, hỏi lại AI đúng cách.'],
  [6, 'Vòng lặp của một AI Agent', 2, 'AI Agent', '18 phút', 'Lập kế hoạch → hành động → kiểm tra.'],
  [7, 'Cho Agent dùng công cụ (Tool Calling)', 2, 'AI Agent', '25 phút', 'Kết nối tìm kiếm web và đọc file.'],
  [8, 'RAG cho người mới: cho AI đọc tài liệu của bạn', 2, 'AI Agent', '30 phút', 'Hỏi đáp trên PDF cá nhân.'],
  [9, 'Tự động hóa email bằng Agent', 2, 'Tự động hóa', '25 phút', 'Phân loại và soạn nháp trả lời.'],
  [10, 'Thiết kế hệ thống đa Agent', 3, 'AI Agent', '35 phút', 'Chia vai: Planner, Worker, Reviewer.'],
  [11, 'Đánh giá chất lượng Agent', 3, 'AI Agent', '30 phút', 'Xây bộ test và đo độ chính xác.'],
  [12, 'Bảo mật API key & kiểm soát chi phí', 3, 'Triển khai', '20 phút', 'Tránh lộ khóa, tránh "cháy ví".'],
  [13, 'Deploy Agent lên Internet', 3, 'Triển khai', '30 phút', 'Đưa sản phẩm cho người khác dùng.']
].map(a => ({ id: a[0], title: a[1], level: a[2], cat: a[3], dur: a[4], desc: a[5] }));

const PROJECTS = [
  [1, 'Landing page cá nhân bằng Vibe Coding', 1, '2 giờ', 'Trang giới thiệu bản thân chạy trên Internet', '🌐'],
  [2, 'Chatbot hỏi đáp tài liệu của bạn', 1, '3 giờ', 'Tải PDF lên và hỏi đáp tự nhiên', '🤖'],
  [3, 'Trợ lý viết nội dung mạng xã hội', 1, '2 giờ', 'Tạo bài đăng theo giọng thương hiệu', '✍️'],
  [4, 'Agent tóm tắt tin AI mỗi sáng', 2, '5 giờ', 'Bản tin gửi vào email lúc 7h', '📰'],
  [5, 'Trợ lý phân loại & soạn nháp email', 2, '6 giờ', 'Hộp thư gọn gàng, có nháp trả lời', '📧'],
  [6, 'Agent nghiên cứu thị trường', 2, '6 giờ', 'Báo cáo đối thủ tự động', '📊'],
  [7, 'Trợ lý quản lý chi tiêu', 2, '5 giờ', 'Nhập tin nhắn → ghi vào bảng tính', '💰'],
  [8, 'Đội Agent sản xuất nội dung (Planner–Writer–Editor)', 3, '2 ngày', 'Bài viết hoàn chỉnh từ một chủ đề', '🧑‍🤝‍🧑'],
  [9, 'Agent chăm sóc khách hàng trên web', 3, '3 ngày', 'Widget chat có thể nhúng vào web', '💬'],
  [10, 'Capstone: Agent giải quyết bài toán của bạn', 3, '1–2 tuần', 'Sản phẩm + case study', '🏆']
].map(a => ({ id: a[0], title: a[1], level: a[2], time: a[3], result: a[4], icon: a[5] }));

const POSTS = [
  [1, 'AI Agent khác gì chatbot? 5 điểm khác biệt bạn cần biết', 'Hướng dẫn', '5 phút', 'Chatbot trả lời, còn Agent hành động. Cùng xem sự khác biệt qua 5 ví dụ.'],
  [2, 'Vibe Coding là gì và vì sao ai cũng nói về nó?', 'Góc nhìn', '6 phút', 'Lập trình bằng ngôn ngữ tự nhiên đang thay đổi cách chúng ta làm sản phẩm.'],
  [3, '7 sai lầm người mới hay mắc khi học AI Agent', 'Mẹo & Thủ thuật', '5 phút', 'Tránh những cái bẫy khiến bạn mất hàng tuần.'],
  [4, 'Tuần này trong thế giới AI: 5 điều đáng chú ý', 'Tin tức AI', '4 phút', 'Bản tin tóm tắt hằng tuần.'],
  [5, 'Từ kế toán đến người xây Agent: hành trình 30 ngày', 'Câu chuyện học viên', '7 phút', 'Chuyện thật từ một học viên.']
].map(a => ({ id: a[0], title: a[1], cat: a[2], read: a[3], desc: a[4] }));

const PROMPTS = [
  ['📝 Tóm tắt tài liệu', 'Bạn là trợ lý nghiên cứu. Hãy tóm tắt tài liệu sau thành: (1) 3 ý chính, (2) 5 số liệu quan trọng, (3) 2 câu hỏi nên đào sâu. Dùng tiếng Việt, ngắn gọn.\n[Dán nội dung]'],
  ['💻 Nhờ AI viết code (Vibe Coding)', 'Bạn là lập trình viên senior kiên nhẫn. Tôi KHÔNG biết code. Hãy tạo [mô tả sản phẩm]. Giải thích từng bước bằng ngôn ngữ đơn giản, nói rõ cách chạy thử và cách tôi kiểm tra kết quả.'],
  ['🐞 Sửa lỗi', 'Tôi gặp lỗi sau khi chạy chương trình. Hãy giải thích lỗi bằng lời dễ hiểu, nguyên nhân có thể và đưa ra bản sửa hoàn chỉnh.\n[Dán thông báo lỗi và đoạn code liên quan]'],
  ['🤖 Thiết kế Agent', 'Tôi muốn xây một AI Agent để [mục tiêu]. Hãy giúp tôi: (1) xác định các bước Agent cần thực hiện, (2) công cụ cần dùng, (3) dữ liệu đầu vào/đầu ra, (4) rủi ro có thể xảy ra và cách kiểm soát.'],
  ['✍️ Viết nội dung', 'Bạn là copywriter 20 năm kinh nghiệm. Viết [loại nội dung] cho [đối tượng] với giọng [giọng văn]. Mục tiêu: [mục tiêu]. Gồm tiêu đề thu hút, nội dung chính và lời kêu gọi hành động.']
];

const CHEATS = [
  ['📄', 'Cheat sheet Prompt 1 trang', 'Công thức 4 phần, 10 cụm từ tăng chất lượng, lỗi thường gặp.'],
  ['⚡', 'Cheat sheet Vibe Coding', 'Quy trình 6 bước, cách hỏi khi gặp lỗi, mẹo kiểm tra sản phẩm.'],
  ['🔁', 'Sơ đồ vòng lặp AI Agent', 'Mục tiêu → Kế hoạch → Công cụ → Kiểm tra → Kết quả.'],
  ['🛡️', 'Checklist an toàn', 'Bảo vệ API key, giới hạn quyền, giới hạn chi phí.']
];

const GLOSSARY = [
  ['AI Agent', 'Trợ lý AI tự lập kế hoạch và dùng công cụ để hoàn thành nhiệm vụ.'],
  ['API', '"Cổng giao tiếp" để phần mềm này nói chuyện với phần mềm khác.'],
  ['API key', 'Mật khẩu để dùng một dịch vụ API — tuyệt đối không chia sẻ công khai.'],
  ['Context (Ngữ cảnh)', 'Lượng thông tin AI "nhìn thấy" trong một lần trả lời.'],
  ['Deploy', 'Đưa sản phẩm lên Internet để người khác dùng.'],
  ['Hallucination (Ảo giác)', 'Khi AI trả lời tự tin nhưng sai sự thật.'],
  ['LLM', 'Mô hình ngôn ngữ lớn — bộ não đứng sau ChatGPT, Gemini, Claude…'],
  ['Multi-Agent', 'Hệ thống nhiều Agent phối hợp, mỗi Agent một vai trò.'],
  ['Prompt', 'Câu lệnh/yêu cầu bạn gửi cho AI.'],
  ['RAG', 'Kỹ thuật cho AI tra cứu tài liệu riêng trước khi trả lời.'],
  ['Token', 'Đơn vị nhỏ AI dùng để đọc/viết văn bản; ảnh hưởng đến chi phí.'],
  ['Tool Calling', 'Khả năng AI gọi công cụ bên ngoài (tìm web, gửi email…).'],
  ['Vibe Coding', 'Làm phần mềm bằng cách mô tả bằng lời để AI viết code.']
];

const TOOLS = [
  ['💬', 'Chatbot AI', 'ChatGPT, Gemini, Claude', 'Hỏi đáp, viết, phân tích', 'Có gói miễn phí', 'Rất dễ'],
  ['⌨️', 'Trình soạn code AI', 'Cursor, Antigravity…', 'Vibe Coding', 'Miễn phí/Trả phí', 'Dễ'],
  ['🔗', 'Công cụ tự động hóa', 'n8n, Zapier, Make', 'Nối các ứng dụng với nhau', 'Miễn phí/Trả phí', 'Trung bình'],
  ['🚀', 'Nền tảng triển khai', 'Vercel, Netlify, GitHub Pages', 'Đưa web lên mạng', 'Có gói miễn phí', 'Dễ']
];

const FAQ = [
  ['Tôi chưa biết code gì, có học được không?', 'Hoàn toàn được. Lộ trình Cấp 1 được thiết kế cho người chưa từng viết code. Bạn sẽ học cách mô tả ý tưởng để AI viết code thay bạn.'],
  ['Mất bao lâu để xây AI Agent đầu tiên?', 'Với 15–30 phút mỗi ngày, hầu hết người học có sản phẩm đầu tiên sau khoảng 2 tuần và Agent biết dùng công cụ sau khoảng 30 ngày.'],
  ['Website có miễn phí không?', 'Toàn bộ nội dung cốt lõi — lộ trình, bài học, prompt mẫu — hoàn toàn miễn phí. Một số công cụ bên thứ ba có thể có gói trả phí, nhưng luôn có lựa chọn miễn phí để bắt đầu.'],
  ['Vibe Coding có thay thế lập trình viên không?', 'Không. Nó giúp người không chuyên làm được sản phẩm đơn giản và giúp lập trình viên làm nhanh hơn. Hiểu nền tảng vẫn rất có lợi cho sản phẩm lớn.'],
  ['Tôi cần máy tính cấu hình mạnh không?', 'Không. Một laptop bình thường kết nối Internet là đủ vì phần xử lý AI chạy trên đám mây.'],
  ['Tôi có tốn tiền cho AI không?', 'Bạn có thể học Cấp 1 hoàn toàn bằng công cụ miễn phí. Ở cấp cao hơn có thể phát sinh chi phí API nhỏ — bài học có hướng dẫn kiểm soát ngân sách.'],
  ['Bị kẹt giữa chừng thì hỏi ai?', 'Bạn có thể đặt câu hỏi trong cộng đồng hoặc gửi qua trang Liên hệ. Chúng tôi sẽ phản hồi sớm nhất có thể.'],
  ['Dữ liệu cá nhân của tôi có an toàn không?', 'Chúng tôi chỉ thu thập email khi bạn đăng ký và không bán thông tin cho bên thứ ba. Chi tiết xem trong Chính sách bảo mật.'],
  ['Tôi có thể dùng sản phẩm đã làm cho công việc thật không?', 'Được. Các dự án đều mở để bạn tùy chỉnh theo nhu cầu thực tế của mình.'],
  ['Có chứng chỉ không?', 'Hiện chưa có chứng chỉ. Thay vào đó, bạn có sản phẩm thật để đưa vào hồ sơ năng lực.']
];

const TESTIMONIALS = [
  ['Mình làm kế toán, chưa từng code. Sau 2 tuần đã có chatbot riêng trả lời câu hỏi về quy trình công ty.', 'Minh Anh', 'Kế toán'],
  ['Lộ trình rõ nên không bị ngợp. Mỗi bài 15 phút là làm được ngay.', 'Quốc Bảo', 'Sinh viên năm 3'],
  ['Prompt mẫu trong kho công cụ giúp mình tiết kiệm hàng giờ mỗi tuần.', 'Thu Hà', 'Nhân viên marketing']
];

// Bài học / dự án / blog có nội dung đầy đủ trong content.md
const FULL = {
  lesson: { 2: {
    learn: ['Vì sao cùng một AI nhưng câu trả lời lúc hay lúc dở', 'Công thức 4 phần áp dụng cho mọi tình huống', 'Cách tự cải thiện prompt sau mỗi lần dùng'],
    html: `<h2 id="s1">1. Vấn đề của prompt mơ hồ</h2>
<p>Nếu bạn gõ "viết email cho khách", AI sẽ phải <em>đoán</em> mọi thứ: khách là ai, giọng văn thế nào, dài bao nhiêu. Càng phải đoán, kết quả càng chung chung.</p>
<h2 id="s2">2. Công thức 4 phần</h2>
<ol><li><b>Vai trò:</b> AI đóng vai ai?</li><li><b>Bối cảnh:</b> Tình huống &amp; thông tin nền.</li><li><b>Yêu cầu:</b> Việc cụ thể cần làm.</li><li><b>Định dạng:</b> Kết quả trả về dạng gì, dài bao nhiêu.</li></ol>
<h2 id="s3">3. Ví dụ thực tế</h2>
<div class="code"><button class="copy">Sao chép</button><span>Bạn là chuyên viên chăm sóc khách hàng thân thiện.
Bối cảnh: Khách đặt hàng 5 ngày chưa nhận được, đang bực bội.
Yêu cầu: Viết email xin lỗi, giải thích nguyên nhân (kẹt kho), đề xuất giảm 10% cho đơn sau.
Định dạng: Dưới 120 từ, giọng chân thành, có tiêu đề email.</span></div>
<div class="note ok">✅ <b>Kết quả mong đợi:</b> một email ngắn, đúng giọng, có đủ xin lỗi – nguyên nhân – ưu đãi.</div>
<h2 id="s4">4. Lỗi thường gặp</h2>
<div class="note warn">⚠️ Yêu cầu quá nhiều việc trong một prompt → chia nhỏ ra.</div>
<div class="note warn">⚠️ Không nêu định dạng → kết quả dài dòng.</div>
<h2 id="s5">5. Tóm tắt</h2>
<div class="note tip">💡 Vai trò + Bối cảnh + Yêu cầu + Định dạng = câu trả lời đúng ý ngay lần đầu.</div>`,
    toc: [['s1', 'Vấn đề'], ['s2', 'Công thức 4 phần'], ['s3', 'Ví dụ thực tế'], ['s4', 'Lỗi thường gặp'], ['s5', 'Tóm tắt']]
  }},
  project: { 2: {
    problem: 'Bạn có nhiều tài liệu và không muốn đọc lại từng trang để tìm câu trả lời.',
    result: 'Một chatbot đọc PDF của bạn và trả lời kèm trích dẫn nguồn.',
    need: ['Tài khoản công cụ AI', '1–2 file PDF', '3 giờ rảnh'],
    steps: ['Chuẩn bị tài liệu', 'Mô tả ý tưởng cho AI', 'Sinh giao diện chat', 'Kết nối dữ liệu', 'Kiểm tra & cải thiện', 'Chia sẻ link'],
    prompt: 'Hãy tạo cho tôi một ứng dụng web đơn giản: người dùng tải file PDF lên, sau đó hỏi đáp bằng tiếng Việt về nội dung file. Câu trả lời phải trích dẫn đoạn gốc. Giao diện sạch, hiện đại, dùng được trên điện thoại.',
    extra: ['Hỗ trợ nhiều file', 'Lưu lịch sử hội thoại']
  }},
  post: { 1: {
    intro: 'Hãy tưởng tượng bạn hỏi một người bạn: "Mai đi Đà Lạt thì nên mang gì?" Chatbot sẽ trả lời bằng một danh sách. Còn <em>AI Agent</em> sẽ kiểm tra dự báo thời tiết, đối chiếu lịch của bạn, lên danh sách đồ và nhắn nhắc bạn trước giờ xuất phát.',
    points: [
      ['Chatbot trả lời – Agent hành động.', 'Agent có thể gọi công cụ: tìm web, gửi email, ghi bảng tính.'],
      ['Chatbot nhớ ngắn – Agent có bộ nhớ.', 'Agent lưu thông tin để làm việc dài hơi.'],
      ['Chatbot làm một bước – Agent lập kế hoạch nhiều bước.', 'Nó tự chia nhỏ mục tiêu lớn.'],
      ['Chatbot chờ lệnh – Agent chủ động.', 'Có thể chạy theo lịch hoặc theo sự kiện.'],
      ['Chatbot không tự kiểm tra – Agent tự đánh giá.', 'Biết thử lại khi kết quả chưa đạt.']
    ],
    end: 'Bạn không cần hiểu hết kỹ thuật để bắt đầu. Hãy thử với một việc nhỏ lặp lại hằng ngày — đó chính là nơi Agent tỏa sáng. 👉 Bắt đầu với Bài 1 trong Lộ trình Cấp 1.'
  }}
};

const LV_LABEL = { 1: 'Người mới', 2: 'Trung cấp', 3: 'Nâng cao' };
