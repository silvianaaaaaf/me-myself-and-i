const ENTRIES = [
  {
    date: "2026-12-11",
    title: "Gloomy",
    text: "gatau kenapa hari ini bener bener sedih banget rasanya. bimbang mau stay atau pindah ke luar kota sekalian. it is okay for me? kangen tau... tapi responmu kayak gitu. aku jadi bingung sendiri harus gimana. dikejar takut kamu risih, gk dikejar takut kamu pergi lagi. harus gimana akunya...",
  },
  {
    date: "2026-12-10",
    title: "Belajar lagi",
    text: "Aku sadar, gk semua harus jalan seperti yang aku mau. Sama halnya kamu, yang gk bisa aku paksa buat terus sama aku. Aku belajar ikhlas dan mulai nata hidup lagi. Denger kamu happy ditempat kerja yang baru bikin aku bersyukur dan ikut seneng. Buah dari sabar dan kerja kerasmu selama ini. Doaku buat kamu gk pernah terputus bahkan aku langitkan disepertiga malamku. Kalaupun pada akhirnya tidak menjadi 'kita' lagi, setidaknya aku gk pernah nyesel pernah ngelakuin ini semua buat kamu. Selagi kamu seneng, aman, dan bisa balik kayak kamu yang dulu, aku ikutan seneng, hihihi.",
  },
  {
    date: "2026-12-09",
    title: "Kedua kali",
    text: "berasa patah hati lagi. tapi yaa resiko juga yaa. katanya usaha aja, sampe ada di titik dimana aku sama kamu bener bener gk bisa bareng. kamu yang minta aku berenti, atau.. orang baru yang minta aku menjauh dari kamu.",
  },
  {
    date: "2026-12-08",
    title: "Gk tau apa apa",
    text: "sebulan lebih putus nihh. gongnya apa? yakk betulll, orang tuaku gaada yang tau kita putus. hebat kali...",
  },
  {
    date: "2026-12-07",
    title: "Doa",
    text: "selalu terselip namamu didalam doa doaku. katanya kalau mau deket sama makhluknya, deketin dulu penciptanya. doain yaa bro, aku sukses merayu Tuhan dengan baik dan benar.",
  },
  {
    date: "2026-12-06",
    title: "Berpikir positif",
    text: "gimana yaa.. aku harus tetap nyisain ruang kecewa, lagi(?) karena gak ada yang tau kedepannya gimana. but i still hope lahhhh",
  },
  {
    date: "2026-12-05",
    title: "Nikah Lagi???!!!",
    text: "kan.... aduhhh, bahaya ah. 'awakmu seng tak rabi' calm... tetap tenang... GAISOO LAHH, OPOAN IKI. JALUK KEPASTIAN ISO NDAK???",
  },
  {
    date: "2026-12-04",
    title: "Nikah???",
    text: "dah pede loh aku nih waktu kamu bilang kalo yang nikahin aku itu kamu. tetap tenang yaa saudari silvi, siapkan ruang kecewa...",
  },
  {
    date: "2026-12-03",
    title: "Prinsip",
    text: "andai aja yaa bro, we are still couple. andai andai aja lah dulu, kejadian atau kagak yaa urusan yang diatas dan kamu yang mau atau tidak hihihi.",
  },
  {
    date: "2026-12-02",
    title: "Semangat",
    text: "semangat hidupku mulai balik??? hehehe, lebay ahh. tapi gimane dong? seneng ini hihihi.",
  },
  {
    date: "2026-12-01",
    title: "Hari pertama",
    text: "doa orang BAEK tuh emang sedep. kamu tiba tiba reply storyku???? tmi sih bro, bahkan chatmu tidak pernah ku hapus sejak awal. keren gk??",
  },
  {
    date: "2026-11-30",
    title: "Informasi",
    text: "pertama kali chat panjang sama mbak ai, dia cerita soal kamu gimana, dulu kamu gimana, ini itu. tapi paham kan ya?? aku tuh mau mengonfirmasi hal tsb, tapi bingung juga orang udah putus, hhhh",
  },
  {
    date: "2026-11-29",
    title: "Mimpi",
    text: "bongkar bongkar lemari again... gara gara apa? yak betul, tibatiba mimpi mantanku, yaa gk salah baca MANTANKU nganterin aku ke sekolah buat ambil rapot. pas dicek emang rapotku kagak ada coy?? thank you yaa MANTAN, sudah mengingatkan lewat mimpi",
  },
  {
    date: "2026-11-28",
    title: "Bucket List",
    text: "ahhhh, jadi keinget banyak bucket list yang belom kesampean. apa ini yaa yang bikin aku sudah lupa? masa iya aku berangkat sendiri????",
  },
  {
    date: "2026-11-27",
    title: "20 Hari",
    text: "Wahh tiba tiba tgl 27. gak deng canda, lama banget itu gilaaaa. how are you?",
  },
  {
    date: "2026-11-26",
    title: "Mendingan",
    text: "Akhirnyaaaa, bisa makan secentong lebih dikit dan lauk yang yaa tidak banyak itu. masih mending lah yaa. sudah siap mencintaimu kembali nih broo.",
  },
  {
    date: "2026-11-25",
    title: "Bettern't",
    text: "Makan nasi gaada secentong, no kuah, no sambel, nonono. masih ada mual. msisksdjsiakj",
  },
  {
    date: "2026-11-24",
    title: "Apenihhh",
    text: "P mksd baru makan tiba tiba muntah gk jelas gini?? minum doang aja muntah, gk jelas huuuu. iyaa badanku gk jelas...",
  },
  {
    date: "2026-11-23",
    title: "Perpustakaan Kota",
    text: "Akhirnya kesini lagi setelah hampir setahun gk kesini. salah satu spot yang sering aku dudukin juga kosong, when yaa ngajak kamu kesini baca buku sama aku???",
  },
  {
    date: "2026-11-22",
    title: "Tepar",
    text: "Nonton series apalagi akunih, biar gk ngarepin kamu balik terus gitu loh.",
  },
  {
    date: "2026-11-21",
    title: "Too hot",
    text: "Panas banget coyy. Makin panas karena dikipasin kenyataan kalo kamu udah gak sama aku lagi hahaha.",
  },
  {
    date: "2026-11-20",
    title: "Not this time",
    text: "Mami nanya keadaanmu gimana. you know what? aku jawab kamu baik baik aja, padahal tau kabarmu aja tidak hehe.",
  },
  {
    date: "2026-11-19",
    title: "Rantau???",
    text: "Jadi kepikiran buat ambil tawaran di luar kota. Yaa, pengen banget egois dan milih jalanku sendiri, tanpa bayang bayang orang lain.",
  },
  {
    date: "2026-11-18",
    title: "Berat banget lah coy",
    text: "Menjalani hari seperti biasa. Gak juga sih, lebih ke memaksakan diri untuk menjalani seperti biasanya.",
  },
  {
    date: "2026-11-17",
    title: "Menunggu Sesuatu yang tidak datang",
    text: "Api yang udah 116 itu akhirnya mati. Jujur liatnya sedih, tapi sedihnya bukan soal api...",
  },
  {
    date: "2026-11-16",
    title: "Hari pertama tanpa kabar",
    text: "Hari yang aku takutkan terjadi. Sudah tidak ada kabar dari kamu, tidak ada lagi video yang kamu kirimkan di akun tiktokku. terlalu menyeramkan untuk dijalan kedepannya.",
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
