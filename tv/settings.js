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
