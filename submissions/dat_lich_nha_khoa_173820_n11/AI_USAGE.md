# Khai báo sử dụng AI trong đồ án Nha khoa Ngọc Diệu

Nhóm N11 sử dụng AI để hỗ trợ phân tích yêu cầu, viết mã, thiết kế tài liệu và kiểm thử. Ứng dụng xử lý đặt lịch, phân quyền và thông báo bằng các quy tắc trong mã nguồn và cơ sở dữ liệu. AI không tham gia quyết định tiếp nhận lịch khám.

## Công cụ và phạm vi sử dụng

Bản khai ngày 19/12/2026, bổ sung ngày 20/12/2026, do 173820_n11_tv2 tổng hợp và xác nhận cho phần mình phụ trách. Mã thành viên được đối chiếu với [bảng phân công](PHAN_CONG.md). Với các công việc tuần 13, nhóm ghi theo người phụ trách trong [nhật ký ngày 03/12](report/Security_AI_Report.md). Nhật ký này không lưu phiên bản mô hình hay tài khoản trực tiếp nhập từng yêu cầu.

| Thời gian | Công cụ và nhà cung cấp | Người phụ trách | Nội dung yêu cầu và kết quả sử dụng |
|---|---|---|---|
| Tuần 13 | Gemini và Antigravity của Google | 173820_n11_tv2 | Hệ thống hóa đặc tả, user story và hướng dẫn chạy. Dùng bố cục đề xuất cho README và báo cáo kiểm thử, bỏ các mô tả chưa có trong mã nguồn. |
| Tuần 13 | GitHub Copilot của GitHub và Antigravity của Google | 173820_n11_tv2 | Gợi ý cấu trúc các màn hình đặt lịch, thành viên, quản trị và đăng ký. Nhóm chỉnh lại cách kiểm tra số điện thoại, ngày khám và trạng thái. |
| Tuần 13 | Gemini và Antigravity của Google | 173820_n11_tv1 | Rà chính sách truy cập theo dòng, cách tạo hồ sơ và hủy lịch. Đối chiếu quyền cập nhật vai trò, điểm và quyền của chủ lịch trong [schema](src/supabase/setup.sql). |
| Tuần 13 | Antigravity của Google | 173820_n11_tv3 | Gợi ý tình huống kiểm thử, các bước thao tác và danh mục kiểm tra bảo mật. Nhóm lưu danh sách tình huống làm tài liệu tham khảo. |
| Tháng 12/2026 | OpenAI Codex, GPT-6 | 173820_n11_tv2 điều phối | Đối chiếu góp ý của phòng khám với yêu cầu, đề xuất bố cục, hình minh họa và sơ đồ. Nhóm chọn lại đúng bản trình chiếu, rà mô tả theo [bảng truy vết](report/SRS_RTM.md) và [sơ đồ](report/ktpm.drawio). |
| Tháng 12/2026 | OpenAI Codex, GPT-6 | 173820_n11_tv2 điều phối | Hỗ trợ triển khai và rà soát cơ chế giữ chỗ, đổi lịch, xóa tài khoản, PWA và nhắc hẹn. Đối chiếu phần xử lý ở giao diện với [các migration và Edge Functions](src/supabase). |
| 19/12/2026 | OpenAI Codex, GPT-6 | 173820_n11_tv2 | Tổng hợp phiếu trải nghiệm, soạn gợi ý bài học theo vai trò và chuẩn bị hồ sơ công khai. Nhóm cập nhật bài học, bỏ thông tin truy cập và hợp nhất kết quả vào [báo cáo kiểm thử cuối kỳ](report/Test_Report_v1.md). |
| 20/12/2026 | OpenAI Codex, GPT-6 | 173820_n11_tv2 | Hỗ trợ lập phiếu trả lời nhóm, rà mã thành viên, gợi ý kịch bản video và soạn [đánh giá chéo N24](report/ReviewCheo_N24.md). Đối chiếu báo cáo, RTM và test với mã ở commit 05a3b3e4 của PR #73. Phân biệt kết quả N24 công bố với ca kiểm thử đề xuất. Không chạy phần mềm của N24. |
| 20/12/2026 | OpenAI Codex và FFmpeg | 173820_n11_tv2 | Hỗ trợ cắt gọn bản quay của nhóm, thêm tiêu đề, che thông tin liên hệ và nén video. Đã kiểm tra liên kết trong [README](README.md) ở chế độ chưa đăng nhập và đối chiếu thời lượng 4 phút 48 giây. |

## Kiểm chứng và điều chỉnh

| Yêu cầu đã giao cho công cụ | Cách kiểm chứng | Quyết định của nhóm |
|---|---|---|
| Kiểm tra hai khách cùng chọn chỗ cuối và số điểm tại ngưỡng hóa đơn | [Thử trên PostgreSQL tạm](report/evidence/postgres.txt) với ba lịch có sẵn, hai phiên ghi cùng lúc và hai hóa đơn ở hai phía ngưỡng | Chỉ một phiên thêm được lịch. Hóa đơn 5.000.000 đồng nhận 10 điểm, 5.000.001 đồng nhận tổng 30 điểm. Sửa mô tả cũ theo kết quả này. |
| Kiểm tra cách xử lý khi giờ vừa chọn đã đầy | [Thử giao diện](report/UI_Test_Report.md) ở chiều rộng 390 và 1.366 px với API giả lập | Giữ họ tên, bỏ giờ hết chỗ và cho phép chọn lại. Ghi rõ môi trường để phân biệt với thử nghiệm trên thiết bị thật. |
| Đối chiếu yêu cầu API, thông báo và xóa tài khoản | Kiểm tra [tám yêu cầu qua SDK](report/evidence/contracts.txt), [hai ca PWA](report/evidence/pwa.txt) và [bốn ca Deno](report/evidence/deno.txt) | Chỉ ghi nhận kết quả trong phạm vi thử. Phản hồi HTTP giả lập và thời điểm xử lý Push chưa chứng minh máy chủ thật đã trả đúng mã hoặc thiết bị đã nhận tin. |
| Rà lại số liệu kiểm thử và phản hồi người dùng | Đọc [bảng độ bao phủ](report/evidence/coverage.txt) và tính lại từng cột trong [18 phiếu ẩn danh](report/User_Feedback.md) | Loại số đo 76,2% chưa tái lập. Mức 94,6% chỉ tính dòng mã của hai Edge Function. Giữ cả phiếu đánh giá thấp và tách khảo sát tháng 11 khỏi các tính năng bổ sung tháng 12. |

## Trách nhiệm đối với bản nộp

- **173820_n11_tv1 – BA** chịu trách nhiệm về phạm vi nghiệp vụ, yêu cầu, tiêu chí nghiệm thu, cách diễn giải khảo sát và tính nhất quán của báo cáo.
- **173820_n11_tv2 – BE** chịu trách nhiệm về cơ sở dữ liệu, phân quyền, API, tích hợp, kết quả kiểm thử kỹ thuật và bản tổng hợp sử dụng AI.
- **173820_n11_tv3 – FE** chịu trách nhiệm về giao diện, xử lý lỗi, minh chứng trình duyệt, slide và kịch bản trình diễn.

Mỗi thành viên chịu trách nhiệm giải thích phần việc của mình và dẫn chứng bằng tài liệu, mã hoặc kết quả kiểm tra tương ứng. Phân công rà soát bản cuối được ghi riêng với người phụ trách từng công việc ở tuần 13.

## Bổ sung ngày 29/12/2026

OpenAI Codex hỗ trợ biên tập tài liệu, đối chiếu mẫu khảo sát, tạo tab C4 mức 3 và viết trình chạy thử tách biệt. Đầu vào gồm tiêu chí công bố, mã và tài liệu dự án. Không đưa thông tin đăng nhập vào gói công khai. Mốc mã khi kiểm thử [d6c6b75](https://github.com/phg-nam/ktpmud-project/commit/d6c6b750e2d1b18e9f833e3023edc36f8594d4f8), [bản phản biện](https://github.com/phg-nam/ktpmud-project/blob/061a37647390c7a8e9afd46dbba80fa6821e05a6/submissions/dat_lich_nha_khoa_173820_n11/PHAN_BIEN.md), [PR #65](https://github.com/fossbk-spec/ktpmud-project/pull/65). Các tệp kiểm chứng mới được chuẩn bị sau hai mốc này. Lịch sử Git xác nhận nội dung từng mốc, không xác định được tỷ lệ mã do AI tạo.

| Vấn đề phát hiện khi dùng AI | Cách đối chiếu và sửa |
|---|---|
| Trình chạy đầu tiên chờ pg_ctl quá thời gian trên Windows vì luồng xuất bị giữ. | Tách đầu ra pg_ctl. Chạy lại [bộ SQL](report/evidence_0501/database.txt), 11/11 nhóm qua, kiểm tra đóng máy chủ tạm. |
| Lần gọi Deno với đầu ra chuyển hướng gặp lỗi handle trên Windows. | Kiểm tra mã thoát thay vì lấy số dòng “ok”. [Nhật ký thành công](report/evidence_0501/deno.txt) có mã 0 và 4/4 ca. Chỉ tính coverage của 2 tệp. |
| Liên kết theo nhánh chưa phản ánh bản chưa đẩy, còn liên kết cố định không tự cập nhật. | Mở liên kết cố định trong phiên sạch và đối chiếu tab 1, 16 với XML. Giữ liên kết tới tệp trên nhánh để tra cứu sau khi cập nhật. |

Chỉ số trên kiểm tra đầu ra của từng công cụ và luồng nghiệp vụ. Không suy diễn độ chính xác chung của mô hình. Các quyết định về quy trình và quyền phải được nhóm xác nhận trước khi nộp.
