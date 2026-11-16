/**
 * Ethiopian Orthodox Calendar & Bahire Hasab (ባሕረ ሐሳብ) Liturgical Engine
 * Computes the current Ethiopian date, Evangelist of the Year, fasting season,
 * Synaxarium feast commemoration, and daily Psalm division.
 */

export interface EthiopianCalendarToday {
  gregorianDate: string;
  ethiopianYear: number;
  ethiopianMonthIndex: number; // 1..13
  ethiopianMonthAmharic: string;
  ethiopianMonthEnglish: string;
  ethiopianDay: number;
  weekdayAmharic: string;
  weekdayEnglish: string;
  evangelistAmharic: string;
  evangelistEnglish: string;
  seasonAmharic: string;
  seasonEnglish: string;
  commemorationAmharic: string;
  commemorationEnglish: string;
  dailyPsalmDivision: string;
  dailyPsalmRange: string;
  bahireHasab: {
    ameteAlem: number;
    wember: number;
    abekte: number;
    metqi: number;
  };
}

const ETH_MONTHS = [
  { am: "መስከረም", en: "Meskerem" },
  { am: "ጥቅምት", en: "Tikimt" },
  { am: "ኅዳር", en: "Hidar" },
  { am: "ታኅሣሥ", en: "Tahsas" },
  { am: "ጥር", en: "Tir" },
  { am: "የካቲት", en: "Yekatit" },
  { am: "መጋቢት", en: "Megabit" },
  { am: "ሚያዝያ", en: "Miazia" },
  { am: "ግንቦት", en: "Ginbot" },
  { am: "ሰኔ", en: "Sene" },
  { am: "ሐምሌ", en: "Hamle" },
  { am: "ነሐሴ", en: "Nehase" },
  { am: "ጳጉሜን", en: "Pagumen" },
];

const WEEKDAYS_AM = ["እሑድ", "ሰኞ", "ማክሰኞ", "ረቡዕ", "ሐሙስ", "ዓርብ", "ቅዳሜ"];
const WEEKDAYS_EN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const DAILY_PSALM_SCHEDULE: Record<number, { division: string; range: string }> = {
  0: { division: "መኃልየ ነቢያት (Canticles of Prophets)", range: "መኃልየ ነቢያት 1 - 15" },
  1: { division: "ሰኞ (Monday Division)", range: "መዝሙር 1 - 30" },
  2: { division: "ማክሰኞ (Tuesday Division)", range: "መዝሙር 31 - 60" },
  3: { division: "ረቡዕ (Wednesday Division)", range: "መዝሙር 61 - 80" },
  4: { division: "ሐሙስ (Thursday Division)", range: "መዝሙር 81 - 110" },
  5: { division: "ዓርብ (Friday Division)", range: "መዝሙር 111 - 130" },
  6: { division: "ቅዳሜ (Saturday Division)", range: "መዝሙር 131 - 150" },
};

// Monthly fixed Ethiopian Orthodox Saint commemorations (የወሩ ዕለታዊ መታሰቢያዎች)
const MONTHLY_COMMEMORATIONS: Record<number, { am: string; en: string }> = {
  1: { am: "ልደታ ለማርያም እና ቅዱስ ራጉኤል", en: "Nativity of St. Mary & Archangel Raguel" },
  2: { am: "ቅዱስ ታዴዎስ ሐዋርያና አባ ጉባ", en: "St. Thaddeus the Apostle & Abba Guba" },
  3: { am: "በዓታ ለማርያም", en: "Presentation of Virgin Mary in the Temple" },
  4: { am: "ቅዱስ ዮሐንስ ወልደ ነጎድጓድ", en: "St. John the Evangelist" },
  5: { am: "አቡነ ገብረ መንፈስ ቅዱስና ጴጥሮስ ወጳውሎስ", en: "Abune Gebre Menfes Kidus & Sts. Peter and Paul" },
  6: { am: "ቅድስት አርሴማ እና ቁስቋም ማርያም", en: "St. Arsema & Virgin Mary of Qusquam" },
  7: { am: "ቅድስት ሥላሴ (አጋዕዝተ ዓለም)", en: "Holy Trinity (Aga'izte Alem)" },
  8: { am: "አቡነ ኪሮስና አርባዕቱ እንስሳ", en: "Abune Kiros & the Four Living Creatures" },
  9: { am: "ቅዱስ ቶማስ ሐዋርያና 318ቱ ሊቃውንት", en: "St. Thomas & 318 Fathers of Nicaea" },
  10: { am: "መስቀለ ክርስቶስ", en: "The Holy Cross of Christ" },
  11: { am: "ቅድስት ሐናና ቅዱስ ያሬድ", en: "St. Anne & St. Yared the Melodist" },
  12: { am: "ቅዱስ ሚካኤል ሊቀ መላእክት", en: "Archangel Michael" },
  13: { am: "እግዚአብሔር አብና ቅዱስ ሩፋኤል", en: "God the Father & Archangel Raphael" },
  14: { am: "አቡነ አረጋዊና ቅዱስ ገብረ ክርስቶስ", en: "Abune Aregawi & St. Gebre Kristos" },
  15: { am: "ቅዱስ ቂርቆስና ቅድስት ኢየሉጣ", en: "St. Qirqos & St. Iyeluta" },
  16: { am: "ኪዳነ ምሕረት (እመቤታችን)", en: "Kidane Mihret (Covenant of Mercy)" },
  17: { am: "ቅዱስ እስጢፋኖስ ቀዳሜ ሰማዕት", en: "St. Stephen the Protomartyr" },
  18: { am: "ቅዱስ ፊልጶስና ቅዱስ ኤውስጣቴዎስ", en: "St. Philip & St. Eustathius" },
  19: { am: "ቅዱስ ገብርኤል ሊቀ መላእክት", en: "Archangel Gabriel" },
  20: { am: "ሕንፀተ ቤተ ክርስቲያን ለማርያም", en: "Consecration of the Church of St. Mary" },
  21: { am: "እመቤታችን ቅድስት ድንግል ማርያም", en: "Holy Virgin Mary, Theotokos" },
  22: { am: "ቅዱስ ዑራኤልና ደቅስዮስ", en: "Archangel Uriel & St. Dexius" },
  23: { am: "ቅዱስ ጊዮርጊስ ሰማዕት", en: "St. George the Great Martyr" },
  24: { am: "አቡነ ተክለ ሃይማኖት ጻድቅ", en: "Abune Tekle Haymanot of Ethiopia" },
  25: { am: "ቅዱስ መርቆሬዎስ ሰማዕት", en: "St. Mercurius the Martyr" },
  26: { am: "ቅዱስ ዮሴፍ አረጋዊና አባ ሰላማ", en: "St. Joseph & Abba Selama" },
  27: { am: "መድኃኔዓለም ክርስቶስ", en: "Medhane Alem (Savior of the World)" },
  28: { am: "አማኑኤል አምላካችን", en: "Emmanuel Our God" },
  29: { am: "በዓለ ወልድ (ልደተ ክርስቶስ)", en: "Feast of the Son (Bale Wold)" },
  30: { am: "ቅዱስ ማርቆስ ወንጌላዊና መጥምቁ ዮሐንስ", en: "St. Mark the Evangelist & St. John the Baptist" },
};

function gregorianToJdn(year: number, month: number, day: number): number {
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  return (
    day +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045
  );
}

function jdnToEthiopian(jdn: number): { year: number; month: number; day: number } {
  const r = (jdn - 1723856) % 1461;
  const n = (r % 365) + 365 * Math.floor(r / 1460);
  const year =
    4 * Math.floor((jdn - 1723856) / 1461) +
    Math.floor(r / 365) -
    Math.floor(r / 1460);
  const month = Math.floor(n / 30) + 1;
  const day = (n % 30) + 1;
  return { year, month, day };
}

function getLiturgicalSeason(month: number, day: number, dayOfWeek: number): { am: string; en: string } {
  if (month === 3 && day >= 15 || month === 4 && day <= 28) {
    return {
      am: "ጾመ ነቢያት (የገና ጾም ወቅት)",
      en: "Fast of the Prophets (Tsome Nebiyat)",
    };
  }
  if (month === 12 && day >= 1 && day <= 15) {
    return {
      am: "ጾመ ፍልሰታ ለማርያም",
      en: "Fast of the Assumption (Filseta)",
    };
  }
  if (month === 1 && day >= 26 || month === 2 || (month === 3 && day <= 5)) {
    return {
      am: "ዘመነ ጽጌ (የእመቤታችንና የልጇ የስደት መታሰቢያ)",
      en: "Zemene Tsige (Season of the Flower)",
    };
  }
  if (dayOfWeek === 3 || dayOfWeek === 5) {
    return {
      am: "የሳምንቱ ጾም ዕለት (ረቡዕና ዓርብ)",
      en: "Weekly Fast Day (Wednesday / Friday)",
    };
  }
  return {
    am: "ዘመነ አስተምህሮና መንፈሳዊ ትምህርት",
    en: "Season of Apostolic Teaching & Grace",
  };
}

export function getEthiopianLiturgicalToday(date: Date = new Date()): EthiopianCalendarToday {
  const gYear = date.getUTCFullYear();
  const gMonth = date.getUTCMonth() + 1;
  const gDay = date.getUTCDate();
  const dayOfWeek = date.getUTCDay();

  const jdn = gregorianToJdn(gYear, gMonth, gDay);
  const eth = jdnToEthiopian(jdn);

  // Bahire Hasab computations
  const ameteAlem = 5500 + eth.year;
  const wember = (ameteAlem - 1) % 19;
  const abekte = (wember * 11) % 30;
  const metqi = abekte === 0 ? 30 : 30 - abekte;

  const evangelists = [
    { am: "ዘመነ ዮሐንስ", en: "Year of St. John" },
    { am: "ዘመነ ማቴዎስ", en: "Year of St. Matthew" },
    { am: "ዘመነ ማርቆስ", en: "Year of St. Mark" },
    { am: "ዘመነ ሉቃስ", en: "Year of St. Luke" },
  ];
  const evangelist = evangelists[ameteAlem % 4];
  const monthMeta = ETH_MONTHS[eth.month - 1] || ETH_MONTHS[0];
  const comm = MONTHLY_COMMEMORATIONS[eth.day] || {
    am: "መታሰቢያ ቅዱሳን (Commemoration of the Saints)",
    en: "Commemoration of the Saints",
  };
  const season = getLiturgicalSeason(eth.month, eth.day, dayOfWeek);
  const psalm = DAILY_PSALM_SCHEDULE[dayOfWeek] || DAILY_PSALM_SCHEDULE[1];

  return {
    gregorianDate: date.toISOString().split("T")[0],
    ethiopianYear: eth.year,
    ethiopianMonthIndex: eth.month,
    ethiopianMonthAmharic: monthMeta.am,
    ethiopianMonthEnglish: monthMeta.en,
    ethiopianDay: eth.day,
    weekdayAmharic: WEEKDAYS_AM[dayOfWeek],
    weekdayEnglish: WEEKDAYS_EN[dayOfWeek],
    evangelistAmharic: evangelist.am,
    evangelistEnglish: evangelist.en,
    seasonAmharic: season.am,
    seasonEnglish: season.en,
    commemorationAmharic: comm.am,
    commemorationEnglish: comm.en,
    dailyPsalmDivision: psalm.division,
    dailyPsalmRange: psalm.range,
    bahireHasab: {
      ameteAlem,
      wember,
      abekte,
      metqi,
    },
  };
}
