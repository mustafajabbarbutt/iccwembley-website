/**
 * ICC WEMBLEY TV DISPLAY: THE ADHKAR SHOWN AFTER EACH PRAYER
 * ar = Arabic, tr = how to say it, en = meaning, count = how many times, ref = source
 * (tr, en, count and ref can be left out). Text shrinks by itself if a page gets too full.
 */
const ADHKAR = {

  // Top half of the split screen
  split: {
    items: [
      { ar: 'أَسْتَغْفِرُ اللّٰهَ', count: 3, tr: 'Astaghfirullah', en: 'I seek the forgiveness of Allah' },
      { ar: 'اللّٰهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
        tr: 'Allahumma antas-salam, wa minkas-salam, tabarakta ya dhal-jalali wal-ikram' },
    ],
  },

  // Full screen, one page after another
  full: [
    {
      name: 'After the salam',
      items: [
        { ar: 'أَسْتَغْفِرُ اللّٰهَ', count: 3, tr: 'Astaghfirullah', en: 'I seek the forgiveness of Allah', ref: 'Muslim 591' },
        { ar: 'اللّٰهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
          tr: 'Allahumma antas-salam, wa minkas-salam, tabarakta ya dhal-jalali wal-ikram',
          en: 'O Allah, You are Peace and from You comes peace. Blessed are You, Owner of majesty and honour', ref: 'Muslim 591' },
        { ar: 'اللّٰهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ',
          tr: 'Allahumma a‘inni ‘ala dhikrika wa shukrika wa husni ‘ibadatik',
          en: 'O Allah, help me to remember You, to thank You and to worship You well', ref: 'Abu Dawud 1522' },
      ],
    },
    {
      name: 'Tasbih',
      columns: 3,
      items: [
        { ar: 'سُبْحَانَ اللّٰهِ', count: 33, tr: 'Subhanallah', en: 'Glory be to Allah' },
        { ar: 'الْحَمْدُ لِلّٰهِ', count: 33, tr: 'Alhamdulillah', en: 'All praise is for Allah' },
        { ar: 'اللّٰهُ أَكْبَرُ', count: 33, tr: 'Allahu akbar', en: 'Allah is the Greatest' },
        { wide: true, ar: 'لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ', count: 1,
          tr: 'La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamd, wa huwa ‘ala kulli shay’in qadir', ref: 'Muslim 597' },
      ],
    },
    {
      name: 'Ayat al-Kursi',
      items: [
        { ar: 'ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ ٱلۡحَيُّ ٱلۡقَيُّومُۚ لَا تَأۡخُذُهُۥ سِنَةٞ وَلَا نَوۡمٞۚ لَّهُۥ مَا فِي ٱلسَّمَٰوَٰتِ وَمَا فِي ٱلۡأَرۡضِۗ مَن ذَا ٱلَّذِي يَشۡفَعُ عِندَهُۥٓ إِلَّا بِإِذۡنِهِۦۚ يَعۡلَمُ مَا بَيۡنَ أَيۡدِيهِمۡ وَمَا خَلۡفَهُمۡۖ وَلَا يُحِيطُونَ بِشَيۡءٖ مِّنۡ عِلۡمِهِۦٓ إِلَّا بِمَا شَآءَۚ وَسِعَ كُرۡسِيُّهُ ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضَۖ وَلَا يَـُٔودُهُۥ حِفۡظُهُمَاۚ وَهُوَ ٱلۡعَلِيُّ ٱلۡعَظِيمُ',
          tr: 'Allahu la ilaha illa huwal-hayyul-qayyum. La ta’khudhuhu sinatuw-wa la nawm. Lahu ma fis-samawati wa ma fil-ard. Man dhal-ladhi yashfa‘u ‘indahu illa bi-idhnih. Ya‘lamu ma bayna aydihim wa ma khalfahum, wa la yuhituna bi-shay’im-min ‘ilmihi illa bima sha’. Wasi‘a kursiyyuhus-samawati wal-ard, wa la ya’uduhu hifzuhuma, wa huwal-‘aliyyul-‘azim.',
          ref: 'Quran 2:255' },
      ],
    },
    {
      name: 'The three Quls',
      columns: 3, rtl: true,
      heading: 'بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ',
      items: [
        { ar: 'قُلۡ هُوَ ٱللَّهُ أَحَدٌ ۝١ ٱللَّهُ ٱلصَّمَدُ ۝٢ لَمۡ يَلِدۡ وَلَمۡ يُولَدۡ ۝٣ وَلَمۡ يَكُن لَّهُۥ كُفُوًا أَحَدُۢ ۝٤', ref: 'Al-Ikhlas, 112' },
        { ar: 'قُلۡ أَعُوذُ بِرَبِّ ٱلۡفَلَقِ ۝١ مِن شَرِّ مَا خَلَقَ ۝٢ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝٣ وَمِن شَرِّ ٱلنَّفَّـٰثَٰتِ فِي ٱلۡعُقَدِ ۝٤ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ ۝٥', ref: 'Al-Falaq, 113' },
        { ar: 'قُلۡ أَعُوذُ بِرَبِّ ٱلنَّاسِ ۝١ مَلِكِ ٱلنَّاسِ ۝٢ إِلَٰهِ ٱلنَّاسِ ۝٣ مِن شَرِّ ٱلۡوَسۡوَاسِ ٱلۡخَنَّاسِ ۝٤ ٱلَّذِي يُوَسۡوِسُ فِي صُدُورِ ٱلنَّاسِ ۝٥ مِنَ ٱلۡجِنَّةِ وَٱلنَّاسِ ۝٦', ref: 'An-Nas, 114' },
      ],
    },
  ],
};
