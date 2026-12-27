import type { Show } from './types';

/** The eight shows, in the order of the brief. To add a show, copy an entry. */
export const shows: Show[] = [
  {
    slug: 'deep-purple',
    name: 'Deep Purple',
    where: { id: 'Solo, 10 Maret 2023', en: 'Solo, 10 March 2023' },
    text: {
      id: 'Edutorium UMS, Solo, 10 Maret 2023. Film dokumentasi resmi World Tour 2023 untuk Rajawali Indonesia.',
      en: 'Edutorium UMS, Solo, 10 March 2023. The official World Tour 2023 film for Rajawali Indonesia.',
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
    where: { id: 'Candi Prambanan, 2022', en: 'Prambanan Temple, 2022' },
    text: {
      id: 'Candi Prambanan, 2022. Film dokumentasi resmi The Wild Dreams Tour untuk Rajawali Indonesia.',
      en: 'Prambanan Temple, 2022. The official Wild Dreams Tour film for Rajawali Indonesia.',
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
    where: { id: 'Ancol, 12 Mei 2023', en: 'Ancol, 12 May 2023' },
    text: {
      id: 'Ecopark Ancol, Jakarta, 12 Mei 2023. Aftermovie resmi penutup Top of the World Tour untuk Rajawali Indonesia.',
      en: 'Ecopark Ancol, Jakarta, 12 May 2023. The official aftermovie of the last Top of the World Tour stop, for Rajawali Indonesia.',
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
    where: { id: 'Jakarta, 2024', en: 'Jakarta, 2024' },
    text: {
      id: 'Jakarta, 2024. Video highlight konser Live in Jakarta untuk Rajawali Indonesia.',
      en: 'Jakarta, 2024. Highlights from Live in Jakarta, for Rajawali Indonesia.',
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
    where: { id: 'Surabaya, 2024', en: 'Surabaya, 2024' },
    text: {
      id: 'Surabaya, 2024. Film dokumentasi acara.',
      en: 'Surabaya, 2024. The event film.',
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
    where: { id: 'Malang, 2026', en: 'Malang, 2026' },
    text: {
      id: 'Malang, 2026. Aftermovie, foto panggung, dan gambar udara.',
      en: 'Malang, 2026. Aftermovie, stage photography and aerial footage.',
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
    where: { id: 'Hari keempat, 2023', en: 'Day four, 2023' },
    text: {
      id: 'Prambanan Jazz Festival 2023. Aftermovie resmi hari keempat.',
      en: 'Prambanan Jazz Festival 2023. The official aftermovie of day four.',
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
    where: { id: 'Yogyakarta', en: 'Yogyakarta' },
    text: {
      id: 'Yogyakarta. Foto panggung dan lautan penontonnya.',
      en: 'Yogyakarta. Photographs of the stage and its sea of fans.',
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
