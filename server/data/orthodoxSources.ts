export interface SourceDocument {
  id: string;
  title: string;
  titleAmharic: string;
  author: string;
  authorAmharic: string;
  tradition: "Ethiopian Orthodox Tewahedo" | "Oriental Orthodox" | "Patristic" | "Biblical" | "Monastic";
  book: string;
  chapter?: string;
  section?: string;
  language: "Ge'ez" | "Amharic" | "English" | "Greek";
  sourceType: "Scripture" | "Patristic" | "Liturgical" | "Monastic" | "Dogmatic" | "Historical" | "Canons";
  topic: string[];
  content: string;
  geezText?: string;
  confidenceScore: number;
  citation: string;
}

export interface GeEzTerm {
  term: string;
  geez: string;
  transliteration: string;
  rootMeaning: string;
  theologicalDefinition: string;
  orthodoxContext: string;
  scriptureOrPatristicCitation: string;
}

export const GEEZ_LEXICON: GeEzTerm[] = [
  {
    term: "Tewahedo",
    geez: "ተዋሕዶ",
    transliteration: "Tewahedo",
    rootMeaning: "Made one, unified, unconfused union (from ዋሐደ / Wahada)",
    theologicalDefinition: "The mystery of the Incarnation wherein the divine Word (Logos) united with human nature without confusion, change, division, or separation (ኢይትፈለጥ ወኢይትከፈል).",
    orthodoxContext: "Affirms one composite nature of the Incarnate God the Word (Mia Physis tou Theou Logou Sesarkomene), strictly anti-Nestorian and anti-Eutychian.",
    scriptureOrPatristicCitation: "John 1:14; St. Cyril of Alexandria, Epistles to Successus; Haymanote Abaw 72:12"
  },
  {
    term: "Akal",
    geez: "አካል",
    transliteration: "Akal",
    rootMeaning: "Person, hypostasis, individual subsistence",
    theologicalDefinition: "In the Holy Trinity, there are three distinct Akalat (Persons: Father, Son, Holy Spirit) sharing one Bahrey (Divine Nature/Essence).",
    orthodoxContext: "Equal in eternity, power, and glory; the Father is the Begetter, the Son is Begotten, the Holy Spirit proceeds.",
    scriptureOrPatristicCitation: "Matthew 28:19; Haymanote Abaw - Faith of the 318 Fathers of Nicaea"
  },
  {
    term: "Bahrey",
    geez: "ባሕርይ",
    transliteration: "Bahrey",
    rootMeaning: "Nature, essence, substance (Ousia/Physis)",
    theologicalDefinition: "The essence of divinity which is uncreated, incomprehensible, and eternal. In Christ, the Divine Nature and Human Nature united in hypostatic union.",
    orthodoxContext: "The Father, Son, and Holy Spirit share one indivisible Bahrey.",
    scriptureOrPatristicCitation: "St. Athanasius of Alexandria, On the Incarnation 54"
  },
  {
    term: "Melkot",
    geez: "መለኮት",
    transliteration: "Melkot",
    rootMeaning: "Divinity, Godhead, Deity (Theotes)",
    theologicalDefinition: "The divine essence and power belonging exclusively to the Holy Trinity.",
    orthodoxContext: "Christ is perfect God in His Melkot and perfect man in His humanity (Seb'eet).",
    scriptureOrPatristicCitation: "Colossians 2:9; Haymanote Abaw ch. 45"
  },
  {
    term: "Qal",
    geez: "ቃል",
    transliteration: "Qal",
    rootMeaning: "Word, Logos",
    theologicalDefinition: "The second Person of the Holy Trinity, Jesus Christ, eternally begotten of the Father before all worlds.",
    orthodoxContext: "The Word became flesh and dwelt among us.",
    scriptureOrPatristicCitation: "John 1:1, 14; 1 John 1:1"
  },
  {
    term: "Tsegaw",
    geez: "ጸጋ",
    transliteration: "Tsega",
    rootMeaning: "Grace, unmerited gift of God",
    theologicalDefinition: "The sanctifying gift of God through which believers are justified, cleansed from sin, and granted eternal life in Christ.",
    orthodoxContext: "Salvation is by grace through faith working in love, sealed by the Holy Mysteries.",
    scriptureOrPatristicCitation: "Ephesians 2:8; Romans 3:24"
  },
  {
    term: "Nessuha",
    geez: "ንስሐ",
    transliteration: "Nessuha",
    rootMeaning: "Repentance, conversion of mind (Metanoia)",
    theologicalDefinition: "A total turning away from sin toward God in genuine contrition, confession to a spiritual father (Nefs Abat), and reconciliation.",
    orthodoxContext: "One of the Seven Mysteries of the Church, restoring the baptismal purity through the blood of Christ.",
    scriptureOrPatristicCitation: "Matthew 4:17; 1 John 1:9; Fetha Negest ch. 6"
  },
  {
    term: "Qurban",
    geez: "ቍርባን",
    transliteration: "Qurban",
    rootMeaning: "Offering, sacrifice, Holy Eucharist",
    theologicalDefinition: "The true and life-giving Body and Blood of our Lord Jesus Christ offered upon the altar for the forgiveness of sins and eternal life.",
    orthodoxContext: "The pinnacle of the Liturgy (Qeddase), where the bread and wine through the epiclesis of the Holy Spirit become the real Body and Blood.",
    scriptureOrPatristicCitation: "Matthew 26:26-28; John 6:53-56; Anaphora of the Apostles"
  },
  {
    term: "Temqet",
    geez: "ጥምቀት",
    transliteration: "Temqet",
    rootMeaning: "Baptism, immersion",
    theologicalDefinition: "The first mystery through which one is born again of water and the Holy Spirit, cleansed of original and personal sin, and adopted as a child of God.",
    orthodoxContext: "Administered by triple immersion in the name of the Father, Son, and Holy Spirit (at 40 days for boys, 80 days for girls, or upon faith for adults).",
    scriptureOrPatristicCitation: "John 3:5; Romans 6:3-4; Fetha Negest ch. 3"
  },
  {
    term: "Mayron",
    geez: "ሜሮን",
    transliteration: "Meyron",
    rootMeaning: "Holy Chrism, Myron oil",
    theologicalDefinition: "The Mystery of Holy Chrismation conferring the seal of the gift of the Holy Spirit upon the newly baptized believer.",
    orthodoxContext: "Administered immediately following baptism with holy consecrated oil.",
    scriptureOrPatristicCitation: "1 John 2:20, 27; Acts 8:14-17"
  },
  {
    term: "Teklil",
    geez: "ተክሊል",
    transliteration: "Teklil",
    rootMeaning: "Crowning, Holy Matrimony",
    theologicalDefinition: "The sacred covenant between a man and a woman blessed by the Church, symbolizing Christ's union with His Church.",
    orthodoxContext: "The crowns signify royalty, purity, and the martyrdom of selfless love.",
    scriptureOrPatristicCitation: "Ephesians 5:31-32; Genesis 2:24"
  },
  {
    term: "Kihnet",
    geez: "ክህነት",
    transliteration: "Kihnet",
    rootMeaning: "Priesthood, Holy Orders",
    theologicalDefinition: "The sacramental authority transmitted through apostolic succession through laying on of hands (Neshat) for the celebration of mysteries and pastoral care.",
    orthodoxContext: "Three major orders: Diaconate (Diyaqon), Priesthood (Qes), Episcopate (Episqopos/Patriarch).",
    scriptureOrPatristicCitation: "Hebrews 5:4; 1 Timothy 4:14; 2 Timothy 1:6"
  },
  {
    term: "Qendil",
    geez: "ቀንዲል",
    transliteration: "Qendil",
    rootMeaning: "Lamp, Unction of the Sick",
    theologicalDefinition: "The mystery of prayer and anointing with holy oil for the bodily and spiritual healing and forgiveness of sins of the faithful.",
    orthodoxContext: "Conducted with prayer, readings from the Epistles, and invocation of Christ the Great Physician.",
    scriptureOrPatristicCitation: "James 5:14-15; Mark 6:13"
  },
  {
    term: "Haymanote Abaw",
    geez: "ሃይማኖተ አበው",
    transliteration: "Haymanote Abaw",
    rootMeaning: "The Faith of the Fathers",
    theologicalDefinition: "The canonical collection of patristic homilies and dogmatic treatises from ancient Church Fathers defending Orthodox Christology and the Trinity.",
    orthodoxContext: "The primary dogmatic textbook of the Ethiopian Orthodox Tewahedo Church.",
    scriptureOrPatristicCitation: "Compiled from St. Athanasius, St. Cyril, St. Gregory, St. Basil, St. John Chrysostom"
  },
  {
    term: "Senkesar",
    geez: "ስንክሳር",
    transliteration: "Senkessar",
    rootMeaning: "Synaxarium, collection of stories of saints and church feasts",
    theologicalDefinition: "The liturgical book containing the daily commemorations of martyrs, saints, angels, and Lord's feasts read during morning prayer.",
    orthodoxContext: "Inspires Christian perseverance, ascetic discipline, and faith.",
    scriptureOrPatristicCitation: "Hebrews 11:1-40; 12:1-2"
  }
];

export const ORTHODOX_KNOWLEDGE_BASE: SourceDocument[] = [
  {
    id: "src_scripture_john_3_16",
    title: "God's Love and Eternal Life - Gospel of John",
    titleAmharic: "የእግዚአብሔር ፍቅር እና የዘላለም ሕይወት - ወንጌል ዮሐንስ",
    author: "Saint John the Evangelist",
    authorAmharic: "ቅዱስ ዮሐንስ ወንጌላዊ",
    tradition: "Biblical",
    book: "Gospel of John",
    chapter: "3",
    section: "16-17",
    language: "Amharic",
    sourceType: "Scripture",
    topic: ["God's Love", "Incarnation", "Salvation", "Eternal Life", "Faith"],
    content: "በእርሱ የሚያምን ሁሉ የዘላለም ሕይወት እንዲኖረው እንጂ እንዳይጠፋ እግዚአብሔር አንድያ ልጁን እስኪሰጥ ድረስ ዓለሙን እንዲሁ ወድዷልና። እግዚአብሔር ልጁን ወደ ዓለም የላከው ዓለም በእርሱ እንዲድን እንጂ በዓለም እንዲፈርድ አይደለም። (For God so loved the world that He gave His only begotten Son, that whoever believes in Him should not perish but have everlasting life.)",
    geezText: "እስመ ከመዝ አፍቀሮ እግዚአብሔር ለዓለም እስከነ ወልዶ ዋሕደ ወሀበ ከመ ኩሉ ዘየአምን ቦቱ ኢይትሐጐል አላ ይርከብ ሕይወተ ዘለዓለም።",
    confidenceScore: 0.99,
    citation: "John 3:16-17 (Holy Bible - 81 Books Canon)"
  },
  {
    id: "src_scripture_romans_8",
    title: "Nothing Shall Separate Us from the Love of Christ",
    titleAmharic: "ከክርስቶስ ፍቅር ማንም አይለየንም",
    author: "Saint Paul the Apostle",
    authorAmharic: "ቅዱስ ጳውሎስ ሐዋርያ",
    tradition: "Biblical",
    book: "Epistle to the Romans",
    chapter: "8",
    section: "35, 38-39",
    language: "Amharic",
    sourceType: "Scripture",
    topic: ["Love of Christ", "Perseverance", "Eternal Life", "Hope", "Faith"],
    content: "ከክርስቶስ ፍቅር ማን ይለየናል? መከራ ነውን? ወይስ ጭንቀት? ወይስ ስደት? ወይስ ራብ? ወይስ ራቁትነት? ወይስ ፍርሃት? ወይስ ሰይፍ? ... ሞት ቢሆን፥ ሕይወትም ቢሆን፥ መላእክትም ቢሆኑ፥ ገዢዎችም ቢሆኑ፥ ያለውም ቢሆን፥ የሚመጣውም ቢሆን፥ ኃይላትም ቢሆኑ፥ ከፍታም ቢሆን፥ ጥልቅም ቢሆን፥ ልዩ ፍጥረትም ቢሆን በጌታችን በክርስቶስ ኢየሱስ ካለው ከእግዚአብሔር ፍቅር ሊለየን እንዳይችል ተረድቼአለሁ።",
    geezText: "መኑ ይፈልጠና እምፍቅረ ክርስቶስ፤ ምንዳቤሁኑ ወሚመ ጻዕር ወሚመ ስደት ወሚመ ርኃብ...",
    confidenceScore: 0.99,
    citation: "Romans 8:35, 38-39"
  },
  {
    id: "src_patristic_chrysostom_forgiveness",
    title: "On Forgiveness and Christian Mercy",
    titleAmharic: "ስለ ይቅርታ እና ስለ ምሕረት - ቅዱስ ዮሐንስ አፈወርቅ",
    author: "Saint John Chrysostom (Yohannes Afework)",
    authorAmharic: "ሊቁ ቅዱስ ዮሐንስ አፈወርቅ",
    tradition: "Patristic",
    book: "Homilies on Matthew",
    chapter: "Homily 19",
    section: "On Matthew 6:14-15",
    language: "Amharic",
    sourceType: "Patristic",
    topic: ["Forgiveness", "Mercy", "Christian Ethics", "Prayer", "Humility"],
    content: "ሊቁ ቅዱስ ዮሐንስ አፈወርቅ እንዲህ ያስተምራል፡ 'ባልንጀራህን ይቅር የማትለው ከሆነ፥ እንዴት እግዚአብሔር አንተን ይቅር እንዲልህ ትለምናለህ? ጸሎትህ ከመንበሩ የሚደርሰውና ተቀባይነት የሚያገኘው ልብህ በበቀል ካልቆሸሸ ብቻ ነው። ጠላትህን መውደድ እና ይቅር ማለት የክርስቲያን ከፍታና የእውነተኛ እምነት መገለጫ ነው። ክርስቶስ በመስቀል ላይ ሆኖ 'አባት ሆይ የሚያደርጉትን አያውቁምና ይቅር በላቸው' እንዳለ፥ እኛም የበደሉንን ሁሉ ከልብ ይቅር ልንል ይገባል።'",
    geezText: "ሶበ ኢትኅድጉ ለሰብእ ጌጋዮሙ እግዚአብሔርሂ ኢይኅድግ ለክሙ ጌጋየክሙ...",
    confidenceScore: 0.98,
    citation: "St. John Chrysostom, Homily XIX on Matthew (PG 57)"
  },
  {
    id: "src_patristic_cyril_incarnation",
    title: "On the Mystery of the Incarnation - Mia Physis",
    titleAmharic: "ስለ ተዋሕዶ ምሥጢር - ቅዱስ ቄርሎስ",
    author: "Saint Cyril of Alexandria",
    authorAmharic: "ቅዱስ ቄርሎስ ዘእስክንድርያ",
    tradition: "Oriental Orthodox",
    book: "Epistles to Successus & De Recta Fide",
    chapter: "Epistle 45",
    section: "On the One Incarnate Nature",
    language: "Amharic",
    sourceType: "Dogmatic",
    topic: ["Incarnation", "Christology", "Tewahedo", "Trinity", "Dogma"],
    content: "ቅዱስ ቄርሎስ በአጽንኦት ያስተምራል፡ 'ቃል ሥጋ ሆነ ስንል መለኮቱ ወደ ሥጋ ተለወጠ ወይም ሥጋው ወደ መለኮትነት ተቀየረ ማለታችን አይደለም። ያለመቀላቀል፥ ያለመለወጥ፥ ያለመለያየትና ያለመከፋፈል በተዋሕዶ አንድ ሆነ። በመሆኑም ከሁለት ባሕርያት አንድ ባሕርይ፥ ከሁለት አካላት አንድ አካል ሆነ እንላለን። 'አንዲት ባሕርይ ዘቃል ሥጉው' (Mia Physis tou Theou Logou Sesarkomene)።'",
    geezText: "አሐዱ አካል ወአሐዱ ባሕርይ ዘተዋሕዶ ዘእግዚአብሔር ቃል...",
    confidenceScore: 0.99,
    citation: "St. Cyril of Alexandria, Ep. 45 to Successus; Haymanote Abaw ch. 71"
  },
  {
    id: "src_patristic_athanasius_de_incarnatione",
    title: "On the Incarnation and Victory Over Death",
    titleAmharic: "ስለ ሥጋዌና በሞት ላይ ስለተገኘው ድል - ቅዱስ አትናቴዎስ",
    author: "Saint Athanasius the Apostolic",
    authorAmharic: "ቅዱስ አትናቴዎስ ሐዋርያዊ",
    tradition: "Patristic",
    book: "De Incarnatione Verbi Dei",
    chapter: "Section 54",
    language: "Amharic",
    sourceType: "Dogmatic",
    topic: ["Salvation", "Incarnation", "Cross", "Resurrection", "Theosis"],
    content: "ቅዱስ አትናቴዎስ እንዳለው፡ 'እርሱ ሰው የሆነው እኛ በጸጋ አማልክት (መለኮታዊ የጸጋ ተካፋዮች) እንድንሆን ነው። ሞታችንን በሞቱ ሽሮ በትንሣኤው ሕይወትን አበራልን። ማንም የሰውን ዘር ሊያድን ያልቻለውን እርሱ ፈጣሪያችን ቃል ሥጋን ተዋሕዶ በፈቃዱ በመስቀል ላይ ሞቶ ሞትን ድል ነሣው።'",
    geezText: "ውእቱ ሰብአ ኮነ ከመ ንሕነ ንኩን አምላከ በጸጋ...",
    confidenceScore: 0.99,
    citation: "St. Athanasius, De Incarnatione 54:3; Haymanote Abaw ch. 24"
  },
  {
    id: "src_monastic_mar_isaac",
    title: "On Humility, Silence, and Prayer",
    titleAmharic: "ስለ ትሕትና እና ስለ ውስጣዊ ጸሎት - ማር ይስሐቅ",
    author: "Mar Isaac the Syrian (Abba Yishak)",
    authorAmharic: "ቅዱስ ማር ይስሐቅ ሶርያዊ",
    tradition: "Monastic",
    book: "Ascetical Homilies (መጽሐፈ መነኮሳት - ማር ይስሐቅ)",
    chapter: "Homily 71",
    language: "Amharic",
    sourceType: "Monastic",
    topic: ["Humility", "Prayer", "Repentance", "Spiritual Formation", "Fasting"],
    content: "ማር ይስሐቅ ያስተምራል፡ 'ትሕትና የመለኮት ልብስ ናት። መድኃኒታችን ኢየሱስ ክርስቶስ ወደ ዓለም ሲመጣ የተጎናጸፈው ትሕትናን ነውና። የኃጢአትህን ብዛት እያሰብክ ራስህን ከፍጡራን ሁሉ በታች አድርገህ ቍጠር። እውነተኛ ጸሎት የሚመነጨው ከተሰበረና ከተዋረደ ልብ ነው። በልብህ ውስጥ ለጠላቶችህ ሳይቀር የእንባ ምሕረት ከሌለህ ገና እውነተኛውን የክርስቶስን ፍቅር አላወቅህም።'",
    geezText: "ትሕትና ውእቱ ልብሶ ለመለኮት...",
    confidenceScore: 0.97,
    citation: "Ascetical Homilies of St. Isaac the Syrian, Homily 71"
  },
  {
    id: "src_seven_mysteries_overview",
    title: "The Seven Mysteries of the Church (Sebatu Mistirate Bete Kristian)",
    titleAmharic: "ሰባቱ ምሥጢራተ ቤተ ክርስቲያን",
    author: "Ethiopian Orthodox Tewahedo Holy Synod & Fathers",
    authorAmharic: "የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን",
    tradition: "Ethiopian Orthodox Tewahedo",
    book: "Fetha Negest & Mezgaba Haymanot",
    chapter: "Doctrine of the Mysteries",
    language: "Amharic",
    sourceType: "Liturgical",
    topic: ["Seven Mysteries", "Baptism", "Chrismation", "Eucharist", "Penance", "Matrimony", "Priesthood", "Unction"],
    content: "ሰባቱ ምሥጢራተ ቤተ ክርስቲያን የሚባሉት፡ ፩. ምሥጢረ ጥምቀት (Baptism) - አዲስ ልደት የምናገኝበት፤ ፪. ምሥጢረ ሜሮን (Confirmation) - የመንፈስ ቅዱስ ሀብት ማኅተም፤ ፫. ምሥጢረ ቍርባን (Holy Eucharist) - የክርስቶስን ሕያው ሥጋና ክቡር ደም በመቀበል የዘላለም ሕይወት ማግኛ፤ ፬. ምሥጢረ ንስሐ (Penance) - ከኃጢአት ቆሻሻ መንጻት፤ ፭. ምሥጢረ ክህነት (Priesthood) - አገልግሎትና ሐዋርያዊ ሥልጣን፤ ፮. ምሥጢረ ተክሊል (Matrimony) - የተቀደሰ ጋብቻ፤ ፯. ምሥጢረ ቀንዲል (Unction of the Sick) - የሥጋና የነፍስ ፈውስ። እነዚህ ምሥጢራት በካህኑ ጸሎትና አንብሮተ እድ አማካኝነት የማይታየው መለኮታዊ ጸጋ በሚታይ ማቴሪያል (ውኃ፣ ዘይት፣ ኅብስት፣ ወይን) የሚሰጥባቸው ናቸው።",
    geezText: "ሰባቱ ምሥጢራተ ቤተ ክርስቲያን፡ ጥምቀት፣ ሜሮን፣ ቍርባን፣ ንስሐ፣ ክህነት፣ ተክሊል፣ ቀንዲል።",
    confidenceScore: 0.99,
    citation: "Fetha Negest, Part 1 ch. 1-10; Mezgaba Haymanot"
  },
  {
    id: "src_ethics_reconciliation",
    title: "Christian Ethics on Conflict Resolution and Reconciliation",
    titleAmharic: "ክርስትናዊ ሥነ-ምግባር በዕርቅና በሰላም ላይ",
    author: "Biblical & Patristic Teaching",
    authorAmharic: "የቤተ ክርስቲያን ሊቃውንት",
    tradition: "Biblical",
    book: "Gospel of Matthew",
    chapter: "5 & 18",
    section: "Matt 5:23-24, 18:15-17",
    language: "Amharic",
    sourceType: "Scripture",
    topic: ["Conflict Resolution", "Reconciliation", "Christian Ethics", "Love", "Forgiveness"],
    content: "መጽሐፍ ቅዱስ ስለ ዕርቅ ያስተምራል፡ 'መባህን በመሰዊያው ላይ ብታቀርብ፥ በዚያም ወንድምህ አንዳች በአንተ ላይ እንዳለው ብታስብ፥ መባህን በመሰዊያው ፊት ትተህ ሂድ፥ አስቀድመህ ከወንድምህ ጋር ታረቅ፥ በኋላም መጥተህ መባህን አቅርብ።' (ማቴ 5:23-24)። ቅዱስ ያሬድም በማኅሌቱ 'ሰላም ለኵልክሙ - ሰላም ለእናንተ ይሁን' እያለ የሰላምንና የዕርቅን ክቡርነት ይመሰክራል። በሥነ-ምግባር ደረጃ ክርስቲያን ጠብን አያባብስም፤ በምህረትና በግልጽ ውይይት ሰላምን ያወርዳል እንጂ።",
    geezText: "ሑር ተዓረቅ ምስለ እኁከ ወእምዝ ንዓ አዕርግ ቍርባነከ...",
    confidenceScore: 0.98,
    citation: "Matthew 5:23-24; Matthew 18:15-17"
  },
  {
    id: "src_yared_hymnody",
    title: "Saint Yared on the Praise of the Trinity and the Incarnation",
    titleAmharic: "ቅዱስ ያሬድ ስለ ሥላሴ እና ስለ ሥጋዌ ምስጋና",
    author: "Saint Yared the Melodist",
    authorAmharic: "ቅዱስ ያሬድ ማኅሌታይ",
    tradition: "Ethiopian Orthodox Tewahedo",
    book: "Deggwa (መጽሐፈ ድጓ)",
    chapter: "Zemare & Deggwa",
    language: "Ge'ez",
    sourceType: "Liturgical",
    topic: ["Trinity", "Incarnation", "Praise", "Worship", "Liturgy"],
    content: "ቅዱስ ያሬድ በድጓው ላይ እንዲህ ይላል፡ 'በስመ አብ ወወልድ ወመንፈስ ቅዱስ አሐዱ አምላክ። ሠለስቱ አዕሩግ ሠለስቱ አስራው፤ አሐዱ መለኮት አሐዱ ሥልጣን ወአሐቲ መንግሥት።' (በአብ በወልድ በመንፈስ ቅዱስ ስም አንድ አምላክ፤ ሦስት አካላት ሲሆኑ በአንድ መለኮት፥ በአንድ ሥልጣንና በአንዲት መንግሥት የጸኑ ናቸው)። እንዲሁም 'ቃል ሥጋ ኮነ ወተሰገወ እምድንግል' (ቃል ሥጋ ሆነ ከድንግልም ተወለደ) እያለ የተዋሕዶን ምሥጢር ያዜማል።",
    geezText: "በስመ አብ ወወልድ ወመንፈስ ቅዱስ አሐዱ አምላክ፤ ሠለስቱ ስማት አሐዱ መለኮት...",
    confidenceScore: 0.99,
    citation: "St. Yared, Mahlete Deggwa (6th Century Axum)"
  },
  {
    id: "src_apologetics_comparative",
    title: "Comparative Theology and Apologetics - Eastern/Oriental Councils",
    titleAmharic: "የንጽጽር ሥነ-መለኮት እና የጉባኤያት ታሪክ",
    author: "Ecumenical Council History",
    authorAmharic: "የጉባኤያት ታሪክ",
    tradition: "Oriental Orthodox",
    book: "History of the Three Ecumenical Councils",
    chapter: "Nicaea (325), Constantinople (381), Ephesus (431)",
    language: "Amharic",
    sourceType: "Historical",
    topic: ["Apologetics", "Councils", "Nicaea", "Ephesus", "Dogma", "Church History"],
    content: "የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ሦስቱን ዓለም አቀፍ የቤተ ክርስቲያን ጉባኤያት በሙላት ትቀበላለች፡ ፩. የኒቅያ ጉባኤ (325 ዓ.ም.) - የአርዮስን ክህደት በማውገዝ የወልድን ከባሕርይ አባቱ ከአብ ጋር ትክክል መሆን ያረጋገጠ፤ ፪. የቍስጥንጥንያ ጉባኤ (381 ዓ.ም.) - የመቅዶንዮስን ክህደት አውግዞ የመንፈስ ቅዱስን አምላክነት ያጸና፤ ፫. የኤፌሶን ጉባኤ (431 ዓ.ም.) - የንስጥሮስን ክህደት በማውገዝ ቅድስት ድንግል ማርያም ወላዲተ አምላክ (Theotokos) መሆኗንና የክርስቶስን ተዋሕዶ ያረጋገጠ። በንጽጽር ሥነ-መለኮት ውስጥ ልዩነቶችን በምክንያታዊ ማስረጃ፥ በቅዱሳት መጻሕፍትና በሊቃውንት አስተምህሮ መመርመር እንጂ ሰዎችን ማጥቃት ክርስቲያናዊ አይደለም።",
    geezText: "ነአምን በአሐዱ አምላክ እግዚአብሔር አብ አኃዜ ኵሉ...",
    confidenceScore: 0.99,
    citation: "The Three Holy Ecumenical Councils; Haymanote Abaw"
  }
];
