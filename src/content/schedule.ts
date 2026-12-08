export type ScheduleEntry = {
  time: string;
  className: string;
  instructor: string;
  room: string;
  duration: string;
};

export type ScheduleDay = {
  day: string;
  entries: readonly ScheduleEntry[];
};

/**
 * Synthetic weekly schedule. Class and instructor names must match
 * `classes.ts` and `instructors.ts`; this is checked by a unit test.
 */
export const weeklySchedule: readonly ScheduleDay[] = [
  {
    day: 'Senin',
    entries: [
      {
        time: '07.00',
        className: 'Hatha Pagi',
        instructor: 'Ayu Pradita',
        room: 'Studio Utama',
        duration: '60 menit',
      },
      {
        time: '18.30',
        className: 'Vinyasa Flow',
        instructor: 'Bima Santosa',
        room: 'Studio Utama',
        duration: '75 menit',
      },
    ],
  },
  {
    day: 'Selasa',
    entries: [
      {
        time: '08.00',
        className: 'Pranayama & Meditasi',
        instructor: 'Clara Wijaya',
        room: 'Ruang Meditasi',
        duration: '45 menit',
      },
      {
        time: '18.30',
        className: 'Yin & Restore',
        instructor: 'Ayu Pradita',
        room: 'Studio Utama',
        duration: '60 menit',
      },
    ],
  },
  {
    day: 'Rabu',
    entries: [
      {
        time: '07.00',
        className: 'Vinyasa Flow',
        instructor: 'Bima Santosa',
        room: 'Studio Utama',
        duration: '75 menit',
      },
      {
        time: '09.00',
        className: 'Prenatal Gentle',
        instructor: 'Clara Wijaya',
        room: 'Studio Kecil',
        duration: '50 menit',
      },
    ],
  },
  {
    day: 'Kamis',
    entries: [
      {
        time: '08.00',
        className: 'Hatha Pagi',
        instructor: 'Ayu Pradita',
        room: 'Studio Utama',
        duration: '60 menit',
      },
      {
        time: '18.30',
        className: 'Pranayama & Meditasi',
        instructor: 'Clara Wijaya',
        room: 'Ruang Meditasi',
        duration: '45 menit',
      },
    ],
  },
  {
    day: 'Jumat',
    entries: [
      {
        time: '07.00',
        className: 'Vinyasa Flow',
        instructor: 'Bima Santosa',
        room: 'Studio Utama',
        duration: '75 menit',
      },
      {
        time: '17.00',
        className: 'Yin & Restore',
        instructor: 'Ayu Pradita',
        room: 'Studio Utama',
        duration: '60 menit',
      },
    ],
  },
  {
    day: 'Sabtu',
    entries: [
      {
        time: '08.00',
        className: 'Hatha Pagi',
        instructor: 'Ayu Pradita',
        room: 'Studio Utama',
        duration: '60 menit',
      },
      {
        time: '10.00',
        className: 'Prenatal Gentle',
        instructor: 'Clara Wijaya',
        room: 'Studio Kecil',
        duration: '50 menit',
      },
      {
        time: '16.00',
        className: 'Vinyasa Flow',
        instructor: 'Bima Santosa',
        room: 'Studio Utama',
        duration: '75 menit',
      },
    ],
  },
  {
    day: 'Minggu',
    entries: [
      {
        time: '09.00',
        className: 'Yin & Restore',
        instructor: 'Ayu Pradita',
        room: 'Studio Utama',
        duration: '60 menit',
      },
      {
        time: '11.00',
        className: 'Pranayama & Meditasi',
        instructor: 'Clara Wijaya',
        room: 'Ruang Meditasi',
        duration: '45 menit',
      },
    ],
  },
];
