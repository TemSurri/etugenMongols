import { aboutMedia } from "../../shared/media/aboutMedia";
import { impactContent, type Lang } from "./impactContent";

export type ImpactSection = {
  id: string;
  title: string;
  body?: string;
  images?: readonly string[];
  youtubeUrl?: string;
  href?: string;
};

export type ImpactCategory = {
  id: string;
  title: string;
  description: string;
  introduction?: string;
  cover: { images: readonly string[]; coverIndex?: number; imagePosition?: string };
  exhibits: ImpactSection[];
  impact?: string;
};

/**
 * Edit modal content here. Each exhibits entry becomes one media + optional description row.
 * Add/reorder/remove entries freely; give each entry a unique, stable id.
 * images accepts local paths or full image URLs (or a group from ../../shared/media/aboutMedia.ts).
 * images, youtubeUrl, and href are optional. Omit images for video-only rows;
 * omit both images and youtubeUrl for a full-width text row. Videos appear first
 * in the swipeable media viewer, followed by photos. Only attach photos known
 * to belong to that performance or topic. impact adds a closing category note.
 * Card covers are separate so changing a modal row won't change the page layout.
 */
export function getImpactCategories(lang: Lang): ImpactCategory[] {
  const copy = impactContent[lang];
  const text = (en: string, mn: string) => lang === "en" ? en : mn;

  return [
    {
      id: "dance-music",
      introduction: text("Dance and music make culture something we experience together. Through movement, rhythm, and shared performance, Mongolian traditions become a living connection between generations. Creating space to practise, watch, and take part helps younger people build confidence in their heritage and invites the wider community to celebrate it with them.", "Бүжиг, хөгжим нь соёлыг хамтдаа мэдрэх боломжийг бүрдүүлдэг. Хөдөлгөөн, хэмнэл, хамтын тоглолтоор Монгол уламжлал үе үеийг холбох амьд холбоо болдог. Бэлтгэл хийх, үзэж сонирхох, оролцох орон зай нь залуу үед өв соёлоороо бахархах итгэл өгч, өргөн хүрээний хамт олныг энэ баяр баясгаланг хуваалцахад урьдаг."),
      title: copy.categoryTitles.danceMusic,
      description: text("Dance, music, and performance bring our community together.", "Бүжиг, хөгжим, тоглолт биднийг нэгтгэдэг."),
      cover: { images: aboutMedia.impact.dance, imagePosition: "center 10%" },
      exhibits: [
        {
          id: "community-performance",
          title: text("55-Person Community Performance", "55 хүний хамтын тоглолт"),
          body: text("55 dancers come together to celebrate Mongolian culture through a choreographed group performance.", "55 бүжигчин нэгэн хэмнэлээр бүжиглэж, монгол соёлын сайхныг харуулсан хамтлаг бүжиг."),
          youtubeUrl: "https://www.youtube.com/watch?v=NcmXN1s5kS8",
        },
        {
          id: "stampede-naadam",
          title: text("Naadam During Stampede Week", "Стампидын үеэр болсон манай наадам"),
          body: text("Sharing traditional Mongolian dance at our Naadam celebration during the Calgary Stampede.", "Калгарийн Стампидтай давхцан болсон манай наадмын үеэр монгол ардын бүжгээ толилууллаа."),
          youtubeUrl: "https://www.youtube.com/watch?v=a-yKYFF08eo",
          images: aboutMedia.impact.stampedeNaadam,
        },
      ],
    },
    {
      id: "stories-heritage",
      introduction: text("Heritage lives in the things we make, the words we share, and the customs we practise together. Passing down Mongolian traditions gives younger generations a sense of belonging and a way to understand the lives and knowledge of those before them. From family stories to clothing and craftsmanship, these everyday connections help culture remain part of life far from Mongolia.", "Өв соёл бидний бүтээдэг зүйлс, ярьдаг үгс, хамтдаа дагадаг ёс заншилд оршдог. Монгол уламжлалаа өвлүүлэх нь залуу үед харьяалагдах мэдрэмж өгч, өмнөх үеийнхээ амьдрал, мэдлэг ухааныг ойлгох зам болдог. Гэр бүлийн түүхээс эхлээд хувцас, гар урлал хүртэлх өдөр тутмын холбоо нь Монголоос хол амьдарсан ч соёлоо амьдралынхаа нэг хэсэг хэвээр байлгахад тусалдаг."),
      title: copy.categoryTitles.storiesHeritage,
      description: text("Dress, language, and shared memory connect generations.", "Хувцас, хэл, хамтын дурсамж үе үеийг холбодог."),
      cover: { images: aboutMedia.impact.stories, coverIndex: 0 },
      exhibits: [
        {
          id: "stories-language",
          title: text("Stories, Language & Shared Memory", "Түүх, хэл, хамтын дурсамж"),
          body: text("Our gatherings create opportunities for generations to speak Mongolian, exchange personal stories, and share experiences of life in Mongolia. For children growing up in Canada, these conversations help connect their family's history to their own identity.", "Бидний уулзалтаар үе үеийнхэн монгол хэлээрээ ярилцаж, хувийн дурсамж, Монголд амьдарч байсан үеийнхээ түүхийг хуваалцдаг. Эдгээр яриа Канадад өсөж буй хүүхдүүдэд гэр бүлийнхээ түүхээр дамжуулан өөрийгөө танин мэдэхэд тусалдаг."),
        },
        {
          id: "traditional-dress",
          title: text("The Deel & Traditional Dress", "Дээл, үндэсний хувцас"),
          body: text("By wearing and showcasing traditional clothing at our events, community members share the regional diversity, craftsmanship, and history behind the Mongolian deel. Each occasion gives younger generations an opportunity to celebrate their heritage proudly and others a chance to learn about it.", "Манай арга хэмжээнд оролцогчид үндэсний хувцсаа өмсөж, монгол дээлийн хийцэд шингэсэн нутаг нутгийн онцлог, ур ухаан, түүхийг танилцуулдаг. Хүүхэд залуус өв соёлоороо бахархаж, зочид маань ч түүний тухай илүү ихийг мэдэж авдаг."),
          images: [aboutMedia.impact.stories[1]],
        },
        {
          id: "ger-craftsmanship",
          title: text("The Ger & Traditional Craftsmanship", "Монгол гэр, уламжлалт урлал"),
          body: text("Assembling a traditional Mongolian ger brings generations together through a shared task. Experienced community members can pass down practical knowledge while children and visitors discover how Mongolian families have adapted to nomadic life for centuries.", "Монгол гэр барихад үе үеийнхэн нэг ажлын төлөө гар нийлдэг. Туршлагатай хүмүүс арга эвээ зааж, хүүхэд багачууд, зочид маань монголчууд олон зууны турш нүүдлийн амьдралд хэрхэн дасан зохицсоныг өөрсдөө хийж үзэнгээ таньж мэддэг."),
          images: [aboutMedia.impact.stories[3]],
        },
        {
          id: "naadam-customs",
          title: text("Celebrating Two Homes", "Хоёр нутгийн баяр"),
          body: text("From Mongolia's national festival of Naadam to Christmas celebrations in Calgary, we bring families together through traditions both familiar and newly embraced. By welcoming people of all backgrounds to celebrate alongside us, we build connections between Calgary's Mongolian community and the wider city.\n\nDuring the Calgary Stampede, we brought a little Western spirit to our own Naadam celebration. As our community grows, we hope to take the stage at the Stampede itself, sharing Mongolian music and dance with an even wider audience.", "Монголын үндэсний их баяр наадмаас эхлээд Калгарид тэмдэглэдэг Зул сарын баяр хүртэл бид гэр бүлээрээ цуглаж, багаасаа мэдэх ёс заншил болон шинээр хэвшүүлсэн уламжлалаа хослуулан баярладаг. Хүн бүрийг хамтдаа баярлахыг урьснаар Калгари дахь монголчууд хотынхоо бусад иргэдтэй улам ойртдог.\n\nКалгарийн Стампидын үеэр бид өөрсдийн наадамдаа өрнөдийн ковбой соёлын өнгө аясыг шингээсэн юм. Хамт олон маань өргөжин тэлэхийн хэрээр Стампидын тайзнаа гарч, монгол дуу хөгжим, бүжгээ илүү олон үзэгчдэд хүргэнэ гэж найдаж байна."),
          images: [aboutMedia.impact.stories[0], aboutMedia.impact.stories[2]],
        },
      ],
    },
    {
      id: "practice-tradition",
      title: copy.categoryTitles.traditionalGames,
      description: text("Wrestling, Shagai, and archery keep traditions active and shared.", "Бөх, шагай, сур харваагаар уламжлалаа хамтдаа амьд байлгана."),
      cover: { images: aboutMedia.impact.wrestling, coverIndex: 2 },
      impact: text("Playing together makes these traditions part of everyday community life. Children and youth can learn from older generations, build patience and confidence, and make friendships that keep them connected to their roots.", "Хамтдаа тоглосноор эдгээр уламжлал хамт олны амьдралын нэг хэсэг болдог. Хүүхэд залуус ахмад үеэсээ суралцаж, тэвчээр, өөртөө итгэх итгэлээ хөгжүүлэн, уг үндэстэй нь холбох нөхөрлөлийг бүтээдэг."),
      exhibits: [
        {
          id: "wrestling",
          title: text("Mongolian Wrestling", "Монгол бөх"),
          body: text("Through our Naadam celebrations, we bring one of Mongolia's most celebrated sporting traditions to Calgary, gathering competitors and spectators around a shared appreciation for strength, discipline, and sportsmanship.", "Бид наадмаараа монголчуудын эрхэмлэдэг үндэсний бөхийн барилдааныг Калгарид зохион байгуулдаг. Бөхчүүд, үзэгчид хүч бяр, сахилга бат, өрсөлдөгчөө хүндлэх ёсыг хамтдаа үнэлэн дээдэлдэг."),
          images: aboutMedia.impact.wrestling,
        },
        {
          id: "shagaa",
          title: text("Shagai", "Шагайн наадам"),
          body: text("Simple to learn and enjoyed across generations, shagai gives children, parents, and grandparents an opportunity to play together and share a familiar part of Mongolian childhood.", "Сурахад хялбар шагайн наадмыг хүүхэд багачууд, аав ээж, өвөө эмээ нар хамтдаа тоглохдоо монгол хүүхэд насны нандин дурсамжаа хуваалцдаг."),
          images: [aboutMedia.impact.archery[2], aboutMedia.impact.archery[1]],
        },
        {
          id: "archery",
          title: text("Traditional Archery", "Сур харваа"),
          body: text("By introducing traditional archery at our gatherings, we invite participants to experience the patience, precision, and skill behind a sport deeply rooted in Mongolia's history.", "Монголын түүхтэй салшгүй холбоотой сур харвааг арга хэмжээндээ танилцуулж, оролцогчдыг тэвчээр, нарийн мэдрэмж, ур чадвараа сорихыг урьдаг."),
          images: [aboutMedia.impact.archery[0], aboutMedia.impact.archery[3]],
        },
      ],
    },
    {
      id: "spaces-for-children",
      title: copy.categoryTitles.children,
      description: text("Young people experience culture through participation and shared memories.", "Залуу үе оролцоо, хамтын дурсамжаар соёлоо мэдэрдэг."),
      cover: { images: aboutMedia.impact.youthCulture },
      exhibits: [
        {
          id: "youth-spaces",
          title: text("Spaces for Children and Youth", "Хүүхэд залууст зориулсан орон зай"),
          body: text("Whether preparing for performances, helping get an event ready, or playing and taking part on the day, we create a place for children and youth to embrace their Mongolian roots. Alongside family, friends, and older generations, they can learn traditions through experience, feel proud of who they are, and build lasting connections. These shared moments help young people stay strong in community and carry their culture with them as they grow.", "Тоглолтод бэлтгэх, арга хэмжээний бэлтгэлд туслах, эсвэл баярын өдөр тоглож, оролцох аль ч үед бид хүүхэд залууст Монгол уг үндсээ мэдрэн хайрлах орон зайг бүрдүүлдэг. Гэр бүл, найз нөхөд, ахмад үеийнхэнтэйгээ хамт тэд уламжлалаа биеэр мэдэрч суралцан, өөрөөрөө бахархаж, бат бөх холбоо тогтоодог. Эдгээр хамтын мөч нь хүүхэд залуусыг хамт олонтойгоо нягт холбоотой өсөж, өв соёлоо цааш авч явахад тусалдаг."),
          images: aboutMedia.impact.youthCulture,
        },
      ],
    },
  ];
}
