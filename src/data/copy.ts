import type { Lang, Localized } from './types';

export const copy = {
  title: {
    id: 'Stageindo: film dan foto untuk konser, festival, dan pertunjukan',
    en: 'Stageindo: films and photographs of concerts, festivals and live shows',
  },
  description: {
    id: 'Aftermovie, highlight, foto panggung, dan drone untuk konser dan festival. Stageindo berbasis di Yogyakarta, bagian dari Senyum Indonesia Creative.',
    en: 'Aftermovies, highlights, stage photography and drone footage for concerts and festivals. Stageindo is based in Yogyakarta, part of Senyum Indonesia Creative.',
  },
  skip: { id: 'Langsung ke daftar acara', en: 'Skip to the list of shows' },
  hero: {
    lines: {
      id: ['Pertunjukan telah usai.', 'Kenangannya tetap hidup.'],
      en: ['The show is over.', 'The memories keep living.'],
    },
    text: {
      id: [
        'Di balik setiap panggung, ada cerita yang layak dikenang.',
        'Stageindo mengabadikan energi, atmosfer, dan momen melalui perspektif visual yang melampaui dokumentasi.',
      ],
      en: [
        'Behind every stage, there is a story worth remembering.',
        'Stageindo captures the energy, atmosphere, and moments through a visual perspective that goes beyond documentation.',
      ],
    },
    label: { id: 'Delapan acara, geser untuk berpindah', en: 'Eight shows, drag to move between them' },
    next: { id: 'Acara berikutnya', en: 'Next show' },
    previous: { id: 'Acara sebelumnya', en: 'Previous show' },
  },
  nav: {
    label: { id: 'Navigasi', en: 'Navigation' },
    shows: { id: 'Acara', en: 'Shows' },
    photos: { id: 'Galeri', en: 'Gallery' },
    services: { id: 'Layanan', en: 'Services' },
    contact: { id: 'Cek jadwal', en: 'Check a date' },
    home: { id: 'Stageindo, kembali ke atas', en: 'Stageindo, back to top' },
    switch: { id: 'English', en: 'Bahasa Indonesia' },
    switchShort: { id: 'EN', en: 'ID' },
  },
  /** One sentence. Each piece of text is followed by a picture, except the last. */
  statement: {
    id: ['Saat', 'lampu menyala dan', 'penonton ikut bernyanyi, kami sudah di posisi: di depan panggung, di tribun, dan', 'di\u00a0udara.'],
    en: ['When the', 'lights come up and the', 'crowd sings back, we are already in position: at the barrier, in the stands and', 'in\u00a0the\u00a0air.'],
  },
  shows: {
    title: { id: 'Kami ada di sana.', en: 'We were there.' },
    watch: { id: 'Tonton filmnya', en: 'Watch the film' },
    photos: { id: 'Lihat fotonya', en: 'See the photos' },
  },
  photos: {
    title: { id: 'Galeri', en: 'Gallery' },
    text: {
      id: 'Dari tribun sampai barisan depan. Geser untuk memilih tempat berdiri.',
      en: 'From the stands to the front row. Slide to choose where you stand.',
    },
    zoom: { id: 'Jarak pandang', en: 'Viewing distance' },
    far: { id: 'Jauh', en: 'Far' },
    near: { id: 'Dekat', en: 'Near' },
    steps: { id: ['Tribun', 'Tengah', 'Barisan depan'], en: ['The stands', 'The middle', 'The front row'] },
    open: { id: 'Perbesar', en: 'Enlarge' },
  },
  services: {
    title: { id: 'Satu malam, empat cara mengenangnya.', en: 'One night, four ways to keep it.' },
  },
  booking: {
    title: { id: 'Kapan panggung berikutnya?', en: 'When is your next show?' },
    text: {
      id: 'Cukup garis besarnya. Kami susun menjadi pesan WhatsApp yang siap dikirim.',
      en: 'Just the basics. We turn them into a WhatsApp message, ready for you to send.',
    },
    name: { id: 'Nama acara', en: 'Event name' },
    nameMissing: { id: 'Nama acara belum diisi.', en: 'Please enter the event name.' },
    date: { id: 'Tanggal', en: 'Date' },
    city: { id: 'Kota', en: 'City' },
    needs: { id: 'Kebutuhan dokumentasi', en: 'What you need' },
    send: { id: 'Lanjut ke WhatsApp', en: 'Continue on WhatsApp' },
    message: {
      id: 'Halo Stageindo, kami ingin membahas dokumentasi untuk acara berikut.',
      en: 'Hello Stageindo, we would like to discuss coverage for the following event.',
    },
  },
  footer: {
    whatsapp: { id: 'WhatsApp', en: 'WhatsApp' },
    email: { id: 'Email', en: 'Email' },
    follow: { id: 'Instagram', en: 'Instagram' },
    family: { id: 'Juga dari Senyum Indonesia Creative', en: 'Also from Senyum Indonesia Creative' },
    title: { id: 'Kontak Stageindo', en: 'Contact Stageindo' },
  },
  dialog: {
    close: { id: 'Tutup', en: 'Close' },
    next: { id: 'Berikutnya', en: 'Next' },
    previous: { id: 'Sebelumnya', en: 'Previous' },
    youtube: { id: 'Buka di YouTube', en: 'Open on YouTube' },
    help: { id: 'Film tidak muncul? Hubungi kami', en: 'Film not loading? Message us' },
    helpMessage: { id: 'Halo Stageindo, saya ingin menonton film', en: 'Hello Stageindo, I would like to watch the film' },
  },
} as const;

export const t = (text: Localized, lang: Lang): string => text[lang];
