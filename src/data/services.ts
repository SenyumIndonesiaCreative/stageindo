import type { Lang, Service } from './types';

export const services: Service[] = [
  {
    id: 'aftermovie',
    parts: { id: ['After', 'movie'], en: ['After', 'movie'] },
    text: {
      id: 'Seluruh acara dalam satu film pendek. Membawa penonton kembali ke malam itu, dan ke acara berikutnya.',
      en: 'The whole event in one short film. It takes the crowd back to that night, and on to your next one.',
    },
    example: { id: 'Tonton Dream Theater', en: 'Watch Dream Theater' },
    target: { film: 'dream-theater' },
    picture: {
      sources: [{ kind: 'youtube', id: 'UDPQ6Xc0I9I', frame: 'maxresdefault' }],
      alt: {
        id: 'Penonton berkaus Dream Theater berswafoto di balik pagar',
        en: 'Fans in Dream Theater shirts taking a selfie behind the barrier',
      },
      focus: '52% 50%',
    },
  },
  {
    id: 'highlight',
    parts: { id: ['High', 'light'], en: ['High', 'lights'] },
    text: {
      id: 'Lagu, sorak, dan momen yang paling dibicarakan, dirangkai tanpa basa-basi.',
      en: 'The songs, the roar and the moments people talk about, cut tight.',
    },
    example: { id: 'Tonton Diana Krall', en: 'Watch Diana Krall' },
    target: { film: 'diana-krall' },
    picture: {
      sources: [{ kind: 'drive', id: '1nHSiffwG8o7dqUrTLTT-MBQOJ6nNHiLH' }],
      alt: {
        id: 'Lobi gedung konser Diana Krall dengan dinding kayu yang disinari lampu',
        en: 'The lobby of the Diana Krall concert hall with lit wooden walls',
      },
      focus: '50% 50%',
    },
  },
  {
    id: 'photo',
    parts: { id: ['Foto ', 'panggung'], en: ['Stage ', 'photos'] },
    text: {
      id: 'Musisi, tata cahaya, dan wajah-wajah di barisan depan. Untuk pers, sponsor, dan arsip acara.',
      en: 'Artists, lighting and the faces in the front row. For press, sponsors and your archive.',
    },
    example: { id: 'Lihat foto-fotonya', en: 'See the photographs' },
    target: { href: '#foto' },
    picture: {
      sources: [{ kind: 'drive', id: '19e3oOBvUZryG4BVlrzhH-Z2Cc096ozNX' }],
      alt: {
        id: 'Gitaris melengkungkan badan ke belakang di bawah cahaya kuning',
        en: 'A guitarist leaning far back in yellow light',
      },
      focus: '40% 40%',
    },
  },
  {
    id: 'drone',
    parts: { id: ['Dro', 'ne'], en: ['Dro', 'ne'] },
    text: {
      id: 'Skala yang hanya terlihat dari atas: panggung, lautan penonton, dan lokasinya.',
      en: 'The scale you only see from above: the stage, the sea of people and the place itself.',
    },
    example: { id: 'Lihat Neverland', en: 'See Neverland' },
    target: { href: '#neverland' },
    picture: {
      sources: [{ kind: 'drive', id: '1lQ0tcrHQrBhZ8KqO1FHj7niSYZEPEFZH' }],
      alt: {
        id: 'Panggung Neverland malam hari di tengah konfeti dan penonton',
        en: 'The Neverland stage at night among confetti and the crowd',
      },
      focus: '50% 40%',
    },
  },
];

export const serviceName = (service: Service, lang: Lang): string => service.parts[lang].join('');
