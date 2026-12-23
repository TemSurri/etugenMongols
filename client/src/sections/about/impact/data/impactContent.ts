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
      ". From celebrating Naadam and Christmas to participating in the Calgary Stampede, we ",
      { href: "#impact-community", text: "bring our community together" },
      " through traditions both familiar and newly embraced. For younger generations, we ",
      { href: "#impact-youth", text: "create spaces to belong" },
      ", build friendships, and embrace their Mongolian roots while growing up in Canada.",
    ],
    dance: "Dance & Music",
    danceIntro: "Dance and music are part of every ",
    danceEvents: "Etugen Mongols event",
    dancePractice: ". In our programs and rehearsals, we teach children traditional steps and gestures they might rarely see growing up in Calgary. Learning these dances and singing together keeps older traditions alive and gives a new generation a chance to celebrate Mongolian music.",
    danceImpact: "One of our proudest moments was bringing 55 dancers together for a single performance. Seeing them move in unison gave our community a shared moment of pride in our heritage. At the Calgary Stampede, we brought the spirit of Naadam to a wider audience. Watch both performances here or see more on ",
    danceChannel: "our YouTube channel",
    games: "Traditional games have brought Mongolian communities together for generations. Through friendly competition and hands-on participation, Etugen Mongols introduces these traditions to Calgary, creating opportunities for people of all ages and backgrounds to learn, play, and connect.",
    heritage: "Heritage & Storytelling",
    heritageIntro: "Mongolia's heritage lives in the stories we tell, the clothing we wear, and the knowledge passed between generations. Etugen Mongols creates opportunities to explore these traditions, helping families preserve their cultural knowledge and inviting others to discover the history behind everyday objects and customs.",
    community: "Bringing Our Community Together",
    communityIntro: "Finding a community can make a new city feel like home. Throughout the year, Etugen Mongols brings families together to meet, support one another, and build lasting friendships while celebrating both our Mongolian heritage and our lives in Canada.",
    neighbours: {
      title: "A Familiar Face in a New City",
      body: "For newcomers and longtime residents alike, community gatherings offer opportunities to meet people, exchange experiences, and build relationships that continue beyond our events.",
    },
    stampede: {
      title: "Joining the Calgary Stampede",
      body: "Participating in the Calgary Stampede gives us an opportunity to share Mongolian culture with our neighbours while joining a celebration that has long been part of Calgary's identity.",
    },
    children: "A Place to Belong",
    youthIntro: "For children growing up between two cultures, friendships and shared experiences can make all the difference. Etugen Mongols creates opportunities for young people to explore their heritage, meet others with similar experiences, and grow confident in their identity as Mongolians growing up in Canada.",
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
      " дамжуулан Монголтой танилцахыг урьдаг. Наадам, Зул сарын баяраа тэмдэглэж, Калгарийн Стампид баярт оролцохдоо бид хуучин, шинэ уламжлалаараа ",
      { href: "#impact-community", text: "олноо нэгтгэдэг" },
      ". Канадад өсөж буй хүүхэд залууст найз нөхөдтэй болж, монгол уг үндсээ танин мэдэх ",
      { href: "#impact-youth", text: "өөрийн гэсэн орон зайг бүрдүүлдэг" },
      ".",
    ],
    dance: "Бүжиг, дуу хөгжим",
    danceIntro: "Этүгэн Монголчуудын зохион байгуулдаг ",
    danceEvents: "арга хэмжээ бүрийн",
    dancePractice: " салшгүй хэсэг нь дуу хөгжим, бүжиг юм. Бид хөтөлбөр, бэлтгэлийнхээ үеэр Калгарид өсөж буй хүүхдүүдэд тэр бүр үзэх боломж олддоггүй монгол ардын бүжгийн алхам, хөдөлгөөнийг заадаг. Хамтдаа дуулж бүжиглэхдээ хүүхдүүд монгол дуу хөгжмийн сайхныг мэдэрч, үе дамжсан уламжлалаа өвлөн авдаг.",
    danceImpact: "Бидний сэтгэлд тод үлдсэн нэгэн үйл явдал бол 55 бүжигчнийг нэгэн тайзнаа нэгтгэсэн тоглолт юм. Тэднийг нэгэн хэмнэлээр бүжиглэхийг хараад бид монгол өв соёлоороо хамтдаа бахархсан. Калгарийн Стампидын үеэр бид монгол наадмын уур амьсгалыг илүү олон хүнд хүргэсэн. Энэ хоёр тоглолтыг эндээс, бусад бичлэгийг ",
    danceChannel: "манай YouTube сувгаас үзээрэй",
    games: "Монголчууд үеийн үед хамтдаа тоглож наадан, нөхөрсгөөр өрсөлдөж ирсэн. Этүгэн Монголчууд бид Калгарид энэ уламжлалаа хуваалцаж, нас, гарал үүсэл харгалзахгүйгээр хүн бүрд тоглонгоо суралцаж, танилцаж нөхөрлөх боломж олгодог.",
    heritage: "Өв соёл, аман уламжлал",
    heritageIntro: "Монголчуудын өв соёл бидний ярьдаг түүх, өмсдөг хувцас, үеэс үед уламжлуулдаг мэдлэгт оршдог. Этүгэн Монголчууд бид гэр бүлүүдэд энэ мэдлэгээ өвлүүлэх, зочдод өдөр тутмын эд зүйлс, ёс заншлын цаадах түүхийг таних боломж бүрдүүлдэг.",
    community: "Хамт олноо нэгтгэх нь",
    communityIntro: "Дотно хамт олонтой болоход шинэ хот өөрийн нутаг шиг санагддаг. Этүгэн Монголчууд бид жилийн турш гэр бүлүүдийг уулзуулж, монгол өв соёл, Канад дахь амьдралынхаа баярт мөчүүдийг хамтдаа тэмдэглэдэг. Эндээс бие биеэ түшсэн нөхөрлөл эхэлдэг.",
    neighbours: {
      title: "Шинэ хотод танил дотно хүмүүс",
      body: "Калгарид шинээр ирсэн ч, олон жил амьдарсан ч бидний уулзалтаар танилцаж, туршлагаа хуваалцаж болно. Энд эхэлсэн нөхөрлөл уулзалтын дараа ч үргэлжилдэг.",
    },
    stampede: {
      title: "Калгарийн Стампид баярт оролцох нь",
      body: "Калгари хотын онцлогийг илэрхийлдэг Стампид баярт оролцохдоо бид хөршүүддээ монгол соёлоо танилцуулж, хотынхоо уламжлалт баярыг хамтдаа тэмдэглэдэг.",
    },
    children: "Хүүхэд залуусын өөрийн орон зай",
    youthIntro: "Хоёр соёлын дунд өсөж буй хүүхдэд найз нөхөд, хамтдаа бүтээсэн дурсамж онцгой үнэ цэнтэй. Этүгэн Монголчууд бид хүүхэд залууст өв соёлоо таних, өөртэйгөө ижил туршлагатай үе тэнгийнхэнтэйгээ нөхөрлөх, Канадад өсөж буй монгол хүн гэдгээрээ бахархах боломж бүрдүүлдэг.",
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
