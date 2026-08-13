export interface ReasonCard {
  id: string;
  iconName: string; // Will match Lucide icon names
  title: string;
  description: string;
}

export interface MemoryItem {
  id: string;
  imagePath: string;
  caption: string;
}

export interface TimelineItem {
  id: string;
  title: string;
  description: string;
}

export interface ContentData {
  recipientName: string;
  hero: {
    subtitle: string;
    title: string;
    quote: string;
    buttonText: string;
  };
  birthday: {
    title: string;
    body: string[];
  };
  reasons: {
    title: string;
    cards: ReasonCard[];
  };
  memories: {
    title: string;
    items: MemoryItem[];
  };
  timeline: {
    title: string;
    items: TimelineItem[];
  };
  letter: {
    preOpenMessage: string;
    buttonText: string;
    salutation: string;
    paragraphs: string[];
    closing: string;
    sender: string;
  };
  cake: {
    wishPrompt: string;
    buttonText: string;
    wishTitle: string;
    wishSubtitle: string;
  };
  surprise: {
    buttonText: string;
    surpriseTitle: string;
    surpriseMessage: string;
    surpriseQuote: string;
  };
  final: {
    title: string;
    subtitle: string;
    thankYou: string;
    buttonText: string;
  };
  floatingLove: {
    messages: string[];
  };
}

export const contentData: ContentData = {
  recipientName: "Fakhriatul Nabila",
  hero: {
    subtitle: "Untuk Manusia Favoritku ❤️",
    title: "Fakhriatul Nabila",
    quote: "Hari ini bukan sekadar tentang bertambahnya usia, tapi tentang merayakan hadirnya seseorang yang membuat hidup terasa jauh lebih indah.",
    buttonText: "Mulai Kejutan ✨"
  },
  birthday: {
    title: "Happy Birthday, Nabila ❤️",
    body: [
      "Selamat ulang tahun untuk seseorang yang kehadirannya selalu berhasil meredakan bisingnya dunia. Di antara miliaran manusia, kamu adalah warna paling hangat yang pernah mampir dan menetap.",
      "Melalui halaman kecil ini, aku ingin merayakan setiap senyummu, setiap candamu, dan segala hal indah tentangmu. Terima kasih sudah menjadi bagian terindah dari perjalananku."
    ]
  },
  reasons: {
    title: "Kenapa Kamu Spesial?",
    cards: [
      {
        id: "smile",
        iconName: "Heart",
        title: "Senyummu",
        description: "Ada kehangatan sederhana di setiap senyumanmu yang selalu mampu mengubah hari yang biasa saja menjadi luar biasa indah."
      },
      {
        id: "days",
        iconName: "Sparkles",
        title: "Cara kamu membuat hari menjadi lebih indah",
        description: "Bahkan tanpa kamu sadari, kehadiranmu membawa tawa dan ketenangan yang tidak bisa digantikan oleh siapa pun."
      },
      {
        id: "stories",
        iconName: "Moon",
        title: "Cerita-cerita kecil kita",
        description: "Setiap obrolan acak larut malam, curhatan sederhana, dan candaan receh yang selalu ku simpan rapi dalam memori."
      },
      {
        id: "cares",
        iconName: "Mail",
        title: "Perhatian kecil yang selalu berarti",
        description: "Bagaimana caramu bertanya, caramu peduli, dan kehangatan yang terpancar dari setiap kata-kata sederhanamu."
      },
      {
        id: "presence",
        iconName: "Smile",
        title: "Kehadiranmu",
        description: "Berada di dekatmu, atau sekadar tahu bahwa kamu ada di dunia ini, membuat segala hal terasa jauh lebih masuk akal dan menenangkan."
      },
      {
        id: "infinite",
        iconName: "Infinity",
        title: "Alasan untuk tetap menyayangimu",
        description: "Karena di matamu, aku menemukan rumah. Dan di dalam hatimu, aku menemukan alasan terbaik untuk terus menjadi lebih baik setiap harinya."
      }
    ]
  },
  memories: {
    title: "Potongan Kecil Tentang Kita 📸",
    items: [
      {
        id: "1",
        imagePath: "/images/memory-1.jpg",
        caption: "Bunga mawar merah muda yang indah ini melambangkan kasih sayangku yang mekar untukmu, seperti senyummu di pagi hari."
      },
      {
        id: "2",
        imagePath: "/images/memory-2.jpg",
        caption: "Momen hangat saat berbagi cerita dan menikmati kopi bersama, membicarakan hal-hal kecil tanpa akhir."
      },
      {
        id: "3",
        imagePath: "/images/memory-3.jpg",
        caption: "Genggaman tangan lembut yang memberi kekuatan di kala sepi, membimbing kita melewati jalan yang berliku."
      },
      {
        id: "4",
        imagePath: "/images/memory-4.jpg",
        caption: "Memandang langit malam bertabur bintang yang sunyi, menyadari betapa luas semesta namun kamulah pusat duniaku."
      },
      {
        id: "5",
        imagePath: "/images/memory-5.jpg",
        caption: "Langkah kaki kita yang menyusuri bukit indah di bawah benderang bima sakti, menyatu dengan alam malam."
      },
      {
        id: "6",
        imagePath: "/images/memory-6.jpg",
        caption: "Foto polaroid senja di pantai yang damai, mengingatkan kita bahwa hari yang indah selalu diakhiri dengan keindahan."
      }
    ]
  },
  timeline: {
    title: "Our Story ⏳",
    items: [
      {
        id: "start",
        title: "Awal Cerita",
        description: "Momen awal saat kita pertama kali saling menyapa. Pertemuan yang tampak seperti ketidaksengajaan biasa, namun menjadi titik balik di mana duniaku mulai terasa jauh lebih berwarna."
      },
      {
        id: "unforgettable",
        title: "Momen yang Tidak Terlupakan",
        description: "Saat-saat di mana tawa kita pecah bersama, berbagi rahasia kecil di bawah langit sore, dan menyadari bahwa ada sesuatu yang sangat berharga yang sedang kita bangun bersama."
      },
      {
        id: "small-things",
        title: "Hal-Hal Kecil yang Berarti",
        description: "Pesan-pesan penyemangat di pagi hari, candaan receh yang hanya kita yang paham, dan kepedulian tulus yang selalu ada bahkan di hari-hari tersulit kita."
      },
      {
        id: "today",
        title: "Hari Ini",
        description: "Hari di mana aku berdiri di sini merayakan dirimu. Menghargai setiap proses yang telah kita lalui, bersyukur atas detak waktu yang kita lalui bersama, dan menatap hari esok dengan penuh harapan."
      }
    ]
  },
  letter: {
    preOpenMessage: "Ada sesuatu yang ingin aku sampaikan...",
    buttonText: "Buka Surat 💌",
    salutation: "Dear Nabila,",
    paragraphs: [
      "Selamat ulang tahun untuk seseorang yang mungkin tidak pernah benar-benar menyadari betapa berharganya dirinya bagiku.",
      "Terima kasih sudah hadir. Terima kasih untuk setiap perhatian kecil, setiap tawa, setiap cerita, bahkan untuk hal-hal sederhana yang mungkin bagimu biasa saja, tetapi bagiku punya arti yang besar.",
      "Aku tidak tahu apa yang akan terjadi di hari-hari berikutnya. Tapi satu hal yang aku tahu, aku ingin kamu selalu menemukan alasan untuk tersenyum.",
      "Semoga di usia yang baru ini, langkahmu selalu dipermudah, impianmu satu per satu menjadi nyata, hatimu selalu dipenuhi ketenangan, dan kamu selalu dikelilingi oleh orang-orang yang menyayangimu.",
      "Selamat bertambah usia, Fakhriatul Nabila.",
      "Tetaplah menjadi kamu."
    ],
    closing: "Karena versi dirimu yang sekarang saja sudah sangat berarti bagiku.",
    sender: "Dari seseorang yang sangat menyayangimu ❤️"
  },
  cake: {
    wishPrompt: "Buat satu permintaan...",
    buttonText: "Tiup Lilin ✨",
    wishTitle: "Make a wish, Nabila. ✨",
    wishSubtitle: "Semoga semua hal baik menemukan jalannya kepadamu."
  },
  surprise: {
    buttonText: "Jangan Klik Kalau Belum Siap 👀",
    surpriseTitle: "SURPRISE! 🎉❤️",
    surpriseMessage: "Selamat ulang tahun, manusia favoritku!",
    surpriseQuote: "Kalau aku bisa memberikan satu hadiah yang tidak akan pernah habis, aku akan memberikanmu kebahagiaan setiap hari."
  },
  final: {
    title: "Happy Birthday,",
    subtitle: "Fakhriatul Nabila ❤️",
    thankYou: "Terima kasih sudah menjadi manusia favoritku.",
    buttonText: "Kembali ke Awal ↻"
  },
  floatingLove: {
    messages: [
      "Aku sayang kamu ❤️",
      "Kamu tetap manusia favoritku.",
      "Jangan lupa tersenyum hari ini.",
      "Kamu pantas mendapatkan semua hal baik.",
      "Happy Birthday, Nabila! 🎂",
      "Terima kasih sudah hadir.",
      "I love you ❤️"
    ]
  }
};
