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
  skip: { id: 'Langsung ke daftar acara', en: 'Skip to the list of shows' },
  hero: {
    lines: { id: ['Konsernya usai.', 'Filmnya tinggal.'], en: ['The show ends.', 'The film stays.'] },
    text: {
      id: 'Stageindo memfilmkan dan memotret konser, festival, dan acara panggung di Indonesia. Bagian dari Senyum Indonesia Creative, Yogyakarta.',
      en: 'Stageindo films and photographs concerts, festivals and stage events across Indonesia. Part of Senyum Indonesia Creative, Yogyakarta.',
    },
    label: { id: 'Delapan acara, geser untuk berpindah', en: 'Eight shows, drag to move between them' },
    next: { id: 'Acara berikutnya', en: 'Next show' },
    previous: { id: 'Acara sebelumnya', en: 'Previous show' },
  },
  nav: {
    label: { id: 'Navigasi', en: 'Navigation' },
    shows: { id: 'Acara', en: 'Shows' },
    photos: { id: 'Foto', en: 'Photos' },
    services: { id: 'Layanan', en: 'Services' },
    contact: { id: 'Pesan tim', en: 'Book us' },
    home: { id: 'Stageindo, kembali ke atas', en: 'Stageindo, back to top' },
    switch: { id: 'English', en: 'Bahasa Indonesia' },
    switchShort: { id: 'EN', en: 'ID' },
  },
  /** One sentence. Each piece of text is followed by a picture, except the last. */
  statement: {
    id: ['Kami berdiri di antara', 'panggung dan', 'penonton, lalu pulang membawa film, foto, dan', 'gambar dari udara.'],
    en: ['We stand between the', 'stage and the', 'crowd, and go home with films, photos and', 'footage from the air.'],
  },
  shows: {
    title: { id: 'Delapan acara', en: 'Eight shows' },
    watch: { id: 'Tonton filmnya', en: 'Watch the film' },
    photos: { id: 'Lihat fotonya', en: 'See the photos' },
  },
  photos: {
    title: { id: 'Dua belas foto', en: 'Twelve photos' },
    text: {
      id: 'Mundur sampai tribun, atau maju ke barisan depan.',
      en: 'Step back to the stands, or come up to the front row.',
    },
    zoom: { id: 'Jarak pandang', en: 'Viewing distance' },
    far: { id: 'Jauh', en: 'Far' },
    near: { id: 'Dekat', en: 'Near' },
    steps: { id: ['Tribun', 'Tengah', 'Barisan depan'], en: ['The stands', 'The middle', 'The front row'] },
    open: { id: 'Perbesar', en: 'Enlarge' },
  },
  services: {
    title: { id: 'Satu malam, empat cara simpan.', en: 'One night, kept four ways.' },
  },
  booking: {
    title: { id: 'Acaramu kapan?', en: 'When is your show?' },
    text: {
      id: 'Ceritakan acaranya. Isinya langsung jadi pesan WhatsApp ke tim kami.',
      en: 'Tell us about it. Your answers turn into a WhatsApp message to our team.',
    },
    name: { id: 'Nama acara', en: 'Name of the event' },
    nameMissing: { id: 'Tulis dulu nama acaranya.', en: 'Please add the name of the event.' },
    date: { id: 'Tanggal', en: 'Date' },
    city: { id: 'Kota', en: 'City' },
    needs: { id: 'Yang dibutuhkan', en: 'What you need' },
    send: { id: 'Kirim lewat WhatsApp', en: 'Send on WhatsApp' },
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
