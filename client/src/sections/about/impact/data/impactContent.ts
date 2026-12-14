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
    intro: "At Etugen Mongols, we bring people together to celebrate Mongolian culture and share our heritage with the wider Calgary community. Through our events and programs, we build friendships, connect with our roots, and pass traditions on to the next generation.",
    dance: "Cultural Dance & Music",
    danceIntro: "Dance and music give us a way to express and share our Mongolian identity. At our events and programs, people of all ages learn from one another, rehearse together, and share what they’ve learned on stage.",
    performances: "See some of our performances",
    games: "Traditional games bring generations together in friendly competition. Through Mongolian wrestling, Shagaa, and archery, younger players learn from experienced hands and discover traditions they can share with friends and family.",
    heritage: "Stories & Heritage",
    children: "Children & Youth",
    closing: "Whether learning a dance, playing a traditional game, or celebrating with family and friends, children find ways to connect with their Mongolian roots. Growing up alongside people who share these traditions gives them a sense of belonging and the confidence to carry their heritage forward.",
  },
  mn: {
    scroll: "Танилцуулга руу гүйлгэх",
    intro: "Этүгэн Монголчууд бид Монгол соёлоо хамтдаа тэмдэглэж, өв уламжлалаа Калгари хотын иргэдтэй хуваалцдаг. Бидний зохион байгуулдаг арга хэмжээ, хөтөлбөрөөр дамжуулан хүмүүс танилцаж нөхөрлөн, уг үндэстэйгээ холбогдож, ёс заншлаа хойч үедээ өвлүүлдэг.",
    dance: "Үндэсний бүжиг, хөгжим",
    danceIntro: "Бүжиг, хөгжим бол монгол хүнийхээ онцлогийг илэрхийлж, бусадтай хуваалцах нэгэн арга юм. Манай арга хэмжээ, хөтөлбөрт бүх насныхан бие биеэсээ суралцаж, хамтдаа бэлтгэл хийж, сурсан зүйлээ тайзнаа толилуулдаг.",
    performances: "Бидний тоглолтуудаас үзээрэй",
    games: "Уламжлалт наадамд үе үеийнхэн нөхөрсгөөр өрсөлдөж, бие биеэсээ суралцдаг. Монгол бөх, шагайн наадам, сур харваагаар дамжуулан хүүхэд залуус ахмадуудаас арга ухааныг нь сурч, уламжлалаа гэр бүл, найз нөхөдтэйгөө хуваалцдаг.",
    heritage: "Түүх, өв соёл",
    children: "Хүүхэд, залуус",
    closing: "Бүжиг сурч, үндэсний тоглоом тоглож, гэр бүл, найз нөхөдтэйгөө баяраа тэмдэглэхдээ хүүхдүүд монгол ахуй, өв соёлтойгоо ойртдог. Уламжлалаа хамтдаа дээдэлдэг хүмүүсийн дунд өссөнөөр тэд хамт олныхоо нэг хэсэг гэдгээ мэдэрч, өв соёлоороо бахархан, цааш өвлүүлэх итгэлтэй болдог.",
  },
} as const;
