import type { LightGroup, Localized, Photo } from './types';

export const lightGroups: { id: LightGroup; color: string; name: Localized }[] = [
  { id: 'red', color: '#E04029', name: { id: 'Merah', en: 'Red' } },
  { id: 'orange', color: '#FF8A3D', name: { id: 'Jingga', en: 'Orange' } },
  { id: 'yellow', color: '#F9EE4F', name: { id: 'Kuning', en: 'Yellow' } },
  { id: 'blue', color: '#6FA8FF', name: { id: 'Biru', en: 'Blue' } },
  { id: 'day', color: '#FFFFFF', name: { id: 'Siang hari', en: 'Daylight' } },
];

/**
 * The photo wall, in the order of the light: red to daylight. Performers are named only where the
 * name can be read in the photo or its file name.
 */
export const photos: Photo[] = [
  {
    id: '1x5nIlKqHiuiGehzP1ZKYSZm8FGL36IFX',
    ratio: 1.257,
    group: 'red',
    alt: {
      id: 'Panggung God Bless dari tribun, sinar merah di atas ribuan kepala',
      en: 'The God Bless stage from the stands, red beams over thousands of heads',
    },
    caption: { id: 'God Bless', en: 'God Bless' },
  },
  {
    id: '1rNYgwbE572n-YmIp1jI9wwONErHt66Kf',
    ratio: 0.667,
    group: 'red',
    alt: { id: 'Penyanyi sendirian di tengah asap merah', en: 'A singer alone in red smoke' },
    caption: { id: 'Asap merah', en: 'Red smoke' },
  },
  {
    id: '1Wg0Vw_9sSVmSzIT9L640iOjM85ftGa-K',
    ratio: 1.499,
    group: 'orange',
    alt: {
      id: 'Penyanyi di depan layar raksasa bertuliskan menuntut mati',
      en: 'A singer in front of a giant screen that reads menuntut mati',
    },
    caption: { id: 'Lirik di layar', en: 'Lyrics on the screen' },
  },
  {
    id: '1IuIy2M1T2IX59aIF3ssP02LxyupH4G9_',
    ratio: 1.5,
    group: 'orange',
    alt: { id: 'Penyanyi di antara lampu-lampu jingga', en: 'A singer among orange lamps' },
    caption: { id: 'Lampu jingga', en: 'Orange lamps' },
  },
  {
    id: '1tV2n9BgvtusjwXBKyGHh8OR3RtOl79Sl',
    ratio: 1.499,
    group: 'orange',
    alt: {
      id: 'The Adams bermain di depan layar bermotif jingga dan krem',
      en: 'The Adams playing in front of an orange and beige screen',
    },
    caption: { id: 'The Adams', en: 'The Adams' },
  },
  {
    id: '1Jm1oGsxrg8TDyg8hRSCNfkYmod16pgVg',
    ratio: 1.5,
    group: 'orange',
    alt: {
      id: 'Drummer Death Vomit dengan rambut beterbangan di belakang drum',
      en: 'The Death Vomit drummer, hair flying behind the kit',
    },
    caption: { id: 'Death Vomit, JogjaROCKarta 2022', en: 'Death Vomit, JogjaROCKarta 2022' },
  },
  {
    id: '1PLKX2fcwIh_GQnyVuEw3eFSkqgzxJI0X',
    ratio: 1.5,
    group: 'yellow',
    alt: {
      id: 'Penyanyi yang bergerak, difoto dengan rana lambat',
      en: 'A moving singer shot with a slow shutter',
    },
    caption: { id: 'Rana lambat', en: 'Slow shutter' },
  },
  {
    id: '19e3oOBvUZryG4BVlrzhH-Z2Cc096ozNX',
    ratio: 0.667,
    group: 'yellow',
    alt: {
      id: 'Gitaris melengkungkan badan ke belakang di bawah cahaya kuning',
      en: 'A guitarist leaning far back in yellow light',
    },
    caption: { id: 'JogjaROCKarta', en: 'JogjaROCKarta' },
  },
  {
    id: '1oKlydnTZ38GvTyjpxITPvHhZ1FPLrrVp',
    ratio: 1.5,
    group: 'blue',
    alt: { id: 'Penyanyi di bawah sinar biru', en: 'A singer under blue beams' },
    caption: { id: 'Sinar biru', en: 'Blue beams' },
  },
  {
    id: '1TrXA5lKb09MKLmvIO_rNDfiBpt3Soxtj',
    ratio: 1.5,
    group: 'blue',
    alt: {
      id: 'Dua penyanyi berbaju putih di antara lampu ungu dan toska',
      en: 'Two singers in white between magenta and teal lamps',
    },
    caption: { id: 'Berdua di panggung', en: 'Two on stage' },
  },
  {
    id: '1dC6RvBh84SpGiiqWedIMWOzyr98cxm7C',
    ratio: 1.5,
    group: 'day',
    alt: {
      id: 'Penyanyi mengulurkan tangan di panggung siang hari, lampu tergantung di atasnya',
      en: 'A singer reaching out on a daytime stage with lamps hanging above',
    },
    caption: { id: 'Panggung siang', en: 'Daytime stage' },
  },
  {
    id: '1_pUDLzhj6RuNgU0f6Ogx-k_D43pQqr1a',
    ratio: 1.5,
    group: 'day',
    alt: { id: 'Stadion yang penuh orang di bawah langit terang', en: 'A full stadium under a bright sky' },
    caption: { id: 'Stadion penuh', en: 'Full stadium' },
  },
];
