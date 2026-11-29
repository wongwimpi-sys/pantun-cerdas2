import {Game1Round, Game2Round, Game3Round, MateriModule, QuizQuestion} from '../types';

export const MATERI_MODULES: MateriModule[] = [
  {
    id: 1,
    nomor: '1/5',
    judul: 'Pengertian & Sejarah Pantun Melayu',
    ringkasan:
      'Mengenal pantun sebagai puisi lama asli Nusantara yang tumbuh dalam budaya Melayu dan diwariskan turun-temurun.',
    warnaAksen: '#16C79A',
    warnaLatar: '#E9FBF5',
    poinUtama: [
      'Pantun merupakan bentuk puisi lama yang berasal dari tradisi lisan masyarakat Melayu Nusantara dan telah diakui UNESCO sebagai Warisan Budaya Takbenda.',
      'Kata "pantun" berasal dari akar kata "tun" dalam bahasa Nusantara Kuno (seperti tuntun, atuntun) yang bermakna teratur, terarah, dan mendidik.',
      'Dalam kehidupan masyarakat Melayu dan pelajar SMK masa kini, pantun digunakan untuk menyampaikan nasihat, menyapa tamu, bergurau santun, hingga berbalas pantun pada acara resmi.',
      'Keindahan pantun terletak pada keselarasan bunyi, pemilihan kata yang padat, serta pesan moral yang disampaikan secara halus dan berkesan.',
    ],
    contohPantun: [
      {
        baris: [
          'Berlayar perahu menuju selat,',
          'Singgah sebentar membeli laksa.',
          'Jika hidup ingin selamat,',
          'Hormati guru serta orang tua.',
        ],
        rima: 'a-b-a-b (-at / -sa)',
        penjelasan:
          'Pantun ini mencerminkan nilai budaya Melayu yang menjunjung tinggi adab kepada guru dan orang tua melalui sampiran alam maritim (perahu dan selat).',
      },
      {
        baris: [
          'Harum mewangi bunga melati,',
          'Tumbuh subur di tepi taman.',
          'Rajin berlatih sepenuh hati,',
          'Bekal sukses di masa depan.',
        ],
        rima: 'a-b-a-b (-ti / -an)',
        penjelasan:
          'Cocok bagi siswa SMK yang tekun mengasah keterampilan praktik agar siap menghadapi dunia kerja dan berwirausaha.',
      },
    ],
    tipsBelajar:
      'Ingat kata kunci "tuntun": pantun hadir untuk menuntun budi pekerti melalui kata-kata yang teratur dan berirama.',
    latihanSingkat: {
      pertanyaan: 'Berdasarkan asal katanya, kata "pantun" berakar dari kata "tun" yang bermakna...',
      pilihan: [
        'Teratur, terarah, dan mendidik',
        'Bebas tanpa aturan rima',
        'Nyanyian sedih di malam hari',
        'Cerita panjang tentang kerajaan',
      ],
      jawabanBenar: 0,
      penjelasan:
        'Akar kata "tun" (tuntun/atuntun) berarti teratur dan menuntun, mencerminkan aturan bait serta fungsi moral pantun.',
    },
  },
  {
    id: 2,
    nomor: '2/5',
    judul: 'Struktur & Ciri-Ciri Pantun',
    ringkasan:
      'Memahami aturan baku pantun meliputi jumlah baris, suku kata, sampiran, isi, serta pola rima silang a-b-a-b.',
    warnaAksen: '#7B8CFF',
    warnaLatar: '#EEF0FF',
    poinUtama: [
      'Setiap bait pantun terdiri atas tepat 4 baris (larik) yang tersusun rapi.',
      'Setiap baris terdiri atas 8 sampai 12 suku kata agar enak dilafalkan dan memiliki irama yang seimbang.',
      'Baris ke-1 dan ke-2 disebut SAMPIRAN, berfungsi sebagai pengantar bunyi dan imaji alam sebelum masuk ke pesan utama.',
      'Baris ke-3 dan ke-4 disebut ISI, yang memuat maksud, pesan, atau amanat inti dari pantun tersebut.',
      'Pola persajakan (rima) akhir pantun adalah silang a-b-a-b: bunyi akhir baris 1 sama dengan baris 3, dan baris 2 sama dengan baris 4.',
    ],
    contohPantun: [
      {
        baris: [
          'Jalan-jalan ke Kota Pekan, (10 suku kata · a)',
          'Jangan lupa membeli suji. (9 suku kata · b)',
          'Kalau ingin masa depan mapan, (10 suku kata · a)',
          'Tekun belajar dan jaga janji. (10 suku kata · b)',
        ],
        rima: 'a-b-a-b (-an / -ji)',
        penjelasan:
          'Baris 1–2 adalah sampiran berakhiran -an dan -ji. Baris 3–4 adalah isi yang mengulang rima -an dan -ji secara tepat.',
      },
    ],
    tipsBelajar:
      'Saat membaca pantun, beri jeda ringan di tengah setiap baris (biasanya dua kata pertama lalu dua kata berikutnya) untuk merasakan irama pantun Melayu.',
    latihanSingkat: {
      pertanyaan: 'Bagian pantun yang memuat pesan atau amanat utama terdapat pada...',
      pilihan: [
        'Baris ke-1 dan ke-2 (sampiran)',
        'Baris ke-3 dan ke-4 (isi)',
        'Baris ke-1 dan ke-4 saja',
        'Seluruh baris tanpa pembedaan',
      ],
      jawabanBenar: 1,
      penjelasan:
        'Dalam struktur pantun, baris 1–2 adalah sampiran pengantar rima, sedangkan baris 3–4 adalah isi tempat pesan utama berada.',
    },
  },
  {
    id: 3,
    nomor: '3/5',
    judul: 'Jenis-Jenis Pantun Berdasarkan Isi',
    ringkasan:
      'Mengelompokkan pantun berdasarkan pesan dan tujuannya: nasihat, jenaka, teka-teki, kiasan, agama, dan adat.',
    warnaAksen: '#FF8E72',
    warnaLatar: '#FFF0EC',
    poinUtama: [
      'Pantun Nasihat: Berisi petuah, ajakan berbuat baik, kedisiplinan, dan pendidikan moral bagi pendengarnya.',
      'Pantun Jenaka: Bertujuan menghibur dengan kelucuan yang sopan dan menyegarkan suasana.',
      'Pantun Teka-Teki: Mengajak pendengar menebak suatu benda atau fenomena melalui ciri unik di bagian isi.',
      'Pantun Kiasan: Menggunakan perumpamaan atau lambang untuk menyampaikan pesan secara halus.',
      'Pantun Agama & Adat: Mengajarkan nilai keimanan, ibadah, tata krama, dan kearifan tradisi Melayu.',
    ],
    contohPantun: [
      {
        baris: [
          'Pohon beringin daunnya lebat,',
          'Tempat berteduh di siang hari.',
          'Jika kamu mencari sahabat,',
          'Pilih yang jujur dan baik hati.',
        ],
        rima: 'Pantun Nasihat (-at / -ri)',
        penjelasan: 'Mengajak pembaca agar bijak memilih teman yang jujur dan berakhlak baik.',
      },
      {
        baris: [
          'Kapal berlayar di laut tenang,',
          'Membawa muatan buah kuini.',
          'Badan gemuk berwajah senang,',
          'Lihat cermin tersenyum sendiri.',
        ],
        rima: 'Pantun Jenaka (-ang / -ni)',
        penjelasan: 'Menggambarkan tingkah lucu yang ringan dan menghibur tanpa menyinggung orang lain.',
      },
    ],
    tipsBelajar:
      'Untuk menentukan jenis pantun, fokuslah membaca baris ke-3 dan ke-4 (bagian isi), bukan bagian sampirannya.',
    latihanSingkat: {
      pertanyaan:
        'Jika bagian isi pantun berbunyi: "Jika tuan bijak laksana, hewan apa tanduk di hidung?", maka pantun tersebut termasuk jenis...',
      pilihan: ['Pantun Teka-Teki', 'Pantun Agama', 'Pantun Kiasan', 'Pantun Kepahlawanan'],
      jawabanBenar: 0,
      penjelasan:
        'Bagian isi pantun memuat pertanyaan yang meminta pendengar menebak jawaban (badak), sehingga disebut Pantun Teka-Teki.',
    },
  },
  {
    id: 4,
    nomor: '4/5',
    judul: 'Kaidah Kebahasaan & Rima Pantun',
    ringkasan:
      'Menelaah pilihan kata (diksi), rima akhir, serta keselarasan bunyi antara sampiran dan isi pantun.',
    warnaAksen: '#FFD93D',
    warnaLatar: '#FFFBEB',
    poinUtama: [
      'Diksi (Pilihan Kata): Pantun memakai kata yang ringkas, akrab dengan alam Melayu (sungai, perahu, bunga, angin), dan mudah dipahami.',
      'Rima Sempurna vs Rima Tidak Sempurna: Rima terbaik menyamakan bunyi suku kata terakhir secara utuh (contoh: "hati" dengan "melati", "ilmu" dengan "kamu").',
      'Konjungsi & Kalimat Efektif: Bagian isi sering memakai kata penghubung syarat seperti "jika", "kalau", "bila", atau kalimat ajakan ("marilah", "janganlah").',
      'Hubungan Sampiran dan Isi: Sampiran dan isi tidak harus memiliki makna yang sama secara langsung, tetapi wajib terikat oleh kesamaan rima akhir dan keharmonisan irama.',
    ],
    contohPantun: [
      {
        baris: [
          'Burung merpati terbang ke awan,',
          'Hinggap sebentar di dahan jati.',
          'Mari menjaga persaudaraan,',
          'Agar hidup tentram di hati.',
        ],
        rima: 'a-b-a-b (-an / -ti)',
        penjelasan:
          'Rima "-awan/-an" pada baris 1 dan 3 serta "-jati/-hati" pada baris 2 dan 4 berpadu dengan kata ajakan "Mari menjaga".',
      },
    ],
    tipsBelajar:
      'Periksa dua huruf atau satu suku kata terakhir pada akhir baris 1–3 dan 2–4. Semakin mirip bunyinya, semakin merdu pantun terdengar.',
    latihanSingkat: {
      pertanyaan: 'Kata yang paling tepat berima sempurna dengan kata "pelita" untuk baris penutup pantun adalah...',
      pilihan: ['cita-cita', 'terang', 'belajar', 'sekolah'],
      jawabanBenar: 0,
      penjelasan: '"Pelita" dan "cita-cita" sama-sama berakhir dengan suku kata "-ta", menghasilkan rima yang halus dan tepat.',
    },
  },
  {
    id: 5,
    nomor: '5/5',
    judul: 'Langkah Menyusun & Berbalas Pantun',
    ringkasan:
      'Praktik menyusun pantun baru secara efektif (mulai dari isi lalu sampiran) serta etika berbalas pantun di SMK.',
    warnaAksen: '#FF80AB',
    warnaLatar: '#FFF0F5',
    poinUtama: [
      'Langkah 1 — Tentukan Tema & Jenis: Pilih apakah ingin membuat pantun nasihat, jenaka, atau penyemangat belajar di SMK.',
      'Langkah 2 — Tulis Bagian ISI Terlebih Dahulu (Baris 3 & 4): Susun pesan inti dengan 8–12 suku kata per baris dan akhiran bunyi yang jelas.',
      'Langkah 3 — Buat Bagian SAMPIRAN (Baris 1 & 2): Cari gambaran alam atau aktivitas sehari-hari yang akhiran bunyinya cocok dengan baris 3 dan 4.',
      'Langkah 4 — Uji Baca & Hitung Suku Kata: Bacakan dengan lantang untuk memastikan irama mengalir dan rima a-b-a-b sudah akurat.',
      'Etika Berbalas Pantun: Pihak penjawab menanggapi pesan atau rima dari pantun pembuka dengan bahasa santun, kreatif, dan saling menghargai.',
    ],
    contohPantun: [
      {
        baris: [
          'Ke bengkel pagi membawa kunci,',
          'Merakit mesin bersama kawan.',
          'Jika disiplin sudah teruji,',
          'Peluang kerja siap menawan.',
        ],
        rima: 'a-b-a-b (-ci/-ji & -an/-an)',
        penjelasan:
          'Contoh pantun bertema siswa SMK: baris 3–4 disusun terlebih dahulu tentang kedisiplinan kerja, lalu dibuat sampiran aktivitas bengkel sekolah.',
      },
    ],
    tipsBelajar:
      'Selalu tulis baris ke-3 dan ke-4 terlebih dahulu! Cara ini membuat pesan pantun tidak melenceng saat mencari kata berima.',
    latihanSingkat: {
      pertanyaan: 'Urutan langkah paling efektif saat mulai menulis sebuah pantun baru adalah...',
      pilihan: [
        'Menentukan tema, menulis isi (baris 3–4), lalu menyusun sampiran (baris 1–2)',
        'Menulis sampiran acak tanpa memikirkan pesan isi',
        'Menentukan rima setelah seluruh bait dibaca tanpa aturan',
        'Membuat 6 baris terlebih dahulu lalu menghapus 2 baris',
      ],
      jawabanBenar: 0,
      penjelasan:
        'Menulis bagian isi terlebih dahulu menjamin pesan pantun jelas, baru kemudian menyelaraskan bunyi sampiran.',
    },
  },
];

export const GAME1_ROUNDS: Game1Round[] = [
  {
    id: 1,
    tema: 'Semangat Belajar Siswa SMK',
    barisBenar: [
      'Pergi ke pasar membeli duku,',
      'Duku manis dimakan bersama.',
      'Rajin-rajinlah membaca buku,',
      'Agar ilmu bertambah utama.',
    ],
    petunjukMakna: 'Cari 2 baris sampiran tentang buah duku, lalu 2 baris isi ajakan membaca buku.',
    penjelasan:
      'Baris 1–2 (sampiran): duku (-ku) dan bersama (-ma). Baris 3–4 (isi): buku (-ku) dan utama (-ma) membentuk rima a-b-a-b.',
  },
  {
    id: 2,
    tema: 'Budi Pekerti & Kejujuran',
    barisBenar: [
      'Air jernih di dalam telaga,',
      'Tempat ikan berenang riang.',
      'Hati jujur paling berharga,',
      'Membuat hidup terasa tenang.',
    ],
    petunjukMakna: 'Pasangkan suasana telaga sebagai sampiran dengan pesan tentang hati yang jujur sebagai isi.',
    penjelasan:
      'Rima -ga pada telaga/berharga (baris 1 & 3) berpasangan dengan rima -ang pada riang/tenang (baris 2 & 4).',
  },
  {
    id: 3,
    tema: 'Gotong Royong di Bengkel & Kelas',
    barisBenar: [
      'Bunga seroja mekar di kali,',
      'Dipetik pagi saat berseri.',
      'Pekerjaan berat terasa ringan sekali,',
      'Bila dikerjakan bersama hari ini.',
    ],
    petunjukMakna: 'Susun sampiran tentang bunga seroja lebih dulu, diikuti pesan tentang kerja sama.',
    penjelasan:
      'Baris 1 dan 3 berakhir "-li" (kali/sekali), sedangkan baris 2 dan 4 berakhir "-ri/-ni" (berseri/hari ini).',
  },
  {
    id: 4,
    tema: 'Pantun Jenaka Persahabatan',
    barisBenar: [
      'Anak kancil makan ketupat,',
      'Duduk santai di bawah jambu.',
      'Katanya lari secepat kilat,',
      'Ternyata tertinggal sepatu baru.',
    ],
    petunjukMakna: 'Awali dengan kisah kancil sebagai sampiran, tutup dengan kelucuan tentang sepatu yang tertinggal.',
    penjelasan:
      'Baris 1 & 3 berima "-at" (ketupat/kilat), sedangkan baris 2 & 4 berima "-bu/-ru" (jambu/baru).',
  },
  {
    id: 5,
    tema: 'Menjaga Kesehatan Tubuh',
    barisBenar: [
      'Angin sepoi di tepi pantai,',
      'Ombak tenang menyapa karang.',
      'Olahraga pagi janganlah lalai,',
      'Supaya badan tetap bugar sekarang.',
    ],
    petunjukMakna: 'Mulai dengan pemandangan pantai sebagai sampiran, lalu ajakan berolahraga pagi sebagai isi.',
    penjelasan:
      'Rima "-ai" pada pantai/lalai (1 & 3) dan "-ang" pada karang/sekarang (2 & 4) tersusun rapi.',
  },
];

export const GAME2_ROUNDS: Game2Round[] = [
  {
    id: 1,
    baris: [
      'Berakit-rakit ke hulu,',
      'Berenang-renang ke tepian.',
      'Bersakit-sakit dahulu,',
      'Bersenang-senang kemudian.',
    ],
    jenisBenar: 'Pantun Nasihat',
    pilihan: ['Pantun Nasihat', 'Pantun Jenaka', 'Pantun Teka-Teki', 'Pantun Agama'],
    penjelasan:
      'Pantun klasik ini berisi nasihat agar kita mau bekerja keras dan berjuang terlebih dahulu sebelum menikmati kesuksesan.',
  },
  {
    id: 2,
    baris: [
      'Buah salak baru dipetik,',
      'Disimpan rapi di atas meja.',
      'Ada katak pandai berbisik,',
      'Minta diajari bermain gitar saja.',
    ],
    jenisBenar: 'Pantun Jenaka',
    pilihan: ['Pantun Adat', 'Pantun Jenaka', 'Pantun Kiasan', 'Pantun Nasihat'],
    penjelasan:
      'Isinya menggambarkan hal lucu dan mengundang tawa (katak meminta diajari bermain gitar), sehingga termasuk Pantun Jenaka.',
  },
  {
    id: 3,
    baris: [
      'Berlayar kapal ke Pulau Jawa,',
      'Membawa rempah penuh muatan.',
      'Kalau tuan memang berwibawa,',
      'Hewan apa berkaki delapan?',
    ],
    jenisBenar: 'Pantun Teka-Teki',
    pilihan: ['Pantun Nasihat', 'Pantun Teka-Teki', 'Pantun Agama', 'Pantun Jenaka'],
    penjelasan:
      'Baris ke-4 mengajukan pertanyaan yang harus ditebak pendengar (hewan berkaki delapan seperti laba-laba/gurita), ciri khas Pantun Teka-Teki.',
  },
  {
    id: 4,
    baris: [
      'Banyaklah bulan antara bulan,',
      'Tidak semulia bulan puasa.',
      'Banyaklah Tuhan antara tuhan,',
      'Tidak semulia Tuhan Yang Esa.',
    ],
    jenisBenar: 'Pantun Agama',
    pilihan: ['Pantun Kiasan', 'Pantun Agama', 'Pantun Jenaka', 'Pantun Teka-Teki'],
    penjelasan:
      'Isinya membahas keagungan Tuhan Yang Esa serta kemuliaan ibadah bulan puasa, ciri utama Pantun Agama.',
  },
  {
    id: 5,
    baris: [
      'Naik perahu di sungai Siak,',
      'Dayung pelan menuju muara.',
      'Sudah tahu perahu retak,',
      'Mengapa masih mengarung samudra?',
    ],
    jenisBenar: 'Pantun Kiasan',
    pilihan: ['Pantun Kiasan', 'Pantun Jenaka', 'Pantun Teka-Teki', 'Pantun Perkenalan'],
    penjelasan:
      'Pantun ini menggunakan perumpamaan "perahu retak mengarung samudra" untuk menyindir atau menasihati secara halus (Pantun Kiasan).',
  },
  {
    id: 6,
    baris: [
      'Lebat daun bunga tanjung,',
      'Berbau harum bunga cempaka.',
      'Adat dijaga pusaka dijunjung,',
      'Baru terpelihara marwah bangsa.',
    ],
    jenisBenar: 'Pantun Adat',
    pilihan: ['Pantun Jenaka', 'Pantun Adat', 'Pantun Teka-Teki', 'Pantun Muda-Mudi'],
    penjelasan:
      'Bagian isi menekankan pentingnya menjaga adat istiadat dan kehormatan budaya warisan leluhur (Pantun Adat).',
  },
];

export const GAME3_ROUNDS: Game3Round[] = [
  {
    id: 1,
    barisLengkap: [
      'Beli batik di Kota Solo,',
      'Coraknya indah dipandang mata.',
      'Jangan malas menuntut ilmu,',
      'Bekal berguna sepanjang usia.',
    ],
    indeksKosong: 2,
    petunjukRima: 'Baris ke-3 harus berima sama dengan "Solo" (-o/-u yang serasi) dan sesuai makna baris ke-4.',
    pilihan: [
      'Jangan malas menuntut ilmu,',
      'Mari bermain sepanjang waktu,',
      'Banyaklah tidur di hari minggu,',
      'Pergi ke kebun memetik jambu,',
    ],
    jawabanBenar: 0,
    penjelasan:
      '"Jangan malas menuntut ilmu," berkesinambungan makna dengan "Bekal berguna sepanjang usia." dan berbunyi vokal belakang serasi dengan baris 1.',
  },
  {
    id: 2,
    barisLengkap: [
      'Terang bulan di malam hari,',
      'Cahaya indah di atas bukit.',
      'Jaga selalu tutur pekerti,',
      'Agar disayang kawan sedikit demi sedikit.',
    ],
    indeksKosong: 2,
    petunjukRima: 'Cari baris ke-3 yang berakhiran "-ri" atau "-ti" (sama seperti "hari") dan bertema sopan santun.',
    pilihan: [
      'Jaga selalu tutur pekerti,',
      'Beli sepatu di toko besi,',
      'Makan mangga di pinggir kali,',
      'Naik kereta sampai ke kota,',
    ],
    jawabanBenar: 0,
    penjelasan:
      '"Jaga selalu tutur pekerti," memiliki rima "-ti" yang berpadanan dengan "-ri" pada baris 1 dan selaras dengan isi baris 4.',
  },
  {
    id: 3,
    barisLengkap: [
      'Pohon kelapa di pinggir pantai,',
      'Daunnya melambai ditiup angin.',
      'Jika tugas segera selesai,',
      'Hati pun lega tanpa beban lain.',
    ],
    indeksKosong: 3,
    petunjukRima: 'Baris ke-4 harus berakhiran "-in" (seperti "angin" pada baris ke-2) dan melengkapi kalimat syarat baris ke-3.',
    pilihan: [
      'Hati pun lega tanpa beban lain.',
      'Ayo kita pergi ke kebun durian.',
      'Rumah bersih disapu setiap pagi.',
      'Burung berkicau di atas dahan.',
    ],
    jawabanBenar: 0,
    penjelasan:
      'Baris "Hati pun lega tanpa beban lain." berakhiran "-in" yang serasi dengan "angin" (baris 2) serta menuntaskan makna baris 3.',
  },
  {
    id: 4,
    barisLengkap: [
      'Minum jamu di pagi hari,',
      'Tambah madu agar bertenaga.',
      'Hormati guru sepenuh hati,',
      'Ilmu berkah sepanjang masa.',
    ],
    indeksKosong: 1,
    petunjukRima: 'Lengkapi baris ke-2 (sampiran) agar rimanya "-ga/-sa" selaras dengan "masa" pada baris ke-4.',
    pilihan: [
      'Tambah madu agar bertenaga.',
      'Pergi sekolah naik sepeda.',
      'Jalan santai bersama keluarga besar.',
      'Makan roti dengan selai stroberi.',
    ],
    jawabanBenar: 0,
    penjelasan:
      '"Tambah madu agar bertenaga." menyambung konteks jamu di baris 1 sekaligus berakhiran vokal "-a" selaras dengan baris 4.',
  },
  {
    id: 5,
    barisLengkap: [
      'Kayuh sepeda keliling taman,',
      'Udara segar menyejukkan jiwa.',
      'Jadilah siswa yang beriman,',
      'Cerdas pikiran mulia akhlaknya.',
    ],
    indeksKosong: 2,
    petunjukRima: 'Cari baris ke-3 yang berakhiran "-an" (sama dengan "taman") dan mengantar pesan baris ke-4.',
    pilihan: [
      'Jadilah siswa yang beriman,',
      'Duduk termenung di teras rumah,',
      'Membeli buah di pasar raya,',
      'Berlari cepat mengejar waktu,',
    ],
    jawabanBenar: 0,
    penjelasan:
      '"Jadilah siswa yang beriman," berima "-an" sama persis dengan "taman" pada baris 1 dan berlanjut logis ke baris 4.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    topik: 'Pengertian Pantun',
    pertanyaan: 'Pantun merupakan salah satu bentuk karya sastra lama Nusantara yang berasal dari tradisi lisan masyarakat...',
    pilihan: ['Melayu', 'Eropa Klasik', 'Yunani Kuno', 'Mesopotamia'],
    jawabanBenar: 0,
    pembahasan: 'Pantun berasal dari tradisi lisan masyarakat Melayu Nusantara dan diakui UNESCO sebagai Warisan Budaya Takbenda.',
  },
  {
    id: 2,
    topik: 'Struktur Pantun',
    pertanyaan: 'Jumlah baris yang wajib dimiliki oleh satu bait pantun baku adalah...',
    pilihan: ['2 baris', '4 baris', '6 baris', '8 baris'],
    jawabanBenar: 1,
    pembahasan: 'Setiap satu bait pantun baku terdiri atas tepat 4 baris (larik): 2 baris sampiran dan 2 baris isi.',
  },
  {
    id: 3,
    topik: 'Struktur Pantun',
    pertanyaan: 'Baris ke-1 dan ke-2 dalam sebuah pantun disebut...',
    pilihan: ['Isi', 'Amanat', 'Sampiran', 'Bait'],
    jawabanBenar: 2,
    pembahasan: 'Baris ke-1 dan ke-2 adalah sampiran yang berfungsi menyiapkan rima dan imaji sebelum bagian isi.',
  },
  {
    id: 4,
    topik: 'Struktur Pantun',
    pertanyaan: 'Pesan atau amanat pokok yang ingin disampaikan oleh pembuat pantun terdapat pada...',
    pilihan: ['Baris ke-1 dan ke-2', 'Baris ke-2 dan ke-3', 'Baris ke-3 dan ke-4', 'Judul pantun'],
    jawabanBenar: 2,
    pembahasan: 'Bagian isi pantun selalu berada pada baris ke-3 dan ke-4.',
  },
  {
    id: 5,
    topik: 'Rima Pantun',
    pertanyaan: 'Pola persajakan atau rima akhir yang benar pada pantun adalah...',
    pilihan: ['a-a-a-a', 'a-b-b-a', 'a-b-a-b', 'a-a-b-b'],
    jawabanBenar: 2,
    pembahasan: 'Pantun memiliki pola rima silang a-b-a-b, artinya akhir baris 1 sama dengan baris 3 dan akhir baris 2 sama dengan baris 4.',
  },
  {
    id: 6,
    topik: 'Suku Kata',
    pertanyaan: 'Rentang jumlah suku kata yang ideal pada setiap baris pantun adalah...',
    pilihan: ['3–5 suku kata', '8–12 suku kata', '15–20 suku kata', '22–28 suku kata'],
    jawabanBenar: 1,
    pembahasan: 'Agar berirama merdu dan nyaman dibaca, setiap baris pantun terdiri atas 8 sampai 12 suku kata.',
  },
  {
    id: 7,
    topik: 'Jenis Pantun',
    pertanyaan: 'Perhatikan kutipan pantun berikut! Jenis pantun tersebut adalah...',
    kutipanPantun: [
      'Pergi ke kebun memetik manggis,',
      'Jangan lupa membawa keranjang.',
      'Buat apa berwajah manis,',
      'Kalau sembahyang selalu jarang.',
    ],
    pilihan: ['Pantun Jenaka', 'Pantun Agama', 'Pantun Teka-Teki', 'Pantun Kiasan'],
    jawabanBenar: 1,
    pembahasan: 'Bagian isi mengingatkan pentingnya melaksanakan ibadah sembahyang, sehingga termasuk Pantun Agama.',
  },
  {
    id: 8,
    topik: 'Jenis Pantun',
    pertanyaan: 'Perhatikan pantun berikut! Apa jenis pantun di bawah ini?',
    kutipanPantun: [
      'Buah cempedak di luar pagar,',
      'Ambil galah tolong jolokkan.',
      'Saya budak baru belajar,',
      'Kalau salah tolong tunjukkan.',
    ],
    pilihan: ['Pantun Nasihat / Rendah Hati', 'Pantun Teka-Teki', 'Pantun Jenaka', 'Pantun Kiasan'],
    jawabanBenar: 0,
    pembahasan: 'Pantun terkenal ini menyampaikan pesan ketekunan dan kerendahan hati seorang pelajar (Pantun Nasihat).',
  },
  {
    id: 9,
    topik: 'Jenis Pantun',
    pertanyaan: 'Pantun yang bertujuan menghibur pendengar dengan kisah atau tingkah lucu yang sopan disebut...',
    pilihan: ['Pantun Adat', 'Pantun Jenaka', 'Pantun Kepahlawanan', 'Pantun Dagang'],
    jawabanBenar: 1,
    pembahasan: 'Pantun Jenaka berisi kelucuan yang mendidik dan mencairkan suasana.',
  },
  {
    id: 10,
    topik: 'Analisis Rima',
    pertanyaan: 'Manakah pasangan kata berikut yang membentuk rima a-b-a-b paling tepat pada baris 1 dan baris 3?',
    pilihan: [
      'melati — sekolah',
      'pelangi — sejati',
      'angin — rumah',
      'hutan — sungai',
    ],
    jawabanBenar: 1,
    pembahasan: '"Pelangi" dan "sejati" sama-sama berakhir dengan bunyi vokal "-i" (rima yang serasi).',
  },
  {
    id: 11,
    topik: 'Melengkapi Pantun',
    pertanyaan: 'Lengkapi baris ke-4 pantun berikut agar rima dan maknanya tepat!',
    kutipanPantun: [
      'Beli baju berwarna biru,',
      'Dipakai pergi ke kota Medan.',
      'Patuhi selalu nasihat guru,',
      '...',
    ],
    pilihan: [
      'Agar hidup menjadi teladan.',
      'Bunga mawar tumbuh di taman.',
      'Naik perahu sampai ke seberang.',
      'Jangan lupa makan makanan ringan.',
    ],
    jawabanBenar: 0,
    pembahasan: '"Agar hidup menjadi teladan." berima "-an" sama dengan "Medan" pada baris ke-2 dan melengkapi pesan menghormati guru.',
  },
  {
    id: 12,
    topik: 'Melengkapi Pantun',
    pertanyaan: 'Lengkapi baris ke-3 pantun berikut agar berima dan bermakna padu!',
    kutipanPantun: [
      'Jalan santai di hari Minggu,',
      'Sambil melihat burung kenari.',
      '...',
      'Agar sukses di kemudian hari.',
    ],
    pilihan: [
      'Jangan pernah berhenti menuntut ilmu,',
      'Buah mangga rasanya manis sekali,',
      'Mari memancing di tepi kali,',
      'Udara pagi terasa sangat dingin,',
    ],
    jawabanBenar: 0,
    pembahasan: '"Jangan pernah berhenti menuntut ilmu," berakhir bunyi vokal "-u" serasi dengan "Minggu" (baris 1) serta menyambung baris 4.',
  },
  {
    id: 13,
    topik: 'Menyusun Pantun',
    pertanyaan: 'Urutan baris yang benar untuk membentuk pantun padu dari larik acak berikut adalah...\n(1) Supaya cerdas di masa depan.\n(2) Ke pasar pagi membeli ketan.\n(3) Rajin belajar setiap hari,\n(4) Ketan dimakan bersama teman.',
    pilihan: ['(2)-(4)-(3)-(1)', '(3)-(1)-(2)-(4)', '(2)-(3)-(4)-(1)', '(4)-(2)-(1)-(3)'],
    jawabanBenar: 0,
    pembahasan: 'Sampiran: (2) ketan — (4) teman. Isi: (3) hari — (1) depan. Rima (2)-(4)-(3)-(1) padu dan tepat.',
  },
  {
    id: 14,
    topik: 'Jenis Pantun',
    pertanyaan: 'Pantun berikut termasuk jenis pantun apa?',
    kutipanPantun: [
      'Kalau tuan pergi ke kedai,',
      'Belikan saya buah kedondong.',
      'Kalau tuan memanglah pandai,',
      'Binatang apa tanduk di hidung?',
    ],
    pilihan: ['Pantun Teka-Teki', 'Pantun Kiasan', 'Pantun Agama', 'Pantun Jenaka'],
    jawabanBenar: 0,
    pembahasan: 'Isinya menanyakan tebakan ("binatang apa tanduk di hidung?" → badak), sehingga disebut Pantun Teka-Teki.',
  },
  {
    id: 15,
    topik: 'Kaidah Kebahasaan',
    pertanyaan: 'Fungsi utama penggunaan konjungsi syarat seperti "jika" atau "kalau" pada isi pantun nasihat adalah...',
    pilihan: [
      'Menghubungkan tindakan dan akibat yang diharapkan',
      'Memanjangkan jumlah suku kata menjadi dua puluh',
      'Menghilangkan aturan rima akhir',
      'Mengubah pantun menjadi puisi bebas modern',
    ],
    jawabanBenar: 0,
    pembahasan: 'Konjungsi syarat seperti "jika" dan "kalau" menunjukkan hubungan sebab-akibat agar nasihat mudah dipahami.',
  },
  {
    id: 16,
    topik: 'Menulis Pantun',
    pertanyaan: 'Saat menulis pantun baru, bagian yang sebaiknya disusun lebih dulu agar amanatnya terarah adalah...',
    pilihan: ['Bagian isi (baris 3 dan 4)', 'Bagian sampiran saja', 'Judul panjang pantun', 'Catatan kaki'],
    jawabanBenar: 0,
    pembahasan: 'Menulis bagian isi terlebih dahulu memudahkan penulis menentukan rima dan makna sebelum mencari sampiran yang cocok.',
  },
  {
    id: 17,
    topik: 'Jenis Pantun',
    pertanyaan: 'Perhatikan pantun berikut! Pesan utama yang terkandung pada isinya adalah...',
    kutipanPantun: [
      'Ke hulu membuat pagar,',
      'Jangan terpotong batang durian.',
      'Cari guru tempat belajar,',
      'Supaya jangan sesal kemudian.',
    ],
    pilihan: [
      'Pentingnya berguru dan belajar agar tidak menyesal nanti',
      'Cara memotong batang durian di kebun',
      'Ajakan membuat pagar kayu di sungai',
      'Larangan bepergian ke daerah hulu',
    ],
    jawabanBenar: 0,
    pembahasan: 'Pesan pantun selalu dibaca pada bagian isi (baris 3–4): anjuran mencari guru untuk belajar supaya tidak menyesal.',
  },
  {
    id: 18,
    topik: 'Berbalas Pantun',
    pertanyaan: 'Dalam tradisi berbalas pantun Melayu, hal terpenting yang perlu diperhatikan penjawab pantun adalah...',
    pilihan: [
      'Menanggapi pesan pantun pembuka dengan santun dan rima tepat',
      'Membaca baris sampiran saja tanpa menjawab isi',
      'Menggunakan kalimat kasar agar terlihat lucu',
      'Mengubah jumlah baris menjadi dua baris saja',
    ],
    jawabanBenar: 0,
    pembahasan: 'Berbalas pantun mengutamakan ketepatan tanggapan isi, kelancaran rima a-b-a-b, dan kesantunan bahasa.',
  },
  {
    id: 19,
    topik: 'Perbedaan Puisi Lama',
    pertanyaan: 'Apa perbedaan utama antara pantun dengan syair dalam sastra Melayu lama?',
    pilihan: [
      'Pantun bersajak a-b-a-b dengan sampiran-isi, sedangkan syair bersajak a-a-a-a dan seluruh baris adalah isi',
      'Pantun terdiri dari 2 baris, sedangkan syair 10 baris',
      'Pantun tidak memiliki rima, sedangkan syair berima silang',
      'Pantun hanya untuk anak-anak, sedangkan syair hanya teka-teki',
    ],
    jawabanBenar: 0,
    pembahasan: 'Pantun berima a-b-a-b (baris 1–2 sampiran, 3–4 isi), sedangkan syair berima a-a-a-a dan keempat barisnya berupa isi.',
  },
  {
    id: 20,
    topik: 'Penerapan di SMK',
    pertanyaan: 'Perhatikan pantun bertema SMK berikut! Mana kesimpulan sikap kerja yang tepat sesuai isi pantun?',
    kutipanPantun: [
      'Rapi tersusun alat di meja,',
      'Lampu bengkel menyala terang.',
      'Disiplin waktu saat bekerja,',
      'Hasil karya dibanggakan orang.',
    ],
    pilihan: [
      'Ketepatan waktu dan disiplin menghasilkan karya yang membanggakan',
      'Pekerjaan bengkel sebaiknya ditunda hingga sore',
      'Lampu terang lebih penting daripada kedisiplinan',
      'Alat kerja tidak perlu dirapikan setelah praktik',
    ],
    jawabanBenar: 0,
    pembahasan: 'Baris 3–4 menekankan bahwa kedisiplinan waktu saat bekerja menghasilkan karya terbaik yang membanggakan.',
  },
];
