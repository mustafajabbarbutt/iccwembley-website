/**
 * ICC WEMBLEY TV DISPLAY: SETTINGS
 * Prayer times are NOT here. They come from prayerData.js, the same file the website uses.
 * The TVs pick up any change to this file by themselves within about 10 minutes.
 */
const SETTINGS = {

  // How many minutes the screen stays black, counted from the jamaat time
  // Jumu'ah is longer because its times are when the khutbah starts, so it covers the khutbah and the salah
  blackMinutes: { fajr: 7, dhuhr: 7, jumuah: 15, asr: 7, maghrib: 7, isha: 7 },

  // Then: all the adhkar, with the prayer times along the bottom, before going back to the normal screen
  adhkarMinutes: 4,

  // Shown along the bottom for the last few minutes before each jamaat
  beforeJamaatMinutes: 3,
  beforeJamaat: 'Please switch your phone to silent',

  // The full timetable shows for timesMinutes, then one poster for posterSeconds, then the timetable,
  // then the next poster, and so on. The courtyard TV takes the same turns, but never goes black and
  // never shows the adhkar.
  timesMinutes: 0.5, // half a minute, so 30 seconds
  posterSeconds: 20,
  posterStopMinutes: 5, // only the prayer times are shown for this long before each jamaat

  // POSTERS. There are two lists: one for the prayer hall TVs and one for the courtyard TV.
  // To add a poster, upload the picture (JPG or PNG, not PDF) to the website's main folder, then copy
  // one of the lines below into the right list and put in the picture's exact file name.
  // To stop showing a poster, delete its line. To show it in both places, put it in both lists.
  // Add  day: 'Saturday'      to show it on that day only.
  // Add  until: '2027-03-31'  to stop showing it after that date. For example:
  //   { file: 'my-poster.jpg', until: '2027-03-31' },
  // A TV with nothing in its list shows just the timetable.

  // Both prayer hall TVs
  hallPosters: [
    { file: 'tajweed-poster.png' },
    { file: 'tafseer-poster.png' },
  ],

  // Courtyard TV
  courtyardPosters: [
    { file: 'youth-activities-poster.jpg' },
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
