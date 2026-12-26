import type { Service } from './types';

export const services: Service[] = [
  {
    id: 'aftermovie',
    name: { id: 'Aftermovie', en: 'Aftermovie' },
    text: {
      id: 'Film sekitar satu menit yang merangkum seluruh acara, siap diunggah.',
      en: 'A film of about one minute that sums up the whole event, ready to post.',
    },
    light: '#FF8A3D',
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
    name: { id: 'Highlight', en: 'Highlights' },
    text: {
      id: 'Momen terbaik satu malam, dipotong ringkas.',
      en: 'The best moments of one night, cut short.',
    },
    light: '#E6BC63',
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
    name: { id: 'Foto panggung', en: 'Stage photos' },
    text: {
      id: 'Musisi, tata lampu, dan penonton, dari depan panggung sampai tribun.',
      en: 'Performers, lights and crowd, from the front of the stage to the stands.',
    },
    light: '#E04029',
    example: { id: 'Lihat dua belas fotonya', en: 'See the twelve photos' },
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
    name: { id: 'Drone', en: 'Drone' },
    text: {
      id: 'Panggung, penonton, dan lokasi acara dari udara.',
      en: 'The stage, the crowd and the venue from the air.',
    },
    light: '#2FD08A',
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
