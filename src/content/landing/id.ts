import type { ArticleBody } from "../articles.ts"

export const LANDING: Record<string, ArticleBody> = {
  "/compress-pdf-to-100kb": {
    intro:
      "Situs lowongan kerja, formulir visa, dan situs pendaftaran ujian sering membatasi unggahan hingga 100 KB. Kompres PDF Anda di sini, di perangkat Anda sendiri, dan periksa ukuran barunya sebelum mengunduh.",
    steps: {
      title: "Cara memperkecil PDF hingga di bawah 100 KB",
      items: [
        "Pilih PDF Anda. Ukurannya saat ini muncul di samping nama file.",
        "Mulailah dengan “Disarankan”. Jika PDF sebagian besar berisi teks, itu mungkin sudah cukup.",
        "Masih di atas 100 KB? Pilih “Kustom”, atur sisi gambar terpanjang ke sekitar 800 px dan kualitas ke sekitar 40%, lalu kompres lagi.",
        "Jika ukurannya hampir tidak berubah, pilih “Kuat”, yang mengubah setiap halaman menjadi gambar.",
        "Bandingkan “Sebelum” dan “Sesudah”, lalu unduh saat hasilnya di bawah 100 KB.",
      ],
    },
    sections: [
      {
        title: "Apakah 100 KB realistis untuk file Anda?",
        paragraphs: [
          "Batas ini berlaku untuk seluruh file, jadi jumlah halaman paling menentukan. Satu halaman bisa memakai seluruh 100 KB, tetapi sepuluh halaman hanya mendapat 10 KB per halaman, sangat sedikit untuk hasil pindaian.",
          "Beberapa halaman teks biasa umumnya muat. Pindaian satu halaman sering muat dengan “Kustom”. Dokumen pindaian yang panjang tidak akan muat jika harus tetap terbaca. Paperwork tidak bisa menargetkan ukuran yang persis, jadi coba satu setelan, lihat hasilnya, lalu sesuaikan.",
        ],
      },
      {
        title: "Masih terlalu besar?",
        paragraphs: [
          "Kirim lebih sedikit halaman. Gunakan “Ekstrak halaman PDF” untuk menyimpan hanya halaman yang diminta formulir.",
          "Pindai ulang dengan setelan lebih rendah. Hitam putih atau skala abu-abu pada 150 dpi menghasilkan file yang jauh lebih kecil daripada warna pada 300 dpi.",
          "Jika Anda punya dokumen aslinya, ekspor lagi ke PDF alih-alih memindai hasil cetak. Teks asli memakan ruang jauh lebih sedikit daripada gambar teks.",
        ],
      },
    ],
    faq: [
      {
        question: "Bisakah PDF dikompres tepat menjadi 100 KB?",
        answer:
          "Tidak bisa tepat ke satu angka. Formulir unggahan hanya mensyaratkan file tidak melebihi batas, jadi cukup usahakan di bawah 100 KB. Paperwork menampilkan ukurannya sebelum Anda mengunduh.",
      },
      {
        question: "Apakah dokumen saya masih bisa dibaca?",
        answer:
          "Buka hasilnya dan perbesar teks terkecil sebelum mengirimnya. Jika buram, naikkan ukuran gambar di “Kustom” atau kirim lebih sedikit halaman.",
      },
      {
        question: "Apakah aman mengompres KTP atau sertifikat di sini?",
        answer:
          "File Anda diproses di browser dan tidak diunggah ke Paperwork. File baru meninggalkan perangkat saat Anda mengirimnya ke situs yang memintanya.",
      },
    ],
  },
  "/compress-pdf-to-1mb": {
    intro:
      "Batas 1 MB umum ditemui di formulir pendaftaran dan portal perusahaan. Sebagian besar laporan dan pindaian pendek bisa mencapainya tanpa menjadi sulit dibaca.",
    steps: {
      title: "Cara memperkecil PDF hingga di bawah 1 MB",
      items: [
        "Pilih PDF yang ingin Anda perkecil.",
        "Biarkan “Disarankan” terpilih, lalu pilih “Kompres”. Foto diperkecil, dan teks tetap bisa dipilih.",
        "Periksa ukuran di bawah “Sesudah”. Jika masih di atas 1 MB, pilih “Kustom” dan turunkan sisi gambar terpanjang ke sekitar 1.000 px.",
        "Gunakan “Kuat” sebagai langkah terakhir, jika Anda tidak perlu memilih atau mencari teks.",
        "Unduh PDF yang sudah lebih kecil.",
      ],
    },
    sections: [
      {
        title: "Apa yang membuat PDF lebih besar dari 1 MB",
        paragraphs: [
          "Hampir selalu karena gambar. Satu foto ponsel bisa berukuran beberapa megabyte, sedangkan satu halaman teks biasanya hanya puluhan kilobyte. Font yang disematkan menambah sedikit lagi.",
          "Itulah sebabnya laporan teks 40 halaman bisa saja sudah di bawah 1 MB sementara pindaian 3 halaman lebih dari 10 MB, dan mengapa pindaianlah yang bisa banyak mengecil.",
        ],
      },
      {
        title: "Pertahankan teks agar bisa dipilih",
        paragraphs: [
          "“Ringan”, “Disarankan”, dan “Kustom” hanya mengubah gambar dan data yang tidak terpakai, jadi Anda tetap bisa memilih, mencari, dan menyalin teks. “Kuat” mengganti setiap halaman dengan gambar. Hindari untuk CV, karena sistem yang membacanya memerlukan teks asli.",
          "“Disarankan” dan “Kustom” bekerja pada foto yang disimpan sebagai JPEG. Jika pindaian disimpan dalam format lain, perubahannya mungkin kecil, dan “Kuat” adalah pilihan yang berhasil.",
        ],
      },
    ],
    faq: [
      {
        question: "Berapa halaman yang muat dalam 1 MB?",
        answer:
          "Tergantung isinya. Puluhan halaman teks bisa muat, sedangkan halaman pindaian bisa memakan 100 hingga 300 KB per halaman, jadi perkirakan antara tiga dan sepuluh halaman.",
      },
      {
        question: "Mengapa PDF saya tidak mengecil?",
        answer:
          "Mungkin PDF sudah dioptimalkan, atau ukurannya berasal dari font dan grafis, bukan foto. Coba “Kuat”, atau pisahkan dokumen menjadi beberapa bagian.",
      },
      {
        question: "Apakah kompresi menambahkan tanda air?",
        answer:
          "Tidak. Paperwork tidak menambahkan tanda air atau merek ke file Anda.",
      },
    ],
  },
  "/compress-pdf-for-email": {
    intro:
      "Saat email ditolak karena lampirannya terlalu besar, biasanya PDF berisi foto atau pindaian dengan resolusi jauh lebih tinggi daripada yang dibutuhkan untuk dilihat di layar.",
    steps: {
      title: "Cara memperkecil PDF agar bisa dikirim lewat email",
      items: [
        "Pilih PDF yang terlalu besar untuk dikirim.",
        "Biarkan “Disarankan” terpilih, lalu pilih “Kompres”.",
        "Bandingkan ukuran sebelum dan sesudah. Usahakan jauh di bawah batas, bukan hanya sedikit di bawahnya.",
        "Unduh PDF yang lebih kecil, lalu lampirkan ke email Anda.",
      ],
    },
    sections: [
      {
        title: "Ukuran berapa yang sebaiknya dituju?",
        paragraphs: [
          "Banyak layanan email menerima lampiran sekitar 20 hingga 25 MB, tetapi server email perusahaan sering lebih ketat, dan batas penerima sama pentingnya dengan batas Anda.",
          "Lampiran juga membesar sekitar sepertiga saat dikodekan untuk email, jadi PDF 18 MB memakan sekitar 24 MB. Di bawah 10 MB adalah target yang aman, dan di bawah 5 MB lebih nyaman bagi orang yang membaca di ponsel.",
        ],
      },
      {
        title: "Jika masih terlalu besar",
        paragraphs: [
          "Gunakan “Pisahkan PDF” untuk mengirim dokumen dalam dua atau tiga email, atau hanya halaman yang penting.",
          "Anda juga bisa membagikan tautan dari penyimpanan cloud. Untuk dokumen rahasia, tambahkan kata sandi di “Lindungi PDF” terlebih dahulu, lalu kirim kata sandinya secara terpisah.",
        ],
      },
    ],
    faq: [
      {
        question: "Apakah hasil cetak PDF masih bagus?",
        answer:
          "“Disarankan” mempertahankan gambar hingga 1.600 piksel pada sisi terpanjang, cukup baik untuk pencetakan kantor. Untuk brosur atau foto besar, kirim file asli lewat tautan.",
      },
      {
        question: "Bisakah saya menjadikan PDF file ZIP saja?",
        answer:
          "Jarang membantu. Isi PDF biasanya sudah dikompresi, jadi ukuran file ZIP hampir sama.",
      },
      {
        question: "Bisakah saya melakukannya di ponsel?",
        answer:
          "Bisa. Buka halaman ini di browser ponsel, pilih PDF dari file Anda, kompres, lalu lampirkan salinan yang diunduh.",
      },
    ],
  },
  "/merge-pdf-without-uploading": {
    intro:
      "Banyak penggabung PDF online menyalin file Anda ke server terlebih dahulu. Alat ini berjalan di dalam browser, jadi dokumen Anda tetap di tempatnya.",
    steps: {
      title: "Cara menggabungkan PDF di perangkat Anda sendiri",
      items: [
        "Pilih dua PDF atau lebih, atau letakkan di halaman ini.",
        "Seret file ke urutan yang Anda inginkan.",
        "Untuk memakai sebagian file saja, masukkan halamannya, misalnya 1-3, 5.",
        "Pilih “Gabungkan PDF”. File gabungan langsung diunduh.",
      ],
    },
    sections: [
      {
        title:
          "Bagaimana situs web bisa menggabungkan file tanpa mengunggahnya?",
        paragraphs: [
          "Saat Anda membuka halaman ini, browser mengunduh kode untuk menggabungkan PDF. Saat Anda memilih file, kode itu membacanya dari disk ke memori browser, membuat PDF baru di sana, lalu menyimpannya kembali ke perangkat Anda.",
          "Kebijakan keamanan Paperwork juga memberi tahu browser alamat mana saja yang boleh dihubungi kode halaman ini: Paperwork sendiri, dan penghitung kunjungan tanpa cookie dari Cloudflare. Dokumen Anda tidak dikirim ke keduanya.",
        ],
      },
      {
        title: "Periksa sendiri",
        steps: [
          "Buka halaman ini dan tunggu sampai selesai dimuat.",
          "Matikan Wi-Fi, atau aktifkan mode pesawat.",
          "Gabungkan dua PDF. Alat tetap berfungsi, karena tidak ada server yang terlibat.",
        ],
      },
      {
        title: "Kapan ini penting",
        paragraphs: [
          "Kontrak, slip gaji, rekam medis, rekening koran, dan file klien mungkin tunduk pada aturan kerahasiaan yang tidak mengizinkan pengiriman ke layanan luar. Mengerjakannya di perangkat sendiri menghindari masalah itu. Jika tempat kerja Anda punya kebijakan, periksa terlebih dahulu.",
        ],
      },
    ],
    faq: [
      {
        question: "Apakah ada batas jumlah PDF yang bisa digabungkan?",
        answer:
          "Paperwork tidak menetapkannya. Batas praktisnya adalah memori perangkat Anda, jadi ponsel akan lebih cepat kewalahan dengan file yang sangat besar daripada komputer.",
      },
      {
        question: "Apakah Paperwork melihat nama file saya?",
        answer:
          "Tidak. Paperwork menghitung bahwa sebuah penggabungan terjadi, beserta bahasa dan negaranya, tetapi tidak pernah nama atau isi file. Halaman “Privasi” mencantumkan semua yang dihitung.",
      },
      {
        question: "Bisakah saya melihat kode sumbernya?",
        answer:
          "Bisa. Kode Paperwork terbuka di GitHub, dengan tautan di bagian bawah setiap halaman.",
      },
    ],
  },
  "/sign-pdf-free-no-account": {
    intro:
      "Seseorang mengirimi Anda formulir untuk ditandatangani dan dikembalikan. Untuk itu, Anda seharusnya tidak perlu akun, masa uji coba, atau printer.",
    steps: {
      title: "Cara menandatangani PDF tanpa akun",
      items: [
        "Pilih PDF yang perlu Anda tandatangani.",
        "Gambar tanda tangan, ketik nama Anda, atau unggah gambar tanda tangan.",
        "Pilih “Letakkan di halaman”, lalu seret tanda tangan ke posisinya dan ubah ukurannya.",
        "Buka halaman lain yang memerlukan tanda tangan atau paraf, lalu letakkan lagi.",
        "Pilih “Simpan” untuk mengunduh PDF yang sudah ditandatangani, lalu kirim kembali.",
      ],
    },
    sections: [
      {
        title: "Arti “gratis” di sini",
        paragraphs: [
          "Tidak ada batas jumlah tanda tangan, tanda air, atau langkah terakhir yang meminta alamat email atau kartu. Paperwork tidak punya akun dan tidak punya paket berbayar.",
          "Dokumen dan tanda tangan tetap di perangkat Anda. Tanda tangan yang Anda simpan untuk lain kali disimpan di browser, dan bisa dihapus di halaman “Privasi”.",
        ],
      },
      {
        title: "Saat Anda memerlukan yang lain",
        paragraphs: [
          "Paperwork meletakkan tanda tangan yang terlihat di halaman. Alat ini tidak memverifikasi siapa yang menandatangani, mencatat jejak audit, atau mengumpulkan tanda tangan dari orang lain.",
          "Itu cukup untuk banyak formulir sehari-hari, tetapi aturan berbeda menurut negara dan jenis dokumen. Jika pihak lain meminta tanda tangan digital atau yang berbasis sertifikat, gunakan layanan tanda tangan yang menyediakannya.",
        ],
      },
    ],
    faq: [
      {
        question: "Bisakah saya juga mengisi tanggal dan nama?",
        answer:
          "Bisa. Setelah menandatangani, pilih “Lanjutkan di…” lalu “Anotasi” untuk mengetik teks di mana saja pada halaman. Urutannya juga bisa dibalik.",
      },
      {
        question:
          "Bagaimana agar tanda tangan yang digambar terlihat lebih bagus?",
        answer:
          "Gambar di ponsel atau tablet dengan jari atau stylus, bukan mouse. Atau tanda tangani di kertas putih, foto, hapus latar belakangnya, lalu unggah sebagai PNG.",
      },
      {
        question:
          "Bisakah orang lain memindahkan tanda tangan saya setelah disimpan?",
        answer:
          "Tanda tangan menjadi bagian dari halaman, bukan anotasi yang terpisah. Namun, seperti tanda tangan lain yang terlihat, orang yang punya perangkat lunak pengedit PDF tetap bisa mengubah file.",
      },
    ],
  },
  "/jpg-to-pdf": {
    intro:
      "Ubah struk, tugas sekolah, foto KTP, atau setumpuk pindaian menjadi satu PDF rapi yang bisa dibuka dan dicetak siapa saja.",
    steps: {
      title: "Cara mengubah JPG ke PDF",
      items: [
        "Pilih satu atau beberapa gambar JPG, atau letakkan di halaman ini.",
        "Seret untuk mengurutkan. Setiap gambar menjadi satu halaman.",
        "Pilih ukuran halaman: A4, Letter, atau sama dengan setiap gambar.",
        "Atur margin, lalu pilih “Buat PDF” untuk mengunduhnya.",
      ],
    },
    sections: [
      {
        title: "Ukuran halaman mana yang dipilih",
        paragraphs: [
          "Pilih A4 atau Letter untuk apa pun yang akan dicetak atau diarsipkan bersama dokumen lain. Foto lanskap mendapat halaman lanskap, jadi tidak ada yang terpotong.",
          "Pilih “Sama dengan gambar” untuk tangkapan layar, karya seni, atau foto yang hanya akan dilihat di layar. Tanpa margin, gambar memenuhi halaman.",
        ],
      },
      {
        title: "Dapatkan hasil lebih rapi dari foto ponsel",
        paragraphs: [
          "Foto dokumen tepat dari atas, dalam cahaya merata, dengan kertas memenuhi bingkai. Pangkas setiap foto di aplikasi galeri sebelum mengubahnya.",
          "Foto dari ponsel modern menghasilkan PDF berukuran besar. Setelah PDF siap, pilih “Lanjutkan di…” lalu “Kompres PDF” untuk memperkecilnya.",
        ],
      },
    ],
    faq: [
      {
        question: "Apakah bisa dengan PNG, WebP, atau HEIC?",
        answer:
          "PNG dan WebP berfungsi di semua browser modern, dan bisa dicampur dengan JPG. Foto HEIC dari iPhone terbuka di Safari. Di browser lain, ubah dulu ke JPG.",
      },
      {
        question: "Berapa banyak gambar yang bisa digabungkan?",
        answer:
          "Paperwork tidak menetapkan batas. Jika perangkat melambat karena banyak foto besar, buat dua PDF lalu satukan dengan “Gabungkan PDF”.",
      },
      {
        question: "Bisakah saya menambahkan gambar ke PDF yang sudah ada?",
        answer:
          "Bisa. Ubah gambar di sini, lalu gunakan “Gabungkan PDF” untuk menambahkannya sebelum atau sesudah dokumen, atau “Atur halaman” untuk menyisipkannya di tengah.",
      },
    ],
  },
  "/pdf-to-png": {
    intro:
      "PNG menjaga teks, diagram, dan gambar garis tetap tajam, sehingga cocok untuk presentasi, situs web, dan dokumentasi.",
    steps: {
      title: "Cara mengubah PDF ke PNG",
      items: [
        "Pilih PDF yang ingin Anda ubah.",
        "Biarkan PNG terpilih dan pilih resolusi: 72, 150, atau 300 dpi.",
        "Masukkan halaman yang Anda perlukan, misalnya 1-3, 5, atau kosongkan untuk semua halaman.",
        "Pilih “Konversi ke gambar”. Satu halaman diunduh sebagai PNG, beberapa halaman sebagai file ZIP.",
      ],
    },
    sections: [
      {
        title: "Pilih resolusi",
        paragraphs: [
          "Satu halaman A4 berukuran sekitar 595 × 842 piksel pada 72 dpi, 1.240 × 1.754 pada 150 dpi, dan 2.480 × 3.508 pada 300 dpi. Paperwork menampilkan ukuran untuk dokumen Anda sebelum diubah.",
          "Gunakan 150 dpi untuk presentasi dan dokumen, dan 300 dpi untuk cetak atau memangkas satu detail. 72 dpi cukup untuk pratinjau kecil.",
        ],
      },
      {
        title: "PNG atau JPG?",
        paragraphs: [
          "PNG tidak mengurangi kualitas, jadi tepi dan teks kecil tetap bersih, tetapi halaman penuh foto menghasilkan file besar. JPG jauh lebih kecil untuk foto dan sedikit melembutkan tepi yang tajam. Anda bisa beralih ke JPG di atas dan mengatur kualitasnya.",
        ],
      },
    ],
    faq: [
      {
        question: "Apakah PNG akan berlatar belakang transparan?",
        answer:
          "Tidak. Halaman digambar di atas warna putih, seperti tampilannya di pembaca PDF.",
      },
      {
        question: "Bisakah saya mengambil satu gambar saja dari PDF?",
        answer:
          "Alat ini mengubah seluruh halaman. Ekspor halaman pada 300 dpi, lalu pangkas gambarnya di editor gambar mana pun.",
      },
      {
        question: "Apakah PDF saya diunggah untuk diubah?",
        answer:
          "Tidak. Browser Anda menggambar halaman dan menyimpan gambarnya di perangkat Anda.",
      },
    ],
  },
  "/private-pdf-editor": {
    intro:
      "Tandai PDF tanpa memberikan salinannya kepada siapa pun. Tambahkan teks, sorotan, gambar, bentuk, dan komentar di atas, lalu simpan hasilnya ke perangkat Anda.",
    steps: {
      title: "Cara mengedit PDF secara privat",
      items: [
        "Pilih PDF. File terbuka di browser dan tidak diunggah.",
        "Pilih alat, seperti “Teks”, “Sorot”, “Gambar”, atau “Catatan tempel”, lalu tambahkan ke halaman.",
        "Pilih apa pun yang sudah ditambahkan untuk memindahkan, mengubah ukuran, atau mengubah gayanya.",
        "Pilih “Simpan” untuk mengunduh PDF yang sudah diedit. File asli Anda tidak berubah.",
      ],
    },
    sections: [
      {
        title: "Yang bisa dan tidak bisa diedit",
        paragraphs: [
          "Anda bisa menambahkan ke halaman: teks dalam banyak aksara, sorotan, coretan, bentuk, gambar, tanda tangan, dan komentar. Dengan alat lainnya, Anda bisa mengurutkan ulang atau menghapus halaman, menambahkan nomor halaman, dan menyensor teks secara permanen.",
          "Anda tidak bisa menulis ulang kalimat yang sudah ada di PDF. Untuk memperbaiki salah ketik pada teks asli, ubah dokumen sumber lalu ekspor lagi, atau gunakan editor PDF lengkap yang terpasang di komputer.",
        ],
      },
      {
        title: "Arti “privat” di sini",
        paragraphs: [
          "PDF Anda dibuka, diedit, dan disimpan oleh kode yang berjalan di browser. Tidak ada akun dan tidak ada penyimpanan cloud. Paperwork menghitung penggunaan dasar, misalnya sebuah alat dibuka, tanpa cookie, nama file, atau isi file.",
          "Agar pekerjaan Anda tidak hilang, anotasi yang belum disimpan tetap ada di browser selama 7 hari. Di komputer bersama, gunakan jendela privat, atau hapus di halaman “Privasi” setelah selesai.",
        ],
      },
      {
        title: "Uji dengan internet dimatikan",
        paragraphs: [
          "Muat halaman ini, putuskan koneksi, lalu buka dan edit PDF. Editor yang bergantung pada server akan berhenti bekerja. Yang ini tidak.",
        ],
      },
    ],
    faq: [
      {
        question:
          "Bisakah saya menyembunyikan teks dengan menggambar kotak hitam di atasnya?",
        answer:
          "Tidak. Kotak hanya menutupi teks, yang masih bisa disalin dari bawahnya. Gunakan “Sensor PDF”, yang menghapus teks dari file.",
      },
      {
        question:
          "Apakah PDF yang diedit berisi informasi tersembunyi tentang saya?",
        answer:
          "PDF bisa membawa properti seperti nama penulis. Untuk membagikan salinan yang bersih, gunakan “Hapus info tersembunyi”.",
      },
      {
        question: "Apakah saya perlu memasang sesuatu?",
        answer:
          "Tidak. Alat ini berjalan di browser modern di komputer, tablet, atau ponsel. Anda bisa memasangnya sebagai aplikasi jika ingin membukanya di jendela sendiri.",
      },
    ],
  },
  "/offline-pdf-tools": {
    intro:
      "Di pesawat, di kereta, dengan Wi-Fi hotel, atau di kantor dengan jaringan terbatas: Paperwork tetap bekerja tanpa koneksi, karena perangkat Anda yang mengerjakannya.",
    steps: {
      title: "Cara menyiapkan Paperwork untuk penggunaan offline",
      items: [
        "Buka paperwork.tools di browser saat Anda online.",
        "Biarkan terbuka sekitar satu menit agar alat dan font selesai diunduh.",
        "Pasang jika Anda ingin ikon aplikasi. Langkah ini opsional.",
        "Aktifkan mode pesawat dan coba satu alat, agar Anda tahu semuanya siap sebelum bepergian.",
      ],
    },
    sections: [
      {
        title: "Pasang sebagai aplikasi",
        paragraphs: [
          "Windows, Linux, dan ChromeOS: di Chrome atau Edge, gunakan ikon instal di bilah alamat atau opsi instal di menu browser.",
          "Mac: di Safari, pilih File > Tambahkan ke Dock. Chrome dan Edge juga menawarkan pemasangan.",
          "iPhone dan iPad: di Safari, ketuk “Bagikan”, lalu “Tambah ke Layar Utama”.",
          "Android: di Chrome, buka menu dan pilih opsi instal atau tambahkan ke layar utama.",
        ],
      },
      {
        title: "Yang bisa dipakai offline",
        paragraphs: [
          "Semua alat PDF: gabungkan, pisahkan, kompres, tanda tangan, anotasi, atur halaman, putar, lindungi, buka kunci, sensor, tanda air, nomor halaman, serta konversi ke dan dari gambar.",
          "Ada satu pengecualian yang perlu disiapkan. Font untuk menambahkan teks Mandarin, Jepang, dan Korea berukuran besar, jadi baru diunduh saat pertama kali dipakai. Gunakan masing-masing sekali saat Anda online. Formulir masukan juga memerlukan koneksi.",
        ],
      },
      {
        title: "Mengapa unduhannya tidak besar",
        paragraphs: [
          "Paperwork adalah aplikasi web yang disimpan browser di perangkat Anda. Tidak ada penginstal yang harus dijalankan dan biasanya tidak perlu meminta hak administrator. Aplikasi memperbarui diri saat Anda online berikutnya.",
        ],
      },
    ],
    faq: [
      {
        question: "Apakah akan tetap tersedia secara offline?",
        answer:
          "Ya, sampai Anda menghapus data situs ini di browser. Browser juga bisa menghapus data situs yang sudah lama tidak dipakai, jadi buka sekali sebelum bepergian.",
      },
      {
        question: "Apakah bisa offline di jendela privat?",
        answer:
          "Hanya selama jendela itu tetap terbuka. Jendela privat menghapus data tersimpan saat ditutup, jadi gunakan jendela biasa atau pasang aplikasinya.",
      },
      {
        question: "Apakah versi offline dibatasi?",
        answer: "Tidak. Aplikasinya sama, alatnya sama, dan gratis.",
      },
    ],
  },
}
