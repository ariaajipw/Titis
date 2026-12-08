export type Facility = {
  name: string;
  description: string;
  features: readonly string[];
};

/**
 * Synthetic facility information. Space rental is public information only;
 * no rental or booking system is implemented in this demo.
 */
export const facilities: readonly Facility[] = [
  {
    name: 'Studio Utama',
    description:
      'Ruang latihan utama dengan lantai kayu, pencahayaan alami, dan kapasitas terbatas agar setiap peserta mendapat ruang yang cukup.',
    features: ['Lantai kayu', 'Properti lengkap', 'Pencahayaan alami'],
  },
  {
    name: 'Ruang Meditasi',
    description:
      'Ruang tenang untuk pranayama dan meditasi, terpisah dari area latihan utama.',
    features: ['Bantal meditasi', 'Akustik tenang', 'Pencahayaan lembut'],
  },
  {
    name: 'Ruang Ganti & Loker',
    description:
      'Area ganti terpisah dengan loker dan shower untuk kenyamanan sebelum dan sesudah latihan.',
    features: ['Loker', 'Shower', 'Area bilas'],
  },
  {
    name: 'Lounge',
    description:
      'Tempat menunggu yang nyaman untuk membaca, berbincang, atau beristirahat sebelum kelas dimulai.',
    features: ['Teh herbal', 'Rak buku', 'Tempat duduk'],
  },
];

export const spaceRental = {
  title: 'Space rental',
  description:
    'Studio dapat digunakan untuk sesi privat, lokakarya, atau latihan kelompok kecil. Ketersediaan dan ketentuan penggunaan dikonfirmasi langsung dengan studio.',
  note:
    'Informasi ini bersifat publik dan bukan sistem penyewaan. Demo ini tidak menyediakan pemesanan, pembayaran, atau pengelolaan jadwal sewa.',
};
