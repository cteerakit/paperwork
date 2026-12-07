import type { ArticleBody } from "../articles.ts"

export const GUIDES: Record<string, ArticleBody> = {
  "/guides/merge-pdf": {
    intro:
      "Có thiết bị tự ghép được PDF, có thiết bị cần thêm công cụ. Đây là cách nhanh nhất trên từng loại, bắt đầu với cách dùng được ở mọi nơi.",
    steps: {
      title: "Ghép PDF trong mọi trình duyệt",
      items: [
        "Mở “Ghép PDF” và chọn tất cả các tệp bạn muốn gộp.",
        "Kéo các tệp vào đúng thứ tự mong muốn.",
        "Để bỏ bớt trang, nhập các trang bạn cần bên cạnh tệp, ví dụ 1-3, 5.",
        "Chọn “Ghép PDF”, rồi mở tệp đã tải xuống và kiểm tra thứ tự.",
      ],
    },
    sections: [
      {
        title: "Trên Windows",
        paragraphs: [
          "Làm theo các bước trên trong Edge, Chrome hoặc Firefox. Trong File Explorer, giữ Ctrl để chọn nhiều PDF, rồi kéo tất cả vào trang cùng lúc.",
        ],
      },
      {
        title: "Trên Mac",
        paragraphs: [
          "Ứng dụng Xem trước có thể ghép những tệp đơn giản. Mở PDF đầu tiên, chọn Xem > Hình thu nhỏ, rồi dùng Sửa > Chèn > Trang từ tệp để thêm tệp khác. Kéo các hình thu nhỏ để sắp xếp lại trang. Hãy làm trên bản sao để tệp gốc vẫn nguyên vẹn.",
          "Các bước trong trình duyệt dễ hơn khi bạn có nhiều tệp hoặc chỉ cần một số trang của mỗi tệp.",
        ],
      },
      {
        title: "Trên iPhone và iPad",
        paragraphs: [
          "Mở “Ghép PDF” trong Safari và chạm để chọn tệp. Trong cửa sổ chọn tệp, chạm vào từng PDF bạn cần, rồi chạm vào Mở. PDF đã ghép nằm trong thư mục tải về của ứng dụng Tệp.",
        ],
      },
      {
        title: "Trên Android",
        paragraphs: [
          "Mở “Ghép PDF” trong Chrome. Trong cửa sổ chọn tệp, nhấn giữ PDF đầu tiên, rồi chạm vào các tệp còn lại để chọn cùng lúc. Kết quả được lưu vào thư mục tải xuống.",
        ],
      },
      {
        title: "Sự cố thường gặp",
        paragraphs: [
          "Không mở được tệp: có thể tệp có mật khẩu. Hãy mở khóa trước, rồi ghép bản sao đã mở khóa.",
          "Các trang có kích thước khác nhau: điều đó là bình thường. Khi ghép, mỗi trang được giữ nguyên, nên trang A4 và Letter có thể nằm cạnh nhau.",
        ],
      },
    ],
    faq: [
      {
        question: "Tôi có thể ghép tài liệu Word với PDF không?",
        answer:
          "Hãy lưu tài liệu Word thành PDF trước, bằng Word hoặc trình soạn thảo khác, rồi ghép hai tệp PDF.",
      },
      {
        question: "Tệp sau khi ghép có lớn lắm không?",
        answer:
          "Dung lượng xấp xỉ tổng của các tệp gốc. Nếu quá lớn, hãy xử lý tiếp bằng “Nén PDF”.",
      },
    ],
  },
  "/guides/split-pdf": {
    intro:
      "Chia một PDF dài thành từng chương, các phần bằng nhau hoặc từng trang. Cách làm giống nhau trên mọi thiết bị và tệp gốc vẫn nguyên vẹn.",
    steps: {
      title: "Tách PDF trong mọi trình duyệt",
      items: [
        "Mở “Tách PDF” và chọn tệp.",
        "Chọn “Theo khoảng trang” để tự chọn trang, “Cứ vài trang” để chia đều, hoặc “Từng trang” để tách riêng mỗi trang.",
        "Với khoảng trang, hãy nhập các trang bạn cần. Mỗi dấu phẩy bắt đầu một tệp mới.",
        "Kiểm tra danh sách tệp sẽ nhận được, rồi tạo tệp.",
        "Mở tệp đã tải xuống. Nếu có nhiều tệp, chúng nằm chung trong một tệp ZIP.",
      ],
    },
    sections: [
      {
        title: "Các khoảng trang bạn có thể sao chép",
        paragraphs: [
          "5 cho bạn một tệp chỉ có trang 5.",
          "1-3, 4-10 cho bạn hai tệp: trang 1 đến 3 và trang 4 đến 10.",
          "8- cho bạn một tệp từ trang 8 đến hết.",
        ],
      },
      {
        title: "Trên Windows",
        paragraphs: [
          "Làm theo các bước trên. Để mở tệp ZIP, bấm chuột phải vào tệp trong File Explorer và chọn “Trích xuất Tất cả”. Nếu chỉ cần một nhóm trang, bạn cũng có thể in PDF, chọn Microsoft Print to PDF làm máy in và nhập số trang, nhưng cách này làm mất liên kết và dấu trang.",
        ],
      },
      {
        title: "Trên Mac",
        paragraphs: [
          "Trong Xem trước, chọn Xem > Hình thu nhỏ, rồi kéo hình thu nhỏ của một trang ra màn hình nền để lưu thành PDF riêng. Với nhiều trang hoặc các phần bằng nhau, làm trong trình duyệt nhanh hơn. Bấm đúp vào tệp ZIP để mở.",
        ],
      },
      {
        title: "Trên iPhone và iPad",
        paragraphs: [
          "Làm theo các bước trên trong Safari. Chạm vào tệp ZIP đã tải trong ứng dụng Tệp để giải nén thành một thư mục.",
        ],
      },
      {
        title: "Trên Android",
        paragraphs: [
          "Làm theo các bước trên trong Chrome. Sau đó dùng trình quản lý tệp của điện thoại mở tệp ZIP trong thư mục tải xuống để lấy các PDF.",
        ],
      },
    ],
    faq: [
      {
        question: "Nếu số trang in trên giấy khác đi, tôi nhập số nào?",
        answer:
          "Hãy nhập vị trí của trang trong tệp, không phải số in trên trang. Nếu báo cáo có bìa và mục lục trước trang 1, thì trang in số 1 là trang 3 trong tệp.",
      },
      {
        question: "Làm sao để bỏ trang thay vì trích xuất?",
        answer:
          "Dùng “Xóa trang PDF”. Chọn những trang không cần, phần còn lại sẽ được tải xuống thành một PDF.",
      },
    ],
  },
  "/guides/compress-pdf": {
    intro:
      "Nén chủ yếu là thu nhỏ hình ảnh bên trong PDF. Hãy chọn mức nhẹ nhất mà vẫn đưa tệp xuống dưới giới hạn.",
    steps: {
      title: "Nén PDF trong mọi trình duyệt",
      items: [
        "Mở “Nén PDF” và chọn tệp.",
        "Giữ nguyên mức “Khuyên dùng” và chọn “Nén”.",
        "So sánh dung lượng trước và sau.",
        "Nếu vẫn quá lớn, hãy thử “Tùy chỉnh” với kích thước ảnh nhỏ hơn, rồi đến “Mạnh”.",
        "Tải kết quả xuống và kiểm tra phần chữ nhỏ nhất trước khi gửi.",
      ],
    },
    sections: [
      {
        title: "Nên dùng mức nào",
        paragraphs: [
          "“Nhẹ” loại bỏ dữ liệu không dùng và không làm thay đổi giao diện trang. “Khuyên dùng” còn thu nhỏ các ảnh lớn. “Tùy chỉnh” cho phép bạn đặt kích thước và chất lượng ảnh. “Mạnh” biến cả trang thành hình ảnh nên không thể chọn văn bản nữa.",
        ],
      },
      {
        title: "Trên Windows",
        paragraphs: [
          "Làm theo các bước trên trong Edge, Chrome hoặc Firefox. Nếu vẫn còn tài liệu Word, bạn cũng có thể lưu lại thành PDF và chọn tùy chọn “Kích thước tối thiểu”.",
        ],
      },
      {
        title: "Trên Mac",
        paragraphs: [
          "Xem trước có sẵn một tùy chọn: chọn Tệp > Xuất, mở menu Bộ lọc Quartz và chọn “Giảm kích cỡ tệp”. Sau đó hãy kiểm tra xem hình ảnh trông ra sao. Để tự đặt kích thước và chất lượng ảnh, dùng “Tùy chỉnh” trong các bước trên.",
        ],
      },
      {
        title: "Trên iPhone và iPad",
        paragraphs: [
          "Làm theo các bước trên trong Safari. Nếu PDF nằm trong email, hãy lưu vào ứng dụng Tệp trước. Các bản quét rất lớn cần nhiều bộ nhớ, nên hãy chuyển sang máy tính nếu trang tự tải lại.",
        ],
      },
      {
        title: "Trên Android",
        paragraphs: [
          "Làm theo các bước trên trong Chrome, rồi chia sẻ tệp đã nhỏ hơn từ thư mục tải xuống. Với bản quét mới, hãy giảm chất lượng trong ứng dụng quét, có thể bạn sẽ không cần nén nữa.",
        ],
      },
    ],
    faq: [
      {
        question: "Vì sao PDF của tôi vẫn giữ nguyên dung lượng?",
        answer:
          "Có thể tệp chỉ có chữ hoặc đã được nén sẵn. Paperwork sẽ cho bạn biết khi không thể giảm thêm. “Mạnh” vẫn có thể giúp nếu bạn không cần chọn văn bản.",
      },
      {
        question: "Tôi có thể nén cùng một PDF hai lần không?",
        answer:
          "Được, nhưng mỗi lần nén lại làm giảm chất lượng ảnh và tiết kiệm được ít hơn. Tốt hơn là quay lại tệp gốc và chọn mức mạnh hơn.",
      },
    ],
  },
  "/guides/sign-pdf": {
    intro:
      "Bạn có thể ký biểu mẫu và gửi lại trong vài phút mà không cần máy in. Hướng dẫn này nói về chữ ký nhìn thấy được, giống như chữ ký bằng bút.",
    steps: {
      title: "Ký PDF trong mọi trình duyệt",
      items: [
        "Mở “Ký tên” và chọn PDF.",
        "Vẽ chữ ký, gõ tên hoặc tải lên ảnh chữ ký của bạn.",
        "Chọn “Đặt lên trang”, rồi kéo và chỉnh kích thước cho vừa với dòng ký.",
        "Đặt thêm ở những chỗ khác cần ký.",
        "Chọn “Lưu”, rồi mở tệp đã tải xuống và kiểm tra từng chữ ký.",
      ],
    },
    sections: [
      {
        title: "Trên Windows",
        paragraphs: [
          "Làm theo các bước trên. Ký bằng chuột thường bị run, nên trên máy tính không có màn hình cảm ứng, hãy gõ tên hoặc tải ảnh lên. Bạn cũng có thể ký bằng bút vẽ trong trình đọc PDF của Microsoft Edge.",
        ],
      },
      {
        title: "Trên Mac",
        paragraphs: [
          "Xem trước cũng ký được. Bấm vào nút hiển thị thanh công cụ Đánh dấu, rồi nút ký, và tạo chữ ký bằng bàn di chuột, camera hoặc iPhone hay iPad. Kéo chữ ký vào đúng chỗ. Hãy dùng công cụ nào đã lưu sẵn chữ ký của bạn.",
        ],
      },
      {
        title: "Trên iPhone và iPad",
        paragraphs: [
          "Mở “Ký tên” trong Safari và vẽ bằng ngón tay hoặc Apple Pencil. Xoay ngang điện thoại để có thêm chỗ. Bạn cũng có thể dùng tính năng Đánh dấu của Apple trên PDF: chạm vào nút Đánh dấu, rồi nút thêm, rồi “Thêm chữ ký”.",
        ],
      },
      {
        title: "Trên Android",
        paragraphs: [
          "Mở “Ký tên” trong Chrome và vẽ bằng ngón tay hoặc bút cảm ứng. PDF đã ký được lưu vào thư mục tải xuống, sẵn sàng để đính kèm vào email.",
        ],
      },
      {
        title: "Chữ ký này có được chấp nhận không?",
        paragraphs: [
          "Nhiều biểu mẫu thông thường chấp nhận chữ ký nhìn thấy được. Một số hợp đồng và giấy tờ nhà nước cần chữ ký số dựa trên chứng thư, loại mà Paperwork không tạo. Nếu không chắc, hãy hỏi người đã gửi biểu mẫu.",
        ],
      },
    ],
    faq: [
      {
        question: "Làm sao để ký bằng ảnh chụp chữ ký của tôi?",
        answer:
          "Ký bằng bút đậm màu trên giấy trắng trơn, chụp ở nơi đủ sáng và cắt sát chữ ký. Ảnh PNG đã xóa nền trông đẹp nhất, vì khung trắng có thể che mất dòng kẻ để ký.",
      },
      {
        question: "Hai người có thể ký cùng một PDF không?",
        answer:
          "Có, lần lượt từng người. Ký xong, lưu lại, rồi gửi tệp đã lưu cho người tiếp theo ký.",
      },
    ],
  },
  "/guides/annotate-pdf": {
    intro:
      "Góp ý bản nháp, ghi chú vào tài liệu bài giảng hoặc gõ chữ vào biểu mẫu không có ô điền. Điều quan trọng là chọn loại ghi chú mà người đọc thật sự nhìn thấy.",
    steps: {
      title: "Chú thích PDF trong mọi trình duyệt",
      items: [
        "Mở “Chú thích” và chọn PDF.",
        "Chọn một công cụ như “Văn bản”, “Đánh dấu”, “Bút”, “Mũi tên”, “Hình ảnh” hoặc “Ghi chú dán”.",
        "Bấm hoặc kéo trên trang để thêm.",
        "Chọn chú thích để đổi kiểu, kích thước hoặc vị trí.",
        "Chọn “Lưu” để tải xuống bản sao có chú thích của bạn.",
      ],
    },
    sections: [
      {
        title: "Chữ trên trang hay nhận xét?",
        paragraphs: [
          "Dùng “Văn bản” cho những gì phải được nhìn thấy hoặc in ra, vì nó trở thành một phần của trang. Dùng “Ghi chú dán” để nhắn cho người duyệt. Loại này được lưu dưới dạng nhận xét PDF, hiện trong bảng nhận xét và có thể không được in.",
        ],
      },
      {
        title: "Trên Windows",
        paragraphs: [
          "Microsoft Edge có thể đánh dấu, thêm nhận xét và vẽ trên PDF, rất tiện để ghi chú nhanh khi đọc. Dùng các bước trên nếu bạn cần hình khối, hình ảnh hoặc chữ ở bất kỳ vị trí nào trên trang.",
        ],
      },
      {
        title: "Trên Mac",
        paragraphs: [
          "Trong Xem trước, bấm vào nút hiển thị thanh công cụ Đánh dấu để thêm phần tô sáng, hình khối và hộp văn bản. Các bước trong trình duyệt luôn lưu thành tệp mới nên tệp gốc vẫn sạch.",
        ],
      },
      {
        title: "Trên iPhone và iPad",
        paragraphs: [
          "Làm theo các bước trên trong Safari, bằng ngón tay hoặc Apple Pencil. Để vẽ nhanh, bạn cũng có thể dùng tính năng Đánh dấu của Apple trên PDF.",
        ],
      },
      {
        title: "Trên Android",
        paragraphs: [
          "Làm theo các bước trên trong Chrome. Phóng to trước khi vẽ hoặc đặt chữ nhỏ, rồi thu nhỏ để kiểm tra cả trang.",
        ],
      },
    ],
    faq: [
      {
        question: "Tôi có thể làm tiếp sau không?",
        answer:
          "Có. Paperwork giữ các chú thích chưa lưu trong trình duyệt của bạn 7 ngày. Mở lại cùng PDF đó trong cùng trình duyệt, chúng sẽ xuất hiện lại.",
      },
      {
        question: "Tôi có thể sửa chú thích sau khi lưu không?",
        answer:
          "Văn bản, hình khối và nét vẽ trở thành một phần của trang nên không thể di chuyển trong bản đã lưu. Hãy giữ tệp gốc phòng khi cần làm lại.",
      },
    ],
  },
  "/guides/reorder-pdf-pages": {
    intro:
      "Bản quét bị ngược thứ tự, hay một trang lạc sang chương khác? Kéo các trang về đúng chỗ rồi lưu một bản sao mới.",
    steps: {
      title: "Sắp xếp lại trang trong mọi trình duyệt",
      items: [
        "Mở “Sắp xếp trang” và chọn PDF. Mỗi trang hiện ra dưới dạng hình thu nhỏ.",
        "Kéo các trang vào đúng thứ tự.",
        "Nhân tiện, xoay hoặc xóa những trang cần xử lý.",
        "Chọn “Lưu” để tải PDF mới xuống.",
      ],
    },
    sections: [
      {
        title: "Không chỉ di chuyển mà còn thêm trang",
        paragraphs: [
          "Chèn một trang trống, chẳng hạn để chương mới bắt đầu ở trang bên phải khi in. Bạn cũng có thể chèn các trang của PDF khác hoặc nhân đôi một trang có sẵn. “Đặt lại” đưa bạn về trạng thái ban đầu.",
        ],
      },
      {
        title: "Trên Windows",
        paragraphs: [
          "Làm theo các bước trên trong Edge, Chrome hoặc Firefox. Mở rộng cửa sổ hết mức để mỗi hàng có nhiều hình thu nhỏ hơn và bạn kéo quãng ngắn hơn.",
        ],
      },
      {
        title: "Trên Mac",
        paragraphs: [
          "Xem trước cũng làm được. Chọn Xem > Hình thu nhỏ và kéo các trang để di chuyển. Để thêm trang, chọn Sửa > Chèn. Hãy nhân bản tệp trước để có thể quay lại.",
        ],
      },
      {
        title: "Trên iPhone và iPad",
        paragraphs: [
          "Làm theo các bước trên trong Safari. Xoay ngang điện thoại để thấy nhiều trang hơn trên mỗi hàng.",
        ],
      },
      {
        title: "Trên Android",
        paragraphs: [
          "Làm theo các bước trên trong Chrome. Với tài liệu dài, máy tính bảng hoặc máy tính hiện được nhiều trang cùng lúc hơn và dễ kéo hơn.",
        ],
      },
    ],
    faq: [
      {
        question: "Số trang in trên giấy có thay đổi không?",
        answer:
          "Không. Số in trên trang là một phần nội dung và di chuyển cùng trang. Hãy sắp xếp trước, rồi thêm số mới bằng “Đánh số trang” nếu cần.",
      },
      {
        question: "Việc này có làm thay đổi tệp gốc không?",
        answer:
          "Không. Bạn nhận được một PDF mới, còn tệp gốc vẫn như cũ. Nhớ gửi đúng tệp mới.",
      },
    ],
  },
  "/guides/rotate-pdf": {
    intro:
      "Xoay trang trong trình đọc PDF thường chỉ thay đổi cách bạn nhìn thấy. Để sửa cho mọi người, phép xoay phải được lưu vào tệp.",
    steps: {
      title: "Xoay PDF trong mọi trình duyệt",
      items: [
        "Mở “Xoay PDF” và chọn tệp.",
        "Để xoay mọi trang, chọn “Xoay trái” hoặc “Xoay phải”.",
        "Để chỉ xoay một số trang, bấm vào các trang đó trước, hoặc dùng mũi tên trên từng trang.",
        "Chọn “Lưu”, rồi mở tệp đã tải xuống để kiểm tra.",
      ],
    },
    sections: [
      {
        title: "Nằm ngang hay lộn ngược?",
        paragraphs: [
          "Mỗi lần bấm xoay trang một phần tư vòng. Nếu đầu dòng chữ ở bên trái, xoay phải một lần. Nếu ở bên phải, xoay trái một lần. Với trang lộn ngược, xoay hai lần theo hướng nào cũng được.",
        ],
      },
      {
        title: "Trên Windows",
        paragraphs: [
          "Làm theo các bước trên trong Edge, Chrome hoặc Firefox. Nếu PDF trông đúng trên màn hình của bạn nhưng người khác thấy nằm ngang, có lẽ bạn chỉ xoay chế độ xem chứ chưa xoay tệp.",
        ],
      },
      {
        title: "Trên Mac",
        paragraphs: [
          "Xem trước có thể xoay trang: chọn Xem > Hình thu nhỏ, chọn các trang, rồi dùng nút xoay trên thanh công cụ và lưu. Hãy dùng các bước trong trình duyệt nếu bạn muốn giữ nguyên tệp gốc.",
        ],
      },
      {
        title: "Trên iPhone và iPad",
        paragraphs: [
          "Làm theo các bước trên trong Safari. Khóa hướng màn hình trước để trang không xoay theo điện thoại khi bạn kiểm tra.",
        ],
      },
      {
        title: "Trên Android",
        paragraphs: [
          "Làm theo các bước trên trong Chrome. Nếu đang bật tự động xoay, hãy tắt đi khi kiểm tra hướng của trang.",
        ],
      },
    ],
    faq: [
      {
        question: "Tôi có thể chỉnh thẳng bản quét hơi bị nghiêng không?",
        answer:
          "Không. Trang xoay theo từng nấc 90 độ. Với trang lệch vài độ, hãy quét lại hoặc dùng ứng dụng quét có tính năng chỉnh thẳng trang.",
      },
      {
        question: "Vì sao chỉ một số trang in ra nằm ngang?",
        answer:
          "Có lẽ tài liệu có lẫn trang dọc và trang ngang. Máy in thường tự xử lý việc này, nên hãy kiểm tra thiết lập hướng giấy trong cửa sổ in trước khi xoay.",
      },
    ],
  },
  "/guides/delete-pdf-pages": {
    intro:
      "Trang quét trống, tờ bìa, trang dành cho người khác: hãy bỏ chúng ra trước khi gửi tệp.",
    steps: {
      title: "Xóa trang trong mọi trình duyệt",
      items: [
        "Mở “Xóa trang PDF” và chọn tệp.",
        "Bấm vào các trang muốn bỏ, hoặc nhập số trang, ví dụ 2, 5-8.",
        "Kiểm tra các trang đã đánh dấu, rồi chọn nút xóa.",
        "Mở tệp đã tải xuống và xem qua một lượt trước khi chia sẻ.",
      ],
    },
    sections: [
      {
        title: "Bỏ các trang riêng tư",
        paragraphs: [
          "Thao tác xóa áp dụng cho cả trang. Nếu một trang vừa có phần cần chia sẻ vừa có phần cần giấu, hãy dùng “Che thông tin PDF” để chỉ loại bỏ phần chữ nhạy cảm.",
          "Hãy kiểm tra cả phần còn lại của tài liệu. Mục lục, phần tóm tắt hoặc dấu trang vẫn có thể nhắc đến nội dung của các trang đã bỏ.",
        ],
      },
      {
        title: "Trên Windows",
        paragraphs: [
          "Làm theo các bước trên trong Edge, Chrome hoặc Firefox. Bạn cũng có thể chỉ in các trang cần giữ bằng Microsoft Print to PDF, nhưng cách này làm mất liên kết và dấu trang.",
        ],
      },
      {
        title: "Trên Mac",
        paragraphs: [
          "Trong Xem trước, chọn Xem > Hình thu nhỏ, chọn một trang và nhấn Delete. Hãy làm trên bản sao của tệp để có thể lấy lại trang.",
        ],
      },
      {
        title: "Trên iPhone và iPad",
        paragraphs: [
          "Làm theo các bước trên trong Safari. Với tài liệu dài, nhập số trang nhanh hơn cuộn đến từng trang.",
        ],
      },
      {
        title: "Trên Android",
        paragraphs: [
          "Làm theo các bước trên trong Chrome. Tệp mới có “pages-deleted” trong tên, nên bạn phân biệt được với tệp gốc khi đính kèm.",
        ],
      },
    ],
    faq: [
      {
        question: "Tôi có thể lấy lại trang đã xóa không?",
        answer:
          "Không lấy lại được từ tệp mới. Tệp gốc không thay đổi, nên hãy giữ lại cho đến khi chắc chắn không cần nữa.",
      },
      {
        question: "Nên xóa hay trích xuất?",
        answer:
          "Xóa khi bạn muốn giữ phần lớn tài liệu. Nếu chỉ cần vài trang từ một tài liệu dài, “Trích xuất trang PDF” nhanh hơn.",
      },
    ],
  },
  "/guides/extract-pdf-pages": {
    intro:
      "Khi ai đó chỉ cần hai trang của báo cáo dài 80 trang, hãy gửi đúng hai trang. Phần còn lại của tài liệu vẫn ở chỗ bạn.",
    steps: {
      title: "Trích xuất trang trong mọi trình duyệt",
      items: [
        "Mở “Trích xuất trang PDF” và chọn tệp.",
        "Bấm vào các trang bạn cần, hoặc nhập số trang, ví dụ 1-3, 5.",
        "Chọn nút trích xuất. Các trang được tải xuống chung trong một PDF.",
        "Mở tệp mới để kiểm tra không thiếu gì.",
      ],
    },
    sections: [
      {
        title: "Các khoảng trang bạn có thể sao chép",
        paragraphs: [
          "4 chỉ lấy trang 4.",
          "1-3, 7 lấy các trang 1, 2, 3 và 7.",
          "10- lấy mọi trang từ trang 10 đến hết.",
        ],
      },
      {
        title: "Trên Windows",
        paragraphs: [
          "Làm theo các bước trên trong Edge, Chrome hoặc Firefox. Cách phổ biến khác là in các trang đã chọn bằng Microsoft Print to PDF cũng được, nhưng làm mất liên kết và dấu trang.",
        ],
      },
      {
        title: "Trên Mac",
        paragraphs: [
          "Trong Xem trước, chọn Xem > Hình thu nhỏ, rồi kéo hình thu nhỏ của một trang ra màn hình nền để lưu thành PDF riêng. Với các trang nằm rải rác trong tài liệu dài, làm trong trình duyệt dễ hơn.",
        ],
      },
      {
        title: "Trên iPhone và iPad",
        paragraphs: [
          "Làm theo các bước trên trong Safari, rồi chia sẻ PDF mới từ ứng dụng Tệp.",
        ],
      },
      {
        title: "Trên Android",
        paragraphs: [
          "Làm theo các bước trên trong Chrome. Tìm tệp có “extracted” trong tên ở thư mục tải xuống.",
        ],
      },
    ],
    faq: [
      {
        question: "Tôi có thể đổi thứ tự các trang đã trích xuất không?",
        answer:
          "Các trang giữ thứ tự của tệp gốc. Để sắp xếp lại, chọn “Tiếp tục trong…” rồi chọn “Sắp xếp trang”.",
      },
      {
        question: "Trích xuất và tách khác nhau thế nào?",
        answer:
          "Trích xuất cho bạn một PDF gồm các trang đã chọn. Tách thì chia tài liệu thành nhiều tệp.",
      },
    ],
  },
  "/guides/remove-pdf-password": {
    intro:
      "Sao kê ngân hàng và phiếu lương thường được gửi ở dạng khóa. Nếu biết mật khẩu, bạn có thể lưu một bản sao mở được mà không cần mật khẩu.",
    steps: {
      title: "Gỡ mật khẩu trong mọi trình duyệt",
      items: [
        "Mở “Mở khóa PDF” và chọn tệp được bảo vệ.",
        "Nhập mật khẩu hiện tại.",
        "Chọn “Mở khóa PDF”.",
        "Tải bản sao xuống và kiểm tra xem có mở được mà không cần mật khẩu không.",
      ],
    },
    sections: [
      {
        title: "Bạn cần có mật khẩu",
        paragraphs: [
          "Paperwork mở tệp bằng mật khẩu bạn nhập, giống như trình đọc PDF, rồi lưu một bản sao không được bảo vệ. Paperwork không đoán, bẻ khóa hay khôi phục mật khẩu.",
          "Bạn không có mật khẩu? Hãy xem email hoặc thư gửi kèm tệp, vì ngân hàng và công ty thường giải thích cách đặt mật khẩu. Nếu không thấy, hãy xin người gửi một bản khác. Chỉ mở khóa những tài liệu bạn được phép.",
        ],
      },
      {
        title: "Trước khi lưu giữ bản đã mở khóa",
        paragraphs: [
          "Bất kỳ ai có tệp mới đều mở được. Hãy giữ ở nơi được bảo vệ, như ổ đĩa mã hóa hoặc trình quản lý mật khẩu có thể lưu tệp, và giữ cả tệp gốc.",
          "Bạn chỉ muốn một mật khẩu dễ nhớ hơn? Mở tệp trong “Bảo vệ PDF”, nhập mật khẩu hiện tại và đặt mật khẩu mới.",
        ],
      },
      {
        title: "Trên Windows",
        paragraphs: [
          "Làm theo các bước trên trong trình duyệt. Bản sao có “unlocked” trong tên nên dễ phân biệt với tệp gốc.",
        ],
      },
      {
        title: "Trên Mac",
        paragraphs: [
          "Làm theo các bước trên trong trình duyệt. Để kiểm tra kết quả, mở bản sao trong Xem trước. Ứng dụng sẽ không hỏi mật khẩu nữa.",
        ],
      },
      {
        title: "Trên iPhone và iPad",
        paragraphs: [
          "Nếu PDF nằm trong email, hãy lưu vào ứng dụng Tệp trước. Sau đó làm theo các bước trên trong Safari.",
        ],
      },
      {
        title: "Trên Android",
        paragraphs: [
          "Tải PDF xuống từ email hoặc ứng dụng ngân hàng trước. Sau đó làm theo các bước trên trong Chrome.",
        ],
      },
    ],
    faq: [
      {
        question:
          "PDF mở được không cần mật khẩu nhưng không cho in hoặc sao chép. Công cụ này có giúp được không?",
        answer:
          "Tệp như vậy bị hạn chế chỉnh sửa bằng mật khẩu chủ sở hữu. Hãy thử để trống ô mật khẩu. Nếu không được, bạn cần mật khẩu chủ sở hữu.",
      },
      {
        question: "Nhập mật khẩu ở đây có an toàn không?",
        answer:
          "Mật khẩu chỉ được dùng trong trình duyệt của bạn để mở tệp. Nó không được gửi đến Paperwork và cũng không được lưu.",
      },
      {
        question: "Mở khóa có làm thay đổi tài liệu không?",
        answer:
          "Các trang vẫn giữ nguyên. Nếu tài liệu có chữ ký số dựa trên chứng thư, việc lưu bản sao mới có thể làm chữ ký mất hiệu lực, nên hãy giữ tệp gốc.",
      },
    ],
  },
  "/guides/password-protect-pdf": {
    intro:
      "Mật khẩu ngăn những người không có nó mở PDF, kể cả khi email gửi nhầm người. Hiệu quả đến đâu tùy vào mật khẩu bạn chọn.",
    steps: {
      title: "Thêm mật khẩu trong mọi trình duyệt",
      items: [
        "Mở “Bảo vệ PDF” và chọn tệp.",
        "Nhập mật khẩu mới, rồi nhập lại để xác nhận.",
        "Chọn “Bảo vệ PDF” và tải bản sao được bảo vệ xuống.",
        "Mở bản sao để kiểm tra xem có hỏi mật khẩu không.",
      ],
    },
    sections: [
      {
        title: "Chọn và chia sẻ mật khẩu đúng cách",
        paragraphs: [
          "Dùng mật khẩu dài, chẳng hạn bốn hoặc năm từ không liên quan đến nhau. Tránh ngày sinh, số điện thoại và số giấy tờ tùy thân vì chúng dễ đoán.",
          "Gửi mật khẩu bằng cách khác với cách gửi tệp. Nếu gửi PDF qua email, hãy báo mật khẩu qua điện thoại hoặc ứng dụng trò chuyện. Lưu mật khẩu trong trình quản lý mật khẩu, vì Paperwork không thể khôi phục mật khẩu đã quên.",
        ],
      },
      {
        title: "Trên Windows",
        paragraphs: [
          "Làm theo các bước trên. Nếu bắt đầu từ tài liệu Word, Word cũng có thể mã hóa PDF bằng mật khẩu khi lưu, trong phần tùy chọn PDF.",
        ],
      },
      {
        title: "Trên Mac",
        paragraphs: [
          "Trong Xem trước, chọn Tệp > Xuất và bấm vào “Quyền”. Chọn “Yêu cầu mật khẩu để mở tài liệu”, nhập mật khẩu, rồi chọn “Áp dụng” và “Lưu”. Các bước trong trình duyệt chỉ cần một mật khẩu.",
        ],
      },
      {
        title: "Trên iPhone và iPad",
        paragraphs: [
          "Làm theo các bước trên trong Safari. Lưu mật khẩu vào trình quản lý mật khẩu trước khi rời trang.",
        ],
      },
      {
        title: "Trên Android",
        paragraphs: [
          "Làm theo các bước trên trong Chrome. Hãy gửi bản sao có “protected” trong tên, không phải tệp gốc.",
        ],
      },
    ],
    faq: [
      {
        question: "Tôi có thể ngăn người khác in hoặc sao chép không?",
        answer:
          "Paperwork đặt mật khẩu để mở tệp. Công cụ không có thiết lập hạn chế in hoặc sao chép, vốn cũng bị một số trình đọc PDF bỏ qua.",
      },
      {
        question: "Làm sao để đổi mật khẩu sau này?",
        answer:
          "Mở tệp được bảo vệ trong “Bảo vệ PDF”, nhập mật khẩu hiện tại và đặt mật khẩu mới. Các bản đã gửi vẫn giữ mật khẩu cũ.",
      },
    ],
  },
  "/guides/remove-pdf-metadata": {
    intro:
      "PDF có thể tiết lộ nhiều hơn những gì hiện trên trang, như ai viết, viết khi nào và bằng ứng dụng nào. Hãy xóa thông tin đó trước khi công bố tệp hoặc gửi cho người lạ.",
    steps: {
      title: "Xóa siêu dữ liệu trong mọi trình duyệt",
      items: [
        "Mở “Xóa thông tin ẩn” và chọn tệp.",
        "Nếu PDF có mật khẩu, hãy nhập mật khẩu.",
        "Chọn “Xóa thông tin ẩn”.",
        "Tải bản sao xuống và chia sẻ bản đó, không phải tệp gốc.",
      ],
    },
    sections: [
      {
        title: "Những gì bị xóa và những gì còn lại",
        paragraphs: [
          "Bản sao không còn thuộc tính tài liệu, siêu dữ liệu XMP, dấu trang, thẻ, tập lệnh hay tệp đính kèm. Nội dung trang, liên kết và ô điền biểu mẫu vẫn còn.",
          "Mọi thứ nhìn thấy trên trang cũng còn nguyên, kể cả tên ở đầu trang và chân trang. Dùng “Che thông tin PDF” để loại bỏ chữ. Kiểm tra cả tên tệp, vì nó có thể để lộ tên người hoặc ngày tháng.",
        ],
      },
      {
        title: "Trên Windows",
        paragraphs: [
          "Làm theo các bước trên trong trình duyệt. Để kiểm tra kết quả, mở bản sao trong trình đọc PDF có hiển thị thuộc tính tài liệu và xem còn tác giả hay tiêu đề không.",
        ],
      },
      {
        title: "Trên Mac",
        paragraphs: [
          "Làm theo các bước trên trong trình duyệt. Để kiểm tra kết quả, mở bản sao trong Xem trước và chọn Công cụ > Hiển thị trình kiểm tra.",
        ],
      },
      {
        title: "Trên iPhone và iPad",
        paragraphs: [
          "Làm theo các bước trên trong Safari. Chia sẻ bản sao có “cleaned” trong tên.",
        ],
      },
      {
        title: "Trên Android",
        paragraphs: [
          "Làm theo các bước trên trong Chrome. Chia sẻ bản sao có “cleaned” trong tên.",
        ],
      },
    ],
    faq: [
      {
        question: "Bản sao có còn mật khẩu không?",
        answer:
          "Không. Nếu tệp gốc có mật khẩu, bản sao vẫn mở được mà không cần. Thêm mật khẩu mới trong “Bảo vệ PDF” nếu bạn cần.",
      },
      {
        question: "Vì sao nên giữ tệp gốc?",
        answer:
          "Bản sao mất dấu trang và thẻ, những thứ giúp trình đọc màn hình theo dõi tài liệu. Chữ ký số dựa trên chứng thư cũng có thể mất hiệu lực.",
      },
    ],
  },
  "/guides/redact-pdf": {
    intro:
      "Vẽ khung đen đè lên chữ thường chỉ là che đi. Chữ có thể vẫn còn trong tệp và ai cũng sao chép được. Che thông tin đúng cách là loại bỏ hẳn phần chữ đó.",
    steps: {
      title: "Che chữ trong mọi trình duyệt",
      items: [
        "Mở “Che thông tin PDF” và chọn tệp.",
        "Kéo qua phần chữ muốn loại bỏ, rồi chọn “Che văn bản đã chọn”.",
        "Để không sót chỗ nào, hãy tìm tên hoặc số, hoặc dùng tìm nhanh cho email, số điện thoại và số thẻ.",
        "Bật “Xóa thông tin ẩn” để xóa cả thuộc tính tài liệu, dấu trang và tệp đính kèm.",
        "Xem lại từng trang, rồi chọn “Lưu PDF đã che thông tin”.",
      ],
    },
    sections: [
      {
        title: "Kiểm tra kết quả trước khi chia sẻ",
        steps: [
          "Mở tệp đã che, không phải tệp gốc.",
          "Nhấn Ctrl+F, hoặc Command+F trên Mac, và tìm những từ bạn đã loại bỏ.",
          "Chọn phần chữ quanh thanh đen, sao chép rồi dán vào một ghi chú. Các từ đã loại bỏ không được xuất hiện.",
          "Tìm các thông tin tương tự ở đầu trang, chân trang, hình ảnh và tên tệp.",
        ],
      },
      {
        title: "Trang quét và hình ảnh",
        paragraphs: [
          "“Che thông tin PDF” hoạt động với văn bản thật, có thể chọn được. Công cụ không loại bỏ được chữ nằm trong hình, như bản quét hoặc ảnh chụp giấy tờ tùy thân. Khi đó, hãy bôi đen vùng đó trong trình chỉnh sửa ảnh, xuất thành ảnh phẳng không có lớp, rồi tạo PDF mới từ ảnh.",
        ],
      },
      {
        title: "Trên Windows",
        paragraphs: [
          "Làm theo các bước trên. Đừng dùng bút hay công cụ tô sáng trong trình đọc PDF để giấu chữ. Chúng chỉ vẽ đè lên và chữ có thể vẫn còn.",
        ],
      },
      {
        title: "Trên Mac",
        paragraphs: [
          "Làm theo các bước trên trong Safari hoặc trình duyệt khác. Hình chữ nhật đen từ công cụ hình khối chỉ là lớp che, nên đừng dựa vào nó để giấu chữ.",
        ],
      },
      {
        title: "Trên iPhone và iPad",
        paragraphs: [
          "Làm theo các bước trên trong Safari. Đừng giấu chữ bằng bút trong Đánh dấu, dù nét trông kín. Trên màn hình nhỏ, tìm kiếm dễ hơn tự chọn chữ.",
        ],
      },
      {
        title: "Trên Android",
        paragraphs: [
          "Làm theo các bước trên trong Chrome. Với tài liệu pháp lý hoặc y tế, hãy kiểm tra lần cuối trên màn hình lớn hơn để dễ thấy chỗ bị sót.",
        ],
      },
    ],
    faq: [
      {
        question: "Có thể hoàn tác việc che thông tin không?",
        answer:
          "Không thể trong tệp đã lưu, vì phần chữ không còn ở đó. Hãy giữ tệp gốc ở nơi an toàn phòng khi cần.",
      },
      {
        question: "Độ dài của thanh đen có để lộ gì không?",
        answer:
          "Nó có thể gợi ý từ đó dài bao nhiêu. Nếu điều này quan trọng, hãy che thêm một phần chữ xung quanh.",
      },
    ],
  },
  "/guides/watermark-pdf": {
    intro:
      "Hình mờ cho người đọc biết họ đang xem gì: bản nháp, bản bảo mật hay tác phẩm của bạn. Nó nên dễ nhận ra mà vẫn dễ đọc nội dung phía sau.",
    steps: {
      title: "Thêm hình mờ trong mọi trình duyệt",
      items: [
        "Mở “Hình mờ” và chọn PDF.",
        "Chọn “Văn bản” và gõ nội dung, hoặc “Hình ảnh hoặc logo” và chọn tệp.",
        "Với văn bản, chọn “Giữa trang” để đặt một hình mờ hoặc “Lặp lại” để phủ kín trang.",
        "Chỉnh giao diện trong khi xem trước.",
        "Chọn các trang cần đóng dấu, rồi chọn “Thêm hình mờ”.",
      ],
    },
    sections: [
      {
        title: "Thiết lập để vẫn dễ đọc",
        paragraphs: [
          "Giữ độ mờ đủ thấp để đọc được tài liệu qua hình mờ, và kiểm tra trên trang có nhiều chữ nhất. Màu xám hợp với hầu hết tài liệu. Màu đỏ nổi bật hơn cho BẢN NHÁP hoặc VÔ HIỆU.",
          "Chọn “Lặp lại” khi bạn muốn hình mờ khó bị cắt bỏ hơn. Chọn “Giữa trang” để trông gọn hơn. Với logo, dùng PNG nền trong suốt và đặt ở góc.",
        ],
      },
      {
        title: "Trên Windows",
        paragraphs: [
          "Làm theo các bước trên. Nếu có tài liệu Word, bạn cũng có thể thêm hình mờ từ tab Thiết kế của Word trước khi lưu thành PDF.",
        ],
      },
      {
        title: "Trên Mac",
        paragraphs: [
          "Làm theo các bước trên. Bạn có thể thêm hộp văn bản vào một trang trong Xem trước, nhưng nếu muốn cùng một dấu trên mọi trang, làm trong trình duyệt nhanh hơn.",
        ],
      },
      {
        title: "Trên iPhone và iPad",
        paragraphs: [
          "Làm theo các bước trên trong Safari. Lưu logo vào ứng dụng Ảnh hoặc Tệp trước để có thể chọn khi được hỏi.",
        ],
      },
      {
        title: "Trên Android",
        paragraphs: [
          "Làm theo các bước trên trong Chrome. Bản xem trước trên điện thoại khá nhỏ, nên hãy mở PDF hoàn chỉnh và phóng to trước khi gửi.",
        ],
      },
    ],
    faq: [
      {
        question: "Có ai gỡ được hình mờ không?",
        answer:
          "Người quyết tâm và có phần mềm chỉnh sửa thì có thể. Hình mờ hạn chế việc dùng sai mục đích và ghi nhãn cho tệp, nhưng không bảo vệ tệp. Hãy thêm mật khẩu nếu cần kiểm soát ai mở được.",
      },
      {
        question: "Tôi có thể ghi tên từng người nhận lên bản của họ không?",
        answer:
          "Có, làm từng bản một. Thêm hình mờ với tên đầu tiên, tải xuống, rồi làm lại từ tệp gốc với tên tiếp theo.",
      },
    ],
  },
  "/guides/add-page-numbers-to-pdf": {
    intro:
      "Số trang giúp trao đổi về PDF dài dễ hơn và sắp lại đúng thứ tự sau khi in. Hãy thêm sau cùng, khi thứ tự trang đã chốt.",
    steps: {
      title: "Đánh số trang trong mọi trình duyệt",
      items: [
        "Mở “Đánh số trang” và chọn PDF.",
        "Chọn vị trí, ví dụ “Dưới cùng ở giữa”.",
        "Đặt định dạng. {n} là số trang và {total} là số cuối cùng.",
        "Đặt số đầu tiên và khoảng trang cần đánh số.",
        "Chọn “Thêm số trang” và kiểm tra trang đầu và trang cuối.",
      ],
    },
    sections: [
      {
        title: "Các định dạng bạn có thể sao chép",
        paragraphs: [
          "{n} cho ra 1, 2, 3.",
          "Trang {n} / {total} cho ra Trang 1 / 10.",
          "Phụ lục A-{n} cho ra Phụ lục A-1.",
        ],
      },
      {
        title: "Bỏ qua trang bìa",
        paragraphs: [
          "Nhập 2- làm khoảng trang và bắt đầu từ 1. Trang bìa không có số, và trang thứ hai thành trang 1. Nếu có cả bìa và mục lục, hãy dùng 3-.",
        ],
      },
      {
        title: "Trên Windows",
        paragraphs: [
          "Làm theo các bước trên. Nếu có tài liệu Word, hãy thêm số trang trong Word bằng Chèn > Số trang rồi lưu lại thành PDF, để số khớp với kiểu của tài liệu.",
        ],
      },
      {
        title: "Trên Mac",
        paragraphs: [
          "Làm theo các bước trên trong Safari hoặc trình duyệt khác. Nếu tài liệu được tạo bằng Pages hoặc Word, bạn cũng có thể thêm số ở đó rồi xuất lại.",
        ],
      },
      {
        title: "Trên iPhone và iPad",
        paragraphs: [
          "Làm theo các bước trên trong Safari. Dấu ngoặc nhọn trong {n} nằm ở trang ký hiệu của bàn phím: chạm vào 123, rồi #+=. Hoặc cứ giữ định dạng đã điền sẵn.",
        ],
      },
      {
        title: "Trên Android",
        paragraphs: [
          "Làm theo các bước trên trong Chrome. Nếu số đè lên chữ, hãy đổi vị trí hoặc giảm cỡ chữ.",
        ],
      },
    ],
    faq: [
      {
        question: "Làm sao để đánh số liên tục cho nhiều PDF?",
        answer:
          "Ghép chúng trước, rồi đánh số tệp đã ghép. Để giữ riêng từng tệp, hãy bắt đầu mỗi tệp bằng số tiếp theo sau trang cuối của tệp trước.",
      },
      {
        question: "Tôi có thể xóa số trang đã thêm không?",
        answer:
          "Không xóa được khỏi bản đã lưu. Bạn phải quay lại bản chưa có số, nên hãy giữ tệp gốc.",
      },
    ],
  },
  "/guides/pdf-to-jpg-or-png": {
    intro:
      "Hình ảnh của trang rất hữu ích cho bài trình chiếu, ứng dụng trò chuyện và những trang web không nhận PDF. Hãy chọn định dạng theo nội dung trên trang.",
    steps: {
      title: "Chuyển PDF thành ảnh trong mọi trình duyệt",
      items: [
        "Mở “PDF sang ảnh” và chọn tệp.",
        "Chọn PNG cho chữ và đồ họa, hoặc JPG cho ảnh chụp.",
        "Chọn 72, 150 hoặc 300 dpi.",
        "Nhập các trang bạn cần, hoặc để trống để chuyển tất cả.",
        "Chọn “Chuyển thành ảnh”. Nếu có nhiều trang, chúng được tải xuống thành tệp ZIP.",
      ],
    },
    sections: [
      {
        title: "Nên dùng thiết lập nào",
        paragraphs: [
          "Cho bài trình chiếu hoặc tài liệu: PNG ở 150 dpi. Để in: PNG hoặc JPG ở 300 dpi. Để trò chuyện hoặc làm ảnh xem trước nhỏ: JPG ở 72 hoặc 150 dpi.",
        ],
      },
      {
        title: "Trên Windows",
        paragraphs: [
          "Làm theo các bước trên. Nếu chỉ cần một trang với chất lượng màn hình, bạn cũng có thể chụp màn hình bằng Windows+Shift+S, nhưng ảnh sẽ kém nét khi phóng to hoặc in.",
        ],
      },
      {
        title: "Trên Mac",
        paragraphs: [
          "Xem trước có thể xuất thành ảnh: chọn Tệp > Xuất, rồi chọn một loại trong menu Định dạng. Dùng các bước trong trình duyệt khi bạn muốn nhiều trang cùng lúc thành các tệp riêng.",
        ],
      },
      {
        title: "Trên iPhone và iPad",
        paragraphs: [
          "Làm theo các bước trên trong Safari. Chuyển một trang thì bạn nhận ngay một ảnh, có thể chia sẻ từ ứng dụng Tệp. Nhiều trang sẽ nằm trong tệp ZIP, hãy chạm vào để giải nén.",
        ],
      },
      {
        title: "Trên Android",
        paragraphs: [
          "Làm theo các bước trên trong Chrome. Nếu trang cảnh báo về bộ nhớ, hãy chuyển ít trang hơn mỗi lần hoặc chọn độ phân giải thấp hơn.",
        ],
      },
    ],
    faq: [
      {
        question: "Vì sao chữ bị mờ?",
        answer:
          "Độ phân giải quá thấp so với kích thước bạn hiển thị. Hãy chuyển lại ở 300 dpi thay vì phóng to ảnh.",
      },
      {
        question: "Tôi có thể chuyển ảnh trở lại PDF không?",
        answer:
          "Có, bằng “Hình ảnh sang PDF”, nhưng chữ sẽ là một phần của ảnh và không chọn được nữa. Hãy giữ PDF gốc.",
      },
    ],
  },
  "/guides/images-to-pdf": {
    intro:
      "Một PDF dễ gửi, dễ in và dễ lưu trữ hơn cả chục ảnh rời. Đây là cách tạo PDF với các trang đúng thứ tự.",
    steps: {
      title: "Tạo PDF từ ảnh trong mọi trình duyệt",
      items: [
        "Mở “Hình ảnh sang PDF” và chọn ảnh.",
        "Kéo ảnh vào đúng thứ tự. Mỗi ảnh thành một trang.",
        "Chọn A4 hoặc Letter để in, hoặc “Bằng hình ảnh” để xem trên màn hình.",
        "Chọn lề, rồi chọn “Tạo PDF”.",
      ],
    },
    sections: [
      {
        title: "Chuẩn bị ảnh",
        paragraphs: [
          "Cắt và xoay ảnh trong ứng dụng thư viện ảnh trước. Mỗi ảnh chỉ mất vài giây, nhưng giúp một loạt ảnh chụp vội trông như bản quét.",
          "Nếu PDF hoàn chỉnh quá lớn để gửi, hãy chọn “Tiếp tục trong…” rồi chọn “Nén PDF”.",
        ],
      },
      {
        title: "Trên Windows",
        paragraphs: [
          "Làm theo các bước trên. Bạn cũng có thể chọn ảnh trong File Explorer, in chúng và chọn Microsoft Print to PDF làm máy in, nhưng sẽ khó kiểm soát thứ tự và bố cục trang hơn.",
        ],
      },
      {
        title: "Trên Mac",
        paragraphs: [
          "Xem trước có thể chuyển đổi ảnh: chọn Tệp > Xuất, rồi chọn PDF trong menu Định dạng. Để gộp nhiều ảnh và đặt chung một khổ trang, hãy dùng các bước trong trình duyệt.",
        ],
      },
      {
        title: "Trên iPhone và iPad",
        paragraphs: [
          "Làm theo các bước trên trong Safari, trình duyệt mở được ảnh HEIC chụp bằng iPhone. Nếu chụp giấy tờ, trình quét tài liệu trong ứng dụng Ghi chú sẽ tự chỉnh thẳng trang cho bạn.",
        ],
      },
      {
        title: "Trên Android",
        paragraphs: [
          "Làm theo các bước trên trong Chrome và chọn ảnh từ thư viện. Nếu điện thoại lưu ảnh HEIC, hãy chuyển máy ảnh sang JPG hoặc chuyển đổi ảnh trước.",
        ],
      },
    ],
    faq: [
      {
        question: "Vì sao không mở được ảnh HEIC của tôi?",
        answer:
          "Hầu hết trình duyệt ngoài Safari không đọc được HEIC. Hãy mở “Hình ảnh sang PDF” trong Safari, hoặc lưu ảnh thành JPG trước.",
      },
      {
        question: "Tôi có thể thêm ảnh sau không?",
        answer:
          "Có. Tạo PDF thứ hai từ các ảnh mới, rồi nối hai tệp bằng “Ghép PDF”.",
      },
    ],
  },
}
