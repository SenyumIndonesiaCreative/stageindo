import type { Show } from './types';

/**
 * The eight shows, in the order of the lamps on the desk. To add a show, copy an entry, give it a
 * free lamp position in the stage photo and a light colour that ink text can be read on.
 */
export const shows: Show[] = [
  {
    slug: 'deep-purple',
    name: 'Deep Purple',
    title: {
      wide: { size: 34.4, lines: [{ text: 'Deep', width: 110 }, { text: 'Purple', width: 86 }] },
      narrow: { size: 34.4, lines: [{ text: 'Deep', width: 110 }, { text: 'Purple', width: 86 }] },
    },
    where: { id: 'Solo, 10 Maret 2023', en: 'Solo, 10 March 2023' },
    text: {
      id: 'World Tour 2023 di Edutorium UMS, Solo, 10 Maret 2023. Film dokumentasi resmi untuk Rajawali Indonesia.',
      en: 'World Tour 2023 at Edutorium UMS, Solo, 10 March 2023. Official documentation film for Rajawali Indonesia.',
    },
    light: '#9B7CFF',
    lamp: { x: 37.05, y: 23.86 },
    layout: 'split',
    pictures: [
      {
        sources: [{ kind: 'drive', id: '1FZNcNySUdK0K0NQY4qwuDsqpFXI03Et2' }],
        alt: {
          id: 'Vokalis Deep Purple bernyanyi di bawah lampu biru, drum bertuliskan nama band di belakangnya',
          en: 'The singer of Deep Purple under blue light, the drum kit with the band name behind',
        },
        focus: '50% 62%',
        focusNarrow: '50% 60%',
      },
    ],
    film: { kind: 'youtube', id: 'oD01dbrNdR4' },
  },
  {
    slug: 'westlife',
    name: 'Westlife',
    title: {
      wide: { size: 23.9, lines: [{ text: 'Westlife', width: 100 }] },
      narrow: { size: 23.9, lines: [{ text: 'Westlife', width: 100 }] },
    },
    where: { id: 'Candi Prambanan, 2022', en: 'Prambanan Temple, 2022' },
    text: {
      id: 'The Wild Dreams Tour 2022 di Candi Prambanan. Film dokumentasi resmi untuk Rajawali Indonesia.',
      en: 'The Wild Dreams Tour 2022 at Prambanan Temple. Official documentation film for Rajawali Indonesia.',
    },
    light: '#FFFFFF',
    lamp: { x: 47, y: 24.16 },
    layout: 'full',
    pictures: [
      {
        sources: [{ kind: 'youtube', id: 'g_sjut-NIiA', frame: 'maxresdefault' }],
        alt: {
          id: 'Penonton Westlife bernyanyi dengan jas hujan, dua lampu sorot di belakang mereka',
          en: 'Westlife fans singing in raincoats with two floodlights behind them',
        },
        focus: '55% 40%',
        focusNarrow: '62% 45%',
      },
    ],
    film: { kind: 'youtube', id: 'g_sjut-NIiA' },
    live: { start: 6 },
  },
  {
    slug: 'dream-theater',
    name: 'Dream Theater',
    title: {
      wide: { size: 14.8, lines: [{ text: 'Dream Theater', width: 87 }] },
      narrow: { size: 27.6, lines: [{ text: 'Dream', width: 106 }, { text: 'Theater', width: 87 }] },
    },
    where: { id: 'Ancol, 12 Mei 2023', en: 'Ancol, 12 May 2023' },
    text: {
      id: 'Perhentian terakhir Top of the World Tour di Ecopark Ancol, Jakarta, 12 Mei 2023. Aftermovie resmi untuk Rajawali Indonesia.',
      en: 'The last stop of the Top of the World Tour at Ecopark Ancol, Jakarta, 12 May 2023. Official aftermovie for Rajawali Indonesia.',
    },
    light: '#FF8A3D',
    lamp: { x: 56, y: 24.16 },
    layout: 'title-top',
    pictures: [
      {
        sources: [{ kind: 'youtube', id: 'UDPQ6Xc0I9I', frame: 'maxres3' }],
        alt: {
          id: 'Penonton Dream Theater tertawa dan mengangkat tangan di pagar depan panggung',
          en: 'Dream Theater fans laughing with their hands up at the front barrier',
        },
        focus: '50% 40%',
        focusNarrow: '60% 40%',
      },
    ],
    film: { kind: 'youtube', id: 'UDPQ6Xc0I9I' },
    live: { start: 8 },
  },
  {
    slug: 'diana-krall',
    name: 'Diana Krall',
    title: {
      wide: { size: 17.8, lines: [{ text: 'Diana Krall', width: 100 }] },
      narrow: { size: 34.8, lines: [{ text: 'Diana', width: 96 }, { text: 'Krall', width: 125 }] },
    },
    where: { id: 'Jakarta, 2024', en: 'Jakarta, 2024' },
    text: {
      id: 'Live in Jakarta 2024. Video highlight untuk Rajawali Indonesia.',
      en: 'Live in Jakarta 2024. Highlight video for Rajawali Indonesia.',
    },
    light: '#E6BC63',
    lamp: { x: 65.85, y: 25.13 },
    layout: 'title-bottom',
    pictures: [
      {
        sources: [{ kind: 'drive', id: '1nHSiffwG8o7dqUrTLTT-MBQOJ6nNHiLH' }],
        alt: {
          id: 'Lobi gedung konser dengan langit-langit melengkung dan dinding kayu yang disinari lampu',
          en: 'The concert hall lobby with a curved ceiling and lit wooden walls',
        },
        focus: '40% 70%',
        focusNarrow: '35% 80%',
      },
    ],
    film: { kind: 'drive', id: '1nHSiffwG8o7dqUrTLTT-MBQOJ6nNHiLH' },
  },
  {
    slug: 'pesta-bergoyang',
    name: 'Pesta Bergoyang',
    title: {
      wide: { size: 20.2, lines: [{ text: 'Pesta', width: 100 }, { text: 'Bergoyang', width: 87 }] },
      narrow: { size: 27.6, lines: [{ text: 'Pesta', width: 123 }, { text: 'Bergoyang', width: 63 }] },
    },
    where: { id: 'Surabaya, 2024', en: 'Surabaya, 2024' },
    text: {
      id: 'Surabaya, 2024. Video dokumentasi untuk Pesta Bergoyang.',
      en: 'Surabaya, 2024. Documentation video for Pesta Bergoyang.',
    },
    light: '#F9EE4F',
    lamp: { x: 38.85, y: 39.76 },
    layout: 'artwork',
    pictures: [
      {
        sources: [{ kind: 'drive', id: '10uOicJcHQee4eX96popp_o3JOjKMNt5r' }],
        alt: {
          id: 'Gambar animasi Pesta Bergoyang: jalan biru, headphone raksasa, dan awan merah muda di langit kuning',
          en: 'Animated Pesta Bergoyang artwork: a blue road, giant headphones and pink clouds in a yellow sky',
        },
        focus: '50% 50%',
      },
    ],
    film: { kind: 'drive', id: '10uOicJcHQee4eX96popp_o3JOjKMNt5r' },
  },
  {
    slug: 'neverland',
    name: 'Neverland',
    title: {
      wide: { size: 18.7, lines: [{ text: 'Neverland', width: 100 }] },
      narrow: { size: 23, lines: [{ text: 'Neverland', width: 80 }] },
    },
    where: { id: 'Malang, 2026', en: 'Malang, 2026' },
    text: {
      id: 'Malang, 2026. Aftermovie, foto panggung, dan drone untuk Neverland.',
      en: 'Malang, 2026. Aftermovie, stage photos and drone footage for Neverland.',
    },
    light: '#2FD08A',
    lamp: { x: 47.25, y: 40.29 },
    layout: 'beam',
    pictures: [
      {
        sources: [{ kind: 'drive', id: '1lQ0tcrHQrBhZ8KqO1FHj7niSYZEPEFZH' }],
        alt: {
          id: 'Panggung Neverland berwarna hijau di balik asap dan hujan konfeti, penonton di depannya',
          en: 'The green Neverland stage behind smoke and falling confetti, the crowd in front',
        },
        focus: '50% 30%',
        focusNarrow: '50% 40%',
      },
    ],
    film: { kind: 'drive', id: '1SJ_T1SmZib71-jkC2Q29BdwNOglQPdp3' },
  },
  {
    slug: 'prambanan-jazz',
    name: 'Prambanan Jazz',
    title: {
      wide: { size: 15.3, lines: [{ text: 'Prambanan Jazz', width: 75 }] },
      narrow: { size: 21.8, lines: [{ text: 'Prambanan', width: 75 }, { text: 'Jazz', width: 125 }] },
    },
    where: { id: 'Hari keempat, 2023', en: 'Day four, 2023' },
    text: {
      id: 'Hari keempat Prambanan Jazz Festival 2023. Aftermovie resmi.',
      en: 'Day four of Prambanan Jazz Festival 2023. Official aftermovie.',
    },
    light: '#8CC4F0',
    lamp: { x: 54.9, y: 40.66 },
    layout: 'trio',
    pictures: [
      {
        sources: [{ kind: 'youtube', id: 'sRYyJicyQ-E', frame: 'maxresdefault' }],
        alt: {
          id: 'Tiga musisi menunjuk ke arah penonton dari panggung sore hari, bertuliskan Day 4',
          en: 'Three musicians pointing to the crowd from an afternoon stage, titled Day 4',
        },
        focus: '74% 50%',
      },
      {
        sources: [{ kind: 'youtube', id: 'sRYyJicyQ-E', frame: 'maxres2' }],
        alt: {
          id: 'Penonton tertawa lepas sambil mengangkat ponsel di pagar depan',
          en: 'A fan laughing out loud with her phone in the air at the front barrier',
        },
        focus: '50% 50%',
      },
      {
        sources: [{ kind: 'youtube', id: 'sRYyJicyQ-E', frame: 'maxres3' }],
        alt: {
          id: 'Penonton berkerudung tersenyum ke kamera, hitam putih',
          en: 'Smiling fans in headscarves looking at the camera, black and white',
        },
        focus: '55% 40%',
      },
    ],
    film: { kind: 'youtube', id: 'sRYyJicyQ-E' },
    live: { start: 4 },
  },
  {
    slug: 'jogjarockarta',
    name: 'JogjaROCKarta',
    title: {
      wide: { size: 14, lines: [{ text: 'JogjaROCKarta', width: 87 }] },
      narrow: { size: 19.1, lines: [{ text: 'JogjaROCKarta', width: 62 }] },
    },
    where: { id: 'Yogyakarta', en: 'Yogyakarta' },
    text: {
      id: 'Foto panggung dan penonton di Yogyakarta. Foto panggung di layar pertama halaman ini juga dari sini.',
      en: 'Stage and crowd photos in Yogyakarta. The stage on the first screen of this page is from here too.',
    },
    light: '#E04029',
    lamp: { x: 63.25, y: 40.88 },
    layout: 'lit',
    pictures: [
      {
        sources: [{ kind: 'drive', id: '1o-jEyuDw4cy4bgMBSIrcrAUwIT2PoQz5' }],
        alt: {
          id: 'Lautan penonton JogjaROCKarta mengangkat tangan',
          en: 'A sea of JogjaROCKarta fans with their hands in the air',
        },
        focus: '50% 30%',
      },
    ],
  },
];
