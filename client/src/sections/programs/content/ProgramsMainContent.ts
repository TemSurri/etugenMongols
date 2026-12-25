import type { Lang } from "../../../context/language";

export type { Lang } from "../../../context/language";

export type ProgramsCopy = {
  title: string;
  statusTitle: string;
  statusBody: string;
  introTitle: string;
  introBody: string;

  plansTitle: string;
  plansBody: string;
  eventsLabel: string;

  areas: readonly {
    title: string;
    body: string;
    href: string;
  }[];
};

export const COPY = {
  en: {
    title: "Etugen Programs",

    statusTitle: "Program updates",

    statusBody:
      "Published program details are listed below. Online registration is not available yet.",

    introTitle: "Learning, practicing, and passing on our culture",

    introBody:
      "Our community already spends weeks and sometimes months meeting regularly to practice songs, dances, performances, games, and other traditions before cultural events. We want to build on that work by creating more consistent opportunities to learn throughout the year — making our culture easier to practice, understand, perform, and pass on to younger generations.",

    plansTitle: "About our programs",

    eventsLabel: "Etugen Events",
    plansBody:
      "In our programs, we teach Mongolian language, music, dance, and traditional games. At our {events}, children and adults share what they’ve learned through songs, dances, and games. Just as important is what happens between events. Speaking Mongolian with friends, learning the words to a song, or teaching a game to a younger sibling helps keep our language and traditions alive in everyday life.",

    areas: [
      {
        title: "Language & Culture",
        href: "https://ich.unesco.org/en/state/mongolia-MN",
        body: "Opportunities to learn and practice the Mongolian language while building a stronger understanding of our history, customs, and traditions.",
      },
      {
        title: "Music, Singing & Dance",
        href: "https://www.discovermongolia.mn/about-mongolia/culture-art-history/traditional-music-songs",
        body: "Regular practice for Mongolian songs, dance, music, and cultural performances used at celebrations and community events.",
      },
      {
        title: "Wrestling, Archery & Traditional Games",
        href: "https://ich.unesco.org/en/RL/naadam-mongolian-traditional-festival-00395",
        body: "Learning traditional activities such as Mongolian wrestling, archery, shagai, and other games through guided practice.",
      },
      {
        title: "Horsemanship & Outdoor Traditions",
        href: "https://ncch.gov.mn/ich?ItemID=12",
        body: "Future opportunities to introduce horsemanship, outdoor cultural activities, and other traditions connected to Mongolian life.",
      },
      {
        title: "Traditional Summer Camps",
        href: "https://nairamdal.mn/",
        body: "We hope to develop yearly summer camps where younger community members can spend time learning language, games, performances, traditions, and cultural skills together.",
      },
    ],
  },

  mn: {
    title: "Этүгэний хөтөлбөрүүд",

    statusTitle: "Хөтөлбөрийн мэдээлэл",

    statusBody:
      "Нийтэлсэн хөтөлбөрүүдийн мэдээллийг доор харуулна. Цахим бүртгэл хараахан нээгдээгүй байна.",

    introTitle: "Соёлоо сурч, давтаж, дараагийн үедээ өвлүүлэх нь",

    introBody:
      "Манай олон нийтийн гишүүд соёлын арга хэмжээний өмнө дуу, бүжиг, тоглолт, тоглоом болон бусад уламжлалаа давтахын тулд хэдэн долоо хоног, заримдаа хэдэн сарын турш тогтмол уулзан бэлтгэдэг. Бид энэ ажлыг илүү тогтвортой болгож, жилийн турш соёлоо сурах, давтах, ойлгох, тоглолтод бэлтгэх болон залуу үедээ өвлүүлэх боломжийг нэмэгдүүлэхийг зорьж байна.",

    plansTitle: "Манай хөтөлбөрүүдийн тухай",

    eventsLabel: "Этүгэний арга хэмжээнүүдэд",
    plansBody:
      "Бид хөтөлбөрүүдээрээ монгол хэл, дуу хөгжим, бүжиг, уламжлалт тоглоом наадгай заадаг. {events} хүүхэд, томчууд маань сурсан дуугаа дуулж, бүжгээ бүжиглэн, тоглоом наадгайгаа бусдад зааж өгдөг. Өдөр тутамдаа найзуудтайгаа монголоор ярилцаж, дууны үг сурч, дүүдээ тоглоом зааж өгөх нь ч мөн адил чухал. Ийнхүү бид эх хэл, өв соёлоо амьдралынхаа нэг хэсэг болгож, хойч үедээ өвлүүлдэг.",

    areas: [
      {
        title: "Хэл ба соёл",
        href: "https://ich.unesco.org/en/state/mongolia-MN",
        body: "Монгол хэлээ сурах, давтахын зэрэгцээ түүх, зан заншил болон уламжлалаа илүү гүнзгий ойлгох боломж.",
      },
      {
        title: "Дуу, хөгжим ба бүжиг",
        href: "https://www.discovermongolia.mn/about-mongolia/culture-art-history/traditional-music-songs",
        body: "Баяр ёслол болон олон нийтийн арга хэмжээнд зориулсан монгол дуу, бүжиг, хөгжим, соёлын тоглолтын тогтмол бэлтгэл.",
      },
      {
        title: "Бөх, сур харваа ба уламжлалт тоглоом",
        href: "https://ich.unesco.org/en/RL/naadam-mongolian-traditional-festival-00395",
        body: "Монгол бөх, сур харваа, шагай болон бусад уламжлалт тоглоомыг зааж, тогтмол дадлага хийх боломж.",
      },
      {
        title: "Морь унах ба гадаах уламжлал",
        href: "https://ncch.gov.mn/ich?ItemID=12",
        body: "Цаашид морь унах, гадаах соёлын үйл ажиллагаа болон Монгол ахуйтай холбоотой бусад уламжлалыг танилцуулах боломжууд.",
      },
      {
        title: "Монгол уламжлалт зуны зуслан",
        href: "https://nairamdal.mn/",
        body: "Хүүхэд, залуус хэл, тоглоом, тоглолт, уламжлал болон соёлын ур чадвараа хамтдаа суралцах боломжтой жил бүрийн зуны зусланг хөгжүүлэхийг зорьж байна.",
      },
    ],
  },
} as const satisfies Record<Lang, ProgramsCopy>;
