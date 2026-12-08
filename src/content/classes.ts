export type YogaClass = {
  slug: string;
  name: string;
  level: string;
  duration: string;
  summary: string;
  description: string;
  focus: readonly string[];
};

/**
 * Synthetic class catalogue for the TITIS Core demo.
 * This is not a selected operational module and does not imply booking.
 */
export const classes: readonly YogaClass[] = [
  {
    slug: 'hatha-pagi',
    name: 'Hatha Pagi',
    level: 'Pemula',
    duration: '60 menit',
    summary:
      'Gerakan dasar yang tenang untuk membangun fondasi postur, pernapasan, dan kesadaran tubuh.',
    description:
      'Kelas ini berjalan perlahan dengan penekanan pada alignment dan napas. Cocok untuk peserta yang baru mulai atau ingin kembali ke dasar.',
    focus: ['Postur dasar', 'Pernapasan', 'Keseimbangan'],
  },
  {
    slug: 'vinyasa-flow',
    name: 'Vinyasa Flow',
    level: 'Menengah',
    duration: '75 menit',
    summary:
      'Alur dinamis yang menghubungkan gerakan dan napas untuk membangun kekuatan serta mobilitas.',
    description:
      'Urutan kelas dirancang bertahap dengan pilihan variasi untuk setiap tingkat pengalaman. Intensitas sedang hingga tinggi.',
    focus: ['Kekuatan', 'Mobilitas', 'Alur napas'],
  },
  {
    slug: 'yin-restore',
    name: 'Yin & Restore',
    level: 'Semua level',
    duration: '60 menit',
    summary:
      'Peregangan pasif yang ditahan lebih lama untuk memberi ruang pada jaringan dan sistem saraf.',
    description:
      'Kelas lambat dengan dukungan properti. Fokus pada relaksasi, kesabaran, dan pelepasan ketegangan.',
    focus: ['Relaksasi', 'Fleksibilitas', 'Pemulihan'],
  },
  {
    slug: 'pranayama-meditasi',
    name: 'Pranayama & Meditasi',
    level: 'Semua level',
    duration: '45 menit',
    summary:
      'Latihan napas dan meditasi duduk untuk melatih fokus serta menenangkan pikiran.',
    description:
      'Sesi dimulai dengan latihan napas sederhana, dilanjutkan meditasi terpandu, dan ditutup dengan refleksi singkat.',
    focus: ['Fokus', 'Ketenangan', 'Kesadaran'],
  },
  {
    slug: 'prenatal-gentle',
    name: 'Prenatal Gentle',
    level: 'Khusus kehamilan',
    duration: '50 menit',
    summary:
      'Gerakan lembut dan aman untuk mendukung kenyamanan tubuh selama kehamilan.',
    description:
      'Kelas kecil dengan perhatian pada postur, napas, dan stabilitas. Peserta dianjurkan berkonsultasi dengan tenaga kesehatan sebelum mengikuti kelas.',
    focus: ['Kenyamanan', 'Stabilitas', 'Napas'],
  },
];
