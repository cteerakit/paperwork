import type { ArticleBody } from "../articles.ts"

export const LANDING: Record<string, ArticleBody> = {
  "/compress-pdf-to-100kb": {
    intro:
      "Trang tuyển dụng, đơn xin thị thực và trang đăng ký thi thường giới hạn tệp tải lên ở mức 100 KB. Hãy nén PDF tại đây, ngay trên thiết bị của bạn, và xem dung lượng mới trước khi tải xuống.",
    steps: {
      title: "Cách giảm PDF xuống dưới 100 KB",
      items: [
        "Chọn tệp PDF. Dung lượng hiện tại hiển thị bên cạnh tên tệp.",
        "Bắt đầu với mức “Khuyên dùng”. Nếu PDF chủ yếu là văn bản, như vậy có thể đã đủ.",
        "Vẫn trên 100 KB? Chọn “Tùy chỉnh”, đặt cạnh dài nhất của ảnh khoảng 800 px và chất lượng khoảng 40%, rồi nén lại.",
        "Nếu dung lượng hầu như không đổi, hãy chọn “Mạnh”. Mức này biến mỗi trang thành một bức ảnh.",
        "So sánh “Trước” và “Sau”, rồi tải xuống khi kết quả dưới 100 KB.",
      ],
    },
    sections: [
      {
        title: "Tệp của bạn có thể xuống đến 100 KB không?",
        paragraphs: [
          "Giới hạn áp dụng cho cả tệp, nên số trang là yếu tố quan trọng nhất. Một trang có thể dùng trọn 100 KB, nhưng mười trang thì mỗi trang chỉ còn 10 KB, rất ít đối với bản quét.",
          "Vài trang văn bản thuần thường đạt được. Bản quét một trang thường đạt được với “Tùy chỉnh”. Tài liệu quét dài thì không thể vừa đủ nhỏ vừa dễ đọc. Paperwork không thể nhắm đến một dung lượng chính xác, vì vậy hãy thử một thiết lập, xem kết quả rồi điều chỉnh.",
        ],
      },
      {
        title: "Vẫn quá lớn?",
        paragraphs: [
          "Gửi ít trang hơn. Dùng “Trích xuất trang PDF” để chỉ giữ lại những trang mà biểu mẫu yêu cầu.",
          "Quét lại ở mức thấp hơn. Bản quét đen trắng hoặc thang xám ở 150 dpi nhỏ hơn nhiều so với bản quét màu ở 300 dpi.",
          "Nếu có tài liệu gốc, hãy xuất lại thành PDF thay vì quét bản in. Văn bản thật chiếm ít dung lượng hơn nhiều so với ảnh chụp văn bản.",
        ],
      },
    ],
    faq: [
      {
        question: "Có thể nén PDF xuống đúng 100 KB không?",
        answer:
          "Không thể đạt đúng một con số. Biểu mẫu tải lên chỉ cần tệp không vượt giới hạn, nên bạn chỉ cần đạt mức dưới 100 KB. Paperwork hiển thị dung lượng trước khi bạn tải xuống.",
      },
      {
        question: "Tài liệu có còn đọc được không?",
        answer:
          "Hãy mở kết quả và phóng to phần chữ nhỏ nhất trước khi gửi. Nếu chữ bị mờ, hãy tăng kích thước ảnh trong “Tùy chỉnh” hoặc gửi ít trang hơn.",
      },
      {
        question: "Nén giấy tờ tùy thân hoặc chứng chỉ ở đây có an toàn không?",
        answer:
          "Tệp của bạn được xử lý trong trình duyệt và không được tải lên Paperwork. Tệp chỉ rời khỏi thiết bị khi bạn gửi cho trang web yêu cầu tệp đó.",
      },
    ],
  },
  "/compress-pdf-to-1mb": {
    intro:
      "Giới hạn 1 MB rất phổ biến trên các mẫu đơn và cổng thông tin của công ty. Hầu hết báo cáo và bản quét ngắn có thể đạt mức này mà vẫn dễ đọc.",
    steps: {
      title: "Cách giảm PDF xuống dưới 1 MB",
      items: [
        "Chọn PDF bạn muốn giảm dung lượng.",
        "Giữ nguyên mức “Khuyên dùng” và chọn “Nén”. Ảnh được thu nhỏ, còn văn bản vẫn chọn được.",
        "Xem dung lượng ở mục “Sau”. Nếu vẫn trên 1 MB, hãy chọn “Tùy chỉnh” và giảm cạnh dài nhất của ảnh xuống khoảng 1.000 px.",
        "Dùng “Mạnh” làm bước cuối cùng, nếu bạn không cần chọn hay tìm kiếm văn bản.",
        "Tải xuống tệp PDF đã nhỏ hơn.",
      ],
    },
    sections: [
      {
        title: "Điều gì khiến PDF lớn hơn 1 MB",
        paragraphs: [
          "Gần như luôn là do hình ảnh. Một bức ảnh chụp bằng điện thoại có thể nặng vài megabyte, trong khi một trang văn bản thường chỉ vài chục kilobyte. Phông chữ nhúng làm tăng thêm một chút.",
          "Vì vậy, một báo cáo văn bản 40 trang có thể đã dưới 1 MB trong khi bản quét 3 trang lại trên 10 MB. Đó cũng là lý do bản quét giảm được nhiều hơn.",
        ],
      },
      {
        title: "Giữ cho văn bản chọn được",
        paragraphs: [
          "“Nhẹ”, “Khuyên dùng” và “Tùy chỉnh” chỉ tác động đến hình ảnh và dữ liệu không dùng đến, nên bạn vẫn chọn, tìm kiếm và sao chép được văn bản. “Mạnh” thay mỗi trang bằng một bức ảnh. Đừng dùng mức này cho CV, vì các hệ thống đọc CV cần văn bản thật.",
          "“Khuyên dùng” và “Tùy chỉnh” có tác dụng với ảnh lưu ở dạng JPEG. Nếu bản quét được lưu ở định dạng khác, dung lượng có thể ít thay đổi và “Mạnh” là lựa chọn hiệu quả.",
        ],
      },
    ],
    faq: [
      {
        question: "1 MB chứa được bao nhiêu trang?",
        answer:
          "Tùy vào nội dung. Có thể chứa hàng chục trang văn bản, còn mỗi trang quét có thể chiếm 100 đến 300 KB, nên bạn có thể có khoảng ba đến mười trang.",
      },
      {
        question: "Vì sao PDF của tôi không nhỏ đi?",
        answer:
          "Có thể tệp đã được tối ưu sẵn, hoặc dung lượng đến từ phông chữ và đồ họa chứ không phải ảnh chụp. Hãy thử “Mạnh” hoặc tách tài liệu thành nhiều phần.",
      },
      {
        question: "Nén có thêm hình mờ không?",
        answer:
          "Không. Paperwork không thêm hình mờ hay thương hiệu vào tệp của bạn.",
      },
    ],
  },
  "/compress-pdf-for-email": {
    intro:
      "Khi email bị trả lại vì tệp đính kèm quá lớn, thường là do PDF chứa ảnh hoặc bản quét có độ phân giải cao hơn nhiều so với mức cần để xem trên màn hình.",
    steps: {
      title: "Cách làm cho PDF đủ nhỏ để gửi email",
      items: [
        "Chọn tệp PDF quá lớn để gửi.",
        "Giữ nguyên mức “Khuyên dùng” và chọn “Nén”.",
        "So sánh dung lượng trước và sau. Nên thấp hơn hẳn giới hạn, đừng chỉ vừa sát.",
        "Tải xuống tệp PDF đã nhỏ hơn và đính kèm vào email.",
      ],
    },
    sections: [
      {
        title: "Nên giảm xuống dung lượng nào?",
        paragraphs: [
          "Nhiều dịch vụ email chấp nhận tệp đính kèm khoảng 20 đến 25 MB, nhưng máy chủ email của công ty thường khắt khe hơn, và giới hạn của người nhận cũng quan trọng như của bạn.",
          "Tệp đính kèm còn tăng thêm khoảng một phần ba khi được mã hóa cho email, nên PDF 18 MB sẽ chiếm khoảng 24 MB. Dưới 10 MB là mức an toàn, còn dưới 5 MB thì thuận tiện hơn cho người đọc trên điện thoại.",
        ],
      },
      {
        title: "Nếu vẫn quá lớn",
        paragraphs: [
          "Dùng “Tách PDF” để gửi tài liệu trong hai hoặc ba email, hoặc chỉ gửi những trang quan trọng.",
          "Bạn cũng có thể chia sẻ liên kết từ ổ đĩa đám mây. Với tài liệu mật, trước tiên hãy thêm mật khẩu bằng “Bảo vệ PDF” và gửi mật khẩu riêng.",
        ],
      },
    ],
    faq: [
      {
        question: "PDF có còn in đẹp không?",
        answer:
          "“Khuyên dùng” giữ cạnh dài nhất của ảnh ở mức tối đa 1.600 pixel, đủ tốt cho việc in ấn văn phòng. Với tờ quảng cáo hoặc ảnh lớn, hãy gửi bản gốc qua liên kết tệp.",
      },
      {
        question: "Tôi có thể nén PDF thành ZIP thay thế không?",
        answer:
          "Hiếm khi có ích. Nội dung PDF thường đã được nén sẵn, nên tệp ZIP có dung lượng gần như tương đương.",
      },
      {
        question: "Tôi có thể làm trên điện thoại không?",
        answer:
          "Có. Mở trang này trong trình duyệt trên điện thoại, chọn PDF từ các tệp của bạn, nén rồi đính kèm bản đã tải xuống.",
      },
    ],
  },
  "/merge-pdf-without-uploading": {
    intro:
      "Nhiều công cụ ghép PDF trực tuyến sao chép tệp của bạn lên máy chủ trước. Công cụ này chạy ngay trong trình duyệt, nên tài liệu của bạn vẫn ở nguyên chỗ cũ.",
    steps: {
      title: "Cách ghép PDF trên thiết bị của bạn",
      items: [
        "Chọn hai tệp PDF trở lên, hoặc thả chúng vào trang này.",
        "Kéo các tệp để sắp xếp theo thứ tự bạn muốn.",
        "Để chỉ dùng một phần của tệp, hãy nhập số trang, chẳng hạn 1-3, 5.",
        "Chọn “Ghép PDF”. Tệp đã ghép sẽ được tải xuống ngay.",
      ],
    },
    sections: [
      {
        title: "Làm sao một trang web có thể ghép tệp mà không tải lên?",
        paragraphs: [
          "Khi bạn mở trang này, trình duyệt tải về đoạn mã dùng để ghép PDF. Khi bạn chọn tệp, đoạn mã đó đọc tệp từ ổ đĩa vào bộ nhớ của trình duyệt, tạo PDF mới tại đó rồi lưu lại vào thiết bị của bạn.",
          "Chính sách bảo mật của Paperwork còn cho trình duyệt biết mã của trang được phép kết nối đến những địa chỉ nào: chính Paperwork và bộ đếm lượt xem trang không dùng cookie của Cloudflare. Tài liệu của bạn không được gửi đến nơi nào trong hai nơi này.",
        ],
      },
      {
        title: "Tự kiểm chứng",
        steps: [
          "Mở trang này và đợi tải xong.",
          "Tắt Wi-Fi hoặc bật chế độ máy bay.",
          "Ghép hai tệp PDF. Công cụ vẫn hoạt động vì không có máy chủ nào tham gia.",
        ],
      },
      {
        title: "Khi nào điều này quan trọng",
        paragraphs: [
          "Hợp đồng, phiếu lương, hồ sơ y tế, sao kê ngân hàng và tệp của khách hàng có thể thuộc diện bảo mật, không được gửi cho dịch vụ bên ngoài. Xử lý ngay trên thiết bị giúp bạn tránh vấn đề đó. Nếu nơi làm việc có quy định, hãy kiểm tra trước.",
        ],
      },
    ],
    faq: [
      {
        question: "Có giới hạn số PDF được ghép không?",
        answer:
          "Paperwork không đặt giới hạn. Giới hạn thực tế là bộ nhớ của thiết bị, nên với các tệp rất lớn, điện thoại sẽ gặp khó khăn sớm hơn máy tính.",
      },
      {
        question: "Paperwork có thấy tên tệp của tôi không?",
        answer:
          "Không. Paperwork chỉ đếm rằng có một lần ghép diễn ra, kèm ngôn ngữ và quốc gia, chứ không bao giờ ghi tên hay nội dung tệp. Trang “Quyền riêng tư” liệt kê mọi thứ được đếm.",
      },
      {
        question: "Tôi có thể xem mã nguồn không?",
        answer:
          "Có. Mã của Paperwork được công khai trên GitHub, có liên kết ở cuối mỗi trang.",
      },
    ],
  },
  "/sign-pdf-free-no-account": {
    intro:
      "Ai đó gửi cho bạn một biểu mẫu để ký và gửi lại. Việc đó không nên đòi hỏi tài khoản, bản dùng thử hay máy in.",
    steps: {
      title: "Cách ký PDF mà không cần tài khoản",
      items: [
        "Chọn PDF bạn cần ký.",
        "Vẽ chữ ký, gõ tên của bạn hoặc tải lên ảnh chữ ký.",
        "Chọn “Đặt lên trang”, rồi kéo chữ ký đến đúng vị trí và chỉnh kích thước.",
        "Chuyển đến các trang khác cần chữ ký hoặc ký nháy và đặt lại.",
        "Chọn “Lưu” để tải xuống PDF đã ký, rồi gửi lại.",
      ],
    },
    sections: [
      {
        title: "“Miễn phí” ở đây nghĩa là gì",
        paragraphs: [
          "Không giới hạn số lần ký, không hình mờ, và không có bước cuối nào đòi địa chỉ email hay thẻ thanh toán. Paperwork không có tài khoản và không có gói trả phí.",
          "Tài liệu và chữ ký nằm trên thiết bị của bạn. Chữ ký bạn lưu để dùng lần sau được cất trong trình duyệt, và bạn có thể xóa chúng ở trang “Quyền riêng tư”.",
        ],
      },
      {
        title: "Khi bạn cần giải pháp khác",
        paragraphs: [
          "Paperwork đặt một chữ ký nhìn thấy được lên trang. Công cụ không xác minh người ký, không ghi lại nhật ký ký kết và không thu thập chữ ký từ người khác.",
          "Như vậy là đủ cho nhiều biểu mẫu hằng ngày, nhưng quy định khác nhau tùy quốc gia và loại tài liệu. Nếu bên kia yêu cầu chữ ký số hoặc chữ ký dựa trên chứng thư, hãy dùng một dịch vụ ký có cung cấp loại đó.",
        ],
      },
    ],
    faq: [
      {
        question: "Tôi có thể điền cả ngày và tên không?",
        answer:
          "Có. Sau khi ký, chọn “Tiếp tục trong…” rồi chọn “Chú thích” để gõ văn bản ở bất kỳ đâu trên trang. Bạn cũng có thể làm theo thứ tự ngược lại.",
      },
      {
        question: "Làm sao để chữ ký vẽ tay đẹp hơn?",
        answer:
          "Hãy vẽ trên điện thoại hoặc máy tính bảng bằng ngón tay hay bút cảm ứng thay vì chuột. Hoặc ký trên giấy trắng, chụp ảnh, xóa nền rồi tải lên dưới dạng PNG.",
      },
      {
        question:
          "Người khác có thể di chuyển chữ ký của tôi sau khi lưu không?",
        answer:
          "Chữ ký trở thành một phần của trang chứ không phải chú thích rời. Tuy nhiên, cũng như mọi chữ ký nhìn thấy được, người có phần mềm chỉnh sửa PDF vẫn có thể thay đổi tệp.",
      },
    ],
  },
  "/jpg-to-pdf": {
    intro:
      "Biến hóa đơn, bài tập, ảnh giấy tờ tùy thân hay một chồng bản quét thành một tệp PDF gọn gàng mà ai cũng mở và in được.",
    steps: {
      title: "Cách chuyển JPG sang PDF",
      items: [
        "Chọn một hoặc nhiều ảnh JPG, hoặc thả chúng vào trang này.",
        "Kéo để sắp xếp thứ tự. Mỗi ảnh thành một trang.",
        "Chọn khổ trang: A4, Letter hoặc bằng kích thước từng ảnh.",
        "Đặt lề, rồi chọn “Tạo PDF” để tải xuống.",
      ],
    },
    sections: [
      {
        title: "Nên chọn khổ trang nào",
        paragraphs: [
          "Chọn A4 hoặc Letter cho những gì sẽ in hoặc lưu cùng tài liệu khác. Ảnh ngang sẽ có trang ngang, nên không bị cắt mất phần nào.",
          "Chọn “Bằng hình ảnh” cho ảnh chụp màn hình, tranh vẽ hoặc ảnh chỉ xem trên màn hình. Khi không có lề, ảnh sẽ lấp đầy trang.",
        ],
      },
      {
        title: "Để ảnh chụp bằng điện thoại gọn đẹp hơn",
        paragraphs: [
          "Chụp tài liệu từ ngay phía trên, dưới ánh sáng đều, để tờ giấy lấp đầy khung hình. Cắt từng ảnh trong ứng dụng thư viện ảnh trước khi chuyển đổi.",
          "Ảnh từ điện thoại đời mới tạo ra PDF có dung lượng lớn. Khi PDF đã sẵn sàng, chọn “Tiếp tục trong…” rồi chọn “Nén PDF” để giảm dung lượng.",
        ],
      },
    ],
    faq: [
      {
        question: "Có dùng được với PNG, WebP hoặc HEIC không?",
        answer:
          "PNG và WebP dùng được trong mọi trình duyệt hiện đại, và bạn có thể kết hợp chúng với JPG. Ảnh HEIC từ iPhone mở được trong Safari. Ở trình duyệt khác, hãy chuyển sang JPG trước.",
      },
      {
        question: "Tôi có thể ghép bao nhiêu ảnh?",
        answer:
          "Paperwork không đặt giới hạn. Nếu thiết bị chậm đi vì có nhiều ảnh lớn, hãy tạo hai tệp PDF rồi nối lại bằng “Ghép PDF”.",
      },
      {
        question: "Tôi có thể thêm ảnh vào PDF đã có không?",
        answer:
          "Có. Chuyển đổi ảnh tại đây, rồi dùng “Ghép PDF” để thêm vào trước hoặc sau tài liệu, hoặc dùng “Sắp xếp trang” để chèn vào giữa.",
      },
    ],
  },
  "/pdf-to-png": {
    intro:
      "PNG giữ cho văn bản, biểu đồ và nét vẽ luôn sắc nét, nên rất phù hợp cho bài trình chiếu, trang web và tài liệu hướng dẫn.",
    steps: {
      title: "Cách chuyển PDF sang PNG",
      items: [
        "Chọn PDF bạn muốn chuyển đổi.",
        "Giữ nguyên PNG và chọn độ phân giải: 72, 150 hoặc 300 dpi.",
        "Nhập các trang bạn cần, chẳng hạn 1-3, 5, hoặc để trống để lấy tất cả.",
        "Chọn “Chuyển thành ảnh”. Một trang được tải xuống dưới dạng PNG, nhiều trang dưới dạng tệp ZIP.",
      ],
    },
    sections: [
      {
        title: "Chọn độ phân giải",
        paragraphs: [
          "Một trang A4 có kích thước khoảng 595 × 842 pixel ở 72 dpi, 1.240 × 1.754 ở 150 dpi và 2.480 × 3.508 ở 300 dpi. Paperwork hiển thị kích thước cho tài liệu của bạn trước khi chuyển đổi.",
          "Dùng 150 dpi cho bài trình chiếu và tài liệu, 300 dpi để in hoặc cắt lấy một chi tiết. 72 dpi là đủ cho ảnh xem trước cỡ nhỏ.",
        ],
      },
      {
        title: "PNG hay JPG?",
        paragraphs: [
          "PNG không làm mất chất lượng, nên các cạnh và chữ nhỏ vẫn rõ nét, nhưng trang đầy ảnh chụp sẽ tạo ra tệp lớn. JPG nhỏ hơn nhiều với ảnh chụp và làm các cạnh sắc mềm đi đôi chút. Bạn có thể chuyển sang JPG ở phía trên và đặt chất lượng.",
        ],
      },
    ],
    faq: [
      {
        question: "PNG có nền trong suốt không?",
        answer:
          "Không. Các trang được vẽ trên nền trắng, giống như khi xem trong trình đọc PDF.",
      },
      {
        question: "Tôi có thể chỉ lấy một hình ra khỏi PDF không?",
        answer:
          "Công cụ này chuyển đổi cả trang. Hãy xuất trang đó ở 300 dpi, rồi cắt lấy hình bằng bất kỳ trình chỉnh sửa ảnh nào.",
      },
      {
        question: "PDF của tôi có được tải lên để chuyển đổi không?",
        answer:
          "Không. Trình duyệt của bạn vẽ các trang và lưu ảnh vào thiết bị của bạn.",
      },
    ],
  },
  "/private-pdf-editor": {
    intro:
      "Ghi chú lên PDF mà không phải đưa bản sao cho ai. Thêm văn bản, đánh dấu, hình ảnh, hình khối và nhận xét bằng công cụ trên trang này, rồi lưu kết quả vào thiết bị.",
    steps: {
      title: "Cách chỉnh sửa PDF một cách riêng tư",
      items: [
        "Chọn một tệp PDF. Tệp mở trong trình duyệt và không được tải lên.",
        "Chọn một công cụ như “Văn bản”, “Đánh dấu”, “Hình ảnh” hoặc “Ghi chú dán” rồi thêm vào trang.",
        "Chọn bất kỳ thứ gì bạn đã thêm để di chuyển, đổi kích thước hoặc đổi kiểu.",
        "Chọn “Lưu” để tải xuống PDF đã chỉnh sửa. Tệp gốc không thay đổi.",
      ],
    },
    sections: [
      {
        title: "Bạn có thể và không thể chỉnh sửa gì",
        paragraphs: [
          "Bạn có thể thêm vào trang: văn bản bằng nhiều hệ chữ viết, đánh dấu, nét vẽ, hình khối, hình ảnh, chữ ký và nhận xét. Với các công cụ khác, bạn có thể sắp xếp lại hoặc xóa trang, thêm số trang và che văn bản vĩnh viễn.",
          "Bạn không thể viết lại các câu có sẵn trong PDF. Để sửa lỗi chính tả trong văn bản gốc, hãy sửa tài liệu nguồn rồi xuất lại, hoặc dùng một phần mềm chỉnh sửa PDF đầy đủ cài trên máy tính.",
        ],
      },
      {
        title: "“Riêng tư” ở đây nghĩa là gì",
        paragraphs: [
          "PDF của bạn được mở, chỉnh sửa và lưu bằng mã chạy trong trình duyệt. Không có tài khoản và không có lưu trữ đám mây. Paperwork đếm mức sử dụng cơ bản, chẳng hạn một công cụ được mở, mà không dùng cookie và không ghi tên hay nội dung tệp.",
          "Để bạn không bị mất công sức, các chú thích chưa lưu được giữ trong trình duyệt 7 ngày. Trên máy tính dùng chung, hãy dùng cửa sổ riêng tư hoặc xóa chúng ở trang “Quyền riêng tư” khi xong việc.",
        ],
      },
      {
        title: "Thử khi tắt internet",
        paragraphs: [
          "Tải trang này, ngắt kết nối, rồi mở và chỉnh sửa một PDF. Trình chỉnh sửa phụ thuộc vào máy chủ sẽ ngừng hoạt động. Công cụ này thì không.",
        ],
      },
    ],
    faq: [
      {
        question: "Tôi có thể che văn bản bằng cách vẽ ô đen lên trên không?",
        answer:
          "Không. Ô đen chỉ phủ lên văn bản, và phần chữ bên dưới vẫn sao chép được. Hãy dùng “Che thông tin PDF”, công cụ này xóa hẳn văn bản khỏi tệp.",
      },
      {
        question: "PDF đã chỉnh sửa có chứa thông tin ẩn về tôi không?",
        answer:
          "PDF có thể mang các thuộc tính như tên tác giả. Để chia sẻ một bản sạch, hãy dùng “Xóa thông tin ẩn”.",
      },
      {
        question: "Tôi có cần cài đặt gì không?",
        answer:
          "Không. Công cụ chạy trong trình duyệt hiện đại trên máy tính, máy tính bảng hoặc điện thoại. Bạn có thể cài đặt như một ứng dụng nếu muốn dùng trong cửa sổ riêng.",
      },
    ],
  },
  "/offline-pdf-tools": {
    intro:
      "Trên máy bay, trên tàu, dùng Wi-Fi khách sạn hay ở văn phòng hạn chế mạng: Paperwork vẫn hoạt động khi không có kết nối, vì mọi việc được xử lý trên thiết bị của bạn.",
    steps: {
      title: "Cách chuẩn bị Paperwork để dùng ngoại tuyến",
      items: [
        "Mở paperwork.tools trong trình duyệt khi đang có mạng.",
        "Để trang mở khoảng một phút để các công cụ và phông chữ tải xong.",
        "Cài đặt nếu bạn muốn có biểu tượng ứng dụng. Bước này không bắt buộc.",
        "Bật chế độ máy bay và thử một công cụ, để biết chắc mọi thứ đã sẵn sàng trước chuyến đi.",
      ],
    },
    sections: [
      {
        title: "Cài đặt như một ứng dụng",
        paragraphs: [
          "Windows, Linux và ChromeOS: trong Chrome hoặc Edge, dùng biểu tượng cài đặt trên thanh địa chỉ hoặc tùy chọn cài đặt trong menu trình duyệt.",
          "Mac: trong Safari, chọn Tệp > Thêm vào Dock. Chrome và Edge cũng cho phép cài đặt.",
          "iPhone và iPad: trong Safari, chạm vào “Chia sẻ”, rồi chọn “Thêm vào MH chính”.",
          "Android: trong Chrome, mở menu và chọn cài đặt hoặc thêm vào màn hình chính.",
        ],
      },
      {
        title: "Những gì hoạt động ngoại tuyến",
        paragraphs: [
          "Mọi công cụ PDF đều hoạt động: ghép, tách, nén, ký, chú thích, sắp xếp, xoay, bảo vệ, mở khóa, che thông tin, thêm hình mờ, đánh số trang và chuyển đổi qua lại với hình ảnh.",
          "Có một ngoại lệ cần chuẩn bị trước. Phông chữ để thêm văn bản tiếng Trung, tiếng Nhật và tiếng Hàn có dung lượng lớn, nên chỉ được tải về khi bạn dùng lần đầu. Hãy dùng mỗi phông một lần khi đang có mạng. Biểu mẫu góp ý cũng cần kết nối.",
        ],
      },
      {
        title: "Vì sao không phải tải về nhiều",
        paragraphs: [
          "Paperwork là ứng dụng web được trình duyệt lưu trên thiết bị của bạn. Không có trình cài đặt nào phải chạy và thường không cần xin quyền quản trị. Ứng dụng tự cập nhật vào lần tiếp theo bạn có mạng.",
        ],
      },
    ],
    faq: [
      {
        question: "Ứng dụng có luôn dùng được ngoại tuyến không?",
        answer:
          "Có, cho đến khi bạn xóa dữ liệu trình duyệt của trang này. Trình duyệt cũng có thể xóa dữ liệu của những trang lâu không dùng, nên hãy mở lại một lần trước chuyến đi.",
      },
      {
        question: "Có dùng ngoại tuyến được trong cửa sổ riêng tư không?",
        answer:
          "Chỉ khi cửa sổ đó còn mở. Cửa sổ riêng tư xóa dữ liệu đã lưu khi bạn đóng, nên hãy dùng cửa sổ thường hoặc cài đặt ứng dụng.",
      },
      {
        question: "Bản ngoại tuyến có bị giới hạn không?",
        answer:
          "Không. Đó vẫn là ứng dụng ấy với cùng các công cụ, và miễn phí.",
      },
    ],
  },
}
