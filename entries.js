// ✏️ TAMBAH / EDIT CERITA DI SINI
// 1 kotak = 1 hari. Copy satu blok { ... }, taruh paling atas, lalu isi.
// date  : format TAHUN-BULAN-TANGGAL (contoh 2026-12-09)
// photo : opsional. Upload foto ke folder "foto", tulis "foto/namafile.jpg". Kalau gak ada foto, hapus barisnya.
const ENTRIES = [
  {
    date: "2026-12-09",
    title: "Hari pertama",
    text: "kan ",
  },
  {
    date: "2026-12-08",
    title: "Hari pertama",
    text: "kan ",
  },
  {
    date: "2026-12-07",
    title: "Hari pertama",
    text: "kan ",
  },
  {
    date: "2026-12-06",
    title: "Hari pertama",
    text: "kan ",
  },
  {
    date: "2026-12-05",
    title: "Hari pertama",
    text: "kan ",
  },
  {
    date: "2026-12-04",
    title: "Hari pertama",
    text: "kan ",
  },
  {
    date: "2026-12-03",
    title: "Hari pertama",
    text: "kan ",
  },
  {
    date: "2026-12-02",
    title: "Hari pertama",
    text: "kan ",
  },
  {
    date: "2026-12-01",
    title: "Hari pertama",
    text: "kan ",
  },
  {
    date: "2026-11-30",
    title: "Hari pertama",
    text: "kan ",
  },
  {
    date: "2026-11-29",
    title: "Hari pertama",
    text: "kan ",
  },
  {
    date: "2026-11-28",
    title: "Hari pertama",
    text: "kan ",
  },
  {
    date: "2026-11-27",
    title: "Hari pertama",
    text: "kan ",
  },
  {
    date: "2026-11-26",
    title: "Hari pertama",
    text: "kan ",
  },
  {
    date: "2026-11-25",
    title: "Hari pertama",
    text: "kan ",
  },
  {
    date: "2026-11-24",
    title: "Hari pertama",
    text: "kan ",
  },
  {
    date: "2026-11-23",
    title: "Hari pertama",
    text: "kan ",
  },
  {
    date: "2026-11-22",
    title: "Hari pertama",
    text: "kan ",
  },
  {
    date: "2026-11-21",
    title: "Hari pertama",
    text: "kan ",
  },
  {
    date: "2026-11-20",
    title: "Hari pertama",
    text: "kan ",
  },
  {
    date: "2026-11-19",
    title: "Hari pertama",
    text: "kan ",
  },
  {
    date: "2026-11-18",
    title: "Hari pertama",
    text: "kan ",
  },
  {
    date: "2026-11-17",
    title: "Menunggu Sesuatu yang tidak datang",
    text: "Aku masih berharap ada pesan darimu. Setiap kali membuka ponsel, selalu ada sedikit harapan yang muncul. Mungkin hari ini kamu akan menghubungiku. Mungkin kamu juga sedang memikirkan aku. Tapi sampai hari ini berakhir, tetap nggak ada kabar.",
  },
  {
    date: "2026-11-16",
    title: "Hari pertama tanpa kabar",
    text: "Hari ini nggak ada kabar darimu. Nggak ada percakapan, nggak ada pesan, nggak ada apa-apa. Rasanya aneh ketika seseorang yang sebelumnya menjadi bagian dari keseharian tiba-tiba nggak ada lagi. Aku masih beberapa kali melihat ponsel, berharap ada sesuatu darimu. Tapi ternyata nggak ada.",
  },
    {
    date: "2026-11-15",
    title: "Aku belum siap kehilangan",
    text: "Aku masih belum bisa memahami bagaimana semuanya bisa berubah secepat ini. Ada banyak hal yang sebenarnya ingin aku bicarakan denganmu, tetapi aku juga nggak tahu harus mulai dari mana. Aku masih berharap keadaan bisa membaik. Aku masih ingin percaya kalau ini bukan benar-benar akhir dari semuanya.",
  },
    {
    date: "2026-11-14",
    title: "Hanya bisa mengingat",
    text: "Hari ini pikiranku dipenuhi hal-hal kecil yang pernah terjadi. Percakapan sederhana, perhatian kecil, candaan, dan hal-hal yang mungkin bagi orang lain biasa saja. Sekarang semuanya terasa mahal. Ternyata sesuatu yang dulu bisa aku dapatkan kapan saja, sekarang cuma bisa aku ingat.",
  },
  {
    date: "2026-11-13",
    title: "Masih ada harapan, mungkin(?) hehe",
    text: "Aku masih berharap semuanya bisa diperbaiki. Mungkin kamu cuma butuh waktu. Mungkin keadaan sedang nggak berpihak. Mungkin suatu hari nanti kita bisa bicara lagi tanpa harus merasa kehilangan satu sama lain. Aku tahu kemungkinan itu belum tentu ada, tapi untuk sekarang aku masih ingin percaya.",
  },
  {
    date: "2026-11-12",
    title: "Jujur, hari yang berat",
    text: "Hari ini aku nangis lagi. Entah sudah berapa kali. Aku berusaha menjalani aktivitas seperti biasa, tersenyum seperti nggak terjadi apa-apa, padahal ada sesuatu di dalam diriku yang rasanya berantakan. Capek juga berpura-pura baik-baik saja.",
  },
  {
    date: "2026-11-11",
    title: "Why always me??",
    text: "Aku mulai mempertanyakan diri sendiri. Apa aku memang sesulit itu untuk dipertahankan? Apa selama ini aku nggak cukup baik? Apa ada sesuatu dalam diriku yang membuat seseorang akhirnya memilih pergi? Aku tahu seharusnya nggak menyalahkan diri sendiri, tetapi pikiran-pikiran itu terus datang.",
  },
  {
    date: "2026-11-10",
    title: "I still wait...",
    text: "Lucu, ya. Sesuatu sudah berubah, tetapi sebagian diriku masih bertingkah seolah-olah semuanya belum selesai. Masih berharap ada pesan masuk, masih berharap ada telepon, masih berharap kamu tiba-tiba berubah pikiran. Sepertinya aku belum siap menerima kehilangan ini.",
  },
  {
    date: "2026-11-09",
    title: "Kalau saja semua bisa diulang",
    text: "Kalau bisa mengulang waktu, mungkin ada banyak hal yang ingin aku perbaiki. Ada banyak kalimat yang ingin aku ucapkan dengan cara berbeda. Tapi sekarang aku cuma punya kenangan dan pertanyaan yang nggak semuanya punya jawaban.",
  },
  {
    date: "2026-11-08",
    title: "Masih mencoba memahami...",
    text: "Aku bangun dan untuk beberapa detik semuanya terasa normal. Sampai akhirnya aku ingat lagi apa yang terjadi. Ternyata ini bukan mimpi buruk. Ini benar-benar terjadi. Aku masih mencoba mencari tahu bagian mana yang salah, apa yang kurang, dan kenapa semuanya harus berakhir seperti ini.",
  },
  {
    date: "2026-11-07",
    title: "Hari ketika semuanya berubah",
    text: "Hari ini aku ditinggalkan. Rasanya masih aneh bahkan untuk sekadar mengetik kalimat itu. Aku nggak pernah membayangkan kalau akhirnya akan seperti ini. Seseorang yang selama ini aku anggap sebagai tempat pulang, tiba-tiba menjadi seseorang yang mungkin harus aku relakan pergi. Aku masih di sini, masih dengan perasaan yang sama, sementara semuanya mendadak berubah.",
  }
];
