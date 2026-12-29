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
    intro: [
      "Etugen Mongols brings Mongolian families together in Calgary, creating a sense of belonging while keeping the traditions of our homeland alive. We welcome people of all backgrounds to discover Mongolia through ",
      { href: "#impact-dance", text: "dance and music" },
      ", ",
      { href: "#impact-games", text: "traditional games" },
      ", and ",
      { href: "#impact-heritage", text: "heritage and storytelling" },
      ". From summer Naadam celebrations to winter Christmas gatherings, we ",
      { href: "#impact-community", text: "bring our community together" },
      " through traditions both familiar and newly embraced. For younger generations, we ",
      { href: "#impact-youth", text: "create spaces to belong" },
      ", build friendships, and embrace their Mongolian roots while growing up in Canada.",
    ],
    dance: "Dance & Music",
    danceIntro: "Dance and music are part of every ",
    danceEvents: "Etugen Mongols event",
    dancePractice: ". In our programs and rehearsals, we teach children traditional steps and gestures they might rarely see growing up in Calgary. Learning these dances and singing together keeps older traditions alive and gives a new generation a chance to celebrate Mongolian music.",
    danceImpact: "One of our proudest moments was bringing 55 dancers together for a single performance. Seeing them move in unison gave our community a shared moment of pride in our heritage. Another highlight was celebrating Naadam with a touch of Calgary’s Stampede spirit. Watch both performances here or see more on ",
    danceChannel: "our YouTube channel",
    games: "Traditional games are central to Mongolian culture. At Etugen Mongols, we bring generations together in Calgary to play and teach one another. Children learn from the people who grew up with these games, and newcomers get to know our community by joining in. Here are a few of the traditions we keep alive together.",
    heritage: "Heritage & Storytelling",
    heritageIntro: "Mongolia's heritage lives in the stories we tell, the clothing we wear, and the knowledge passed between generations. Etugen Mongols creates opportunities to explore these traditions, helping families preserve their cultural knowledge and inviting others to discover the history behind everyday objects and customs.",
    community: "Bringing Our Community Together",
    communityIntro: "Finding a community can make a new city feel like home. Throughout the year, Etugen Mongols brings families together to meet, support one another, and build lasting friendships while celebrating both our Mongolian heritage and our lives in Canada.",
    neighbours: {
      title: "A Familiar Face in a New City",
      body: "For newcomers and longtime residents alike, community gatherings offer opportunities to meet people, exchange experiences, and build relationships that continue beyond our events.",
    },
    stampede: {
      title: "A Touch of Stampede Spirit",
      body: "Our Naadam celebration took place during the Calgary Stampede. We brought a little of Calgary’s Western spirit to our own gathering, celebrating both our Mongolian roots and the city we call home. One day, we hope to perform at the Calgary Stampede and share Mongolian music and dance with a wider audience.",
    },
    children: "A Place to Belong",
    explore: {
      intro: "Join a program, come to our next event, or look back at past celebrations in the gallery.",
      programs: "Programs",
      events: "Events",
      gallery: "Gallery",
    },
    youthIntro: "One of the most important things we do at Etugen Mongols is give children a place to belong. Through music, dance, games, stories and celebrations, we bring generations together and help children connect their Mongolian heritage with everyday life in Calgary. A friend they meet at Naadam might be the one they practise a dance with or teach to play shagai.",
    friends: {
      title: "Growing Up Together",
      body: "Through games, performances, and community celebrations, children build friendships and discover traditions alongside their peers, creating memories that connect them to their families and one another.",
    },
    future: {
      title: "Carrying Our Traditions Forward",
      body: "As young people learn, participate, and eventually share their knowledge with others, they become part of the continuing story of Mongolian culture in Calgary.",
    },
  },
  mn: {
    scroll: "Танилцуулга руу гүйлгэх",
    intro: [
      "Этүгэн Монголчууд бид Калгарид амьдардаг монгол гэр бүлүүдийг нэгтгэж, эх нутгийнхаа өв уламжлалыг хадгалан, дотно хамт олныг бүрдүүлдэг. Бид хүн бүрийг ",
      { href: "#impact-dance", text: "бүжиг, дуу хөгжим" },
      ", ",
      { href: "#impact-games", text: "үндэсний тоглоом наадам" },
      ", ",
      { href: "#impact-heritage", text: "өв соёл, аман уламжлалаар" },
      " дамжуулан Монголтой танилцахыг урьдаг. Зуны наадам, өвлийн Зул сарын баяраар бид хуучин, шинэ уламжлалаараа ",
      { href: "#impact-community", text: "олноо нэгтгэдэг" },
      ". Канадад өсөж буй хүүхэд залууст найз нөхөдтэй болж, монгол уг үндсээ танин мэдэх ",
      { href: "#impact-youth", text: "өөрийн гэсэн орон зайг бүрдүүлдэг" },
      ".",
    ],
    dance: "Бүжиг, дуу хөгжим",
    danceIntro: "Этүгэн Монголчуудын зохион байгуулдаг ",
    danceEvents: "арга хэмжээ бүрийн",
    dancePractice: " салшгүй хэсэг нь дуу хөгжим, бүжиг юм. Бид хөтөлбөр, бэлтгэлийнхээ үеэр Калгарид өсөж буй хүүхдүүдэд тэр бүр үзэх боломж олддоггүй монгол ардын бүжгийн алхам, хөдөлгөөнийг заадаг. Хамтдаа дуулж бүжиглэхдээ хүүхдүүд монгол дуу хөгжмийн сайхныг мэдэрч, үе дамжсан уламжлалаа өвлөн авдаг.",
    danceImpact: "Бидний сэтгэлд тод үлдсэн нэгэн үйл явдал бол 55 бүжигчнийг нэгэн тайзнаа нэгтгэсэн тоглолт юм. Тэднийг нэгэн хэмнэлээр бүжиглэхийг хараад бид монгол өв соёлоороо хамтдаа бахархсан. Калгарийн Стампидын өнгө аясыг наадамдаа шингээсэн нь бас нэгэн сайхан дурсамж болсон. Энэ хоёр тоглолтыг эндээс, бусад бичлэгийг ",
    danceChannel: "манай YouTube сувгаас үзээрэй",
    games: "Үндэсний тоглоом наадам бол монгол соёлын салшгүй хэсэг юм. Этүгэн Монголчууд бид Калгарид үе үеийнхнийг хамтдаа тоглож наадан, бие биеэсээ суралцах боломжтой болгодог. Хүүхдүүд ахмад үеэсээ тоглоомын арга ухааныг сурч, шинээр ирсэн хүмүүс хамт тоглонгоо бусадтай танилцдаг. Бидний хамтдаа өвлүүлэн авч яваа уламжлалаас цөөн жишээг доор танилцууллаа.",
    heritage: "Өв соёл, аман уламжлал",
    heritageIntro: "Монголчуудын өв соёл бидний ярьдаг түүх, өмсдөг хувцас, үеэс үед уламжлуулдаг мэдлэгт оршдог. Этүгэн Монголчууд бид гэр бүлүүдэд энэ мэдлэгээ өвлүүлэх, зочдод өдөр тутмын эд зүйлс, ёс заншлын цаадах түүхийг таних боломж бүрдүүлдэг.",
    community: "Хамт олноо нэгтгэх нь",
    communityIntro: "Дотно хамт олонтой болоход шинэ хот өөрийн нутаг шиг санагддаг. Этүгэн Монголчууд бид жилийн турш гэр бүлүүдийг уулзуулж, монгол өв соёл, Канад дахь амьдралынхаа баярт мөчүүдийг хамтдаа тэмдэглэдэг. Эндээс бие биеэ түшсэн нөхөрлөл эхэлдэг.",
    neighbours: {
      title: "Шинэ хотод танил дотно хүмүүс",
      body: "Калгарид шинээр ирсэн ч, олон жил амьдарсан ч бидний уулзалтаар танилцаж, туршлагаа хуваалцаж болно. Энд эхэлсэн нөхөрлөл уулзалтын дараа ч үргэлжилдэг.",
    },
    stampede: {
      title: "Наадамд шингэсэн Стампидын өнгө аяс",
      body: "Бидний наадам Калгарийн Стампид баяртай нэгэн зэрэг тохиосон юм. Бид наадамдаа Калгарийн ковбой соёлын өнгө аясыг нэмж, монгол өв уламжлал, амьдарч буй хотынхоо онцлогийг хамтад нь тэмдэглэсэн. Цаашдаа бид Калгарийн Стампидын тайзнаа монгол дуу хөгжим, бүжгээ илүү олон хүнд хүргэхийг хүсэж байна.",
    },
    children: "Хүүхэд залуусын өөрийн орон зай",
    explore: {
      intro: "Манай хөтөлбөрт хамрагдаж, дараагийн арга хэмжээнд хүрэлцэн ирээрэй. Өнгөрсөн баяр наадмын дурсамжаа зургийн цомгоос үзээрэй.",
      programs: "Хөтөлбөрүүд",
      events: "Арга хэмжээ",
      gallery: "Зургийн цомог",
    },
    youthIntro: "Хүүхэд бүр өөрийн гэсэн найз нөхөд, дотно хамт олонтой болох нь Этүгэн Монголчууд бидний хувьд нэн чухал. Дуу хөгжим, бүжиг, тоглоом наадам, үлгэр түүх, баяр ёслолоороо бид үе үеийнхнийг нэгтгэж, монгол өв соёлоо Калгарид өсөж буй хүүхдүүдийн өдөр тутмын амьдралын нэг хэсэг болгодог. Наадмаар танилцсан найзтайгаа дараа нь хамт бүжгээ давтаж, эсвэл түүнд шагай няслахыг зааж өгч ч болно.",
    friends: {
      title: "Хамтдаа өсөх нь",
      body: "Хүүхдүүд хамт тоглож, тайзнаа гарч, баяр наадамд оролцохдоо найз нөхөдтэй болж, уламжлалаа хамтдаа таньж, гэр бүл, найзуудтайгаа хуваалцах дурсамж бүтээдэг.",
    },
    future: {
      title: "Уламжлалаа үргэлжлүүлэх нь",
      body: "Хүүхэд залуус өөрсдөө сурч, оролцож, сурсан зүйлээ бусдад заахдаа Калгари дахь монгол соёлын түүхийг үргэлжлүүлдэг.",
    },
  },
} as const;
