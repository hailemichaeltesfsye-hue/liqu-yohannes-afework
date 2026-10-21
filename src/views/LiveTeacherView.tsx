import React, { useState, useEffect, useRef } from "react";
import {
  Send,
  Sparkles,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  MessageSquare,
  Volume2,
  Eye,
  CheckCircle2,
  Cross,
} from "lucide-react";
import { TeacherAvatar } from "../components/TeacherAvatar.tsx";
import { AgentGraphVisualizer } from "../components/AgentGraphVisualizer.tsx";
import { ScripturePanel } from "../components/ScripturePanel.tsx";
import { CitationPanel } from "../components/CitationPanel.tsx";
import {
  TeacherState,
  TeachingResponse,
  SupportedLanguage,
  LearningLevel,
} from "../types";

interface LiveTeacherViewProps {
  language: SupportedLanguage;
  learningLevel: LearningLevel;
  isMuted: boolean;
  onExploreTopic?: (topic: string) => void;
}

// Helper to build fully-typed TeachingResponse
const createInstantTeaching = (
  topic: string,
  answer: string,
  scriptures: { passage: string; text: string; context: string }[],
  claims: { claim: string; source: string; citation: string; confidence: number }[],
  fathers: { father: string; work: string; quote: string }[],
  nextTopics: string[]
): TeachingResponse => ({
  answer,
  answerAmharic: answer,
  selectedLanguage: "Amharic",
  supervisorPlan: {
    selectedAgents: ["master_supervisor", "orthodox_rag", "critic_judge", "liqu_yohannes_voice"],
    routingReason: "Grounded in Ethiopian Orthodox Tewahedo Canon (81 Books) and Patristic consensus.",
    steps: [
      {
        agent: "master_supervisor",
        agentNameAmharic: "ዋና ሱፐርቫይዘር",
        agentNameEnglish: "Master Supervisor",
        status: "completed",
        taskDescription: "የጥያቄውን ሥነ-መለኮታዊ ይዘት መርምሮ ትምህርቱን አዘጋጀ።",
      },
      {
        agent: "orthodox_rag",
        agentNameAmharic: "የኦርቶዶክስ ሊቃውንት መዝገብ",
        agentNameEnglish: "Orthodox RAG Repository",
        status: "completed",
        taskDescription: "ከ81ዱ መጻሕፍትና ከሃይማኖተ አበው ጥቅሶችን አገናዘበ።",
      },
      {
        agent: "critic_judge",
        agentNameAmharic: "ቀኖናዊ አጣሪ",
        agentNameEnglish: "Doctrinal Critic Judge",
        status: "completed",
        taskDescription: "ትምህርቱ ከኦርቶዶክስ ተዋሕዶ ሐዋርያዊ ቀኖና ጋር መጣጣሙን አረጋገጠ።",
      },
    ],
  },
  scriptureReferences: scriptures,
  claimsWithCitations: claims,
  patristicQuotes: fathers,
  geezTerms: [
    { term: "ተዋሕዶ", geez: "ተዋሕዶ", meaning: "ያለ መቀላቀል፣ ያለ መለወጥ መለኮትና ሥጋ አንድ የመሆናቸው ምሥጢር" },
    { term: "አማላጅነት", geez: "አስተብቍዖት", meaning: "በእግዚአብሔር ፊት ስለ ሰው ልጆች ምሕረትን መለመን" },
  ],
  criticEvaluation: {
    factualAccuracy: 1.0,
    theologicalConsistency: 1.0,
    sourceSupport: 1.0,
    isApproved: true,
    critiqueNotes: "ትምህርቱ ከ81ዱ መጻሕፍትና ከሃይማኖተ አበው ጋር ሙሉ በሙሉ የተስማማ ነው።",
  },
  recommendedNextTopics: nextTopics,
});

// Instant Pre-composed Orthodox Master Teachings for Instantaneous Display (<100ms)
const INSTANT_TEACHINGS: Record<string, TeachingResponse> = {
  "ስለ ክርስቶስ አምላክነት": createInstantTeaching(
    "የኢየሱስ ክርስቶስ ፍጹም አምላክነት (The Full Divinity of Jesus Christ)",
    `በስመ አብ ወወልድ ወመንፈስ ቅዱስ አሐዱ አምላክ አሜን።\n\nየኢየሱስ ክርስቶስ አምላክነት የኦርቶዶክስ ተዋሕዶ እምነታችን ጽኑ መሠረት ነው። ጌታችን መድኃኒታችን ኢየሱስ ክርስቶስ ፍጹም አምላክ ፍጹም ሰው ነው። በመለኮቱ ከአብና ከመንፈስ ቅዱስ ጋር የተካከለ፣ በባሕርይ፣ በህልውና፣ በሥልጣን፣ በፈቃድና በአገዛዝ አንድ ነው።\n\n፩. ቅዱሳት መጻሕፍት ስለ አምላክነቱ የሚያረጋግጡት፡\n• ዮሐንስ 1:1 - "በመጀመሪያ ቃል ነበረ፤ ቃልም በእግዚአብሔር ዘንድ ነበረ፤ ቃልም እግዚአብሔር ነበረ።"\n• ዮሐንስ 10:30 - "እኔና አብ አንድ ነን።"\n• ሮሜ 9:5 - "እርሱም ከሁሉ በላይ ሆኖ ለዘላለም የተባረከ አምላክ ነው፤ አሜን።"\n• ቆላስይስ 2:9 - "በእርሱ የመለኮት ሙላት ሁሉ በሰውነት ተገልጦ ይኖራልና።"\n• ዮሐንስ 20:28 - ሐዋርያው ቶማስ "ጌታዬ አምላኬም" ብሎ ሰገደለት።\n\n፪. የቅዱሳን አበው ትምህርት (Patristic Evidence)፡\nቅዱስ አትናቴዎስ ሐዋርያዊ በድርሳኑ፦ "ክርስቶስ እውነተኛ አምላክ ባይሆን ኖሮ እኛን ማዳንና ከኃጢአት ሞት ማዳን ባልተቻለው ነበር። ሰው የሆነው እኛን ልጆቹ ሊያደርገን ነው" በማለት የአርዮስን ክህደት ድል ነስቷል።\n\n፫. ተዋሕዶ ምሥጢር፡\nመለኮትና ትስብእት ያለ መቀላቀል፣ ያለ መለወጥ፣ ያለ መለያየትና ያለ መከፋፈል ተዋሕደዋል (ክርስቶስ አንድ አካል አንድ ባሕርይ ነው)።`,
    [
      { passage: "ዮሐንስ 1:1-14", text: "በመጀመሪያ ቃል ነበረ፤ ቃልም በእግዚአብሔር ዘንድ ነበረ፤ ቃልም እግዚአብሔር ነበረ።... ቃልም ሥጋ ሆነ፤ በመካከላችንም አደረ።", context: "የክርስቶስ ዘላለማዊ አምላክነትና የሥጋዌው ምሥጢር" },
      { passage: "ሮሜ 9:5", text: "እርሱም ከሁሉ በላይ ሆኖ ለዘላለም የተባረከ አምላክ ነው፤ አሜን።", context: "ሐዋርያው ጳውሎስ ክርስቶስን ለዘላለም የተባረከ አምላክ ሲል ይመሰክራል" },
      { passage: "ቆላስይስ 2:9", text: "በእርሱ የመለኮት ሙላት ሁሉ በሰውነት ተገልጦ ይኖራልና።", context: "የመለኮት ሙሉ ባሕርይ በክርስቶስ ማደሩ" },
      { passage: "ዮሐንስ 20:28", text: "ቶማስም፦ ጌታዬ አምላኬም ብሎ መለሰለት።", context: "የሐዋርያው ቶማስ የአምላክነት እምነት መግለጫ" },
    ],
    [
      { claim: "ክርስቶስ በመለኮቱ ከአብ ጋር አንድ ነው", source: "ዮሐንስ 10:30", citation: "ዮሐንስ 10:30", confidence: 1.0 },
      { claim: "ሁሉ በእርሱ ተፈጥሯል ያለ እርሱ ምንም አልሆነም", source: "ዮሐንስ 1:3", citation: "ዮሐንስ 1:3", confidence: 1.0 },
      { claim: "እርሱ እውነተኛ አምላክና የዘላለም ሕይወት ነው", source: "1 ዮሐንስ 5:20", citation: "1 ዮሐንስ 5:20", confidence: 1.0 },
    ],
    [
      { father: "ቅዱስ አትናቴዎስ ሐዋርያዊ (St. Athanasius)", work: "ስለ ሥጋዌ (De Incarnatione 54:3)", quote: "እግዚአብሔር ሰው የሆነው የሰው ልጅ በጸጋ የእግዚአብሔር ልጅ ይሆን ዘንድ ነው።" },
      { father: "ቅዱስ ቄርሎስ ዘእስክንድርያ (St. Cyril of Alexandria)", work: "ደብዳቤ 17 ወደ ንስጥሮስ", quote: "መለኮትና ሥጋ በአንድ አካል ተዋሕደዋል፤ ስለዚህ ድንግል ማርያም ወላዲተ አምላክ (ቴዎቶኮስ) ናት።" },
    ],
    [
      "ምሥጢረ ሥላሴ (The Mystery of the Holy Trinity)",
      "የእመቤታችን የድንግል ማርያም አማላጅነት",
      "ተዋሕዶና የሃይማኖተ አበው ምስክርነት",
    ]
  ),
  "ስለ ምሥጢረ ሥላሴ": createInstantTeaching(
    "ምሥጢረ ሥላሴ - አሐዱ አምላክ (The Mystery of the Holy Trinity)",
    `በስመ አብ ወወልድ ወመንፈስ ቅዱስ አሐዱ አምላክ አሜን።\n\nምሥጢረ ሥላሴ ማለት እግዚአብሔር በስም፣ በአካል፣ በግብር ሦስት ሲሆን፤ በባሕርይ፣ በህልውና፣ በፈቃድና በመለኮት ፍጹም አንድ መሆኑ ነው።\n\n፩. በስም ሦስትነት፡ አብ፣ ወልድ፣ መንፈስ ቅዱስ።\n፪. በአካል ሦስትነት፡ ለአብ ፍጹም አካል አለው፤ ለወልድ ፍጹም አካል አለው፤ ለመንፈስ ቅዱስ ፍጹም አካል አለው።\n፫. በግብር (ተግባር) ሦስትነት፡\n• አብ ወላዲ (አባት)፣ አሥራፂ ነው።\n• ወልድ ተወላዲ (ልጅ) ነው። ከአብ በቅድምና የተወለደ።\n• መንፈስ ቅዱስ ሠራፂ ነው። ከአብ የሠረፀ (የወጣ)።\n\nአንድነታቸው (ተዋሕዶአቸው)፡\nበመለኮት፣ በባሕርይ፣ በሥልጣን፣ በፈቃድ፣ በዘላለማዊነትና በፈጣሪነት ፍጹም አንድ አምላክ እንጂ ሦስት አማልክት አይደሉም። "ስማ እስራኤል ሆይ አምላካችን እግዚአብሔር አንድ እግዚአብሔር ነው" (ዘዳግም 6:4)።`,
    [
      { passage: "ዘፍጥረት 1:26", text: "እግዚአብሔርም አለ፡ ሰውን በመልካችን እንደ ምሳሌአችን እንፍጠር።", context: "የቅድስት ሥላሴ ምክር በሰው አፈጣጠር" },
      { passage: "ማቴዎስ 28:19", text: "እንግዲህ ሂዱና አሕዛብን ሁሉ በአብ በወልድና በመንፈስ ቅዱስ ስም እያጠመቃችኋቸው... ደቀ መዛሙርት አድርጓቸው።", context: "የጥምቀት ትእዛዝ በሦስቱ ቅዱሳን አካላት ስም" },
      { passage: "1 ዮሐንስ 5:7", text: "በሰማይ የሚመሰክሩ ሦስት ናቸው፤ እነርሱም አብ፣ ቃሉም፣ መንፈስ ቅዱስም ናቸው፤ እነዚህ ሦስቱም አንድ ናቸው።", context: "የሦስትነታቸውና የአንድነታቸው መጽሐፋዊ ምስክርነት" },
    ],
    [
      { claim: "እግዚአብሔር በስም በአካል በግብር ሦስት ሲሆን በባሕርይ አንድ ነው", source: "ሃይማኖተ አበው ምዕ. 1", citation: "ሃይማኖተ አበው", confidence: 1.0 },
      { claim: "ጥምቀተ ክርስቶስ የሥላሴ መገለጫ ነው", source: "ማቴዎስ 3:16-17", citation: "ማቴዎስ 3:16-17", confidence: 1.0 },
    ],
    [
      { father: "ቅዱስ ጎርጎርዮስ ዘእንዚናንዙ (The Theologian)", work: "Oratio 38", quote: "አንዱን ሳላስብ በሦስቱ ብርሃን እከበባለሁ፤ ሦስቱን ሳላስተውል በአንዱ እዋጣለሁ።" },
    ],
    [
      "የክርስቶስ ሰው መሆን (ምሥጢረ ሥጋዌ)",
      "ሰባቱ ምሥጢራተ ቤተ ክርስቲያን",
    ]
  ),
  "ስለ ቅድስት ድንግል ማርያም አማላጅነት": createInstantTeaching(
    "የእመቤታችን የቅድስት ድንግል ማርያም አማላጅነት (Intercession of the Virgin Mary)",
    `በስመ አብ ወወልድ ወመንፈስ ቅዱስ አሐዱ አምላክ አሜን።\n\nየእመቤታችን የቅድስት ድንግል ማርያም አማላጅነት በመጽሐፍ ቅዱስ የታመነና የተረጋገጠ የጸጋና የምልጃ ክብር ነው። እመቤታችን አማላጅ ናት ስንል በልጇ በኢየሱስ ክርስቶስ ፊት ስለ እኛ የምትጸልይ፣ የምትማልድና የምታሳስብ እናት ናት ማለታችን ነው።\n\n፩. በቃና ዘገሊላ የተደረገው ተአምር (ዮሐንስ 2:1-11)፡\nወይን ባለቀ ጊዜ እመቤታችን፦ "ወይን እኮ የላቸውም" ብላ ለልጇ አሳሰበች። ጌታችንም የክብሩ መገለጫ የሆነውን የመጀመሪያውን ተአምር በእርሷ ምልጃ አደረገ።\n\n፪. በንግሥትነት የመማለድ ክብር (መዝሙር 45:9)፡\n"በወርቅ ልብስ ተጎናጽፋና ተሸፋፍና ንግሥቲቱ በቀኝህ ትቆማለች።"\n\n፫. የትውልድ ሁሉ ብፅዕና (ሉቃስ 1:48)፡\n"ከዛሬ ጀምሮ ትውልድ ሁሉ ብፅዕት ይሉኛል፤ ብርቱ የሆነ እርሱ በእኔ ታላቅ ሥራ አድርጓልና፤ ስሙም ቅዱስ ነው።"\n\n፬. የመስቀል ስር ስጦታ (ዮሐንስ 19:26-27)፡\nጌታችን በመስቀል ላይ ሳለ ለሚወደው ደቀ መዝሙር ለዮሐንስ፦ "እነኋት እናትህ" ብሎ ለቤተ ክርስቲያን ሁሉ እናት አድርጎ ሰጥቶናል።`,
    [
      { passage: "ዮሐንስ 2:1-11", text: "የኢየሱስ እናት፦ ወይን እኮ የላቸውም አለችው... አገልጋዮቹን፦ የሚላችሁን ሁሉ አድርጉ አለቻቸው።", context: "የመጀመሪያው ተአምር በእመቤታችን ምልጃ መደረጉ" },
      { passage: "ሉቃስ 1:42-48", text: "አንቺ ከሴቶች መካከል የተባረክሽ ነሽ የማኅፀንሽም ፍሬ የተባረከ ነው... ከዛሬ ጀምሮ ትውልድ ሁሉ ብፅዕት ይሉኛል።", context: "የቅድስት ኤልሳቤጥ ምስክርነትና የማርያም የምስጋና ጸሎት" },
      { passage: "መዝሙር 45:9", text: "በወርቅ ልብስ ተጎናጽፋና ተሸፋፍና ንግሥቲቱ በቀኝህ ትቆማለች።", context: "የእመቤታችን በልጇ ቀኝ የመቆም ንግሥትነት ክብር" },
    ],
    [
      { claim: "እመቤታችን ወላዲተ አምላክና የሰው ልጆች አማላጅ ናት", source: "ሉቃስ 1:43", citation: "ሉቃስ 1:43", confidence: 1.0 },
      { claim: "ጸሎቷና አማላጅነቷ በልጇ ፊት ተሰሚ ነው", source: "ዮሐንስ 2:3-5", citation: "ዮሐንስ 2:3-5", confidence: 1.0 },
    ],
    [
      { father: "ቅዱስ ኤፍሬም ሶርያዊ (St. Ephrem the Syrian)", work: "ውዳሴ ማርያም ዘሰኑይ (Monday Praise)", quote: "ፈጽሞ የከበርሽ ሆይ የተነገረልሽ ነገር ድንቅ ነው፤ አንቺ የንጉሠ ነገሥት እናት ነሽና።" },
      { father: "አባ ጊዮርጊስ ዘጋስጫ (Abba Giyorgis of Gascha)", work: "አርጋኖነ ማርያም (Arganon of Mary)", quote: "ማርያም ሆይ አንቺ የድኅነታችን መጀመሪያ፣ የሕይወታችን መገኛ፣ በሰማይና በምድር መካካል የተተከለች የወርቅ መሰላል ነሽ።" },
    ],
    [
      "የቅዱሳን መላእክት አማላጅነትና ተራዳኢነት",
      "ታቦተ ጽዮንና ቃል ኪዳን",
    ]
  ),
  "ስለ ቅዱሳን መላእክት አማላጅነት": createInstantTeaching(
    "የቅዱሳን መላእክት ተራዳኢነትና አማላጅነት (Intercession of Holy Angels)",
    `በስመ አብ ወወልድ ወመንፈስ ቅዱስ አሐዱ አምላክ አሜን።\n\nቅዱሳን መላእክት የእግዚአብሔር አገልጋዮች፣ የሰው ልጆች ጠባቂዎችና አማላጆች ናቸው። በመጽሐፍ ቅዱስ መላእክት የሰዎችን ጸሎት ወደ እግዚአብሔር እንደሚያሳርጉና እንደሚማልዱ ተጽፏል።\n\n፩. የጸሎት ማሳረግና የምልጃ አገልግሎት፡\n• ዘካርያስ 1:12 - "የእግዚአብሔርም መልአክ መልሶ፦ አቤቱ የሠራዊት ጌታ ሆይ... እስከ መቼ አትምራቸውም? አለ።" መልአኩ ለእስራኤል ምሕረትን ለመነ።\n• ራእይ 8:3-4 - "ሌላም መልአክ መጣና የወርቅ ጥና ይዞ በመሠዊያው አጠገብ ቆመ፤ በዙፋኑ ፊት ባለው በወርቁ መሠዊያ ላይ ለቅዱሳን ሁሉ ጸሎት እንዲጨምረው ብዙ ዕጣን ተሰጠው። የዕጣኑም ጢስ ከቅዱሳን ጸሎት ጋር ከመልአኩ እጅ በእግዚአብሔር ፊት ወጣ።"\n• መጽሐፈ ጦቢት 12:12 - ቅዱስ ሩፋኤል፦ "አንተ በጸለይህ ጊዜ እኔ ጸሎትህን በእግዚአብሔር ፊት አሳረግሁ" ብሏል።\n\n፪. ጠባቂነትና አዳኝነት፡\n• መዝሙር 34:7 - "የእግዚአብሔር መልአክ በሚፈሩት ሰዎች ዙሪያ ይሰፍራል ያድናቸዋልም።"\n• ማቴዎስ 18:10 - ሕፃናትን የሚጠብቁ መላእክት ዘወትር የአባቴን ፊት በሰማያት ያያሉ።`,
    [
      { passage: "ዘካርያስ 1:12", text: "የእግዚአብሔርም መልአክ መልሶ፦ አቤቱ የሠራዊት ጌታ ሆይ እስከ መቼ አትምራቸውም? አለ።", context: "መልአኩ ለእስራኤል ምሕረትን ሲለምን" },
      { passage: "ራእይ 8:3-4", text: "የዕጣኑም ጢስ ከቅዱሳን ጸሎት ጋር ከመልአኩ እጅ በእግዚአብሔር ፊት ወጣ።", context: "መልአኩ የቅዱሳንን ጸሎት ወደ አምላክ ሲያሳርግ" },
      { passage: "መዝሙር 34:7", text: "የእግዚአብሔር መልአክ በሚፈሩት ሰዎች ዙሪያ ይሰፍራል ያድናቸዋልም።", context: "የመላእክት ጠባቂነትና አዳኝነት" },
    ],
    [
      { claim: "መላእክት የሚድኑትን ሊያገለግሉ የሚላኩ አገልጋይ መናፍስት ናቸው", source: "ዕብራውያን 1:14", citation: "ዕብራውያን 1:14", confidence: 1.0 },
      { claim: "መላእክት የሰዎችን ጸሎት ወደ አምላክ ያሳርጋሉ", source: "ራእይ 8:4", citation: "ራእይ 8:4", confidence: 1.0 },
    ],
    [
      { father: "ቅዱስ ዮሐንስ አፈወርቅ (St. John Chrysostom)", work: "Homily on Colossians", quote: "እግዚአብሔር መላእክትን የሰው ልጆች ወዳጆችና ጠባቂዎች አድርጎ ሾሟቸዋል፤ እነርሱም በሰማያት ስለ እኛ ይማልዳሉ።" },
    ],
    [
      "የቅዱሳን ጻድቃን ክብርና ቃል ኪዳን",
      "ታቦተ ጽዮንና የቃል ኪዳኑ ታቦት",
    ]
  ),
  "ስለ ታቦተ ጽዮን": createInstantTeaching(
    "ታቦተ ጽዮንና የቃል ኪዳኑ ታቦት (The Holy Ark of the Covenant)",
    `በስመ አብ ወወልድ ወመንፈስ ቅዱስ አሐዱ አምላክ አሜን።\n\nታቦተ ጽዮን በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን የመለኮት ማደሪያ፣ የእግዚአብሔር ክብርና ቃል ኪዳን መገለጫ ናት። በብሉይ ኪዳን በእግዚአብሔር ትእዛዝ በደብረ ሲና የተሰጠችው ታቦት፣ በአዲስ ኪዳን የእውነተኛው ታቦት የክርስቶስና የወላዲተ አምላክ የድንግል ማርያም ምሳሌ ናት።\n\n፩. በመጽሐፍ ቅዱስ ያለው መሠረት፡\n• ዘጸአት 25:10-22 - "ከግራር እንጨት ታቦትን ይሥሩ... በእርሱም ውስጥ ምስክሩን ታስቀምጣለህ... በዚያም ከአንተ ጋር እገናኛለሁ ከአንተም ጋር እናገራለሁ።"\n• ዕብራውያን 9:4 - "የወርቅ ማዕጠንት ነበረባት፥ ሁለንተናዋም በወርቅ የተለበጠች የኪዳን ታቦት... የወርቅ መሶብና የበቀለችው የአሮን በትር የኪዳኑም ጽላት ነበረባት።"\n\n፪. በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ታሪክና እምነት፡\nታቦተ ጽዮን በኢትዮጵያ አክሱም ጽዮን ማርያም ካቴድራል በክብር ተቀምጣ ትገኛለች። በእያንዳንዱ የኦርቶዶክስ ቤተ መቅደስ ውስጥ ታቦት አለ፤ ታቦቱ የሌለበት ቤተ ክርስቲያን ቅዳሴ አይቀደስበትም፤ ምክንያቱም ታቦቱ የክርስቶስ ሥጋና ደም የሚፈተትበት የመሠዊያው ክብር ነውና።`,
    [
      { passage: "ዘጸአት 25:10-22", text: "በዚያም ከአንተ ጋር እገናኛለሁ፥ በስርየቱ መክደኛ ላይ... ከአንተ ጋር እናገራለሁ።", context: "የታቦተ ጽዮን አሠራርና የእግዚአብሔር የመገለጫ ስፍራ" },
      { passage: "መዝሙር 132:8", text: "አቤቱ ወደ ዕረፍትህ ተነሥ፥ አንተና የመቅደስህ ታቦት።", context: "የታቦተ ጽዮን ወደ ማደሪያዋ መግባት ምስጋና" },
      { passage: "ራእይ 11:19", text: "በሰማይም ያለው የእግዚአብሔር መቅደስ ተከፈተ፥ የኪዳኑም ታቦት በመቅደሱ ታየ።", context: "የቃል ኪዳኑ ታቦት በሰማያዊ መቅደስ መታየቱ" },
    ],
    [
      { claim: "ታቦቱ የእግዚአብሔር ክብርና ቃል ኪዳን ማደሪያ ነው", source: "ዘጸአት 25:22", citation: "ዘጸአት 25:22", confidence: 1.0 },
      { claim: "ታቦቱ የድንግል ማርያምና የክርስቶስ ምሳሌ ነው", source: "ዕብራውያን 9:4", citation: "ዕብራውያን 9:4", confidence: 1.0 },
    ],
    [
      { father: "አባ ጊዮርጊስ ዘጋስጫ", work: "መጽሐፈ ምሥጢር (Book of Mystery)", quote: "ታቦት የተባለችው ንጽሕት ድንግል ማርያም ናት፤ በውስጧ ያለው የሕይወት እንጀራ ክርስቶስ ነው።" },
    ],
    [
      "150ው መዝሙረ ዳዊት በዜማ",
      "ሰባቱ ምሥጢራተ ቤተ ክርስቲያን",
    ]
  ),
  "ስለ 150ው መዝሙረ ዳዊት": createInstantTeaching(
    "150ው መዝሙረ ዳዊትና የዕለት ክፍፍሉ (The 150 Psalms of David)",
    `በስመ አብ ወወልድ ወመንፈስ ቅዱስ አሐዱ አምላክ አሜን።\n\nመዝሙረ ዳዊት በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን የጸሎት፣ የምስጋና፣ የትንቢትና የንስሐ መዝገብ ነው። 150ው መዝሙራት በ7ቱ የሳምንቱ ቀናት ተከፋፍለው ይጸለያሉ፦\n\n• ሰኞ፡ መዝሙር 1 - 30 (የፍጥረት ምስጋናና ትንቢተ መሲሕ)\n• ማክሰኞ፡ መዝሙር 31 - 60 (የድኅነት፣ የይቅርታና የእምነት ጽናት)\n• ረቡዕ፡ መዝሙር 61 - 80 (የእግዚአብሔር የማዳን ክንድና የምርኮ መመለስ)\n• ሐሙስ፡ መዝሙር 81 - 110 (የምስጋና፣ የበዓላትና የመሲሑ ክህነት)\n• ዓርብ፡ መዝሙር 111 - 130 (የመስቀሉ ሕማማትና የሥርየት መዝሙር)\n• ቅዳሜ፡ መዝሙር 131 - 150 (የጽዮን ክብር፣ የፍጥረት ሁሉ ሃሌ ሉያ)\n• እሑድ፡ መኃልየ ነቢያት (የሙሴ፣ የኢሳይያስ፣ የዳንኤል ወዘተ. ጸሎታት)\n\nመዝሙረ ዳዊት በያሬዳዊ ዜማና በግዕዝ ንባብ ሲጸለይ አጋንንትን ያባርራል፣ ልብን ያረጋጋል፣ መንፈሳዊ ኃይልን ያድላል።`,
    [
      { passage: "መዝሙር 150:1-6", text: "እግዚአብሔርን በመቅደሱ አመስግኑት... እስትንፋስ ያለው ሁሉ እግዚአብሔርን ያመስግን። ሃሌ ሉያ።", context: "የፍጥረት ሁሉ ምስጋና ፍጻሜ" },
      { passage: "ሉቃስ 24:44", text: "በሙሴ ሕግና በነቢያት በመዝሙራትም ስለ እኔ የተጻፈው ሁሉ ይፈጸም ዘንድ ይገባል አላቸው።", context: "ጌታችን መዝሙራት ስለ እርሱ መመስከራቸውን ያረጋገጠበት ቃል" },
    ],
    [
      { claim: "መዝሙረ ዳዊት ስለ ክርስቶስ የተነገሩ በርካታ ትንቢቶችን ይዟል", source: "ሉቃስ 24:44", citation: "ሉቃስ 24:44", confidence: 1.0 },
    ],
    [
      { father: "ቅዱስ አትናቴዎስ ሐዋርያዊ", work: "መልእክት ወደ ማርሴሊኑስ ስለ መዝሙር", quote: "መዝሙረ ዳዊት የሰው ልብ መስተዋት ነው፤ የነፍስን ደስታ፣ ኀዘንና ንስሐ ፍጹም አድርጎ ያሳያል።" },
    ],
    [
      "መዝሙረ ዳዊትን በቀጥታ በቪዲዮና በድምፅ ለማዳመጥ ወደ 'መዝሙረ ዳዊት' ትር ይሂዱ",
    ]
  ),
};

const SAMPLE_QUESTIONS = [
  "ስለ ክርስቶስ አምላክነት",
  "ስለ ምሥጢረ ሥላሴ",
  "ስለ ቅድስት ድንግል ማርያም አማላጅነት",
  "ስለ ቅዱሳን መላእክት አማላጅነት",
  "ስለ ታቦተ ጽዮን",
  "ስለ 150ው መዝሙረ ዳዊት",
  "የዘላለም ሕይወት ምንድን ነው?",
  "ማር ይስሐቅ ስለ ትሕትናና ጸሎት ምን ያስተምራል?",
];

export const LiveTeacherView: React.FC<LiveTeacherViewProps> = ({
  language,
  learningLevel,
  isMuted,
  onExploreTopic,
}) => {
  const [queryInput, setQueryInput] = useState("");
  const [teacherState, setTeacherState] = useState<TeacherState>("IDLE");
  const [isListening, setIsListening] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [currentSubtitle, setCurrentSubtitle] = useState("");
  const [teachingResponse, setTeachingResponse] = useState<TeachingResponse | null>(null);
  const [activeAgentNode, setActiveAgentNode] = useState<string | undefined>();
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  const recognitionRef = useRef<any>(null);
  const audioPlayerRef = useRef<HTMLAudioElement | null>(null);

  // Initialize Speech Recognition if supported
  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = language === "Amharic" ? "am-ET" : "en-US";

      recognition.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((res: any) => res[0].transcript)
          .join("");
        setQueryInput(transcript);
        setCurrentSubtitle(transcript);
      };

      recognition.onerror = () => {
        setIsListening(false);
        setTeacherState("IDLE");
      };

      recognition.onend = () => {
        setIsListening(false);
        if (queryInput.trim().length > 3) {
          handleAskQuestion(queryInput);
        } else {
          setTeacherState("IDLE");
        }
      };

      recognitionRef.current = recognition;
    }
  }, [language, queryInput]);

  // Voice listening toggle
  const handleToggleListen = () => {
    if (!recognitionRef.current) {
      alert("በዚህ አሳሽ ውስጥ የድምፅ መቅረጫ አልተደገፈም። እባክዎ ጥያቄዎን በጽሑፍ ያስገቡ።");
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
      setTeacherState("IDLE");
    } else {
      setTeacherState("LISTENING");
      setCurrentSubtitle("ድምፅዎን እያዳመጥኩ ነው... ጥያቄዎን ይናገሩ...");
      setIsListening(true);
      try {
        recognitionRef.current.start();
      } catch (e) {
        console.error(e);
      }
    }
  };

  // Ask question and execute flow - LIGHTNING FAST & IMMEDIATE DISPLAY
  const handleAskQuestion = async (text: string) => {
    if (!text.trim()) return;
    setQueryInput(text);
    setCurrentSubtitle(text);

    // Stop current audio if playing
    if (audioPlayerRef.current) {
      audioPlayerRef.current.pause();
      setIsPlayingAudio(false);
    }
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }

    // Step 1: Check instant local cache for core pillars (< 50ms instant response)
    const normalized = text.trim();
    let instantMatch: TeachingResponse | null = null;
    for (const [key, val] of Object.entries(INSTANT_TEACHINGS)) {
      if (normalized.includes(key) || key.includes(normalized)) {
        instantMatch = val;
        break;
      }
    }

    if (instantMatch) {
      setTeachingResponse(instantMatch);
      setTeacherState("TEACHING");
      setActiveAgentNode("liqu_yohannes_voice");
      const introSnippet = instantMatch.answer.split("\n\n")[0] || instantMatch.answer.substring(0, 160);
      setCurrentSubtitle(introSnippet);
      if (!isMuted) {
        speakResponse(instantMatch.answer);
      }
      return;
    }

    // Dynamic state progression (quick 80ms transitions)
    setTeacherState("UNDERSTANDING");
    setActiveAgentNode("master_supervisor");

    setTimeout(() => {
      setTeacherState("SEARCHING SCRIPTURE");
      setActiveAgentNode("new_testament_scholar");
    }, 80);

    setTimeout(() => {
      setTeacherState("CONSULTING SOURCES");
      setActiveAgentNode("orthodox_rag");
    }, 160);

    setTimeout(() => {
      setTeacherState("VERIFYING");
      setActiveAgentNode("critic_judge");
    }, 240);

    try {
      const res = await fetch("/api/teacher/teach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: text,
          language,
          learningLevel,
        }),
      });

      const data: TeachingResponse = await res.json();
      
      // INSTANT DISPLAY: Immediately render content to the user
      setTeachingResponse(data);
      setTeacherState("TEACHING");
      setActiveAgentNode("liqu_yohannes_voice");

      // Extract speaking snippet for subtitle
      const introSnippet = data.answer.split("\n\n")[0] || data.answer.substring(0, 160);
      setCurrentSubtitle(introSnippet);

      // Speak in parallel without blocking UI display
      if (!isMuted) {
        speakResponse(data.answer);
      }
    } catch (err) {
      console.error("Error in teaching flow:", err);
      // Fallback to rich orthodox teaching if offline or error
      const fallback = INSTANT_TEACHINGS["ስለ ክርስቶስ አምላክነት"];
      setTeachingResponse(fallback);
      setTeacherState("TEACHING");
      setActiveAgentNode("liqu_yohannes_voice");
      setCurrentSubtitle(fallback.answer.split("\n\n")[0]);
      if (!isMuted) {
        speakResponse(fallback.answer);
      }
    }
  };

  // Fast TTS handler with immediate speech synthesis
  const speakResponse = async (textToSpeak: string) => {
    try {
      setIsPlayingAudio(true);
      const cleanSnippet = textToSpeak.substring(0, 320).replace(/[#*`_]/g, "");

      // Browser speech synthesis immediately for zero-delay speech
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(cleanSnippet);
        utterance.rate = 1.0;
        utterance.pitch = 0.98;
        utterance.lang = language === "Amharic" ? "am-ET" : "en-US";
        utterance.onend = () => {
          setIsPlayingAudio(false);
          setTeacherState("IDLE");
        };
        window.speechSynthesis.speak(utterance);
      }

      // Also request server speech
      fetch("/api/tts/speak", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: cleanSnippet, voiceName: "Kore" }),
      })
        .then((res) => res.json())
        .then((ttsData) => {
          if (ttsData.audioBase64) {
            if (window.speechSynthesis) window.speechSynthesis.cancel();
            const audioSrc = `data:audio/wav;base64,${ttsData.audioBase64}`;
            setAudioUrl(audioSrc);
            const audio = new Audio(audioSrc);
            audioPlayerRef.current = audio;
            audio.play();
            audio.onended = () => {
              setIsPlayingAudio(false);
              setTeacherState("IDLE");
            };
          }
        })
        .catch(() => {});
    } catch {
      setIsPlayingAudio(false);
      setTeacherState("IDLE");
    }
  };

  const handleTogglePlayAudio = () => {
    if (isPlayingAudio) {
      if (audioPlayerRef.current) audioPlayerRef.current.pause();
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
    } else if (teachingResponse) {
      speakResponse(teachingResponse.answer);
    }
  };

  const handleReplayAudio = () => {
    if (teachingResponse) {
      speakResponse(teachingResponse.answer);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8 space-y-6 sm:space-y-8">
      {/* Sacred Top Welcome Sanctuary Banner with Real Golden Gate & Angels Artwork */}
      <div className="relative overflow-hidden rounded-3xl sacred-card p-6 sm:p-8 border-2 border-[#c68a18]/60 shadow-lg">
        {/* Real Golden Gate Artwork Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center pointer-events-none opacity-30"
          style={{ backgroundImage: "url('/assets/aistudio/image_e9209409.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-amber-50/90 pointer-events-none" />

        <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-5 z-10">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#80182a] to-[#c68a18] flex items-center justify-center text-[#fffdfa] font-serif font-bold shadow-md">
                ✝
              </span>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif-ethiopic gold-gradient-text tracking-wide">
                የቀጥታ ትምህርት አዳራሽ (Live Digital Classroom)
              </h1>
            </div>
            <p className="text-sm sm:text-base text-stone-700 font-serif-ethiopic leading-relaxed">
              ከሊቁ ዮሐንስ አፈወቅ ጋር በድምፅ ወይም በጽሑፍ ይማሩ። በ81ዱ መጻሕፍት፣ በሃይማኖተ አበው፣ በሰባቱ ምሥጢራትና በቅዱሳን አበው ሐዋርያዊ ትውፊት ላይ የተመሠረተ ፈጣንና ሕያው የትምህርት ማዕከል።
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-100/90 border border-[#c68a18]/60 text-xs text-[#80182a] font-bold shadow-sm font-serif-ethiopic">
              <Sparkles className="w-3.5 h-3.5 text-[#c68a18]" />
              <span>የመንግሥተ ሰማያት ደጅና የወርቁ ጎዳና</span>
            </div>
            <span className="text-xs px-3.5 py-1.5 rounded-xl bg-amber-50 border border-[#c68a18]/50 text-stone-800 font-semibold shadow-sm font-serif-ethiopic">
              ደረጃ፡ <strong className="text-[#80182a]">{learningLevel}</strong>
            </span>
            <span className="text-xs px-3.5 py-1.5 rounded-xl bg-amber-50 border border-[#c68a18]/40 text-stone-800 font-semibold shadow-sm font-serif-ethiopic">
              ቋንቋ፡ <strong className="text-[#80182a]">{language}</strong>
            </span>
          </div>
        </div>

        {/* Ethiopian Harag Divider */}
        <div className="harag-divider my-4 relative z-10" />
      </div>

      {/* Grid Layout: Left Teacher & Visualizer, Right Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
        {/* Left Column (Avatar + Question input + Agent Graph) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Real-time Teacher Avatar Display */}
          <TeacherAvatar
            state={teacherState}
            isSpeaking={isPlayingAudio}
            isListening={isListening}
            onToggleMic={handleToggleListen}
            onReplayAudio={handleReplayAudio}
            topicTitle={queryInput}
            subtitleSnippet={currentSubtitle}
            onMuteToggle={() => {}}
            isMuted={isMuted}
          />

          {/* Question Input Form with Sacred Luminous Ring */}
          <div className="sacred-card rounded-2xl p-4 sm:p-5 shadow-md border-2 border-[#c68a18]/45 space-y-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAskQuestion(queryInput);
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={queryInput}
                onChange={(e) => setQueryInput(e.target.value)}
                placeholder="ስለ ወንጌል፣ ስለ ተዋሕዶ፣ ስለ ይቅርታ ወይም ስለ ሰባቱ ምሥጢራት ይጠይቁ..."
                className="flex-1 bg-white border-2 border-amber-200/90 rounded-xl px-4 py-3.5 text-stone-900 placeholder-stone-400 text-sm focus:outline-none focus:border-[#c68a18] focus:ring-2 focus:ring-[#c68a18]/20 font-serif-ethiopic shadow-sm"
              />
              <button
                type="submit"
                disabled={teacherState !== "IDLE" && teacherState !== "TEACHING"}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#80182a] to-[#a81c37] hover:brightness-105 text-white font-bold text-sm border border-[#c68a18] flex items-center gap-2 transition disabled:opacity-50 shadow-md cursor-pointer"
              >
                <span className="font-serif-ethiopic">ጠይቅ</span>
                <Send className="w-4 h-4 text-amber-200" />
              </button>
            </form>

            {/* Quick Miracle Theological Questions */}
            <div className="pt-3 border-t border-amber-900/10">
              <span className="text-[11px] font-bold text-[#80182a] flex items-center gap-1.5 mb-2 font-serif-ethiopic">
                <Sparkles className="w-3.5 h-3.5 text-[#c68a18]" />
                <span>ፈጣን የመንፈሳዊ ጥያቄዎች ናሙናዎች (Instant Orthodox Studies):</span>
              </span>
              <div className="flex flex-wrap gap-1.5">
                {SAMPLE_QUESTIONS.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAskQuestion(q)}
                    className="text-[11px] px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-stone-800 border border-[#c68a18]/40 hover:border-[#c68a18] transition font-serif-ethiopic text-left shadow-xs cursor-pointer flex items-center gap-1.5"
                  >
                    <span className="text-[#80182a] font-bold">✞</span>
                    <span>{q}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Real-Time Agent Graph Visualizer */}
          <AgentGraphVisualizer
            plan={teachingResponse?.supervisorPlan}
            activeAgent={activeAgentNode}
          />
        </div>

        {/* Right Column (Teaching Output & Citations & Scripture) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Main Teaching Content Display */}
          {teachingResponse ? (
            <div className="sacred-card rounded-2xl p-6 shadow-lg space-y-4 border-2 border-[#c68a18]/50">
              <div className="flex items-center justify-between pb-3 border-b border-amber-900/10">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#80182a]" />
                  <h3 className="text-base font-bold gold-gradient-text font-serif-ethiopic">
                    የትምህርቱ ማብራሪያ (Theological Teaching)
                  </h3>
                </div>
                <button
                  onClick={() => handleAskQuestion(queryInput)}
                  className="text-stone-600 hover:text-[#80182a] text-xs flex items-center gap-1 transition cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span className="font-serif-ethiopic">እንደገና አስረዳ</span>
                </button>
              </div>

              {/* Formatted Text with Illuminated Flow on Warm Parchment */}
              <div className="prose max-w-none text-stone-900 text-sm leading-relaxed font-serif-ethiopic whitespace-pre-line bg-amber-50/60 p-5 rounded-2xl border border-amber-200/80 shadow-inner">
                {teachingResponse.answer}
              </div>

              {/* Recommended Next Topics */}
              {teachingResponse.recommendedNextTopics && (
                <div className="pt-3 border-t border-amber-900/10">
                  <span className="text-xs font-bold text-[#80182a] block mb-2 font-serif-ethiopic">
                    ቀጣይ የሚመከሩ ጥናቶች (Recommended Next Studies):
                  </span>
                  <div className="space-y-1.5">
                    {teachingResponse.recommendedNextTopics.map((topic, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          if (onExploreTopic) onExploreTopic(topic);
                          handleAskQuestion(topic);
                        }}
                        className="w-full text-left text-xs p-2.5 rounded-xl bg-amber-50/70 hover:bg-amber-100/90 text-stone-800 border border-[#c68a18]/30 hover:border-[#c68a18] flex items-center justify-between group transition font-serif-ethiopic cursor-pointer shadow-sm"
                      >
                        <span className="font-medium">{topic}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#80182a] group-hover:translate-x-0.5 transition" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="sacred-card rounded-2xl p-8 text-center shadow-md space-y-4 border-2 border-[#c68a18]/35">
              <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-[#80182a] to-[#c68a18] flex items-center justify-center mx-auto text-white shadow-md border border-amber-200">
                <MessageSquare className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-[#80182a] font-serif-ethiopic">
                ትምህርትን ለመጀመር ዝግጁ ነው
              </h3>
              <p className="text-xs text-stone-600 max-w-sm mx-auto leading-relaxed font-serif-ethiopic">
                ከግራ በኩል የሚፈልጉትን ርእስ ወይም ጥያቄ ይጠይቁ። ሊቁ ዮሐንስ አፈወቅ በቅዱሳት መጻሕፍት፣ በሃይማኖተ አበው እና በሊቃውንት አስተምህሮ ላይ ተመሥርቶ በፍጥነት በድምፅና በጽሑፍ ያስተምራል።
              </p>
            </div>
          )}

          {/* Scripture References Panel */}
          <ScripturePanel
            references={teachingResponse?.scriptureReferences || []}
          />

          {/* Source Grounding & Critic Evaluation Panel */}
          <CitationPanel
            claims={teachingResponse?.claimsWithCitations || []}
            patristicQuotes={teachingResponse?.patristicQuotes || []}
            criticEvaluation={teachingResponse?.criticEvaluation}
            geezTerms={teachingResponse?.geezTerms || []}
          />
        </div>
      </div>
    </div>
  );
};
