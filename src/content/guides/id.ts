import type { ArticleBody } from "../articles.ts"

export const GUIDES: Record<string, ArticleBody> = {
  "/guides/merge-pdf": {
    intro:
      "Ada perangkat yang bisa menggabungkan PDF sendiri, ada yang perlu alat tambahan. Berikut cara tercepat di masing-masing, dimulai dari yang bisa dipakai di mana saja.",
    steps: {
      title: "Gabungkan PDF di browser apa pun",
      items: [
        "Buka “Gabungkan PDF” dan pilih semua file yang ingin disatukan.",
        "Seret file ke urutan yang diinginkan.",
        "Jika tidak semua halaman diperlukan, masukkan halaman yang Anda mau di samping file, misalnya 1-3, 5.",
        "Pilih “Gabungkan PDF”, lalu buka hasil unduhan dan periksa urutannya.",
      ],
    },
    sections: [
      {
        title: "Di Windows",
        paragraphs: [
          "Ikuti langkah di atas di Edge, Chrome, atau Firefox. Di File Explorer, tahan Ctrl untuk memilih beberapa PDF, lalu seret semuanya sekaligus ke halaman.",
        ],
      },
      {
        title: "Di Mac",
        paragraphs: [
          "Pratinjau bisa melakukan penggabungan sederhana. Buka PDF pertama, pilih Lihat > Gambar Mini, lalu gunakan Edit > Sisipkan > Halaman dari File untuk menambahkan PDF lain. Seret gambar mini untuk menyusun ulang halaman. Kerjakan pada salinan agar file asli tetap utuh.",
          "Langkah di browser lebih mudah jika Anda punya banyak file atau hanya perlu sebagian halaman dari tiap file.",
        ],
      },
      {
        title: "Di iPhone dan iPad",
        paragraphs: [
          "Buka “Gabungkan PDF” di Safari dan ketuk untuk memilih file. Di pemilih file, ketuk setiap PDF yang Anda mau, lalu ketuk Buka. PDF gabungan ada di folder unduhan di app File.",
        ],
      },
      {
        title: "Di Android",
        paragraphs: [
          "Buka “Gabungkan PDF” di Chrome. Di pemilih file, tekan lama PDF pertama, lalu ketuk yang lain untuk memilih semuanya bersamaan. Hasilnya disimpan di folder unduhan.",
        ],
      },
      {
        title: "Masalah umum",
        paragraphs: [
          "File tidak bisa dibuka: mungkin ada kata sandinya. Buka kuncinya dulu, lalu gabungkan salinan yang sudah terbuka.",
          "Ukuran halaman berbeda-beda: itu normal. Penggabungan mempertahankan setiap halaman apa adanya, jadi halaman A4 dan Letter bisa berdampingan.",
        ],
      },
    ],
    faq: [
      {
        question: "Bisakah saya menggabungkan dokumen Word dengan PDF?",
        answer:
          "Simpan dokumen Word sebagai PDF dulu, dari Word atau editor lain, lalu gabungkan kedua PDF itu.",
      },
      {
        question: "Apakah file gabungan akan sangat besar?",
        answer:
          "Ukurannya kira-kira sama dengan jumlah semua file asli. Jika terlalu besar, proses lagi dengan “Kompres PDF”.",
      },
    ],
  },
  "/guides/split-pdf": {
    intro:
      "Bagi PDF panjang menjadi bab, bagian yang sama besar, atau halaman satuan. Caranya sama di perangkat apa pun, dan file asli Anda tetap utuh.",
    steps: {
      title: "Pisahkan PDF di browser apa pun",
      items: [
        "Buka “Pisahkan PDF” dan pilih file.",
        "Pilih “Berdasarkan rentang halaman” untuk menentukan halaman, “Setiap beberapa halaman” untuk bagian yang sama besar, atau “Setiap halaman” untuk halaman satuan.",
        "Untuk rentang, ketik halaman yang Anda mau. Setiap koma memulai file baru.",
        "Periksa daftar file yang akan Anda dapatkan, lalu buat filenya.",
        "Buka hasil unduhan. Jika ada beberapa file, semuanya dikemas dalam satu ZIP.",
      ],
    },
    sections: [
      {
        title: "Rentang halaman yang bisa disalin",
        paragraphs: [
          "5 menghasilkan satu file yang hanya berisi halaman 5.",
          "1-3, 4-10 menghasilkan dua file: halaman 1 sampai 3, dan halaman 4 sampai 10.",
          "8- menghasilkan satu file dari halaman 8 sampai akhir.",
        ],
      },
      {
        title: "Di Windows",
        paragraphs: [
          "Ikuti langkah di atas. Untuk membuka ZIP, klik kanan file itu di File Explorer dan pilih “Ekstrak Semua”. Untuk satu kelompok halaman, Anda juga bisa mencetak PDF, memilih Microsoft Print to PDF sebagai printer, lalu memasukkan halamannya, tetapi tautan dan bookmark akan hilang.",
        ],
      },
      {
        title: "Di Mac",
        paragraphs: [
          "Di Pratinjau, pilih Lihat > Gambar Mini, lalu seret gambar mini sebuah halaman ke desktop untuk menyimpannya sebagai PDF tersendiri. Untuk banyak halaman atau bagian yang sama besar, langkah di browser lebih cepat. Klik dua kali file ZIP untuk membukanya.",
        ],
      },
      {
        title: "Di iPhone dan iPad",
        paragraphs: [
          "Ikuti langkah di atas di Safari. Ketuk ZIP hasil unduhan di app File untuk mengekstraknya ke sebuah folder.",
        ],
      },
      {
        title: "Di Android",
        paragraphs: [
          "Ikuti langkah di atas di Chrome. Lalu buka ZIP di folder unduhan dengan pengelola file ponsel Anda untuk mengekstrak PDF-nya.",
        ],
      },
    ],
    faq: [
      {
        question:
          "Nomor mana yang saya masukkan jika nomor halaman yang tercetak berbeda?",
        answer:
          "Masukkan posisi halaman di dalam file, bukan nomor yang tercetak. Jika laporan punya sampul dan daftar isi sebelum halaman 1, halaman 1 yang tercetak adalah halaman 3 di file.",
      },
      {
        question: "Bagaimana cara membuang halaman, bukan mengekstraknya?",
        answer:
          "Gunakan “Hapus halaman PDF”. Pilih halaman yang tidak diperlukan, dan sisanya diunduh sebagai satu PDF.",
      },
    ],
  },
  "/guides/compress-pdf": {
    intro:
      "Kompresi terutama berarti mengecilkan gambar di dalam PDF. Pilih tingkat paling ringan yang masih memenuhi batas ukuran Anda.",
    steps: {
      title: "Kompres PDF di browser apa pun",
      items: [
        "Buka “Kompres PDF” dan pilih file.",
        "Biarkan “Disarankan” terpilih, lalu pilih “Kompres”.",
        "Bandingkan ukuran sebelum dan sesudahnya.",
        "Jika masih terlalu besar, coba “Kustom” dengan ukuran gambar yang lebih kecil, lalu “Kuat”.",
        "Unduh hasilnya dan periksa teks terkecil sebelum mengirimnya.",
      ],
    },
    sections: [
      {
        title: "Tingkat mana yang dipakai",
        paragraphs: [
          "“Ringan” membuang data yang tidak terpakai dan tidak mengubah tampilan halaman. “Disarankan” juga memperkecil foto besar. “Kustom” memungkinkan Anda mengatur ukuran dan kualitas gambar. “Kuat” mengubah seluruh halaman menjadi gambar, sehingga teks tidak bisa dipilih lagi.",
        ],
      },
      {
        title: "Di Windows",
        paragraphs: [
          "Ikuti langkah di atas di Edge, Chrome, atau Firefox. Jika dokumen Word-nya masih ada, Anda juga bisa menyimpannya lagi sebagai PDF dan memilih opsi “Ukuran minimum”.",
        ],
      },
      {
        title: "Di Mac",
        paragraphs: [
          "Pratinjau punya opsi bawaan: pilih File > Ekspor, buka menu Filter Quartz, lalu pilih “Kurangi Ukuran File”. Setelah itu, periksa tampilan gambarnya. Untuk mengatur sendiri ukuran dan kualitas gambar, gunakan “Kustom” pada langkah di atas.",
        ],
      },
      {
        title: "Di iPhone dan iPad",
        paragraphs: [
          "Ikuti langkah di atas di Safari. Jika PDF ada di email, simpan dulu ke app File. Hasil pindaian yang sangat besar butuh banyak memori, jadi beralihlah ke komputer jika halaman memuat ulang sendiri.",
        ],
      },
      {
        title: "Di Android",
        paragraphs: [
          "Ikuti langkah di atas di Chrome, lalu bagikan file yang lebih kecil dari folder unduhan. Untuk pindaian baru, turunkan kualitas di aplikasi pemindai, dan mungkin Anda tidak perlu mengompres sama sekali.",
        ],
      },
    ],
    faq: [
      {
        question: "Mengapa ukuran PDF saya tetap sama?",
        answer:
          "Mungkin isinya hanya teks, atau sudah dikompres. Paperwork memberi tahu jika ukurannya tidak bisa dikurangi lagi. “Kuat” mungkin masih membantu jika Anda tidak perlu memilih teksnya.",
      },
      {
        question: "Bisakah saya mengompres PDF yang sama dua kali?",
        answer:
          "Bisa, tetapi setiap kali kualitas gambar menurun dan penghematannya makin kecil. Lebih baik kembali ke file asli dan pilih tingkat yang lebih kuat.",
      },
    ],
  },
  "/guides/sign-pdf": {
    intro:
      "Anda bisa menandatangani formulir dan mengirimkannya kembali dalam beberapa menit, tanpa printer. Panduan ini membahas tanda tangan yang terlihat, seperti yang Anda tulis dengan pena.",
    steps: {
      title: "Tandatangani PDF di browser apa pun",
      items: [
        "Buka “Tanda tangan” dan pilih PDF.",
        "Gambar tanda tangan, ketik nama, atau unggah gambar tanda tangan Anda.",
        "Pilih “Letakkan di halaman”, lalu seret dan ubah ukurannya agar pas dengan garis.",
        "Letakkan lagi di tempat lain yang perlu ditandatangani.",
        "Pilih “Simpan”, lalu buka hasil unduhan dan periksa setiap tanda tangan.",
      ],
    },
    sections: [
      {
        title: "Di Windows",
        paragraphs: [
          "Ikuti langkah di atas. Tanda tangan dengan mouse cenderung goyah, jadi di komputer tanpa layar sentuh, ketik nama atau unggah gambar saja. Anda juga bisa menandatangani dengan pena gambar di pembaca PDF Microsoft Edge.",
        ],
      },
      {
        title: "Di Mac",
        paragraphs: [
          "Pratinjau juga bisa dipakai untuk tanda tangan. Klik tombol untuk menampilkan bar alat Markah, lalu tombol tanda tangan, dan buat tanda tangan dengan trackpad, kamera, atau iPhone maupun iPad. Seret ke tempatnya. Gunakan yang mana saja yang sudah menyimpan tanda tangan Anda.",
        ],
      },
      {
        title: "Di iPhone dan iPad",
        paragraphs: [
          "Buka “Tanda tangan” di Safari dan gambar dengan jari atau Apple Pencil. Putar ponsel ke posisi mendatar agar lebih leluasa. Anda juga bisa memakai Markah dari Apple pada PDF: ketuk tombol Markah, lalu tombol tambah, lalu “Tambah Tanda Tangan”.",
        ],
      },
      {
        title: "Di Android",
        paragraphs: [
          "Buka “Tanda tangan” di Chrome dan gambar dengan jari atau stylus. PDF yang sudah ditandatangani disimpan di folder unduhan, siap dilampirkan ke email.",
        ],
      },
      {
        title: "Apakah akan diterima?",
        paragraphs: [
          "Banyak formulir sehari-hari menerima tanda tangan yang terlihat. Sebagian kontrak dan dokumen pemerintah memerlukan tanda tangan digital berbasis sertifikat, yang tidak dibuat oleh Paperwork. Jika ragu, tanyakan kepada pengirim formulir.",
        ],
      },
    ],
    faq: [
      {
        question: "Bagaimana cara memakai foto tanda tangan saya?",
        answer:
          "Tanda tangani di kertas putih polos dengan pena gelap, foto dengan cahaya yang cukup, lalu potong rapat. PNG tanpa latar belakang terlihat paling bagus, karena kotak putih bisa menutupi garis tanda tangan.",
      },
      {
        question: "Bisakah dua orang menandatangani PDF yang sama?",
        answer:
          "Bisa, bergantian. Tandatangani, simpan, lalu kirim file yang tersimpan ke orang berikutnya untuk ditandatangani.",
      },
    ],
  },
  "/guides/annotate-pdf": {
    intro:
      "Tinjau draf, beri catatan pada materi kuliah, atau ketik di formulir yang tidak punya kolom isian. Yang terpenting adalah memilih jenis catatan yang benar-benar akan dilihat pembaca.",
    steps: {
      title: "Beri anotasi pada PDF di browser apa pun",
      items: [
        "Buka “Anotasi” dan pilih PDF.",
        "Pilih alat, seperti “Teks”, “Sorot”, “Pena”, “Panah”, “Gambar”, atau “Catatan tempel”.",
        "Klik atau seret di halaman untuk menambahkannya.",
        "Pilih anotasi itu untuk mengubah gaya, ukuran, atau posisinya.",
        "Pilih “Simpan” untuk mengunduh salinan dengan anotasi Anda.",
      ],
    },
    sections: [
      {
        title: "Teks di halaman atau komentar?",
        paragraphs: [
          "Gunakan “Teks” untuk apa pun yang harus terlihat atau tercetak, karena teks itu menjadi bagian dari halaman. Gunakan “Catatan tempel” untuk pesan kepada peninjau. Catatan ini disimpan sebagai komentar PDF, yang tampil di panel komentar dan mungkin tidak ikut tercetak.",
        ],
      },
      {
        title: "Di Windows",
        paragraphs: [
          "Microsoft Edge bisa menyorot, menambahkan komentar, dan menggambar di PDF, praktis untuk catatan cepat saat membaca. Gunakan langkah di atas untuk bentuk, gambar, atau teks di posisi mana pun pada halaman.",
        ],
      },
      {
        title: "Di Mac",
        paragraphs: [
          "Di Pratinjau, klik tombol untuk menampilkan bar alat Markah guna menambahkan sorotan, bentuk, dan kotak teks. Langkah di browser selalu menyimpan file baru, jadi file asli tetap bersih.",
        ],
      },
      {
        title: "Di iPhone dan iPad",
        paragraphs: [
          "Ikuti langkah di atas di Safari, dengan jari atau Apple Pencil. Untuk coretan cepat, Anda juga bisa memakai Markah dari Apple pada PDF itu.",
        ],
      },
      {
        title: "Di Android",
        paragraphs: [
          "Ikuti langkah di atas di Chrome. Perbesar tampilan sebelum menggambar atau menaruh teks kecil, lalu perkecil untuk memeriksa seluruh halaman.",
        ],
      },
    ],
    faq: [
      {
        question: "Bisakah saya melanjutkannya nanti?",
        answer:
          "Bisa. Paperwork menyimpan anotasi yang belum disimpan di browser Anda selama 7 hari. Buka PDF yang sama di browser yang sama, dan anotasinya muncul kembali.",
      },
      {
        question: "Bisakah saya mengubah anotasi setelah disimpan?",
        answer:
          "Teks, bentuk, dan gambar menjadi bagian dari halaman, jadi tidak bisa dipindahkan di salinan yang tersimpan. Simpan file asli untuk berjaga-jaga jika perlu mengulang.",
      },
    ],
  },
  "/guides/reorder-pdf-pages": {
    intro:
      "Hasil pindaian terbalik urutannya, atau ada halaman yang nyasar ke bab lain? Seret halaman ke tempatnya dan simpan salinan baru.",
    steps: {
      title: "Susun ulang halaman di browser apa pun",
      items: [
        "Buka “Atur halaman” dan pilih PDF. Setiap halaman tampil sebagai gambar kecil.",
        "Seret halaman ke urutan yang benar.",
        "Sekalian putar atau hapus halaman yang memerlukannya.",
        "Pilih “Simpan” untuk mengunduh PDF baru.",
      ],
    },
    sections: [
      {
        title: "Tambahkan halaman, bukan hanya memindahkannya",
        paragraphs: [
          "Sisipkan halaman kosong, misalnya agar sebuah bab dimulai di sisi kanan saat dicetak. Anda juga bisa menyisipkan halaman dari PDF lain, atau menduplikasi halaman yang sudah ada. “Atur ulang” mengembalikan semuanya seperti semula.",
        ],
      },
      {
        title: "Di Windows",
        paragraphs: [
          "Ikuti langkah di atas di Edge, Chrome, atau Firefox. Lebarkan jendela semaksimal mungkin agar lebih banyak gambar kecil muat di tiap baris dan jarak seretnya lebih pendek.",
        ],
      },
      {
        title: "Di Mac",
        paragraphs: [
          "Pratinjau juga bisa melakukannya. Pilih Lihat > Gambar Mini dan seret halaman untuk memindahkannya. Untuk menambahkan halaman, pilih Edit > Sisipkan. Duplikat filenya dulu agar Anda bisa kembali.",
        ],
      },
      {
        title: "Di iPhone dan iPad",
        paragraphs: [
          "Ikuti langkah di atas di Safari. Putar ponsel ke posisi mendatar untuk melihat lebih banyak halaman di tiap baris.",
        ],
      },
      {
        title: "Di Android",
        paragraphs: [
          "Ikuti langkah di atas di Chrome. Untuk dokumen panjang, tablet atau komputer menampilkan lebih banyak halaman sekaligus dan lebih mudah untuk menyeret.",
        ],
      },
    ],
    faq: [
      {
        question: "Apakah nomor halaman yang tercetak akan berubah?",
        answer:
          "Tidak. Nomor yang tercetak di halaman adalah bagian dari isinya dan ikut berpindah. Susun ulang dulu, lalu tambahkan nomor baru dengan “Nomor halaman” jika perlu.",
      },
      {
        question: "Apakah ini mengubah file asli saya?",
        answer:
          "Tidak. Anda mendapat PDF baru, dan file asli tetap seperti semula. Pastikan Anda mengirim yang baru.",
      },
    ],
  },
  "/guides/rotate-pdf": {
    intro:
      "Memutar halaman di pembaca PDF sering kali hanya mengubah tampilan Anda sendiri. Agar benar bagi semua orang, putarannya harus disimpan di file.",
    steps: {
      title: "Putar PDF di browser apa pun",
      items: [
        "Buka “Putar PDF” dan pilih file.",
        "Untuk memutar semua halaman, pilih “Putar ke kiri” atau “Putar ke kanan”.",
        "Untuk memutar sebagian saja, klik dulu halaman-halaman itu, atau gunakan panah pada tiap halaman.",
        "Pilih “Simpan”, lalu buka hasil unduhan untuk memeriksanya.",
      ],
    },
    sections: [
      {
        title: "Menyamping atau terbalik?",
        paragraphs: [
          "Setiap klik memutar halaman seperempat putaran. Jika bagian atas teks ada di kiri, putar ke kanan sekali. Jika ada di kanan, putar ke kiri sekali. Untuk halaman terbalik, putar dua kali ke arah mana saja.",
        ],
      },
      {
        title: "Di Windows",
        paragraphs: [
          "Ikuti langkah di atas di Edge, Chrome, atau Firefox. Jika PDF terlihat benar di layar Anda tetapi orang lain melihatnya menyamping, mungkin Anda hanya memutar tampilan, bukan filenya.",
        ],
      },
      {
        title: "Di Mac",
        paragraphs: [
          "Pratinjau bisa memutar halaman: pilih Lihat > Gambar Mini, pilih halamannya, lalu gunakan tombol putar di bar alat dan simpan. Gunakan langkah di browser jika Anda ingin file asli tidak tersentuh.",
        ],
      },
      {
        title: "Di iPhone dan iPad",
        paragraphs: [
          "Ikuti langkah di atas di Safari. Kunci dulu orientasi layar agar halaman tidak ikut berputar bersama ponsel saat Anda memeriksanya.",
        ],
      },
      {
        title: "Di Android",
        paragraphs: [
          "Ikuti langkah di atas di Chrome. Jika putar otomatis aktif, matikan selama Anda memeriksa arah halaman.",
        ],
      },
    ],
    faq: [
      {
        question: "Bisakah saya meluruskan hasil pindaian yang sedikit miring?",
        answer:
          "Tidak. Halaman berputar per 90 derajat. Untuk halaman yang miring beberapa derajat, pindai ulang atau gunakan aplikasi pemindai yang bisa meluruskan halaman.",
      },
      {
        question: "Mengapa hanya sebagian halaman yang tercetak menyamping?",
        answer:
          "Dokumennya mungkin mencampur halaman potret dan lanskap. Printer biasanya menangani ini sendiri, jadi periksa pengaturan orientasi di jendela cetak sebelum memutar apa pun.",
      },
    ],
  },
  "/guides/delete-pdf-pages": {
    intro:
      "Pindaian kosong, lembar sampul, halaman untuk orang lain: buang semuanya sebelum mengirim file.",
    steps: {
      title: "Hapus halaman di browser apa pun",
      items: [
        "Buka “Hapus halaman PDF” dan pilih file.",
        "Klik halaman yang ingin dibuang, atau ketik nomornya, misalnya 2, 5-8.",
        "Periksa halaman yang ditandai, lalu pilih tombol hapus.",
        "Buka hasil unduhan dan lihat sekali lagi sampai selesai sebelum membagikannya.",
      ],
    },
    sections: [
      {
        title: "Membuang halaman pribadi",
        paragraphs: [
          "Penghapusan berlaku untuk satu halaman penuh. Jika satu halaman berisi hal yang boleh dibagikan sekaligus yang harus disembunyikan, gunakan “Sensor PDF” untuk membuang teks sensitifnya saja.",
          "Periksa juga bagian dokumen lainnya. Daftar isi, ringkasan, atau bookmark mungkin masih menyebut isi halaman yang Anda buang.",
        ],
      },
      {
        title: "Di Windows",
        paragraphs: [
          "Ikuti langkah di atas di Edge, Chrome, atau Firefox. Anda juga bisa mencetak hanya halaman yang diperlukan ke Microsoft Print to PDF, tetapi tautan dan bookmark akan hilang.",
        ],
      },
      {
        title: "Di Mac",
        paragraphs: [
          "Di Pratinjau, pilih Lihat > Gambar Mini, pilih sebuah halaman, lalu tekan Delete. Kerjakan pada salinan file agar halamannya bisa didapatkan kembali.",
        ],
      },
      {
        title: "Di iPhone dan iPad",
        paragraphs: [
          "Ikuti langkah di atas di Safari. Di dokumen panjang, mengetik nomor halaman lebih cepat daripada menggulir ke tiap halaman.",
        ],
      },
      {
        title: "Di Android",
        paragraphs: [
          "Ikuti langkah di atas di Chrome. Nama file baru mengandung “pages-deleted”, jadi Anda bisa membedakannya dari file asli saat melampirkannya.",
        ],
      },
    ],
    faq: [
      {
        question: "Bisakah halaman yang dihapus dikembalikan?",
        answer:
          "Tidak dari file baru. File asli tidak berubah, jadi simpanlah sampai Anda yakin tidak membutuhkannya lagi.",
      },
      {
        question: "Sebaiknya menghapus atau mengekstrak?",
        answer:
          "Hapus jika Anda ingin mempertahankan sebagian besar dokumen. Jika hanya perlu beberapa halaman dari dokumen panjang, “Ekstrak halaman PDF” lebih cepat.",
      },
    ],
  },
  "/guides/extract-pdf-pages": {
    intro:
      "Jika seseorang hanya perlu dua halaman dari laporan setebal 80 halaman, kirim dua halaman saja. Sisanya tetap di tangan Anda.",
    steps: {
      title: "Ekstrak halaman di browser apa pun",
      items: [
        "Buka “Ekstrak halaman PDF” dan pilih file.",
        "Klik halaman yang Anda mau, atau ketik nomornya, misalnya 1-3, 5.",
        "Pilih tombol ekstrak. Halaman-halaman itu diunduh bersama sebagai satu PDF.",
        "Buka file baru untuk memastikan tidak ada yang kurang.",
      ],
    },
    sections: [
      {
        title: "Rentang halaman yang bisa disalin",
        paragraphs: [
          "4 hanya mengambil halaman 4.",
          "1-3, 7 mengambil halaman 1, 2, 3, dan 7.",
          "10- mengambil semuanya dari halaman 10 sampai akhir.",
        ],
      },
      {
        title: "Di Windows",
        paragraphs: [
          "Ikuti langkah di atas di Edge, Chrome, atau Firefox. Cara umum lainnya, mencetak halaman pilihan ke Microsoft Print to PDF, juga bisa dipakai tetapi menghilangkan tautan dan bookmark.",
        ],
      },
      {
        title: "Di Mac",
        paragraphs: [
          "Di Pratinjau, pilih Lihat > Gambar Mini, lalu seret gambar mini sebuah halaman ke desktop untuk menyimpannya sebagai PDF tersendiri. Untuk halaman dari berbagai bagian dokumen panjang, langkah di browser lebih mudah.",
        ],
      },
      {
        title: "Di iPhone dan iPad",
        paragraphs: [
          "Ikuti langkah di atas di Safari, lalu bagikan PDF baru dari app File.",
        ],
      },
      {
        title: "Di Android",
        paragraphs: [
          "Ikuti langkah di atas di Chrome. Cari file dengan “extracted” pada namanya di folder unduhan.",
        ],
      },
    ],
    faq: [
      {
        question: "Bisakah saya mengubah urutan halaman yang diekstrak?",
        answer:
          "Urutannya mengikuti file asli. Untuk menyusunnya ulang, pilih “Lanjutkan di…” lalu “Atur halaman”.",
      },
      {
        question: "Apa bedanya mengekstrak dan memisahkan?",
        answer:
          "Mengekstrak menghasilkan satu PDF berisi halaman pilihan Anda. Memisahkan membagi dokumen menjadi beberapa file.",
      },
    ],
  },
  "/guides/remove-pdf-password": {
    intro:
      "Rekening koran dan slip gaji sering dikirim dalam keadaan terkunci. Jika tahu kata sandinya, Anda bisa menyimpan salinan yang terbuka tanpa kata sandi.",
    steps: {
      title: "Hapus kata sandi di browser apa pun",
      items: [
        "Buka “Buka kunci PDF” dan pilih file yang dilindungi.",
        "Masukkan kata sandi saat ini.",
        "Pilih “Buka kunci PDF”.",
        "Unduh salinannya dan pastikan bisa dibuka tanpa kata sandi.",
      ],
    },
    sections: [
      {
        title: "Anda memerlukan kata sandinya",
        paragraphs: [
          "Paperwork membuka file dengan kata sandi yang Anda masukkan, sama seperti pembaca PDF, lalu menyimpan salinan tanpa perlindungan. Paperwork tidak menebak, membobol, atau memulihkan kata sandi.",
          "Tidak punya kata sandinya? Lihat email atau surat yang menyertai file, karena bank dan perusahaan sering menjelaskan susunan kata sandinya. Jika tidak ada, minta salinan baru dari pengirim. Buka kunci hanya untuk dokumen yang memang boleh Anda buka.",
        ],
      },
      {
        title: "Sebelum menyimpan salinan yang sudah terbuka",
        paragraphs: [
          "Siapa pun yang mendapat file baru bisa membukanya. Simpan di tempat yang terlindungi, seperti disk terenkripsi atau pengelola kata sandi yang bisa menyimpan file, dan simpan juga file aslinya.",
          "Hanya ingin kata sandi yang lebih mudah diingat? Buka file di “Lindungi PDF”, masukkan kata sandi saat ini, lalu tetapkan yang baru.",
        ],
      },
      {
        title: "Di Windows",
        paragraphs: [
          "Ikuti langkah di atas di browser Anda. Nama salinannya mengandung “unlocked”, jadi mudah dibedakan dari file asli.",
        ],
      },
      {
        title: "Di Mac",
        paragraphs: [
          "Ikuti langkah di atas di browser Anda. Untuk memeriksa hasilnya, buka salinan di Pratinjau. Seharusnya kata sandi tidak diminta lagi.",
        ],
      },
      {
        title: "Di iPhone dan iPad",
        paragraphs: [
          "Jika PDF ada di email, simpan dulu ke app File. Lalu ikuti langkah di atas di Safari.",
        ],
      },
      {
        title: "Di Android",
        paragraphs: [
          "Unduh dulu PDF dari email atau aplikasi bank Anda. Lalu ikuti langkah di atas di Chrome.",
        ],
      },
    ],
    faq: [
      {
        question:
          "PDF terbuka tanpa kata sandi tetapi tidak bisa dicetak atau disalin. Apakah alat ini membantu?",
        answer:
          "File seperti itu punya batasan pengeditan yang dipasang dengan kata sandi pemilik. Coba dengan kolom kata sandi dikosongkan. Jika gagal, Anda memerlukan kata sandi pemilik.",
      },
      {
        question: "Amankah memasukkan kata sandi saya di sini?",
        answer:
          "Kata sandi digunakan di dalam browser Anda untuk membuka file. Kata sandi tidak dikirim ke Paperwork dan tidak disimpan.",
      },
      {
        question: "Apakah membuka kunci mengubah dokumen?",
        answer:
          "Halamannya tetap sama. Jika dokumen memiliki tanda tangan digital berbasis sertifikat, menyimpan salinan baru bisa membuatnya tidak sah, jadi simpan file aslinya.",
      },
    ],
  },
  "/guides/password-protect-pdf": {
    intro:
      "Kata sandi membuat PDF tetap tertutup bagi orang yang tidak memilikinya, bahkan jika email salah kirim. Seberapa ampuh perlindungannya tergantung kata sandi yang Anda pilih.",
    steps: {
      title: "Tambahkan kata sandi di browser apa pun",
      items: [
        "Buka “Lindungi PDF” dan pilih file.",
        "Masukkan kata sandi baru, lalu masukkan sekali lagi untuk konfirmasi.",
        "Pilih “Lindungi PDF” dan unduh salinan yang dilindungi.",
        "Buka salinannya untuk memastikan kata sandi diminta.",
      ],
    },
    sections: [
      {
        title: "Pilih dan bagikan kata sandi dengan baik",
        paragraphs: [
          "Gunakan kata sandi panjang, misalnya empat atau lima kata yang tidak berkaitan. Hindari tanggal lahir, nomor telepon, dan nomor identitas, karena mudah ditebak.",
          "Kirim kata sandi lewat jalur yang berbeda dari filenya. Jika PDF dikirim lewat email, sampaikan kata sandinya lewat telepon atau aplikasi obrolan. Simpan di pengelola kata sandi Anda, karena Paperwork tidak bisa memulihkan kata sandi yang terlupa.",
        ],
      },
      {
        title: "Di Windows",
        paragraphs: [
          "Ikuti langkah di atas. Jika Anda mulai dari dokumen Word, Word juga bisa mengenkripsi PDF dengan kata sandi saat menyimpannya, lewat opsi PDF.",
        ],
      },
      {
        title: "Di Mac",
        paragraphs: [
          "Di Pratinjau, pilih File > Ekspor dan klik Izin. Pilih “Perlukan Kata Sandi Untuk Membuka Dokumen”, masukkan kata sandinya, lalu pilih Terapkan dan Simpan. Langkah di browser hanya memerlukan satu kata sandi.",
        ],
      },
      {
        title: "Di iPhone dan iPad",
        paragraphs: [
          "Ikuti langkah di atas di Safari. Simpan kata sandi di pengelola kata sandi Anda sebelum meninggalkan halaman.",
        ],
      },
      {
        title: "Di Android",
        paragraphs: [
          "Ikuti langkah di atas di Chrome. Kirim salinan dengan “protected” pada namanya, bukan file asli.",
        ],
      },
    ],
    faq: [
      {
        question: "Bisakah saya mencegah orang mencetak atau menyalin?",
        answer:
          "Paperwork memasang kata sandi untuk membuka file. Tidak ada pengaturan untuk membatasi pencetakan atau penyalinan, yang memang diabaikan oleh sebagian pembaca PDF.",
      },
      {
        question: "Bagaimana cara mengganti kata sandi nanti?",
        answer:
          "Buka file yang dilindungi di “Lindungi PDF”, masukkan kata sandi saat ini, lalu tetapkan yang baru. Salinan yang sudah Anda kirim tetap memakai kata sandi lama.",
      },
    ],
  },
  "/guides/remove-pdf-metadata": {
    intro:
      "PDF bisa mengungkap lebih dari yang terlihat di halamannya, seperti siapa penulisnya, kapan dibuat, dan dengan aplikasi apa. Bersihkan sebelum memublikasikan file atau mengirimnya ke orang yang tidak Anda kenal.",
    steps: {
      title: "Hapus metadata di browser apa pun",
      items: [
        "Buka “Hapus info tersembunyi” dan pilih file.",
        "Jika PDF memiliki kata sandi, masukkan.",
        "Pilih “Hapus info tersembunyi”.",
        "Unduh salinannya dan bagikan yang itu, bukan file asli.",
      ],
    },
    sections: [
      {
        title: "Apa yang dihapus dan apa yang tetap ada",
        paragraphs: [
          "Salinannya tidak memiliki properti dokumen, metadata XMP, bookmark, tag, skrip, atau lampiran. Isi halaman, tautan, dan kolom formulir tetap ada.",
          "Apa pun yang terlihat di halaman juga tetap ada, termasuk nama di header dan footer. Gunakan “Sensor PDF” untuk menghapus teks. Periksa juga nama filenya, karena bisa mengungkap nama atau tanggal.",
        ],
      },
      {
        title: "Di Windows",
        paragraphs: [
          "Ikuti langkah di atas di browser Anda. Untuk memeriksa hasilnya, buka salinan di pembaca PDF yang menampilkan properti dokumen dan lihat apakah masih ada penulis atau judul.",
        ],
      },
      {
        title: "Di Mac",
        paragraphs: [
          "Ikuti langkah di atas di browser Anda. Untuk memeriksa hasilnya, buka salinan di Pratinjau dan pilih Alat > Tampilkan Inspektur.",
        ],
      },
      {
        title: "Di iPhone dan iPad",
        paragraphs: [
          "Ikuti langkah di atas di Safari. Bagikan salinan dengan “cleaned” pada namanya.",
        ],
      },
      {
        title: "Di Android",
        paragraphs: [
          "Ikuti langkah di atas di Chrome. Bagikan salinan dengan “cleaned” pada namanya.",
        ],
      },
    ],
    faq: [
      {
        question: "Apakah salinannya masih memiliki kata sandi?",
        answer:
          "Tidak. Meskipun file asli memilikinya, salinannya terbuka tanpa kata sandi. Tambahkan kata sandi baru di “Lindungi PDF” jika perlu.",
      },
      {
        question: "Mengapa file asli perlu disimpan?",
        answer:
          "Salinannya kehilangan bookmark dan tag, yang membantu pembaca layar mengikuti dokumen. Tanda tangan digital berbasis sertifikat juga bisa menjadi tidak sah.",
      },
    ],
  },
  "/guides/redact-pdf": {
    intro:
      "Menggambar kotak hitam di atas teks sering kali hanya menutupinya. Kata-katanya bisa saja masih ada di file dan dapat disalin siapa pun. Penyensoran yang benar menghapusnya.",
    steps: {
      title: "Sensor teks di browser apa pun",
      items: [
        "Buka “Sensor PDF” dan pilih file.",
        "Seret melintasi teks yang ingin dihapus, lalu pilih “Sensor teks yang dipilih”.",
        "Agar tidak ada yang terlewat, cari nama atau nomor, atau gunakan pencarian cepat untuk email, nomor telepon, dan nomor kartu.",
        "Aktifkan “Hapus informasi tersembunyi” untuk membersihkan properti dokumen, bookmark, dan lampiran juga.",
        "Tinjau setiap halaman, lalu pilih “Simpan PDF yang disensor”.",
      ],
    },
    sections: [
      {
        title: "Periksa hasilnya sebelum membagikan",
        steps: [
          "Buka file yang sudah disensor, bukan file asli.",
          "Tekan Ctrl+F, atau Command+F di Mac, dan cari kata-kata yang Anda hapus.",
          "Pilih teks di sekitar bilah hitam, salin, lalu tempelkan ke catatan. Kata yang dihapus seharusnya tidak muncul.",
          "Cari informasi yang sama di header, footer, gambar, dan nama file.",
        ],
      },
      {
        title: "Halaman pindaian dan gambar",
        paragraphs: [
          "“Sensor PDF” bekerja pada teks asli yang bisa dipilih. Alat ini tidak bisa menghapus kata yang menjadi bagian dari gambar, seperti hasil pindaian atau foto kartu identitas. Untuk itu, hitamkan areanya di editor gambar, ekspor sebagai gambar tanpa lapisan, lalu buat PDF baru darinya.",
        ],
      },
      {
        title: "Di Windows",
        paragraphs: [
          "Ikuti langkah di atas. Jangan gunakan pena atau stabilo di pembaca PDF untuk menyembunyikan teks. Keduanya hanya menggambar di atasnya dan kata-katanya bisa tetap ada.",
        ],
      },
      {
        title: "Di Mac",
        paragraphs: [
          "Ikuti langkah di atas di Safari atau browser lain. Persegi panjang hitam dari alat bentuk hanyalah penutup, jadi jangan mengandalkannya untuk menyembunyikan teks.",
        ],
      },
      {
        title: "Di iPhone dan iPad",
        paragraphs: [
          "Ikuti langkah di atas di Safari. Jangan menyembunyikan teks dengan pena Markah, meskipun garisnya tampak pekat. Di layar kecil, mencari lebih mudah daripada memilih teks dengan tangan.",
        ],
      },
      {
        title: "Di Android",
        paragraphs: [
          "Ikuti langkah di atas di Chrome. Untuk dokumen hukum atau medis, lakukan pemeriksaan terakhir di layar yang lebih besar, tempat detail yang terlewat lebih mudah terlihat.",
        ],
      },
    ],
    faq: [
      {
        question: "Bisakah penyensoran dibatalkan?",
        answer:
          "Tidak di file yang sudah disimpan, karena teksnya sudah tidak ada. Simpan file asli di tempat yang aman jika suatu saat diperlukan.",
      },
      {
        question: "Apakah panjang bilah hitam mengungkap sesuatu?",
        answer:
          "Panjangnya bisa memberi petunjuk seberapa panjang suatu kata. Jika itu penting, sensor juga sebagian teks di sekitarnya.",
      },
    ],
  },
  "/guides/watermark-pdf": {
    intro:
      "Watermark memberi tahu pembaca apa yang mereka lihat: draf, salinan rahasia, atau karya Anda. Watermark sebaiknya mudah terlihat tanpa mengganggu bacaan.",
    steps: {
      title: "Tambahkan watermark di browser apa pun",
      items: [
        "Buka “Watermark” dan pilih PDF.",
        "Pilih “Teks” dan ketik kata-katanya, atau “Gambar atau logo” dan pilih file.",
        "Untuk teks, pilih “Tengah” untuk satu watermark atau “Ulangi” untuk memenuhi halaman.",
        "Sesuaikan tampilannya sambil melihat pratinjau.",
        "Pilih halaman yang akan ditandai, lalu pilih “Tambahkan watermark”.",
      ],
    },
    sections: [
      {
        title: "Pengaturan yang tetap nyaman dibaca",
        paragraphs: [
          "Jaga opasitas cukup rendah agar dokumen terbaca di balik watermark, dan periksa pada halaman dengan teks terbanyak. Abu-abu cocok untuk sebagian besar dokumen. Merah lebih mencolok untuk DRAF atau BATAL.",
          "Pilih “Ulangi” jika Anda ingin watermark lebih sulit dipotong. Pilih “Tengah” untuk tampilan yang lebih bersih. Untuk logo, gunakan PNG dengan latar transparan dan letakkan di sudut.",
        ],
      },
      {
        title: "Di Windows",
        paragraphs: [
          "Ikuti langkah di atas. Jika punya dokumen Word-nya, Anda juga bisa menambahkan watermark dari tab Desain di Word sebelum menyimpannya sebagai PDF.",
        ],
      },
      {
        title: "Di Mac",
        paragraphs: [
          "Ikuti langkah di atas. Anda bisa menambahkan kotak teks ke satu halaman di Pratinjau, tetapi untuk tanda yang sama di setiap halaman, langkah di browser lebih cepat.",
        ],
      },
      {
        title: "Di iPhone dan iPad",
        paragraphs: [
          "Ikuti langkah di atas di Safari. Simpan dulu logo Anda ke app Foto atau File agar bisa dipilih saat diminta.",
        ],
      },
      {
        title: "Di Android",
        paragraphs: [
          "Ikuti langkah di atas di Chrome. Pratinjaunya kecil di ponsel, jadi buka PDF yang sudah jadi dan perbesar sebelum mengirimnya.",
        ],
      },
    ],
    faq: [
      {
        question: "Bisakah seseorang menghapus watermark?",
        answer:
          "Orang yang gigih dan punya perangkat lunak pengeditan bisa melakukannya. Watermark mencegah penyalahgunaan dan memberi label pada file, tetapi tidak melindunginya. Tambahkan kata sandi jika Anda perlu mengatur siapa yang bisa membukanya.",
      },
      {
        question: "Bisakah saya mencantumkan nama tiap penerima di salinannya?",
        answer:
          "Bisa, satu salinan setiap kali. Tambahkan watermark dengan nama pertama, unduh, lalu mulai lagi dari file asli dengan nama berikutnya.",
      },
    ],
  },
  "/guides/add-page-numbers-to-pdf": {
    intro:
      "Nomor halaman membuat PDF panjang lebih mudah dibahas dan diurutkan kembali setelah dicetak. Tambahkan paling akhir, saat urutan halaman sudah pasti.",
    steps: {
      title: "Beri nomor halaman di browser apa pun",
      items: [
        "Buka “Nomor halaman” dan pilih PDF.",
        "Pilih posisi, misalnya “Tengah bawah”.",
        "Atur formatnya. {n} adalah nomor halaman dan {total} adalah nomor terakhir.",
        "Atur nomor pertama dan rentang halaman yang diberi nomor.",
        "Pilih “Tambahkan nomor halaman” dan periksa halaman pertama dan terakhir.",
      ],
    },
    sections: [
      {
        title: "Format yang bisa disalin",
        paragraphs: [
          "{n} menghasilkan 1, 2, 3.",
          "Halaman {n} dari {total} menghasilkan Halaman 1 dari 10.",
          "Lampiran A-{n} menghasilkan Lampiran A-1.",
        ],
      },
      {
        title: "Lewati halaman sampul",
        paragraphs: [
          "Masukkan 2- sebagai rentang halaman dan mulai dari 1. Sampul tetap bersih, dan halaman kedua menjadi halaman 1. Jika ada sampul dan daftar isi, gunakan 3-.",
        ],
      },
      {
        title: "Di Windows",
        paragraphs: [
          "Ikuti langkah di atas. Jika punya dokumen Word-nya, tambahkan nomor di sana dengan Sisipkan > Nomor Halaman lalu simpan lagi sebagai PDF, agar sesuai dengan gaya dokumen.",
        ],
      },
      {
        title: "Di Mac",
        paragraphs: [
          "Ikuti langkah di atas di Safari atau browser lain. Jika dokumennya berasal dari Pages atau Word, Anda juga bisa menambahkan nomor di sana lalu mengekspornya lagi.",
        ],
      },
      {
        title: "Di iPhone dan iPad",
        paragraphs: [
          "Ikuti langkah di atas di Safari. Kurung kurawal pada {n} ada di halaman simbol papan ketik: ketuk 123, lalu #+=. Atau gunakan saja format yang sudah terisi.",
        ],
      },
      {
        title: "Di Android",
        paragraphs: [
          "Ikuti langkah di atas di Chrome. Jika nomor menimpa teks, pindahkan ke posisi lain atau perkecil ukuran font.",
        ],
      },
    ],
    faq: [
      {
        question:
          "Bagaimana cara memberi nomor beberapa PDF sebagai satu rangkaian?",
        answer:
          "Gabungkan dulu, lalu beri nomor pada file gabungannya. Jika ingin tetap terpisah, mulai setiap file dengan nomor setelah halaman terakhir file sebelumnya.",
      },
      {
        question:
          "Bisakah saya menghapus nomor halaman yang sudah ditambahkan?",
        answer:
          "Tidak dari salinan yang tersimpan. Anda harus kembali ke versi tanpa nomor, jadi simpan file aslinya.",
      },
    ],
  },
  "/guides/pdf-to-jpg-or-png": {
    intro:
      "Gambar halaman berguna untuk slide, aplikasi obrolan, dan situs yang tidak menerima PDF. Pilih format berdasarkan isi halamannya.",
    steps: {
      title: "Konversi PDF ke gambar di browser apa pun",
      items: [
        "Buka “PDF ke gambar” dan pilih file.",
        "Pilih PNG untuk teks dan grafik, atau JPG untuk foto.",
        "Pilih 72, 150, atau 300 dpi.",
        "Masukkan halaman yang Anda perlukan, atau kosongkan untuk semua halaman.",
        "Pilih “Konversi ke gambar”. Beberapa halaman diunduh sebagai file ZIP.",
      ],
    },
    sections: [
      {
        title: "Pengaturan mana yang dipakai",
        paragraphs: [
          "Untuk slide atau dokumen: PNG pada 150 dpi. Untuk dicetak: PNG atau JPG pada 300 dpi. Untuk obrolan atau pratinjau kecil: JPG pada 72 atau 150 dpi.",
        ],
      },
      {
        title: "Di Windows",
        paragraphs: [
          "Ikuti langkah di atas. Untuk satu halaman dengan kualitas layar, Anda juga bisa mengambil tangkapan layar dengan Windows+Shift+S, tetapi hasilnya kurang tajam saat diperbesar atau dicetak.",
        ],
      },
      {
        title: "Di Mac",
        paragraphs: [
          "Pratinjau bisa mengekspor sebagai gambar: pilih File > Ekspor, lalu pilih jenisnya dari menu Format. Gunakan langkah di browser jika Anda ingin banyak halaman sekaligus sebagai file terpisah.",
        ],
      },
      {
        title: "Di iPhone dan iPad",
        paragraphs: [
          "Ikuti langkah di atas di Safari. Konversi satu halaman langsung menghasilkan gambar, yang bisa dibagikan dari app File. Beberapa halaman dikemas sebagai ZIP, jadi ketuk untuk mengekstraknya.",
        ],
      },
      {
        title: "Di Android",
        paragraphs: [
          "Ikuti langkah di atas di Chrome. Jika halaman memperingatkan soal memori, konversi lebih sedikit halaman sekaligus atau pilih resolusi yang lebih rendah.",
        ],
      },
    ],
    faq: [
      {
        question: "Mengapa teksnya buram?",
        answer:
          "Resolusinya terlalu rendah untuk ukuran tampilannya. Konversi ulang pada 300 dpi daripada memperbesar gambarnya.",
      },
      {
        question: "Bisakah gambarnya dijadikan PDF lagi?",
        answer:
          "Bisa, dengan “Gambar ke PDF”, tetapi teksnya menjadi bagian dari gambar dan tidak bisa dipilih lagi. Simpan PDF aslinya.",
      },
    ],
  },
  "/guides/images-to-pdf": {
    intro:
      "Satu PDF lebih mudah dikirim, dicetak, dan diarsipkan daripada selusin foto terpisah. Berikut cara membuatnya dengan urutan halaman yang benar.",
    steps: {
      title: "Buat PDF dari foto di browser apa pun",
      items: [
        "Buka “Gambar ke PDF” dan pilih foto Anda.",
        "Seret foto ke urutan yang benar. Setiap foto menjadi satu halaman.",
        "Pilih A4 atau Letter untuk dicetak, atau “Sama dengan gambar” untuk dilihat di layar.",
        "Pilih margin, lalu pilih “Buat PDF”.",
      ],
    },
    sections: [
      {
        title: "Siapkan foto Anda",
        paragraphs: [
          "Potong dan putar foto di aplikasi galeri terlebih dahulu. Hanya butuh beberapa detik per foto, dan tumpukan foto biasa jadi terlihat seperti hasil pindaian.",
          "Jika PDF yang sudah jadi terlalu besar untuk dikirim, pilih “Lanjutkan di…” lalu “Kompres PDF”.",
        ],
      },
      {
        title: "Di Windows",
        paragraphs: [
          "Ikuti langkah di atas. Anda juga bisa memilih gambar di File Explorer, mencetaknya, dan memilih Microsoft Print to PDF sebagai printer, tetapi kendali atas urutan dan tata letak halaman lebih terbatas.",
        ],
      },
      {
        title: "Di Mac",
        paragraphs: [
          "Pratinjau bisa mengonversi gambar: pilih File > Ekspor, lalu PDF dari menu Format. Untuk menyatukan banyak foto dengan satu ukuran halaman, gunakan langkah di browser.",
        ],
      },
      {
        title: "Di iPhone dan iPad",
        paragraphs: [
          "Ikuti langkah di atas di Safari, yang bisa membuka foto HEIC dari iPhone. Jika Anda memotret kertas, pemindai dokumen di app Catatan akan meluruskan halamannya untuk Anda.",
        ],
      },
      {
        title: "Di Android",
        paragraphs: [
          "Ikuti langkah di atas di Chrome dan pilih foto dari galeri. Jika ponsel Anda menyimpan foto sebagai HEIC, ubah kameranya ke JPG, atau konversi fotonya dulu.",
        ],
      },
    ],
    faq: [
      {
        question: "Mengapa foto HEIC saya tidak bisa dibuka?",
        answer:
          "Sebagian besar browser selain Safari tidak bisa membaca HEIC. Buka “Gambar ke PDF” di Safari, atau simpan dulu fotonya sebagai JPG.",
      },
      {
        question: "Bisakah saya menambahkan foto lagi nanti?",
        answer:
          "Bisa. Buat PDF kedua dari foto baru, lalu satukan keduanya dengan “Gabungkan PDF”.",
      },
    ],
  },
}
