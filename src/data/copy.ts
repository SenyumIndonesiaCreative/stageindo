import type { Lang, Localized } from './types';

export const copy = {
  title: {
    id: 'Stageindo: film dan foto konser, festival, dan acara panggung',
    en: 'Stageindo: concert, festival and stage event films and photos',
  },
  description: {
    id: 'Portofolio Stageindo, tim dokumentasi panggung dari Senyum Indonesia Creative di Yogyakarta. Aftermovie, video highlight, foto panggung, dan drone.',
    en: 'The portfolio of Stageindo, the live stage documentation team of Senyum Indonesia Creative in Yogyakarta. Aftermovies, highlight videos, stage photos and drone footage.',
  },
  skip: { id: 'Langsung ke acara', en: 'Skip to the shows' },
  hero: {
    lines: { id: ['Konsernya usai.', 'Filmnya tinggal.'], en: ['The show ends.', 'The film stays.'] },
    text: {
      id: 'Stageindo memfilmkan dan memotret konser, festival, dan acara panggung di Indonesia. Bagian dari Senyum Indonesia Creative, Yogyakarta.',
      en: 'Stageindo films and photographs concerts, festivals and stage events across Indonesia. Part of Senyum Indonesia Creative, Yogyakarta.',
    },
    action: { id: 'Lihat delapan acara', en: 'See the eight shows' },
    stageAlt: {
      id: 'Panggung JogjaROCKarta, puluhan lampu sorot menyala di atas band',
      en: 'The JogjaROCKarta stage with dozens of spotlights lit above the band',
    },
  },
  nav: {
    label: { id: 'Navigasi', en: 'Navigation' },
    shows: { id: 'Acara', en: 'Shows' },
    photos: { id: 'Foto', en: 'Photos' },
    services: { id: 'Layanan', en: 'Services' },
    contact: { id: 'Pesan tim', en: 'Book us' },
    lamps: { id: 'Acara, satu lampu per acara', en: 'Shows, one lamp each' },
    home: { id: 'Stageindo, kembali ke atas', en: 'Stageindo, back to top' },
    switch: { id: 'English', en: 'Bahasa Indonesia' },
  },
  show: {
    watch: { id: 'Tonton filmnya', en: 'Watch the film' },
    photos: { id: 'Lihat fotonya', en: 'See the photos' },
    pause: { id: 'Jeda gambar bergerak', en: 'Pause the moving picture' },
    resume: { id: 'Putar gambar bergerak', en: 'Play the moving picture' },
  },
  wall: {
    text: {
      id: 'Dua belas foto dari konser dan festival, dari merah sampai siang hari.',
      en: 'Twelve photos from concerts and festivals, from red to daylight.',
    },
    all: { id: 'Semua lampu', en: 'All lamps' },
    filter: { id: 'Warna lampu', en: 'Colour of the light' },
    open: { id: 'Perbesar', en: 'Enlarge' },
  },
  services: {
    title: { id: 'Satu malam, empat cara simpan', en: 'One night, kept four ways' },
  },
  ticket: {
    text: {
      id: 'Isi tiketnya. Datanya langsung jadi pesan WhatsApp ke tim kami.',
      en: 'Fill in the ticket. It turns into a WhatsApp message to our team.',
    },
    name: { id: 'Nama acara', en: 'Name of the event' },
    date: { id: 'Tanggal', en: 'Date' },
    city: { id: 'Kota', en: 'City' },
    needs: { id: 'Yang dibutuhkan', en: 'What you need' },
    send: { id: 'Kirim lewat WhatsApp', en: 'Send on WhatsApp' },
    stubName: { id: 'Nama acaramu', en: 'Your event name' },
    stubDate: { id: 'Tanggal menyusul', en: 'Date to come' },
    stubCity: { id: 'kota menyusul', en: 'city to come' },
    stubBy: { id: 'Difilmkan oleh', en: 'Filmed by' },
    message: {
      id: 'Halo Stageindo, saya mau tanya dokumentasi acara.',
      en: 'Hello Stageindo, I would like to ask about filming an event.',
    },
  },
  footer: {
    whatsapp: { id: 'WhatsApp', en: 'WhatsApp' },
    email: { id: 'Email', en: 'Email' },
    follow: { id: 'Instagram', en: 'Instagram' },
    family: { id: 'Karya lain dari Senyum Indonesia Creative', en: 'More from Senyum Indonesia Creative' },
    title: { id: 'Kontak Stageindo', en: 'Contact Stageindo' },
  },
  dialog: {
    close: { id: 'Tutup', en: 'Close' },
    next: { id: 'Berikutnya', en: 'Next' },
    previous: { id: 'Sebelumnya', en: 'Previous' },
    youtube: { id: 'Buka di YouTube', en: 'Open on YouTube' },
    help: { id: 'Film tidak tampil? Minta lewat WhatsApp', en: 'Film not showing? Ask on WhatsApp' },
    helpMessage: { id: 'Halo Stageindo, saya mau menonton film', en: 'Hello Stageindo, I would like to watch the film' },
  },
} as const;

export const t = (text: Localized, lang: Lang): string => text[lang];
