import type { LocalizedContent } from "../../shared/content";

export type { Lang } from "../../../../context/language";

export type ImpactContent = {
  categoryTitles: { danceMusic: string; storiesHeritage: string; traditionalGames: string; children: string };
  closeDetails: string;
  title: string;
  intro: string;
  heritageTitle: string;
  heritageBody: string;
  futureTitle: string;
  futureBody: string;
  viewMore: string;
  galleryPrompt: string;
  galleryLink: string;
};

export const impactContent = {
  en: {
    categoryTitles: {
      danceMusic: "Celebrate Cultural Dance & Music",
      storiesHeritage: "Pass Down Stories & Heritage",
      traditionalGames: "Traditional Games",
      children: "Create Spaces for Children & Youth",
    },
    closeDetails: "Close details",
    title: "Our Impact",
    intro:
      "We bring people together to celebrate Mongolian culture in Calgary. Through music, dance, stories, and shared traditions, we pass on cultural knowledge, build community, and keep our heritage alive for generations to come.",
    heritageTitle: "Celebrating our culture",
    heritageBody: "Music, dance, traditional clothing, and stories bring Mongolian heritage into everyday life in Calgary. By gathering to celebrate and sharing the meaning behind our traditions, we help our community stay connected to its roots and welcome others to learn about our culture.",
    futureTitle: "Keep traditions alive",
    futureBody: "Wrestling, traditional games, and spaces for children and youth turn cultural knowledge into shared experiences. Young people can take part, learn from those around them, and build memories that help Mongolian culture remain a living part of our community’s future.",
    viewMore: "View More",
    galleryPrompt: "Discover more moments in our gallery.",
    galleryLink: "Explore the gallery",

  },

  mn: {
    categoryTitles: {
      danceMusic: "Соёлын бүжиг, хөгжмөө тэмдэглэх",
      storiesHeritage: "Түүх, өв соёлоо өвлүүлэх",
      traditionalGames: "Уламжлалт тоглоом",
      children: "Хүүхэд залууст орон зай бүрдүүлэх",
    },
    closeDetails: "Дэлгэрэнгүйг хаах",
    title: "Бидний нөлөө",
    intro:
      "Бид Калгари хотод Монгол соёлоо тэмдэглэн, хамт олноо нэгтгэдэг. Хөгжим, бүжиг, түүх, уламжлалаараа дамжуулан соёлын мэдлэгээ хуваалцаж, өв соёлоо хойч үедээ амьд өвлүүлэн үлдээдэг.",
    heritageTitle: "Соёлоо тэмдэглэж, мэдлэгээ хуваалцах нь.",
    heritageBody: "Хөгжим, бүжиг, үндэсний хувцас, түүх нь Калгари дахь бидний өдөр тутмын амьдралд Монгол өв соёлыг ойртуулдаг. Хамтдаа баярлаж, уламжлалынхаа утга учрыг хуваалцсанаар бид уг үндэстэйгээ холбоотой байж, бусдад соёлтойгоо танилцах боломж олгодог.",
    futureTitle: "Уламжлалаа хойч үедээ амьд өвлүүлэх нь.",
    futureBody: "Бөх, уламжлалт тоглоом, хүүхэд залууст зориулсан орон зай нь соёлын мэдлэгийг хамтын туршлага болгодог. Залуу үе оролцож, бусдаасаа суралцан, дурсамж бүтээснээр Монгол соёл маань хамт олны ирээдүйн амьд нэгэн хэсэг хэвээр үлдэнэ.",
    viewMore: "Дэлгэрэнгүй",
    galleryPrompt: "Илүү олон дурсамжийг манай зургийн цомгоос үзээрэй.",
    galleryLink: "Зургийн цомог үзэх",

  },
} as const satisfies LocalizedContent<ImpactContent>;

export const essayContent = {
  en: {
    scroll: "Scroll to the introduction",
    opening: "Since 2022, we’ve been organizing programs and events for Calgary’s Mongolian community, helping families find a sense of belonging and keeping the traditions of our homeland alive.",
    intro: [
      "Through ",
      {
        href: "#impact-dance",
        text: "dance and music"
      },
      ", ",
      {
        href: "#impact-games",
        text: "traditional games"
      },
      ", and ",
      {
        href: "#impact-heritage",
        text: "heritage and storytelling"
      },
      ", we create opportunities for Mongolians to share their culture with the wider Calgary community. Our ",
      {
        href: "#impact-community",
        text: "community gatherings"
      },
      " bring people of different generations and backgrounds together, while giving younger generations ",
      {
        href: "#impact-youth",
        text: "a place to belong"
      },
      ", build friendships, and take pride in their heritage."
    ],
    dance: "Dance & Music",
    danceIntro: "For many Mongolian children growing up in Canada, opportunities to learn traditional dance and music can be limited. Through rehearsals and ",
    danceEvents: "public performances",
    dancePractice: ", we give them the opportunity to learn alongside one another, develop confidence on stage, and express their cultural identity.",
    danceImpact: "One of our proudest achievements was bringing together 55 dancers for a single performance. Experiences like these allow our performers to celebrate their heritage while introducing audiences across Calgary to the artistry and diversity of Mongolian culture.",
    moreFilms: "Discover more performances on ",
    danceChannel: "our YouTube channel",
    games: "Traditional games have brought Mongolian families and communities together for generations. By incorporating them into our events, we give older generations opportunities to pass down their knowledge, younger generations a chance to experience their heritage firsthand, and newcomers an accessible way to participate in Mongolian culture.",
    heritage: "Heritage & Storytelling",
    heritageIntro: "Living thousands of kilometres from Mongolia makes passing down cultural knowledge especially important. Through storytelling, traditional clothing, and hands-on experiences, we help families preserve the customs they grew up with while inviting people from different backgrounds to better understand Mongolia and its people.",
    community: "Bringing Our Community Together",
    communityIntro: "Moving to a new country often means leaving behind familiar faces, friendships, and support networks. Through year-round gatherings, we connect newly arrived families with Mongolians who have called Calgary home for years. Having somewhere to speak a familiar language, exchange experiences, and form lasting friendships can make settling into a new country a little easier.",
    children: "A Place to Belong",
    youthIntro: "Finding a sense of identity can be challenging for young people today. Between social pressures, the desire to fit in, and the expectations of growing up across two cultures, many young Mongolians can find themselves questioning where they belong.",
    youthSupport: "Through shared experiences, friendships, and cultural activities, we create spaces where young people can embrace their Mongolian heritage as a natural part of growing up Canadian. We want every child to feel comfortable speaking their language, celebrating their traditions, and being proud of where they come from.",
    future: {
      title: "Carrying Our Traditions Forward",
      body: "By involving young people in performances, traditional games, and cultural celebrations, we give them the knowledge and confidence to share these traditions with others. Our goal is to see today's participants become tomorrow's performers, mentors, volunteers, and community leaders."
    },
    explore: {
      title: "Explore What We Do",
      intro: "See upcoming events, browse our programs, or look back at past celebrations in the gallery.",
      programs: "Programs",
      events: "Events",
      gallery: "Gallery"
    }
  },
  mn: {
    scroll: "Танилцуулга руу гүйлгэх",
    opening: "Бид 2022 оноос хойш Калгари дахь монголчууддаа зориулан хөтөлбөр, арга хэмжээ зохион байгуулж, гэр бүлүүдэд дотно хүрээлэлтэй болж, эх нутгийнхаа уламжлалыг хадгалахад нь тусалж ирсэн.",
    intro: [
      "Бид ",
      {
        href: "#impact-dance",
        text: "бүжиг, дуу хөгжим"
      },
      ", ",
      {
        href: "#impact-games",
        text: "үндэсний тоглоом наадам"
      },
      ", ",
      {
        href: "#impact-heritage",
        text: "өв соёл, аман уламжлалаар"
      },
      " дамжуулан монголчууддаа соёлоо Калгарийн иргэдтэй хуваалцах боломж олгодог. Манай ",
      {
        href: "#impact-community",
        text: "уулзалт, баяр ёслол"
      },
      " өөр өөр нас, гарал үүсэлтэй хүмүүсийг нэгтгэж, хүүхэд залууст ",
      {
        href: "#impact-youth",
        text: "өөрийн гэсэн орон зайтай болж"
      },
      ", найз нөхөдтэй болж, өв соёлоороо бахархах боломж олгодог."
    ],
    dance: "Бүжиг, дуу хөгжим",
    danceIntro: "Канадад өсөж буй олон монгол хүүхдэд ардын бүжиг, дуу хөгжим сурах боломж тэр бүр олддоггүй. Бид бэлтгэл сургуулилалт, ",
    danceEvents: "олон нийтийн тоглолт",
    dancePractice: "оор дамжуулан хүүхдүүдэд үе тэнгийнхэнтэйгээ хамт суралцаж, тайзан дээр өөртөө итгэлтэй болж, өв соёлоо урлагаар илэрхийлэх боломж олгодог.",
    danceImpact: "Нэг тоглолтод 55 бүжигчнийг нэгтгэж чадсан нь бидний бахархдаг амжилтын нэг юм. Ийм тоглолтоор уран бүтээлчид маань өв соёлоороо бахархаж, Калгарийн үзэгчдэд монгол урлагийн гоо сайхан, олон талт байдлыг таниулдаг.",
    moreFilms: "Бусад тоглолтыг ",
    danceChannel: "манай YouTube сувгаас үзээрэй",
    games: "Үндэсний тоглоом наадам үеийн үед монголчуудыг гэр бүл, хотлоор нь нэгтгэж ирсэн. Бид арга хэмжээндээ эдгээр тоглоомыг оруулснаар ахмад үеийнхэн арга ухаанаа өвлүүлж, хүүхэд залуус өөрсдөө тоглонгоо өв соёлоо таньж, шинээр ирэгсэд ч хялбархан оролцож чаддаг.",
    heritage: "Өв соёл, аман уламжлал",
    heritageIntro: "Эх нутгаасаа олон мянган километрийн алсад амьдрахад өв соёлоо үр хүүхдэдээ өвлүүлэх нь онцгой чухал. Түүх хуучлах, үндэсний хувцсаа өмсөх, аливааг өөрсдийн гараар хийж үзэх замаар бид өсөж торнисон орчныхоо ёс заншлыг хадгалж, өөр өөр соёлтой хүмүүст Монгол орон, монголчуудыг илүү сайн таних боломж олгодог.",
    community: "Хамт олноо нэгтгэх нь",
    communityIntro: "Өөр улсад нүүж ирэхэд танил дотно хүмүүс, найз нөхөд, түшиг тулгуур болсон олон хүн ард үлддэг. Жилийн турш зохион байгуулдаг уулзалтаараа бид шинээр ирсэн айл өрхүүдийг Калгарид олон жил амьдарсан монголчуудтай танилцуулдаг. Эх хэлээрээ ярилцаж, туршлагаа хуваалцаж, дотно найз нөхөдтэй болох газар байхад шинэ оронд дасахад арай хялбар байдаг.",
    children: "Хүүхэд залуусын өөрийн орон зай",
    youthIntro: "Өнөө цагт залууст өөрийгөө таньж мэдэх амаргүй байж болно. Нийгмийн дарамт, бусдаас ялгарахгүй байх хүсэл, хоёр соёлын дунд өсөхөд тулгардаг олон янзын хүлээлтээс болж монгол залуус өөрийгөө хаана харьяалагдах бол гэж эргэлзэх нь бий.",
    youthSupport: "Хамтдаа өнгөрүүлсэн мөчүүд, нөхөрлөл, соёлын арга хэмжээгээр дамжуулан бид залууст монгол өв соёлоо Канадад өсөж торнихынхоо салшгүй хэсэг гэж мэдрэх орон зайг бүрдүүлдэг. Хүүхэд бүр эх хэлээрээ чөлөөтэй ярьж, ёс заншлаа дагаж, уг гарлаараа бахархдаг байгаасай гэж бид хүсдэг.",
    future: {
      title: "Уламжлалаа үргэлжлүүлэх нь",
      body: "Хүүхэд залуус урлагийн тоглолт, үндэсний тоглоом наадам, баяр ёслолд оролцохдоо өв уламжлалаа бусдад зааж, хуваалцах мэдлэг, итгэлтэй болдог. Өнөөдрийн оролцогчид маргаашийн уран бүтээлчид, багш зөвлөхүүд, сайн дурынхан, хамт олноо манлайлагчид болоосой гэж бид хүсдэг."
    },
    explore: {
      title: "Бидний үйл ажиллагаа",
      intro: "Удахгүй болох арга хэмжээнүүд болон манай хөтөлбөрүүдтэй танилцаж, өнгөрсөн баяр наадмын зургуудыг цомгоос үзээрэй.",
      programs: "Хөтөлбөрүүд",
      events: "Арга хэмжээ",
      gallery: "Зургийн цомог"
    }
  }
} as const;
