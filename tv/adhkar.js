/**
 * ICC WEMBLEY TV DISPLAY: THE ADHKAR SHOWN AFTER EACH PRAYER
 * They are numbered by their order here. ar = the Arabic, count = how many times to recite it.
 * third: true puts three short ones side by side. The text sizes itself to fill the screen.
 */
const ADHKAR = {

  // How many of them, from the start of the list, to show on the top half of the split screen
  split: 7,

  // The full screen shows all of them together
  list: [
    { count: 3, ar: 'أَسْتَغْفِرُ اللّٰهَ' },
    { count: 1, ar: 'اللّٰهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ' },
    { count: 1, ar: 'اللّٰهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ' },
    { count: 33, third: true, ar: 'سُبْحَانَ اللّٰهِ' },
    { count: 33, third: true, ar: 'الْحَمْدُ لِلّٰهِ' },
    { count: 33, third: true, ar: 'اللّٰهُ أَكْبَرُ' },
    { count: 1, ar: 'لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ' },
    // Ayat al-Kursi, Quran 2:255
    { count: 1, ar: 'ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ ٱلۡحَيُّ ٱلۡقَيُّومُۚ لَا تَأۡخُذُهُۥ سِنَةٞ وَلَا نَوۡمٞۚ لَّهُۥ مَا فِي ٱلسَّمَٰوَٰتِ وَمَا فِي ٱلۡأَرۡضِۗ مَن ذَا ٱلَّذِي يَشۡفَعُ عِندَهُۥٓ إِلَّا بِإِذۡنِهِۦۚ يَعۡلَمُ مَا بَيۡنَ أَيۡدِيهِمۡ وَمَا خَلۡفَهُمۡۖ وَلَا يُحِيطُونَ بِشَيۡءٖ مِّنۡ عِلۡمِهِۦٓ إِلَّا بِمَا شَآءَۚ وَسِعَ كُرۡسِيُّهُ ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضَۖ وَلَا يَـُٔودُهُۥ حِفۡظُهُمَاۚ وَهُوَ ٱلۡعَلِيُّ ٱلۡعَظِيمُ' },
    // Al-Ikhlas, Al-Falaq and An-Nas (Quran 112 to 114), by name so that everything else can be larger
    { count: 1, third: true, ar: 'سُورَةُ الْإِخْلَاصِ' },
    { count: 1, third: true, ar: 'سُورَةُ الْفَلَقِ' },
    { count: 1, third: true, ar: 'سُورَةُ النَّاسِ' },
  ],
};
