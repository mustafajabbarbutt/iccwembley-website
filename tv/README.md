# ICC Wembley TV display

Address: https://www.iccwembley.co.uk/tv/

## What it shows

| When | Screen |
|---|---|
| Normally | Start and jamaat times as large as possible, clock, dates and countdown, with one line below for sunrise, Jumu'ah and jamaat changes. Once a jamaat has finished, that prayer shows tomorrow's times |
| Between prayers | The full timetable for 30 seconds, then a poster for 20 seconds with the prayer times in the last quarter, then the timetable, then the next poster. No posters in the 5 minutes before a jamaat |
| Jamaat time | Black, for 7 minutes |
| 7 minutes after | All the adhkar on one screen with the prayer times along the bottom, for 4 minutes |
| 11 minutes after | The full timetable, then the posters again |

Every change of screen is a slow fade.

On Fridays the black screen lasts 15 minutes from each khutbah time, so the adhkar come 8 minutes later than on other days.

**Courtyard TV**: https://www.iccwembley.co.uk/tv/?courtyard takes the same turns between the full timetable and its
own posters, but never goes black and never shows the adhkar. To see it quickly, open https://www.iccwembley.co.uk/tv/?courtyard&preview

To see all of this quickly, open https://www.iccwembley.co.uk/tv/?preview
To check a particular moment, add the date and time: `/tv/?at=2027-01-01T13:08:00`

## Setting up a TV

1. Close the old timetable program and stop it opening when Windows starts (Task Manager, Startup apps).
2. Check the Windows clock and time zone are set automatically. The black screen follows this clock.
3. Copy `setup/Install-ICC-TV.bat` and `setup/Start-ICC-TV.bat` to the TV, in the same folder.
4. Double-click `Install-ICC-TV.bat`. If Windows warns you, choose More info, then Run anyway.
   Press 1 for a prayer hall TV or 2 for the courtyard TV. Run it again to change your answer.
5. Turn on Do not disturb in Windows so notifications do not appear over the display.

It works on upright and wide TVs and picks the right layout by itself. If an upright TV shows the display
sideways, set Display orientation to Portrait in Windows (Settings, System, Display).

If the display does not fill the screen, press F11. To close it, press Alt+F4.
The TV needs internet the first time. After that it keeps a copy and carries on without it.

## Changing things

- **Prayer times**: `prayerData.js`, as for the website. Nothing else to do.
- **Notices and minutes**: `tv/settings.js`
- **Posters**: upload the picture to the website's main folder, then add its file name in `tv/settings.js`, to
  `hallPosters` for the two prayer hall TVs or `courtyardPosters` for the courtyard TV
- **Adhkar**: `tv/adhkar.js`

The TVs check for changes every 10 minutes and update themselves, never during a prayer.
