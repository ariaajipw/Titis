export type Instructor = {
  slug: string;
  name: string;
  role: string;
  initials: string;
  bio: string;
  specialties: readonly string[];
};

/**
 * Synthetic instructor profiles. Names and biographies are fictional.
 */
export const instructors: readonly Instructor[] = [
  {
    slug: 'ayu-pradita',
    name: 'Ayu Pradita',
    role: 'Pendiri & pengajar Hatha',
    initials: 'AP',
    bio: 'Menyusun kelas dengan ritme tenang dan penjelasan alignment yang mudah diikuti. Fokus pada fondasi gerak yang nyaman untuk pemula.',
    specialties: ['Hatha', 'Pemula', 'Alignment'],
  },
  {
    slug: 'bima-santosa',
    name: 'Bima Santosa',
    role: 'Pengajar Vinyasa',
    initials: 'BS',
    bio: 'Menggabungkan alur napas dan gerakan dengan pilihan intensitas yang dapat disesuaikan. Terbiasa memandu kelas kelompok kecil.',
    specialties: ['Vinyasa', 'Kekuatan', 'Mobilitas'],
  },
  {
    slug: 'clara-wijaya',
    name: 'Clara Wijaya',
    role: 'Pengajar meditasi & prenatal',
    initials: 'CW',
    bio: 'Memandu latihan napas, meditasi, dan kelas prenatal dengan pendekatan lembut serta perhatian pada kenyamanan peserta.',
    specialties: ['Pranayama', 'Meditasi', 'Prenatal'],
  },
];
