import type { Show } from './types';

/**
 * The eight shows, in the order the curtain opens on them. To add a show, copy an entry. split is
 * where its curtain parts, 0 to 1 from the left.
 */
export const shows: Show[] = [
  {
    slug: 'deep-purple',
    name: 'Deep Purple',
    split: 0.58,
    where: { id: 'Solo, 10 Maret 2023', en: 'Solo, 10 March 2023' },
    text: {
      id: 'World Tour 2023 di Edutorium UMS, Solo, 10 Maret 2023. Film dokumentasi resmi untuk Rajawali Indonesia.',
      en: 'World Tour 2023 at Edutorium UMS, Solo, 10 March 2023. Official documentation film for Rajawali Indonesia.',
    },
    picture: {
      sources: [{ kind: 'drive', id: '1FZNcNySUdK0K0NQY4qwuDsqpFXI03Et2' }],
      alt: {
        id: 'Vokalis Deep Purple bernyanyi di bawah lampu biru, drum bertuliskan nama band di belakangnya',
        en: 'The singer of Deep Purple under blue light, the drum kit with the band name behind',
      },
      focus: '50% 56%',
      focusNarrow: '56% 60%',
    },
    film: { kind: 'youtube', id: 'oD01dbrNdR4' },
  },
  {
    slug: 'westlife',
    name: 'Westlife',
    split: 0.34,
    where: { id: 'Candi Prambanan, 2022', en: 'Prambanan Temple, 2022' },
    text: {
      id: 'The Wild Dreams Tour 2022 di Candi Prambanan. Film dokumentasi resmi untuk Rajawali Indonesia.',
      en: 'The Wild Dreams Tour 2022 at Prambanan Temple. Official documentation film for Rajawali Indonesia.',
    },
    picture: {
      sources: [{ kind: 'youtube', id: 'g_sjut-NIiA', frame: 'maxresdefault' }],
      alt: {
        id: 'Penonton Westlife bernyanyi dengan jas hujan, dua lampu sorot di belakang mereka',
        en: 'Westlife fans singing in raincoats with two floodlights behind them',
      },
      focus: '55% 40%',
      focusNarrow: '62% 45%',
    },
    film: { kind: 'youtube', id: 'g_sjut-NIiA' },
  },
  {
    slug: 'dream-theater',
    name: 'Dream Theater',
    split: 0.62,
    where: { id: 'Ancol, 12 Mei 2023', en: 'Ancol, 12 May 2023' },
    text: {
      id: 'Perhentian terakhir Top of the World Tour di Ecopark Ancol, Jakarta, 12 Mei 2023. Aftermovie resmi untuk Rajawali Indonesia.',
      en: 'The last stop of the Top of the World Tour at Ecopark Ancol, Jakarta, 12 May 2023. Official aftermovie for Rajawali Indonesia.',
    },
    picture: {
      sources: [{ kind: 'youtube', id: 'UDPQ6Xc0I9I', frame: 'maxres3' }],
      alt: {
        id: 'Penonton Dream Theater tertawa dan mengangkat tangan di pagar depan panggung',
        en: 'Dream Theater fans laughing with their hands up at the front barrier',
      },
      focus: '50% 40%',
      focusNarrow: '60% 40%',
    },
    film: { kind: 'youtube', id: 'UDPQ6Xc0I9I' },
  },
  {
    slug: 'diana-krall',
    name: 'Diana Krall',
    split: 0.4,
    where: { id: 'Jakarta, 2024', en: 'Jakarta, 2024' },
    text: {
      id: 'Live in Jakarta 2024. Video highlight untuk Rajawali Indonesia.',
      en: 'Live in Jakarta 2024. Highlight video for Rajawali Indonesia.',
    },
    picture: {
      sources: [{ kind: 'drive', id: '1nHSiffwG8o7dqUrTLTT-MBQOJ6nNHiLH' }],
      alt: {
        id: 'Lobi gedung konser dengan langit-langit melengkung dan dinding kayu yang disinari lampu',
        en: 'The concert hall lobby with a curved ceiling and lit wooden walls',
      },
      focus: '40% 70%',
      focusNarrow: '35% 80%',
    },
    film: { kind: 'drive', id: '1nHSiffwG8o7dqUrTLTT-MBQOJ6nNHiLH' },
  },
  {
    slug: 'pesta-bergoyang',
    name: 'Pesta Bergoyang',
    split: 0.5,
    where: { id: 'Surabaya, 2024', en: 'Surabaya, 2024' },
    text: {
      id: 'Surabaya, 2024. Video dokumentasi untuk Pesta Bergoyang.',
      en: 'Surabaya, 2024. Documentation video for Pesta Bergoyang.',
    },
    picture: {
      sources: [{ kind: 'drive', id: '10uOicJcHQee4eX96popp_o3JOjKMNt5r' }],
      alt: {
        id: 'Gambar animasi Pesta Bergoyang: jalan biru, headphone raksasa, dan awan merah muda di langit kuning',
        en: 'Animated Pesta Bergoyang artwork: a blue road, giant headphones and pink clouds in a yellow sky',
      },
      focus: '50% 50%',
    },
    film: { kind: 'drive', id: '10uOicJcHQee4eX96popp_o3JOjKMNt5r' },
  },
  {
    slug: 'neverland',
    name: 'Neverland',
    split: 0.5,
    where: { id: 'Malang, 2026', en: 'Malang, 2026' },
    text: {
      id: 'Malang, 2026. Aftermovie, foto panggung, dan drone untuk Neverland.',
      en: 'Malang, 2026. Aftermovie, stage photos and drone footage for Neverland.',
    },
    picture: {
      sources: [{ kind: 'drive', id: '1lQ0tcrHQrBhZ8KqO1FHj7niSYZEPEFZH' }],
      alt: {
        id: 'Panggung Neverland berwarna hijau di balik asap dan hujan konfeti, penonton di depannya',
        en: 'The green Neverland stage behind smoke and falling confetti, the crowd in front',
      },
      focus: '50% 30%',
      focusNarrow: '50% 40%',
    },
    film: { kind: 'drive', id: '1SJ_T1SmZib71-jkC2Q29BdwNOglQPdp3' },
  },
  {
    slug: 'prambanan-jazz',
    name: 'Prambanan Jazz',
    split: 0.36,
    where: { id: 'Hari keempat, 2023', en: 'Day four, 2023' },
    text: {
      id: 'Hari keempat Prambanan Jazz Festival 2023. Aftermovie resmi.',
      en: 'Day four of Prambanan Jazz Festival 2023. Official aftermovie.',
    },
    picture: {
      sources: [{ kind: 'youtube', id: 'sRYyJicyQ-E', frame: 'maxres2' }],
      alt: {
        id: 'Penonton tertawa lepas sambil mengangkat ponsel di pagar depan',
        en: 'A fan laughing out loud with a phone in the air at the front barrier',
      },
      focus: '50% 50%',
    },
    film: { kind: 'youtube', id: 'sRYyJicyQ-E' },
  },
  {
    slug: 'jogjarockarta',
    name: 'JogjaROCKarta',
    split: 0.64,
    where: { id: 'Yogyakarta', en: 'Yogyakarta' },
    text: {
      id: 'Foto panggung dan penonton di Yogyakarta. Foto panggung di layar pertama halaman ini juga dari sini.',
      en: 'Stage and crowd photos in Yogyakarta. The stage on the first screen of this page is from here too.',
    },
    picture: {
      sources: [{ kind: 'drive', id: '1o-jEyuDw4cy4bgMBSIrcrAUwIT2PoQz5' }],
      alt: {
        id: 'Lautan penonton JogjaROCKarta mengangkat tangan',
        en: 'A sea of JogjaROCKarta fans with their hands in the air',
      },
      focus: '50% 30%',
    },
  },
];
