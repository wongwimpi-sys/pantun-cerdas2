import {AppView, HelpGuide} from '../types';

export const HELP_GUIDES: Record<AppView, HelpGuide> = {
  beranda: {
    id: 'beranda',
    judulFitur: 'Halaman Beranda PANTUN CERDAS',
    tujuanFitur:
      'Memperkenalkan aplikasi pembelajaran pantun Melayu untuk siswa SMK kelas X, mencatat identitas siswa, serta menampilkan grafik nilai dan peringkat siswa dari Supabase.',
    langkahPenggunaan: [
      'Masukkan nama lengkap pada kolom yang tersedia.',
      'Klik tombol MULAI BELAJAR untuk masuk ke aplikasi.',
      'Lihat grafik nilai siswa dan daftar peringkat nilai tertinggi di bagian bawah beranda.',
      'Setelah masuk, pilih menu yang ingin dipelajari dan gunakan menu navigasi untuk berpindah halaman.',
    ],
    caraMenyelesaikan:
      'Ketik nama lengkap kamu dengan benar pada kolom nama, lalu tekan tombol MULAI BELAJAR agar seluruh progres materi, skor game, dan nilai kuis tersimpan ke Supabase atas namamu.',
    keteranganTombol: [
      {nama: 'MULAI BELAJAR', fungsi: 'Menyimpan nama siswa dan masuk ke menu utama aplikasi.'},
      {nama: 'Muat Ulang Data', fungsi: 'Memperbarui grafik nilai dan peringkat siswa terbaru dari Supabase.'},
      {nama: 'PETUNJUK PENGGUNAAN / ?', fungsi: 'Membuka panduan cara memakai halaman beranda.'},
      {nama: 'Suara Aktif/Nonaktif', fungsi: 'Mengaktifkan atau mematikan suara notifikasi jawaban.'},
    ],
  },
  menu: {
    id: 'menu',
    judulFitur: 'Menu Utama Pembelajaran',
    tujuanFitur:
      'Menjadi pusat navigasi untuk memilih Materi Ajar, LKPD 1, 2, dan 3, Kuis Sumatif (20 Soal), dan halaman Hasil Belajar.',
    langkahPenggunaan: [
      'Lihat ringkasan progres belajar kamu di bagian atas menu.',
      'Pilih kartu Materi Ajar untuk mempelajari konsep pantun terlebih dahulu.',
      'Kerjakan LKPD 1, LKPD 2, dan LKPD 3 untuk mengasah keterampilan.',
      'Kerjakan Kuis Sumatif 20 Soal dan cek Hasil Belajar kamu.',
    ],
    caraMenyelesaikan:
      'Selesaikan seluruh 5 materi ajar, kerjakan ketiga LKPD interaktif, lalu selesaikan Kuis Sumatif 20 Soal hingga memperoleh nilai terbaik.',
    keteranganTombol: [
      {nama: 'Buka Materi Ajar', fungsi: 'Masuk ke 5 modul materi pantun kelas X.'},
      {nama: 'Kerjakan LKPD 1 / 2 / 3', fungsi: 'Membuka lembar kerja Susun, Tebak Jenis, atau Lengkapi Pantun.'},
      {nama: 'Buka Kuis Sumatif', fungsi: 'Menuju halaman persiapan kuis sumatif pilihan ganda.'},
      {nama: 'Lihat Hasil Belajar', fungsi: 'Melihat nilai kuis sumatif, riwayat LKPD, dan pembahasan soal.'},
      {nama: 'KEMBALI KE BERANDA', fungsi: 'Kembali ke halaman awal untuk melihat grafik nilai kelas.'},
      {nama: 'KELUAR', fungsi: 'Mengakhiri sesi siswa saat ini dan kembali ke Beranda untuk ganti pengguna.'},
    ],
  },
  materi: {
    id: 'materi',
    judulFitur: 'Menu Materi Ajar Pantun',
    tujuanFitur:
      'Membantu siswa SMK kelas X memahami pengertian, struktur, jenis-jenis, kaidah kebahasaan, serta cara menyusun pantun secara bertahap (1/5 hingga 5/5).',
    langkahPenggunaan: [
      'Pilih salah satu kartu materi yang tersedia.',
      'Baca materi secara berurutan.',
      'Perhatikan contoh pantun dan penjelasannya.',
      'Klik tombol SELANJUTNYA untuk menuju materi berikutnya.',
      'Klik tombol SEBELUMNYA untuk mengulang materi.',
      'Kerjakan latihan singkat setelah mempelajari materi.',
      'Pastikan semua lima materi telah dipelajari.',
    ],
    caraMenyelesaikan:
      'Baca kelima materi dari indikator progres 1/5 sampai 5/5 dan jawab latihan singkat di bagian bawah setiap materi untuk menandai materi selesai.',
    keteranganTombol: [
      {nama: 'Kartu Materi (1–5)', fungsi: 'Membuka topik materi ajar tertentu secara langsung.'},
      {nama: 'SEBELUMNYA', fungsi: 'Kembali ke materi sebelumnya untuk mengulang bacaan.'},
      {nama: 'SELANJUTNYA', fungsi: 'Melanjutkan ke materi berikutnya dan mencatat progres.'},
      {nama: 'Periksa Latihan Singkat', fungsi: 'Mengecek jawaban latihan pemahaman di akhir materi.'},
      {nama: 'KEMBALI KE MENU', fungsi: 'Kembali ke daftar menu utama.'},
    ],
  },
  game1: {
    id: 'game1',
    judulFitur: 'LKPD 1: Susun Pantun',
    tujuanFitur:
      'Melatih ketelitian siswa dalam menyusun baris sampiran dan isi pantun sesuai urutan struktur serta rima a-b-a-b.',
    langkahPenggunaan: [
      'Klik tombol MULAI BERMAIN.',
      'Perhatikan empat baris pantun yang ditampilkan secara acak.',
      'Susun baris pantun menjadi urutan yang benar.',
      'Gunakan fitur drag and drop atau tombol naik-turun.',
      'Klik tombol PERIKSA JAWABAN.',
      'Baca feedback yang diberikan.',
      'Lihat skor yang diperoleh.',
      'Klik ULANGI jika ingin mengerjakan kembali.',
    ],
    caraMenyelesaikan:
      'Selesaikan seluruh ronde penyusunan pantun pada LKPD 1. Setiap ronde bernilai maksimal 20 poin hingga total skor 100.',
    keteranganTombol: [
      {nama: 'MULAI BERMAIN', fungsi: 'Memulai aktivitas LKPD 1 Susun Pantun dari ronde pertama.'},
      {nama: 'Naik / Turun (▲ / ▼)', fungsi: 'Memindahkan posisi baris pantun ke atas atau ke bawah.'},
      {nama: 'PERIKSA JAWABAN', fungsi: 'Mengecek apakah urutan baris pantun sudah tepat.'},
      {nama: 'RONDE BERIKUTNYA', fungsi: 'Berpindah ke soal susun pantun selanjutnya.'},
      {nama: 'ULANGI', fungsi: 'Mengulang LKPD 1 dari awal untuk meraih skor lebih tinggi.'},
    ],
  },
  game2: {
    id: 'game2',
    judulFitur: 'LKPD 2: Tebak Jenis Pantun',
    tujuanFitur:
      'Menguji kemampuan siswa mengidentifikasi jenis pantun (Nasihat, Jenaka, Teka-Teki, Kiasan, Agama, dan Adat) berdasarkan isi dan pesannya.',
    langkahPenggunaan: [
      'Klik tombol MULAI BERMAIN.',
      'Baca pantun yang ditampilkan.',
      'Pahami isi dan pesan pantun.',
      'Pilih jenis pantun yang paling sesuai.',
      'Klik tombol JAWAB.',
      'Perhatikan feedback dan penjelasan.',
      'Kumpulkan poin sebanyak-banyaknya.',
    ],
    caraMenyelesaikan:
      'Jawab seluruh pertanyaan tebak jenis pantun pada LKPD 2 sampai akhir ronde. Setiap jawaban benar menambah skor kamu.',
    keteranganTombol: [
      {nama: 'MULAI BERMAIN', fungsi: 'Memulai aktivitas LKPD 2 Tebak Jenis Pantun.'},
      {nama: 'Pilihan Jenis Pantun', fungsi: 'Memilih salah satu jenis pantun yang dianggap tepat.'},
      {nama: 'JAWAB', fungsi: 'Mengirimkan pilihan dan menampilkan feedback serta penjelasan.'},
      {nama: 'SOAL BERIKUTNYA', fungsi: 'Melanjutkan ke pantun berikutnya.'},
      {nama: 'ULANGI', fungsi: 'Memulai ulang LKPD 2 dari awal.'},
    ],
  },
  game3: {
    id: 'game3',
    judulFitur: 'LKPD 3: Lengkapi Pantun',
    tujuanFitur:
      'Melatih keterampilan siswa melengkapi bagian pantun yang rumpang dengan memperhatikan kecocokan rima (bunyi akhir) dan keselarasan makna.',
    langkahPenggunaan: [
      'Klik tombol MULAI BERMAIN.',
      'Baca pantun yang sebagian barisnya dikosongkan.',
      'Perhatikan hubungan makna dan bunyi.',
      'Pilih atau susun baris yang paling sesuai.',
      'Klik tombol PERIKSA.',
      'Baca penjelasan jawaban.',
      'Lihat skor akhir LKPD 3.',
    ],
    caraMenyelesaikan:
      'Lengkapi seluruh pantun rumpang pada LKPD 3 hingga ronde terakhir dan raih skor maksimal 100.',
    keteranganTombol: [
      {nama: 'MULAI BERMAIN', fungsi: 'Memulai aktivitas LKPD 3 Lengkapi Pantun.'},
      {nama: 'Kartu Pilihan Baris', fungsi: 'Memilih baris pelengkap pantun yang sesuai rima dan makna.'},
      {nama: 'PERIKSA', fungsi: 'Memeriksa jawaban yang dipilih dan menampilkan pembahasan.'},
      {nama: 'TANTANGAN BERIKUTNYA', fungsi: 'Melanjutkan ke pantun rumpang selanjutnya.'},
      {nama: 'ULANGI', fungsi: 'Mengulang kembali LKPD 3 Lengkapi Pantun.'},
    ],
  },
  kuis: {
    id: 'kuis',
    judulFitur: 'Menu Kuis Sumatif (20 Soal)',
    tujuanFitur:
      'Mengukur penguasaan siswa terhadap seluruh materi pantun Melayu kelas X melalui 20 soal pilihan ganda dengan penilaian otomatis.',
    langkahPenggunaan: [
      'Pastikan nama siswa sudah benar.',
      'Kuis terdiri atas 20 soal pilihan ganda.',
      'Setiap soal memiliki empat pilihan jawaban.',
      'Pilih satu jawaban yang dianggap paling tepat.',
      'Gunakan tombol SOAL BERIKUTNYA untuk melanjutkan.',
      'Gunakan tombol SOAL SEBELUMNYA jika ingin memeriksa soal sebelumnya.',
      'Jawaban yang telah dipilih akan tersimpan selama pengerjaan.',
      'Perhatikan indikator nomor soal yang sudah dijawab.',
      'Setelah seluruh soal selesai, klik SELESAIKAN KUIS.',
      'Konfirmasi pengumpulan jawaban.',
      'Hasil nilai akan ditampilkan secara otomatis.',
    ],
    caraMenyelesaikan:
      'Jawab seluruh 20 soal dari nomor 1 sampai 20, periksa indikator nomor soal agar tidak ada yang terlewat, lalu klik SELESAIKAN KUIS dan konfirmasi.',
    peringatan: 'Pastikan semua soal sudah dijawab sebelum mengakhiri kuis.',
    keteranganTombol: [
      {nama: 'MULAI KUIS', fungsi: 'Membuka lembar pengerjaan 20 soal kuis.'},
      {nama: 'Nomor Soal (1–20)', fungsi: 'Berpindah cepat ke nomor soal tertentu dan melihat status dijawab.'},
      {nama: 'SOAL SEBELUMNYA', fungsi: 'Kembali ke soal sebelumnya untuk memeriksa jawaban.'},
      {nama: 'SOAL BERIKUTNYA', fungsi: 'Berpindah ke soal selanjutnya.'},
      {nama: 'SELESAIKAN KUIS', fungsi: 'Membuka konfirmasi pengumpulan jawaban dan menghitung nilai akhir.'},
    ],
  },
  hasil: {
    id: 'hasil',
    judulFitur: 'Menu Hasil Belajar',
    tujuanFitur:
      'Menampilkan nilai kuis, jumlah jawaban benar dan salah, riwayat permainan edukatif, serta pembahasan detail untuk belajar dari kesalahan.',
    langkahPenggunaan: [
      'Masuk ke menu HASIL BELAJAR.',
      'Lihat nilai kuis yang telah diperoleh.',
      'Perhatikan jumlah jawaban benar dan salah.',
      'Lihat riwayat permainan.',
      'Gunakan tombol LIHAT PEMBAHASAN untuk mempelajari kesalahan.',
      'Gunakan tombol KEMBALI untuk menuju halaman utama.',
    ],
    caraMenyelesaikan:
      'Tinjau pencapaian nilaimu dan pelajari pembahasan soal kuis yang masih salah agar pemahamanmu semakin mantap.',
    keteranganTombol: [
      {nama: 'LIHAT PEMBAHASAN', fungsi: 'Menampilkan kunci jawaban dan penjelasan lengkap 20 soal kuis.'},
      {nama: 'KEMBALI KE MENU', fungsi: 'Kembali ke menu utama pembelajaran.'},
      {nama: 'KEMBALI KE BERANDA', fungsi: 'Kembali ke halaman beranda awal aplikasi.'},
    ],
  },
};
