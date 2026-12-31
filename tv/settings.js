/**
 * ICC WEMBLEY TV DISPLAY: SETTINGS
 * Prayer times are NOT here. They come from prayerData.js, the same file the website uses.
 * The TVs pick up any change to this file by themselves within about 10 minutes.
 */
const SETTINGS = {

  // How many minutes the screen stays black, counted from the jamaat time
  blackMinutes: { fajr: 8, dhuhr: 8, jumuah: 8, asr: 8, maghrib: 8, isha: 8 },

  // Then: adhkar on the top half, prayer times on the bottom half
  splitMinutes: 1,

  // Then: adhkar on the full screen, before going back to the normal screen.
  // This time is shared equally between the full-screen pages in adhkar.js
  fullMinutes: 3,

  // Shown along the bottom for the last few minutes before each jamaat
  beforeJamaatMinutes: 3,
  beforeJamaat: 'Please switch your phone to silent',

  // Posters: the prayer times show, then one poster, then the prayer times, then the next poster, and so on.
  // To add one, upload the picture (JPG or PNG, not PDF) to the website's main folder, where the
  // other posters are, and add a line here with its exact file name.
  // Add  day: 'Saturday'      to show it on that day only.
  // Add  until: '2027-03-31'  to stop showing it after that date.
  // To have no posters at all, leave the list empty:  posters: [],
  timesMinutes: 3,
  posterMinutes: 1,
  posterStopMinutes: 5, // only the prayer times are shown for this long before each jamaat
  posters: [
    { file: 'youth-activities-poster.jpg' },
    { file: 'physiotherapy-clinic-poster.png' },
    { file: 'tajweed-poster.png' },
    { file: 'tafseer-poster.png' },
  ],

  // Notices along the bottom, shown in turn.
  // Add  day: 'Monday'  to show a notice on that day only.
  noticeSeconds: 12,
  notices: [
    { text: 'Please park considerately and do not block our neighbours’ driveways' },
    { text: 'Donate online at iccwembley.co.uk' },
    { text: 'Tajweed for Adults, today after Asr', day: 'Monday' },
    { text: 'Quran Tafseer, today after Asr', day: 'Tuesday' },
    { text: 'Youth Activities, today 7:00 to 9:00 pm, ages 11 and over', day: 'Saturday' },
  ],
};
