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
          body: text("Fifty-five performers keep time together in a shared celebration of Mongolian dance.", "55 оролцогч нэгэн хэмнэлээр бүжиглэж, монгол бүжгийн сайхныг хамтдаа харуулна."),
          youtubeUrl: "https://www.youtube.com/watch?v=NcmXN1s5kS8",
        },
        {
          id: "stampede-naadam",
          title: text("Stampede and Naadam Together", "Стампид ба Наадам"),
          body: text("A Mongolian performance brings the spirit of Naadam to Calgary’s Stampede celebrations.", "Монгол уран бүтээлчид наадмын уур амьсгалыг Калгарийн Стампид баярт авчирлаа."),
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
          body: text("Through oral traditions, personal memories, and the Mongolian language, generations share experiences that connect younger family members to their history and introduce others to life in Mongolia.", "Үлгэр домог, гэр бүлийн дурсамжаа эх хэлээрээ ярьж хуваалцахад залуу үеийнхэн уг түүхээ таньж, бусад хүмүүс ч Монголын ахуй амьдралтай танилцдаг."),
        },
        {
          id: "traditional-dress",
          title: text("The Deel & Traditional Dress", "Дээл, үндэсний хувцас"),
          body: text("The deel reflects Mongolia's history, climate, and regional diversity. Its distinctive fabrics, colours, and construction reveal how practical clothing has also become an expression of cultural identity.", "Дээлийн өнгө, даавуу, эсгүүрт Монголын түүх, уур амьсгал, нутаг нутгийн онцлог шингэсэн байдаг. Өдөр тутмын хэрэгцээнд нийцсэн энэ хувцсаараа бид соёлынхоо онцлогийг илэрхийлдэг."),
          images: [aboutMedia.impact.stories[1]],
        },
        {
          id: "ger-craftsmanship",
          title: text("The Ger & Traditional Craftsmanship", "Монгол гэр, уламжлалт урлал"),
          body: text("Built from a collapsible wooden frame and layers of felt, the Mongolian ger reflects generations of craftsmanship and adaptation to nomadic life. Its assembly brings people together through shared knowledge and cooperation.", "Эвхдэг модон хана, давхар эсгий бүрээстэй монгол гэрт үе үеийн урчуудын ухаан, нүүдлийн амьдралд зохицсон арга туршлага шингэсэн. Гэрээ хамтдаа барихдаа бид нэгнээсээ суралцдаг."),
          images: [aboutMedia.impact.stories[3]],
        },
        {
          id: "naadam-customs",
          title: text("From Naadam to Christmas", "Наадмаас Зул сар хүртэл"),
          body: text("Whether gathering outdoors for Naadam or celebrating Christmas together, these occasions give families opportunities to share traditions, create memories, and welcome new members into the community.", "Зуны дэлгэр наадам, өвлийн Зул сарын баяраар гэр бүлүүд хамтдаа цуглаж, уламжлалаа хуваалцан, дурсамж бүтээж, шинээр ирсэн хүмүүсээ угтан авдаг."),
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
          body: text("Known as bökh, Mongolian wrestling is one of the central traditions of Naadam. Combining strength, balance, and technique, it celebrates athleticism and respect between competitors.", "Үндэсний бөх бол наадмын гол уламжлалын нэг. Бөхчүүд хүч чадал, тэнцвэр, уран мэхээ сорихын зэрэгцээ учраа бөхөө хүндэтгэх ёсыг эрхэмлэдэг."),
          images: aboutMedia.impact.wrestling,
        },
        {
          id: "shagaa",
          title: text("Shagai", "Шагайн наадам"),
          body: text("Played with traditional anklebones, shagai includes a variety of games that develop coordination, patience, and precision. Its simple materials make it an accessible way for families to play together.", "Шагай няслах, шүүрэх зэрэг тоглоом нь тэвчээр, гарын эв дүй, нүдний баримжааг хөгжүүлдэг. Атгахан шагай байхад л гэр бүлээрээ хамт тоглож болно."),
          images: [aboutMedia.impact.archery[2], aboutMedia.impact.archery[1]],
        },
        {
          id: "archery",
          title: text("Traditional Archery", "Сур харваа"),
          body: text("Rooted in Mongolia's nomadic history, traditional archery rewards concentration, control, and accuracy. Introducing participants to the bow offers a hands-on connection to an enduring part of Mongolian heritage.", "Нүүдэлчин ахуйгаас улбаатай сур харваа нь анхаарал төвлөрөл, хөдөлгөөний эв дүй, нарийн хараа шаарддаг. Нум сум харваж үзэхэд энэ өвийг өөрийн биеэр мэдэрнэ."),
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
