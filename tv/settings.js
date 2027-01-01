/**
 * ICC WEMBLEY TV DISPLAY: SETTINGS
 * Prayer times are NOT here. They come from prayerData.js, the same file the website uses.
 * The TVs pick up any change to this file by themselves within about 10 minutes.
 */
const SETTINGS = {

  // How many minutes the screen stays black, counted from the jamaat time
  // Jumu'ah is longer because its times are when the khutbah starts, so it covers the khutbah and the salah
  blackMinutes: { fajr: 7, dhuhr: 7, jumuah: 15, asr: 7, maghrib: 7, isha: 7 },

  // Then: adhkar on three quarters of the screen, prayer times on the last quarter
  splitMinutes: 2,

  // Then: all the adhkar on the full screen, before going back to the normal screen
  fullMinutes: 3,

  // Shown along the bottom for the last few minutes before each jamaat
  beforeJamaatMinutes: 3,
  beforeJamaat: 'Please switch your phone to silent',

  // Posters take three quarters of the screen, with the prayer times in the last quarter.
  // The full timetable shows, then one poster, then the prayer times, then the next poster, and so on.
  // To add one, upload the picture (JPG or PNG, not PDF) to the website's main folder, where the
  // other posters are, and add a line here with its exact file name.
  // Add  day: 'Saturday'      to show it on that day only.
  // Add  until: '2027-03-31'  to stop showing it after that date.
  // To have no posters at all, leave the list empty:  posters: [],
  // The courtyard TV shows only the posters, one after another, for posterSeconds each.
  timesMinutes: 2,
  posterSeconds: 20,
  posterStopMinutes: 5, // only the prayer times are shown for this long before each jamaat
  posters: [
    { file: 'youth-activities-poster.jpg' },
    { file: 'physiotherapy-clinic-poster.png' },
    { file: 'tajweed-poster.png' },
    { file: 'tafseer-poster.png' },
  ],

  // Extra notices for the line along the bottom, shown in turn with sunrise, Jumu'ah and jamaat changes.
  // Keep them short so they fit on one line. Leave the list empty to keep the screen simple.
  // Add  day: 'Monday'  to show a notice on that day only. For example:
  //   { text: 'Please park considerately' },
  //   { text: 'Tajweed for Adults, today after Asr', day: 'Monday' },
  noticeSeconds: 12,
  notices: [],
};
