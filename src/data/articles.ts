export interface ArticlePhoto {
  src: string;
  alt: string;
  caption: string;
  credit?: string;
  width: number;
  height: number;
}

export interface Article {
  slug: string;
  title: string;
  published: string;
  publishedLabel: string;
  year: number;
  author: string;
  rubric:
    | "Kabar Heritage"
    | "Sejarah Kota"
    | "Tokoh"
    | "Pabrik Gula"
    | "Sejarah Pembangunan"
    | "Sejarah Tionghoa";
  labels: string[];
  readingMinutes: number;
  commentsCount: number;
  originalUrl: string;
  heroImage: ArticlePhoto;
  excerpt: string;
  body: string[];
  gallery?: ArticlePhoto[];
  thenAndNow?: {
    before: ArticlePhoto;
    after: ArticlePhoto;
    note: string;
  };
  citations?: string[];
  notes?: string[];
  isFullArchive?: boolean;
}

export const RUBRIC_OPTIONS = [
  "Semua",
  "Kabar Heritage",
  "Sejarah Kota",
  "Tokoh",
  "Pabrik Gula",
  "Sejarah Pembangunan",
  "Sejarah Tionghoa",
] as const;

export const ARTICLES: Article[] = [
  {
    slug: "nopia-dan-mini-nopia-jejak-akulturasi-budaya",
    title: "Nopia dan Mini Nopia, Jejak Akulturasi Budaya dan Diplomasi Lidah",
    published: "2025-12-22",
    publishedLabel: "22 Desember 2025",
    year: 2025,
    author: "Hilmy Nugraha",
    rubric: "Kabar Heritage",
    labels: ["Kabar Heritage", "Kuliner Banyumasan", "Sejarah Tionghoa"],
    readingMinutes: 6,
    commentsCount: 1,
    originalUrl:
      "https://www.banjoemas.com/2025/12/nopia-dan-mini-nopia-jejak-akulturasi.html",
    isFullArchive: true,
    heroImage: {
      src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj8S10FByE0ZVZ6JPupQRGnJHWAo2YYXY6UUytyd3ULWQSlxjNpjxr6HlKz-lepzEsbtHkQpQ2Bj0NDQteX4EqLhI4_Ocoq8hXHYLn5j5D0Q49c6xBdj4LiEDPq88lreryCP1c-CJ3SlskklmJHq_EQSPAcIwA1EAYdMo2ycjp97hGA3e7ia3FUPkZdQJk/s2000/nopia%201.jpg",
      alt: "Pengunjung dan akademisi mencicipi nopia pada ajang Gastronomi Nopia di Desa Sudagaran, Banyumas",
      caption:
        "Direktur Promosi Kebudayaan Kemenbud, Undri, bersama mahasiswa internasional UMP mencicipi nopia pada ajang “Gastronomi Nopia, Jejak Rasa dan Jejak Karya” di Kedai Yammie 1001, Desa Sudagaran, Kecamatan Banyumas.",
      credit: "Dokumentasi Nugroho Pandhu Sukmono",
      width: 1600,
      height: 1067,
    },
    excerpt:
      "Nopia bagi warga Banyumas bukan sekadar jajanan khas daerah. Lahir sejak sekitar 1880 di Desa Pekunden, kuliner ini menyimpan kisah panjang akulturasi Jawa dan Tionghoa serta simbol watak cablaka.",
    body: [
      "Nopia, bagi warga Banyumas, tidak sekadar menunaikan fungsinya sebagai jajanan khas daerah. Kuliner berukuran kurang lebih sekepalan tangan ini menjadi kekayaan identitas wilayah, sekaligus rujukan oleh-oleh bagi para pelancong maupun orang Banyumas di perantauan.",
      "Pada dasarnya, perkembangan nopia dan mini nopia yang kemudian disingkat mino merupakan penganan yang seakar. Ciri khasnya terletak pada tekstur luar yang kering dan keras, namun terasa lembut di bagian dalam.",
      "Berdasarkan penelusuran sejarah lokal, nopia sudah diproduksi sekitar tahun 1880 di Desa Pekunden, Kecamatan Banyumas. Nopia pertama kali dibuat oleh warga keturunan Tionghoa bernama Ting Sing Piang, menjadikannya produk akulturasi budaya yang hidup antara masyarakat Jawa dan Tionghoa.",
      "Terpaut puluhan tahun kemudian di Purbalingga, marga Ting juga memproduksi nopia. Produsen paling tua di sana adalah Ting Lie Liang, generasi pertama yang merintis sekitar tahun 1940 hingga diteruskan selama tiga generasi.",
      "Di Banyumas sendiri, nopia tidak hanya diproduksi oleh warga keturunan Tionghoa. Ada sosok perajin setempat bernama Sanwitana yang mulai membuat nopia dan mino di Desa Pekunden sekitar tahun 1949 hingga 1950an dalam skala kecil. Sekitar tahun 1970, usaha itu diteruskan putranya, Sutadi, yang sempat bekerja di rumah perajin Tionghoa di Purbalingga sembari melatih warga sekitar untuk memproduksi mino.",
      "Baru pada tahun 1980, industri rumahan mino berkembang luas di Desa Pekunden hingga mayoritas penduduknya menjadi produsen sampai sekarang. Sejak 2018, kawasan ini berinovasi menjadi Kampung Wisata Nopia Mino di Desa Pekunden RT 3 RW 4, Kabupaten Banyumas.",
      "Sejarah rasa tersebut diangkat kembali dalam ajang “Gastronomi Nopia, Jejak Rasa dan Jejak Karya” di Kedai Yammie 1001, Desa Sudagaran, Kecamatan Banyumas, pada 12 hingga 13 Desember 2025. Komunitas seni Visi Visual menggelar 10 karya eksebisi seni rupa, diskusi bersama pengkarya, pemutaran dokumenter, serta dialog bersama antropolog pangan Universitas Padjadjaran Hardian Eko Nurseto dan akademisi Fisip Unsoed Chanifia Izza Millata.",
      "Koordinator acara, Aulia El Hakim, menuturkan bahwa kegiatan ini ingin membaca arsip sejarah melalui medium makanan. Di Banyumas, penganan yang kerap disebut ndog bledheg ini menemukan bentuknya sendiri menjadi mini nopia, sambil tetap menjaga nopia berukuran sekepalan tangan sebagai warisan leluhur.",
      "Lebih jauh, nopia kerap dimaknai sebagai cerminan watak orang Banyumas yang cablaka atau apa adanya: tampak kasar di bagian luar, namun lembut di dalamnya.",
      "Direktur Promosi Kebudayaan Kementerian Kebudayaan, Undri, menilai nopia sebagai warisan gastronomi yang mencerminkan kearifan lokal, teknik tradisional, dan nilai sejarah lintas generasi. Pelestariannya membutuhkan ekosistem yang hidup dengan keterlibatan masyarakat, perajin, komunitas budaya, serta dukungan negara.",
    ],
    gallery: [
      {
        src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg5CrupiRF5OwcgBYoF1KxCB3yGrenIY3oWdScEsSOOL6nNu0padDX0cDyu-k9aJkaCsA7S4wOKu_c3U8Nc-Re2ncEKW8OZ1JYxGvmaDZZF1-uWJviI6Wmo62lkvV0SRLpuuR-jI51gzHK488cjGijkfLfzXyaDuIsxxQGWquO9SMHLJjs1G21MUP9vccc/s2000/nopia2.jpg",
        alt: "Fasad bangunan bersejarah Kedai Yammie 1001 di Desa Sudagaran, Banyumas",
        caption:
          "Kedai Yammie 1001 di Desa Sudagaran, Kecamatan Banyumas, lokasi acara Gastronomi Nopia yang menempati bangunan bersejarah peninggalan keluarga Tji.",
        credit: "Nugroho Pandhu Sukmono",
        width: 1600,
        height: 1067,
      },
      {
        src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhuElUA0lc_El13YfyQkxE2UgfVle6cV9Ri3f5tGA9pPsRPKUOFeXa-gXpbURdeNXEspSf5A18YQAcVAHXrIwdWnoPQbMWs13wjv87qnHNsxpTbhX2mdDH1k_6LiQfgLS2YQRR4iSI1mJw18wSmYrXScwG7R3JwOVIRd0UC5P_iXPXqBaVJFxnasu2VYwI/s4096/nopia%203.jpg",
        alt: "Pengunjung mengamati pameran seni rupa tentang nopia di Sudagaran",
        caption:
          "Pengunjung melintasi sepuluh karya perupa yang dipajang dalam pameran “Gastronomi Nopia, Jejak Rasa dan Jejak Karya”, Desember 2025.",
        credit: "Dokumentasi BHHC",
        width: 1600,
        height: 1067,
      },
      {
        src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiCW_5PjBRIDNCqK327Y8f8kcDFRzpUJYOI9LbywhqQIpNFlBFuq3nhStMuoiksJu9bSEli6Sy4K66mnkQpTJYCifpbOlXdynxdtvVnw31DB7f8QAkL6mXhrvCfIcSiljLcLua11I5wxk6iLKhDeDXk1fcGb4xCjs2lWYNxAA4Hic98mpkGrUFwCKOhvcM/s2000/nopia%207.jpg",
        alt: "Sesi bincang bersama akademisi Unsoed dan antropolog pangan Unpad",
        caption:
          "Diskusi bersama Chanifia Izza Millata (Fisip Unsoed) dan Hardian Eko Nurseto (antropolog pangan Unpad Bandung).",
        credit: "Nugroho Pandhu Sukmono",
        width: 1600,
        height: 1067,
      },
    ],
    citations: [
      "Pratama, 2022, hlm. 2.",
      "Dinas Pendidikan dan Kebudayaan Provinsi Jawa Tengah, 2024, hlm. 90.",
      "Rahayu, 2022, hlm. 41.",
      "Liputan lapangan oleh Nugroho Pandhu Sukmono, dipublikasikan melalui Banjoemas.com.",
    ],
  },
  {
    slug: "sejarah-hotel-besar-purwokerto",
    title: "Sejarah Hotel Besar Purwokerto",
    published: "2023-03-23",
    publishedLabel: "23 Maret 2023",
    year: 2023,
    author: "Jatmiko W",
    rubric: "Sejarah Kota",
    labels: ["Sejarah Kota", "Masa Hindia Belanda", "Perusahaan Keluarga"],
    readingMinutes: 5,
    commentsCount: 2,
    originalUrl:
      "https://www.banjoemas.com/2023/03/sejarah-hotel-besar-purwokerto.html",
    isFullArchive: true,
    heroImage: {
      src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg-QTnDENo4tqh8OG-7NpVmLaenugiAfmOUie2Lx6mZiQ63otNVXHHH0pp0Ddl8bIJzJ15MdeTtneUZgDCTRuVtYu2NHz-mGEwuT2-SYxlz6jvtQPFdt714IJp-eNOgLy4quzcfORfY70pYmqJYokjZsY5gDXkCJ58KCsflyR9c62R0imhHaWwjlu_e/w640-h462/Hotel%20Besar%20A.jpg",
      alt: "Tampak depan Hotel Besar Purwokerto pada tahun 1940",
      caption: "Tampak depan Hotel Besar Purwokerto pada tahun 1940.",
      credit: "Koleksi Rumah Arsip Banjoemas",
      width: 640,
      height: 462,
    },
    thenAndNow: {
      before: {
        src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg-QTnDENo4tqh8OG-7NpVmLaenugiAfmOUie2Lx6mZiQ63otNVXHHH0pp0Ddl8bIJzJ15MdeTtneUZgDCTRuVtYu2NHz-mGEwuT2-SYxlz6jvtQPFdt714IJp-eNOgLy4quzcfORfY70pYmqJYokjZsY5gDXkCJ58KCsflyR9c62R0imhHaWwjlu_e/w640-h462/Hotel%20Besar%20A.jpg",
        alt: "Fasad Hotel Besar Purwokerto tahun 1940",
        caption: "Tampak depan tahun 1940 (Koleksi Rumah Arsip Banjoemas)",
        width: 640,
        height: 462,
      },
      after: {
        src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiH7bmYBM_OysAz3GO9hVtRkZJ7cHNhoBueE3xxd22JFQPJGSeR4_iYZjZ7i04UKuUm9_LT3Zx3dugzlcAID3Etv3QxGaPj8t5mSmdLMs5YuPae94KepWHTkJzQHgNy9TAunLDrfKKbxe6kE0j9pizG8E-oV4IF0oimoIWmE95CXdgYzrJovageMxdN/w640-h462/Hotel%20Besar%20B.jpg",
        alt: "Fasad Hotel Besar Purwokerto tanggal 22 Maret 2023",
        caption: "Tampak depan 22 Maret 2023 (Dokumentasi Yehezkiel Vide)",
        width: 640,
        height: 462,
      },
      note: "Geser pembatas untuk membandingkan fasad Hotel Besar Purwokerto antara arsip tahun 1940 dan dokumentasi lapangan 22 Maret 2023.",
    },
    excerpt:
      "Dibangun pada 1930 di awal masa malaise, Hotel Besar menjadi satu-satunya penginapan di kawasan kota lama Pasar Wage yang hingga kini masih beroperasi dan dikelola lintas generasi keluarga The.",
    body: [
      "Masa malaise tidak selalu berarti keterpurukan bagi semua pihak. Perusahaan-perusahaan Belanda yang menggantungkan penjualan ke Eropa memang banyak yang goyah bahkan gulung tikar, tetapi usaha-usaha lokal berjalan dengan dinamika berbeda.",
      "Hotel Besar dibangun pada tahun 1930, tepat saat krisis ekonomi mulai terasa namun belum disadari akan berlangsung bertahun-tahun ke depan. Hotel ini menjadi satu-satunya yang berdiri di kawasan kota lama Purwokerto yang berpusat di Pasar Wage, sementara hotel-hotel pendahulunya berdiri di kota baru sekitar Paguwan atau alun-alun sekarang, seperti Hotel Tram milik SDS, Hotel Trio, dan Grand Hotel.",
      "Pendirinya, The Shia, semula berjualan jamu bersama istrinya di seberang hotel, lokasi yang kini menjadi Toko Emas Sembada. Melihat Purwokerto berkembang pesat, ia menangkap peluang mendirikan satu-satunya hotel di kawasan Pecinan (tercatat sebagai “China Kamp” dalam Peta Purwokerto 1899) dengan nama awal Tjiang Tjoan Lie Kwan.",
      "The Shia berharap pada masa senjanya dapat hidup lebih tenang dengan mengelola penginapan tersebut. Putra tunggalnya, The Ting Hok, tidak berminat meneruskan usaha hotel itu. Justru cucunya, The Han Key, yang saat itu berusia 21 tahun, tekun mempelajari pengelolaannya. Setelah enam tahun belajar bersama kakeknya, pada tahun 1939 ketika ekonomi Hindia Belanda membaik, The Han Key dipercaya penuh memegang Hotel Besar.",
      "Pada tahun yang sama, The Han Key menikah dengan Cen Cu Cin dan dikaruniai empat anak: Dien Tjie, Che Sing, Sin Tjien, dan Tjen Hauw. Setelah kemerdekaan, istrinya turut membuka toko kasur pengantin dan kasur harian di bagian belakang hotel.",
      "Sepeninggal The Han Key pada 1971, pengelolaan dilanjutkan putra ketiganya, The Sin Tjen, yang sejak kecil telah dididik langsung oleh ibunya. Tiga tahun berselang, pada 1974, The Sin Tjen menikah dengan Liu Fang Lan.",
      "Pada tahun 2006, The Sin Tjen melakukan pemugaran besar dengan membongkar sisi timur dan bekas toko kasur menjadi kafe serta menambah kamar dari 19 menjadi 33 kamar, sekaligus mengganti nama menjadi Hotel Mulia. Namun nama itu hanya bertahan sembilan tahun. Pada 1 Februari 2015, penginapan ini kembali memakai nama asalnya, Hotel Besar, menjadikannya hotel tertua di Purwokerto yang tetap beroperasi di tangan keluarga The.",
    ],
    gallery: [
      {
        src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgvPeTqedWmXNW1bVadxpBSGZcrHEc7MRpIzGJ-tYZPFIgO-BMmZYbmCd7aTxmUxHeVN3pUZTaTIAeS1CAGvWf5T3LtS1LlueV6EgIyqlmngcTP8NG2I4EQGTqd6efv7TyAjuv55VKMKlhB44l68EDEwF2nd4mrHy9DukBeMjZm3gZl5hOG_ExgL-WS/w640-h462/Hotel%20Besar%20F.jpg",
        alt: "Potret keluarga Nyonya The Sia dan cucunya The Han Key",
        caption: "Foto Nyonya The Sia bersama cucunya, The Han Key.",
        credit: "Dokumentasi Penulis, koleksi Hotel Besar",
        width: 640,
        height: 462,
      },
      {
        src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEheF9bddr_zrw46JpV2JPQn6DWwyofI_q8z7oM0lfTxR-pR5VWSUY4hjFR2zrmiOqt3yDbB7Tg43z1mO0j-0W5HjHIqhUxqsdFGrb3MRFAV3xxceRen2Cafl8YiLf2MFFZuVqaXbyWXLL7lMWTFHvyeWuYBX86TUsb9p6sKO6-SntYCddFuj6zmtV-n/w640-h462/Hotel%20Besar%20C.jpg",
        alt: "Iklan cetak lawas Hotel Besar Purwokerto di buku advertensi",
        caption: "Iklan Hotel Besar pada buku advertensi lama.",
        credit: "Koleksi Rumah Arsip Banjoemas",
        width: 640,
        height: 462,
      },
    ],
    notes: [
      "Catatan arsip tahun 1950: Hotel no. 332, nomor telepon 111.",
      "Catatan arsip tahun 1955: Hotel no. 292, nomor telepon 111.",
      "Ucapan terima kasih penulis kepada Isabela Riyanti dan keluarga besarnya.",
    ],
    citations: [
      "Peta Kota Purwokerto tahun 1899, Koleksi Rumah Arsip Banjoemas.",
      "Buku Advertensi Purwokerto (arsip cetak), Koleksi Rumah Arsip Banjoemas.",
    ],
  },
  {
    slug: "berdirinya-universitas-jenderal-soedirman",
    title:
      "Berdirinya Universitas Jenderal Soedirman: Dari Reuni Sekolah menjadi Kampus Negeri",
    published: "2025-09-23",
    publishedLabel: "23 September 2025",
    year: 2025,
    author: "Redaksi BHHC",
    rubric: "Sejarah Kota",
    labels: ["Kabar Heritage", "Sejarah Kota", "Tokoh"],
    readingMinutes: 4,
    commentsCount: 1,
    originalUrl:
      "https://www.banjoemas.com/2025/09/berdirinya-universitas-jenderal.html",
    heroImage: {
      src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj20zOOOxLpuZVeTW71nQvi__34tCox4VJxeb5kiNmpq_R13EWKtvF1zlNDqki5_gAfoiFQuim73cpmL-81Mb9BQEoMWtk2gx1a-OwNMPDGLnA4zIwF2zW4VLOdBLiuu7c0xmbuJNPcRvNWMap37Jg8KYs70PNcnm4Ha7BAk3Z6aDmBRUoHpi_NMLqjCCs-/s3064/Gedung%20UNSOED%20di%20Jalan%20Raga%20Semangsang.jpg",
      alt: "Arsip foto Gedung Unsoed awal di Jalan Raga Semangsang, Purwokerto",
      caption:
        "Gedung awal Universitas Jenderal Soedirman di Jalan Raga Semangsang, Purwokerto.",
      credit: "Koleksi Arsip Banjoemas.com",
      width: 1600,
      height: 1067,
    },
    excerpt:
      "Universitas Jenderal Soedirman merupakan perguruan tinggi negeri tertua kedua di Jawa Tengah. Perintisannya berawal dari reuni dan peringatan 10 tahun SMA Negeri Purwokerto pada 1960.",
    body: [
      "Universitas Jenderal Soedirman (Unsoed) merupakan perguruan tinggi negeri tertua kedua di Jawa Tengah. Kampus berjaket almamater kuning ini resmi berdiri pada 23 September 1963 berdasarkan Surat Keputusan Presiden Nomor 195 Tahun 1963.",
      "Menariknya, gagasan pendirian perguruan tinggi di Banyumas bermula dari pertemuan hangat para alumni dalam reuni dan peringatan sepuluh tahun SMA Negeri Purwokerto pada 1960. Dari forum tersebut lahir kesadaran bahwa wilayah Banyumas Raya membutuhkan lembaga pendidikan tinggi sendiri agar generasi muda tidak harus selalu merantau jauh.",
      "Foto-foto arsip awal memperlihatkan jejak fisik kampus pada masa perintisan, mulai dari gedung perkuliahan awal di Jalan Raga Semangsang, peran tokoh perintis seperti R. Soemardjito, hingga perkembangan awal kawasan kampus di Grendeng.",
    ],
    gallery: [
      {
        src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgAD27pPyxp906wLcw4ZSh4bOFvJUHMnd3G0GNjTjFaQhOg9aHSmsRVI8Xl6p_p3b_JfA3VCRHEhcr29UX2bFD7qrhdk6nQjvV81ZEd7mV_99yYm0A7MJPuPJhLLNbR3H1Ei_42a1HF3QUM_l35Bpa5jqeCXFGzoGwk69dUzDyr41_ytvvxmgcA8bRkCCMU/s1152/R.%20Soemardjito.jpg",
        alt: "Potret R. Soemardjito, tokoh perintis Unsoed",
        caption: "R. Soemardjito, salah satu tokoh penting dalam sejarah pendirian Unsoed.",
        credit: "Arsip Banjoemas.com",
        width: 1152,
        height: 864,
      },
      {
        src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjALV7SygvqqMGfzDA3yF_66Gg_T5qGBW6HlzpQLrNf8nkxK9AqmLnbIwVk_BIHf9gtVOAn3h3inOCWetIPeNroVNBFMfHLNtzzqVAGaBbxkT5rkXN-K-X4hAfja7ekVoLH13va5SAD834gyyeu_6eWFaVmk1AjfHGGbBAtwRHKCZFh1dWyIQjhDhSruCSP/s700/GRENDENG.jpg",
        alt: "Dokumentasi lama kawasan kampus Grendeng Purwokerto",
        caption: "Kawasan kampus Grendeng pada masa awal pengembangan.",
        credit: "Arsip Banjoemas.com",
        width: 700,
        height: 480,
      },
    ],
    citations: [
      "Surat Keputusan Presiden Nomor 195 Tahun 1963 tentang pendirian Universitas Jenderal Soedirman.",
      "Arsip publikasi asli Banjoemas.com, 23 September 2025.",
    ],
  },
  {
    slug: "raden-aria-adipati-sudjiman-mertadiredja-gandasoebrata",
    title: "Raden Aria Adipati Sudjiman Mertadiredja Gandasoebrata",
    published: "2023-05-13",
    publishedLabel: "13 Mei 2023",
    year: 2023,
    author: "Jatmiko W",
    rubric: "Tokoh",
    labels: ["Tokoh", "Masa Hindia Belanda", "Sejarah Pembangunan"],
    readingMinutes: 5,
    commentsCount: 1,
    originalUrl:
      "https://www.banjoemas.com/2023/05/raden-tumenggung-aria-adipati-sudjiman.html",
    heroImage: {
      src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjTaUv69IXjtnkNxdEvJRxrevOf1DnsleN3TNpfPDwCA4zfjR7I2hQw441PeM-9PcaHPxdCtinD3nG9TqNNCByGx8502CRbL03iWhud6Q8BK-wthFPkEqu5uiQS9Gbtme4cBJm7J57ARqvC8p-ZHf6fuCF6_8mgttflU1otxBL4jaPNJ6MbWGfLUD6_/s3032/Sudjiman%20(2).jpg",
      alt: "Potret arsip Raden Aria Adipati Sudjiman Mertadiredja Gandasoebrata",
      caption:
        "Potret Raden Adipati Aria Sudjiman Mertadiredja Gandasoebrata, Bupati Banyumas ke-19.",
      credit: "Koleksi Rumah Arsip Banjoemas",
      width: 1400,
      height: 1050,
    },
    excerpt:
      "Bupati Banyumas ke-19 yang lahir di Desa Prigi, Banjarnegara, pada 10 Mei 1890 dan wafat di Purwokerto pada 10 Juni 1955. Dikenal sebagai “Bupati Tiga Zaman” lintas era kolonial, Jepang, dan kemerdekaan.",
    body: [
      "Raden Adipati Aria Sudjiman Mertadiredja Gandasoebrata merupakan Bupati Banyumas ke-19. Ia lahir pada 10 Mei 1890 di Desa Prigi, Banjarnegara, dan wafat pada 10 Juni 1955 di Purwokerto.",
      "Dalam memori sejarah Banyumas, beliau dikenal luas dengan sebutan “Bupati Tiga Zaman”. Julukan ini lahir dari rentang pengabdiannya yang melintasi tiga babak pemerintahan sekaligus: mengawali jabatan pada masa kolonial Hindia Belanda, bertahan melewati 3,5 tahun pendudukan Jepang, lalu mengawal masa awal kemerdekaan Republik Indonesia.",
      "Ketokohan dan kiprahnya dalam tata kota serta pembangunan Banyumas menjadi bagian tak terpisahkan dari trah kepemimpinan Mertadiredja dan Gandasoebrata yang banyak tercatat dalam koleksi silsilah dan foto dinas Rumah Arsip Banjoemas.",
    ],
    citations: [
      "Koleksi Silsilah Keluarga dan Foto Dinas, Rumah Arsip Banjoemas (BHHC).",
    ],
  },
  {
    slug: "pameran-foto-dan-arsip-sejarah-banyumas-raya",
    title: "Pameran Foto dan Arsip Sejarah Banyumas Raya",
    published: "2022-08-08",
    publishedLabel: "8 Agustus 2022",
    year: 2022,
    author: "Jatmiko W",
    rubric: "Kabar Heritage",
    labels: ["Kabar Heritage", "Pameran", "Komunitas"],
    readingMinutes: 3,
    commentsCount: 0,
    originalUrl:
      "https://www.banjoemas.com/2022/08/pameran-foto-arsip-sejarah-banyumas-raya.html",
    heroImage: {
      src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj-bqCtf9ef0PgCBpnEQ0pLjZRfJ8E-4xe4PwaTCKA-F7vmJq9o4P36Pmqy51sUIJ7qEVPi6rNozgDTPAAO2MFEP2IlkpUXtjCtairU2YGEj7uh6xicjil-9dk6ivrT-xUqr5ucsg5gVBIPRbrUX-hk4c8wjMUfa0TnXABOl5GljrEblXGPRzxOgtqT/s797/Thumb%20Pameran.jpg",
      alt: "Dokumentasi Pameran Foto dan Arsip Sejarah Banyumas Raya oleh BHHC",
      caption:
        "Pameran Foto dan Arsip Sejarah Banyumas Raya yang digelar BHHC bersama The Village Purwokerto, Agustus 2022.",
      credit: "Dokumentasi BHHC",
      width: 797,
      height: 531,
    },
    excerpt:
      "Banjoemas History Heritage Community bersama The Village Purwokerto menggelar Pameran Foto dan Arsip Sejarah eks-Karesidenan Banyumas pada 17 sampai 31 Agustus 2022, lengkap dengan bedah buku dan Jelajah Banjoemas.",
    body: [
      "Banjoemas History Heritage Community (@banjoemas_com) bekerja sama dengan The Village Purwokerto menyelenggarakan Pameran Foto dan Arsip Sejarah Banyumas Raya yang mencakup wilayah eks-Karesidenan Banyumas.",
      "Pameran berlangsung dari 17 sampai 31 Agustus 2022 setiap pukul 08.00 hingga 17.00 WIB. Selain memamerkan arsip visual dari koleksi Rumah Arsip Banjoemas, rangkaian acara juga menghadirkan bedah buku sejarah, bincang sejarah bersama pegiat lokal, serta agenda berjalan kaki Jelajah Banjoemas.",
      "Kegiatan pameran terbuka semacam ini menjadi salah satu jembatan utama BHHC dalam merawat ingatan kolektif dan mendekatkan arsip sejarah kepada pelajar serta warga umum.",
    ],
    citations: ["Arsip kegiatan BHHC, Agustus 2022."],
  },
  {
    slug: "pabrik-gula-klampok",
    title: "Pabrik Gula Klampok",
    published: "2021-02-15",
    publishedLabel: "15 Februari 2021",
    year: 2021,
    author: "Jatmiko W",
    rubric: "Pabrik Gula",
    labels: ["Pabrik Gula", "Masa Hindia Belanda", "Sejarah Pembangunan"],
    readingMinutes: 5,
    commentsCount: 54,
    originalUrl:
      "https://www.banjoemas.com/2010/10/suikerfabriek-klampok.html",
    heroImage: {
      src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhl8WvHdhNCMAwopfDBckfmm5_rSjNdeUsYq0xzDOnINgolFMYhsCIcd7uIKK1qKomHESOmv-KAY7GH7GoJNNj4My1DLBnMQFjwqDjjRblnyJH-a82j8ROek7lBMADTUKsQB872M-SRxTS6/s1023/kla07.JPG",
      alt: "Arsip foto kompleks Suikerfabriek Klampok di tepi Sungai Serayu",
      caption:
        "Kompleks bersejarah Suikerfabriek Klampok di tepi Sungai Serayu, salah satu artikel dengan 54 komentar diskusi pembaca di Banjoemas.com.",
      credit: "Koleksi Rumah Arsip Banjoemas",
      width: 1023,
      height: 682,
    },
    excerpt:
      "Setelah 50 tahun keberhasilan Pabrik Gula Kalibagor sejak 1839, sindikat gula membuka peluang berdirinya pabrik gula kedua di timur kota Poerwaredja: sebuah desa di tepi Sungai Serayu bernama Klampok.",
    body: [
      "Setelah Pabrik Gula Kalibagor mulai beroperasi pada tahun 1839 dan selama lima puluh tahun berhasil membudidayakan tebu serta mengolahnya menjadi gula di Karesidenan Banyumas, sindikat gula kembali melihat peluang ekonomi yang besar di lembah Serayu.",
      "Pilihan lokasi pabrik gula kedua jatuh di sebelah timur kota Poerwaredja, tepat di sebuah desa di tepi Sungai Serayu bernama Klampok. Kehadiran Suikerfabriek Klampok kelak tidak hanya mengubah lanskap pertanian dan jaringan transportasi rel lori, melainkan juga membentuk tata permukiman serta dinamika sosial wilayah sekitarnya.",
      "Artikel ini pertama kali dimuat pada Oktober 2010 dan dimutakhirkan kembali pada Februari 2021, serta menjadi salah satu ruang berbagi memori keluarga paling ramai di Banjoemas.com dengan 54 komentar pembaca.",
    ],
    citations: [
      "Arsip Suikerfabriek Klampok, Koleksi Rumah Arsip Banjoemas (terbit perdana Oktober 2010).",
    ],
  },
  {
    slug: "pampangan-nama-kios-kota-purwokerto",
    title: "Pampangan Nama Kios Kota Purwokerto",
    published: "2021-02-14",
    publishedLabel: "14 Februari 2021",
    year: 2021,
    author: "Jatmiko W",
    rubric: "Sejarah Kota",
    labels: ["Sejarah Kota", "Jelajah Kota"],
    readingMinutes: 4,
    commentsCount: 5,
    originalUrl:
      "https://www.banjoemas.com/2010/08/pampangan-nama-kios.html",
    heroImage: {
      src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgUGj_s_hGz473t4-RXAbb_7zHnpyX5LqGpos_dSQ7FD2Lyh_ozMsqgy8Jl7CU7HBatRGOiLcV6yRxMcftCfZFYsffaRSyAWdTpGirApfSQmGvfbtn4AWNxaE4bad5KBZDZ9s8xMs9BxHl1/s797/Pampangan+01.jpg",
      alt: "Dokumentasi pampangan nama toko permanen berbahan semen di sepanjang Jalan Soedirman Purwokerto",
      caption:
        "Dokumentasi tipografi pampangan nama toko berbahan semen permanen di koridor pertigaan Bakmi Tomang hingga perempatan Pasar Wage, Purwokerto.",
      credit: "Dokumentasi Jatmiko W, 2010",
      width: 797,
      height: 531,
    },
    excerpt:
      "Di sepanjang koridor Jalan Soedirman antara pertigaan Bakmi Tomang hingga perempatan Pasar Wage, pampangan nama toko berbahan semen permanen bertahan puluhan tahun sebagai penanda visual kota.",
    body: [
      "Pampangan nama toko bukan sekadar papan petunjuk dagang, melainkan bagian dari identitas visual kota agar suatu tempat usaha mudah dikenali oleh warga.",
      "Saat pendokumentasian lapangan dilakukan pada tahun 2010 di sepanjang ruas pertigaan Bakmi Tomang hingga perempatan Pasar Wage, masih tampak banyak pampangan nama kios di Jalan Soedirman Purwokerto yang dibuat menggunakan semen permanen. Huruf-huruf timbul tersebut bertahan berpuluh-puluh tahun dan menjadi rekaman perubahan gaya desain niaga kota.",
    ],
    gallery: [
      {
        src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgFSYEiiV9ZZmCUgZaV5weuzrrVj3-f6R3kuRUplNJr6ZHZdPgroLoG7EMf9V98oyYjE8u0iUlagVdeZFX-_OhBMWo9eb5_HmziU_vxFUd2_uf1z_CY6MdnyTPE5k7TovABovi5qrxFcYKZ/s717/wanteg.jpg",
        alt: "Pampangan semen lama kios dagang di Purwokerto",
        caption: "Salah satu fasad kios dengan huruf timbul semen di pusat dagang lama Purwokerto.",
        credit: "Dokumentasi BHHC",
        width: 717,
        height: 480,
      },
      {
        src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiXyi2k0G_FszrTBMu2qyqIxUlOpTkGr2A5UcoPvnURRRWTDPHLeiRHu2MHeZj1QCjgNaMmdJpYa6vOogR2DpAdxWFi9HwMsVDZ69DjWxvSFZDt8oUNvalTZpe3tJSj-OkG40kfuTqF8sHG/s717/sumberagung.jpg",
        alt: "Pampangan toko Sumber Agung di Purwokerto",
        caption: "Pampangan toko permanen yang terekam pada pendataan lapangan 2010.",
        credit: "Dokumentasi BHHC",
        width: 717,
        height: 480,
      },
    ],
    citations: ["Pendataan lapangan BHHC, koridor Jalan Soedirman Purwokerto (2010)."],
  },
  {
    slug: "rumah-kwee-lie-keng",
    title: "Rumah Kwee Lie Keng di Pusat Kota Purbalingga",
    published: "2020-04-25",
    publishedLabel: "25 April 2020",
    year: 2020,
    author: "Jatmiko W",
    rubric: "Sejarah Tionghoa",
    labels: ["Sejarah Tionghoa", "Perusahaan Keluarga", "Perusahaan Tembakau", "Tokoh"],
    readingMinutes: 5,
    commentsCount: 12,
    originalUrl:
      "https://www.banjoemas.com/2020/04/rumah-kwee-lie-keng.html",
    heroImage: {
      src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgJgYv15SMoGCF5Bycn6tyIxp0GrlCi_1M9mepUGSq1oVdECB9zJmoV9vAdkGHlxNsB8DTIvqHVgZA0qitX2vdW5Fu7sMn6dCFpdFA_zvLLE4fhJa-1HTaqfjDDx5AFH5I9Plpv3ZyNbsAF/s1600/KWEE+LIE+KENG+1.jpg",
      alt: "Bangunan tua Rumah Kwee Lie Keng di tengah kota Purbalingga",
      caption:
        "Kompleks bangunan tua Rumah Kwee Lie Keng yang menempati lahan luas di dekat kawasan kuliner Kya Kya Mayong, Purbalingga.",
      credit: "Dokumentasi Jatmiko W",
      width: 1400,
      height: 933,
    },
    excerpt:
      "Berdiri mencolok di lahan luas di pusat Kota Purbalingga dekat kawasan Kya Kya Mayong, kediaman keluarga Kwee Lie Keng menyimpan jejak sejarah usaha keluarga dan komunitas Tionghoa di Banyumas Raya.",
    body: [
      "Setiap kali melintasi pusat kuliner Kya Kya Mayong di Purbalingga, perhatian pejalan kaki hampir selalu tertuju pada sebuah kompleks bangunan tua yang berdiri megah di atas lahan luas tepat di jantung kota.",
      "Bangunan utama berdiri di tengah pekarangan, didampingi bangunan penunjang di sisi kanan dengan halaman lapang. Melalui penelusuran arsip keluarga dan wawancara sejarah lokal, Banjoemas.com merekam keterkaitan bangunan tersebut dengan kiprah keluarga Kwee Lie Keng dalam jejaring niaga dan perusahaan tembakau di wilayah Purbalingga pada masa Hindia Belanda.",
    ],
    gallery: [
      {
        src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhJ4HFyG5b04s9Ti5FnjkkUkc0-7nsEM4cLEcqT-cauaKWYMCIhBn-CiWREqYighp52EHP9JOu1u1wZAImIedEHguS7DON1F-FPNz2NW_5f6D6ZjbbDs2_gb7Xq3TQfNKe-hlfluIe-mufI/s1600/KWEE+LIE+KENG+2.jpg",
        alt: "Detail arsitektur samping Rumah Kwee Lie Keng Purbalingga",
        caption: "Detail struktur dan halaman kompleks Rumah Kwee Lie Keng, Purbalingga.",
        credit: "Dokumentasi Jatmiko W",
        width: 1400,
        height: 933,
      },
    ],
    citations: ["Dokumentasi lapangan dan arsip keluarga, Banjoemas.com (April 2020)."],
  },
  {
    slug: "pangeran-aria-gandasoebrata",
    title: "Pangeran Aria Gandasoebrata",
    published: "2020-03-31",
    publishedLabel: "31 Maret 2020",
    year: 2020,
    author: "Jatmiko W",
    rubric: "Tokoh",
    labels: ["Tokoh", "Masa Hindia Belanda"],
    readingMinutes: 4,
    commentsCount: 11,
    originalUrl:
      "https://www.banjoemas.com/2020/03/pangeran-aria-gandasoebrata.html",
    heroImage: {
      src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjJsT1RWNNDSfnRZXVePDdvWEISjF7Ft8oNmYd3xCJSQL_F0GtW2LfZgYQThyaF24jzvf-CBJFhf5UTlS-PW9ANCAhrJ3kkCMNvrDBH5X_r0UqppCa014YEiswPnNdBufHr6yNrBLonbA3X/s1600/GANDASUBRATA+blog+09.jpg",
      alt: "Foto arsip Pangeran Aria Gandasoebrata dan Raden Ajeng Sri Sumiyati sekitar 1927",
      caption:
        "Kanjeng Pangeran Aria Gandasoebrata bersama istri padmi Raden Ajeng Sri Sumiyati, sekitar tahun 1927.",
      credit: "Koleksi Rumah Arsip Banjoemas",
      width: 1400,
      height: 1000,
    },
    excerpt:
      "Lahir 10 Januari 1869 dan wafat 17 Juni 1948, Pangeran Aria Gandasoebrata menggantikan ayahandanya Pangeran Adipati Aria Mertadiredja III memimpin Banyumas sejak November 1913.",
    body: [
      "Kanjeng Pangeran Aria Gandasoebrata lahir pada 10 Januari 1869 dan wafat pada 17 Juni 1948. Pada 6 November 1913, ketika ayahandanya Pangeran Adipati Aria Mertadiredja III mengajukan pensiun, tongkat kepemimpinan Bupati Banyumas diserahkan kepadanya.",
      "Arsip foto tahun 1927 yang tersimpan dalam dokumentasi Banjoemas.com merekam sosok beliau bersama istri padmi, Raden Ajeng Sri Sumiyati, sekaligus melengkapi silsilah kepemimpinan Banyumas yang berkesinambungan dari masa ke masa.",
    ],
    citations: ["Koleksi Foto Keluarga dan Silsilah, Rumah Arsip Banjoemas."],
  },
  {
    slug: "kpaa-mertadiredja-iii",
    title: "Kanjeng Pangeran Adipati Aria Mertadiredja III",
    published: "2020-03-18",
    publishedLabel: "18 Maret 2020",
    year: 2020,
    author: "Jatmiko W",
    rubric: "Tokoh",
    labels: ["Tokoh", "Masa Hindia Belanda"],
    readingMinutes: 4,
    commentsCount: 12,
    originalUrl:
      "https://www.banjoemas.com/2020/03/kpaa-mertadiredja-iii.html",
    heroImage: {
      src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjv06tlbbG4vzSlIoQjZwhrBHvcqPlBvZa7Nu9C1jsd6GuBuGpKfKKnV5bM1uyfqWprm9dkEPxJqqBv2aB7QKa-9HNF8hyphenhyphenGbSLsCRXjabpgF_Acye0TTY_2PB79ObJFPnmUq32oR9K-Sjtl/s1600/MERTADIMEDJA+potrait.jpg",
      alt: "Potret arsip Kanjeng Pangeran Adipati Aria Mertadiredja III",
      caption:
        "Potret Kanjeng Pangeran Adipati Aria Mertadiredja III (1841 hingga 1927), bupati legendaris Banyumas.",
      credit: "Koleksi Rumah Arsip Banjoemas",
      width: 1200,
      height: 1500,
    },
    excerpt:
      "Bupati legendaris yang mengemban jabatan hampir sepanjang hidupnya, mulai memimpin Purwokerto sejak usia 19 tahun hingga pensiun pada 1913.",
    body: [
      "Kanjeng Pangeran Adipati Aria Mertadiredja III (lahir 2 Maret 1841, wafat 19 Maret 1927) bersama Raden Ayu Pangeran Adipati Aria Mertadiredja III (lahir 29 Juli 1839, wafat 19 Mei 1921) merupakan figur sentral dalam sejarah pemerintahan Banyumas abad ke-19 hingga awal abad ke-20.",
      "Beliau mulai menjabat sebagai Bupati Purwokerto pada usia sangat muda, 19 tahun, dan mengabdikan hampir seluruh rentang hidupnya memimpin masyarakat Banyumas sebelum menyerahkan estafet jabatan kepada putranya pada 1913.",
    ],
    citations: ["Koleksi Potret Sejarah Banyumas, Rumah Arsip Banjoemas."],
  },
  {
    slug: "tamasya-bersama-r-soetedja",
    title: "Tamasya Bersama R. Soetedja",
    published: "2019-07-27",
    publishedLabel: "27 Juli 2019",
    year: 2019,
    author: "Nugroho Pandhu Sukmono",
    rubric: "Tokoh",
    labels: ["Tokoh", "Kabar Heritage"],
    readingMinutes: 4,
    commentsCount: 5,
    originalUrl:
      "https://www.banjoemas.com/2019/07/tamasya-bersama-soetedja.html",
    heroImage: {
      src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh8RkL55IBGJXwu-6IZr6QPGBUDjGCMr0UlmekI4RSv81XwZkpD6KrRvj_RFq19R5bByI-RXSRf6U_WXkVq9QgRTcpjmlVuGE9W_Q8qsgavg4rbQTD-_TML_dCN6mIcKc2wTb5tHAOLPwo9/s1600/THUMB+TAMASYA+SOETEDJA.jpg",
      alt: "Arsip visual mengenang komponis R. Soetedja Poerwodibroto",
      caption:
        "Mengenang R. Soetedja Poerwodibroto, pencipta langgam keroncong “Di Tepinya Sungai Serayu”.",
      credit: "Dokumentasi Banjoemas.com",
      width: 1200,
      height: 800,
    },
    excerpt:
      "Nama Raden Soetedja Poerwodibroto lekat dengan dua hal di benak warga Banyumas: langgam keroncong “Di Tepinya Sungai Serayu” yang menyambut kereta di Stasiun Purwokerto dan Gedung Kesenian Soetedja.",
    body: [
      "Raden Soetedja Poerwodibroto adalah nama yang akrab di telinga masyarakat Banyumas Raya. Setiap penumpang kereta api yang tiba di Stasiun Purwokerto disambut alunan langgam keroncong “Di Tepinya Sungai Serayu”, sementara namanya juga diabadikan pada Gedung Kesenian Soetedja.",
      "Tulisan ini menelusuri jejak personal sang komponis melalui foto-foto keluarga, rumah dinas asisten wedana, serta cerita-cerita di balik karya musik yang merangkum romantisme Sungai Serayu bagi generasi perantau maupun warga kota.",
    ],
    citations: ["Liputan sejarah seni oleh Nugroho Pandhu Sukmono, Banjoemas.com (2019)."],
  },
  {
    slug: "suikerfabriek-bodjong-dan-kalimanah",
    title: "Suikerfabriek Bodjong dan Kalimanah",
    published: "2018-07-14",
    publishedLabel: "14 Juli 2018",
    year: 2018,
    author: "Jatmiko W",
    rubric: "Pabrik Gula",
    labels: ["Pabrik Gula", "Masa Hindia Belanda"],
    readingMinutes: 5,
    commentsCount: 29,
    originalUrl:
      "https://www.banjoemas.com/2018/07/suikerfabriek-bodjong-dan-kalimanah.html",
    heroImage: {
      src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjnctMEoNPwyKl6OH8YCYkShlZdxC29f4Lk8dnJX1Nugglr4t89iEPPtzTiUZfTazXMJTkF3TqcZlAP7MpZuzQjDoYHef6BNFtcpz015SROSXUUrofGcFABqjsLmmcD0BsAPh9ZeZQ9hcsN/s1600/Bodjong+Fasade.jpg",
      alt: "Fasad bangunan kolonial Suikerfabriek Bodjong di Purbalingga",
      caption:
        "Fasad pabrik gula Bodjong yang dibangun di bawah Cultuur Maatschappij Poerbolinggo sejak 1888.",
      credit: "Koleksi Rumah Arsip Banjoemas",
      width: 1400,
      height: 933,
    },
    excerpt:
      "Pada tahun 1888 di Afdeling Purbalingga, perusahaan McNeill & Company Semarang membangun perkebunan Cultuur Maatschappij Poerbolinggo lengkap dengan dua pabrik gula: Bodjong dan Kalimanah.",
    body: [
      "Pada tahun 1888 di Afdeling Purbalingga, mulai dirintis perkebunan tebu bernama Cultuur Maatschappij Poerbolinggo oleh McNeill & Company Semarang, perusahaan niaga yang telah lama berpengalaman dalam perdagangan gula pasir di Jawa.",
      "Di dalam perusahaan tersebut berdiri dua pabrik gula besar, yakni Suikerfabriek Bodjong dan Kalimanah, yang memanfaatkan bentang alam subur di sekitar aliran Sungai Klawing. Artikel ini menelusuri jejak fisik fasad pabrik hingga catatan operasionalnya, dan hingga kini mengumpulkan 29 komentar diskusi pembaca.",
    ],
    gallery: [
      {
        src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEirrIGDsVcEBpQOV0jnGkVf8UXqq6dopJTA7zjhdzdcAONqdQ3fVha08febLjw4d2inxWA55e-ChjEQmZB_t5uMYqWgUvoxHpDH6jjyn8vBsUY_eGkYHeWxFv1yxSJbfrVD4DHtiF5T0o0G/s1600/Bodjong+Kaliklawing.jpg",
        alt: "Pemandangan kawasan Sungai Klawing dekat Pabrik Gula Bodjong",
        caption: "Lanskap aliran Kali Klawing di sekitar kompleks Suikerfabriek Bodjong.",
        credit: "Koleksi Rumah Arsip Banjoemas",
        width: 1400,
        height: 933,
      },
    ],
    citations: ["Arsip Cultuur Maatschappij Poerbolinggo, Rumah Arsip Banjoemas."],
  },
  {
    slug: "gedung-karesidenan-banyumas",
    title: "Gedung Karesidenan Banyumas: Dari 1830 hingga Kini",
    published: "2018-01-08",
    publishedLabel: "8 Januari 2018",
    year: 2018,
    author: "Jatmiko W",
    rubric: "Sejarah Kota",
    labels: ["Sejarah Kota", "Masa Hindia Belanda"],
    readingMinutes: 5,
    commentsCount: 15,
    originalUrl:
      "https://www.banjoemas.com/2018/01/gedung-karesidenan-banyumas.html",
    heroImage: {
      src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjKeyAqhJoALOCvaODcmmzdxLCWRyuEm5HLV3rCmqnPsOafb_0nnsOjolyvEeo3MRPFZiVkuwz0_OCh7OL_4779KkuPnO89CIu4MJgMq3OKVbsIUTCuihreiEEa-yJHODIE0sBab_nKLCb5/s1600/Ibukota+Banyumas+03.jpg",
      alt: "Arsip lama kompleks Gedung Karesidenan Banyumas",
      caption:
        "Arsip visual kompleks bekas Gedung Karesidenan Banyumas sebagai pusat administrasi kolonial sejak 1830.",
      credit: "Koleksi Rumah Arsip Banjoemas",
      width: 1400,
      height: 933,
    },
    thenAndNow: {
      before: {
        src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjKeyAqhJoALOCvaODcmmzdxLCWRyuEm5HLV3rCmqnPsOafb_0nnsOjolyvEeo3MRPFZiVkuwz0_OCh7OL_4779KkuPnO89CIu4MJgMq3OKVbsIUTCuihreiEEa-yJHODIE0sBab_nKLCb5/s1600/Ibukota+Banyumas+03.jpg",
        alt: "Gedung Karesidenan Banyumas pada arsip foto lama",
        caption: "Dokumentasi lama Gedung Karesidenan Banyumas (Koleksi Rumah Arsip Banjoemas)",
        width: 1400,
        height: 933,
      },
      after: {
        src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhhGPwk5c1ppm-cPGqWMWrVpXSaqZKQ_L_gHpBeAQ9S-gUfxEkvsTk_ezVCyFACtK_uK8wumqhGU5qZm4z7s6ayjKyVx8XVJoFugfVsvVL2jHOVTOYSq5k1JG29W28gtgy3JBVA-VWHrCaX/s1600/Ibukota+Banyumas+07.jpg",
        alt: "Kondisi kawasan bekas Gedung Karesidenan Banyumas pada dokumentasi 2018",
        caption: "Kondisi bangunan dan kawasan eks-Karesidenan Banyumas (Dokumentasi 2018)",
        width: 1400,
        height: 933,
      },
      note: "Perbandingan foto arsip kompleks Gedung Karesidenan Banyumas dengan dokumentasi kondisi masa kini.",
    },
    excerpt:
      "Jatuhnya wilayah Banyumasan ke tangan Hindia Belanda pada 1830 menandai pembentukan pusat administrasi Karesidenan Banyumas, sebelum bangunan-bangunan utamanya beralih fungsi pascarevolusi kemerdekaan.",
    body: [
      "Ketika wilayah Banyumasan jatuh ke tangan pemerintahan Hindia Belanda pada tahun 1830, kota Banyumas masih merupakan daerah pedalaman yang sulit dijangkau dan jauh dari kota-kota besar seperti Djogjakarta, Samarang, maupun Salatiga.",
      "Pembentukan Karesidenan Banyumas mendorong pembangunan gedung-gedung pemerintahan di pusat kota lama Banyumas. Selepas revolusi kemerdekaan dan mundurnya pasukan Belanda, bangunan-bangunan strategis tersebut diambil alih oleh TNI, termasuk bekas Gedung Karesidenan Banyumas yang kemudian menjadi markas Komando Distrik Militer 0701 Banyumas.",
    ],
    citations: [
      "Seri dua bagian “Gedung Karesidenan Banyumas” dan “Gedung Karesidenan Banyumas Sekarang”, Banjoemas.com (Januari 2018).",
    ],
  },
  {
    slug: "pembangunan-aniem-banjoemas",
    title: "Pembangunan ANIEM Banjoemas",
    published: "2017-10-20",
    publishedLabel: "20 Oktober 2017",
    year: 2017,
    author: "Jatmiko W",
    rubric: "Sejarah Pembangunan",
    labels: ["Sejarah Pembangunan", "Masa Hindia Belanda"],
    readingMinutes: 5,
    commentsCount: 42,
    originalUrl:
      "https://www.banjoemas.com/2012/09/pembangunan-aniem-banjoemas.html",
    heroImage: {
      src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg-BiUg7X95ThZJ6rxGgs-uUSxXYYGQBfHN-5yZ42KlOevSRvCwTC2tfFGdHhJFHgcjkJem5hcCsq1ayiezNzgduAiC22BbHWXztsH_xllrFTIwQLSJZ3bv0jaITbL9Kw9PQTm0PEAHZiMV/s1600/PEB+%252823%2529.JPG",
      alt: "Arsip foto pembangunan jaringan listrik ANIEM di Banyumas",
      caption:
        "Dokumentasi pembangunan pembangkit dan jaringan kelistrikan ANIEM di wilayah Karesidenan Banyumas.",
      credit: "Koleksi Rumah Arsip Banjoemas",
      width: 1400,
      height: 960,
    },
    excerpt:
      "Algemeene Nederlandsch-Indische Electriciteit Maatschappij (ANIEM) mengawal masuknya pembangunan pembangkit serta jaringan penyaluran listrik pertama ke kota-kota di Banyumas Raya.",
    body: [
      "Algemeene Nederlandsch-Indische Electriciteit Maatschappij, atau yang dikenal dengan singkatan ANIEM, merupakan perusahaan ketenagalistrikan yang menangani pembangunan pembangkit dan jaringan distribusi listrik di berbagai kota Hindia Belanda.",
      "Masuknya jaringan listrik ANIEM ke wilayah Banyumas menandai babak modernisasi infrastruktur perkotaan, penerangan jalan, hingga dukungan terhadap industri pengolahan dan perniagaan lokal. Dengan 42 komentar pembaca sejak terbit perdana pada September 2012, catatan ini menjadi salah satu arsip infrastruktur paling banyak dirujuk di Banjoemas.com.",
    ],
    gallery: [
      {
        src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgVHkA1X-6oW6pswAdcjR_goH0B32wIgPKO_MVbLv-GU9MjVJpgRUc02VwK6yvAhCpI2p1xZAWSYVomFHkPKtZVOBP2OjDS1lCZY7Nr1q92-C1ZVhzJ75G-ds5PLcqLMoRtN5raKFpGNySa/s1600/PEB+%252829%2529.JPG",
        alt: "Dokumentasi gardu dan instalasi listrik ANIEM di Banyumas",
        caption: "Instalasi kelistrikan masa awal ANIEM di Karesidenan Banyumas.",
        credit: "Koleksi Rumah Arsip Banjoemas",
        width: 1400,
        height: 960,
      },
    ],
    citations: ["Koleksi Foto Infrastruktur Kelistrikan, Rumah Arsip Banjoemas."],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((item) => item.slug === slug);
}

export function getRelatedArticles(
  currentSlug: string,
  rubric: string,
  limit = 6
): Article[] {
  const sameRubric = ARTICLES.filter(
    (item) => item.slug !== currentSlug && item.rubric === rubric
  );
  const others = ARTICLES.filter(
    (item) => item.slug !== currentSlug && item.rubric !== rubric
  );
  return [...sameRubric, ...others].slice(0, limit);
}
