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
          body: text("A shared performance gives cultural expression a collective voice. Learning and moving together offers a way to practise traditions, support one another, and pass the joy of participation to the next generation.", "Хамтын тоглолт нь соёлоо хамтдаа илэрхийлэх боломж юм. Хамтдаа суралцаж, хөдөлгөөнөө нэгтгэх нь уламжлалаа дадлагажуулах, бие биеэ дэмжих, оролцооны баяр баясгаланг хойч үедээ өвлүүлэх нэгэн зам болдог."),
          youtubeUrl: "https://www.youtube.com/watch?v=NcmXN1s5kS8",
        },
        {
          id: "stampede-naadam",
          title: text("Stampede and Naadam Together", "Stampede болон Наадам хамтдаа"),
          body: text("Celebration creates a meeting place for cultures. Bringing Mongolian performance into shared community spaces lets people express pride in their roots while inviting neighbours to discover the music, movement, and traditions that connect them.", "Баяр ёслол нь соёл хоорондын уулзалтын орон зай болдог. Монгол урлагийн тоглолтыг хамт олны дунд хүргэх нь уг үндсээрээ бахархахын зэрэгцээ хөршүүдээ биднийг холбодог дуу хөгжим, бүжиг, уламжлалтай танилцахад урьж буй хэрэг юм."),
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
          body: text("Tales, proverbs, blessings, and heroic epics known as tuuli carry Mongolian language and history. Telling family stories in Mongolian keeps that oral tradition close to home.", "Үлгэр, зүйр цэцэн үг, ерөөл, баатарлаг туулиар монгол хэл, түүх уламжлагдан ирсэн. Гэр бүлийнхээ түүхийг монголоор ярих нь аман өвөө үргэлжлүүлэх нэг арга юм."),
        },
        {
          id: "traditional-dress",
          title: text("Deel & Traditional Dress", "Дээл, үндэсний хувцас"),
          body: text("The deel is a Mongolian robe worn with a sash. Its cut, stitching, and ornamentation reflect the skill of its makers. Wearing a deel at gatherings gives children a personal connection to that craft.", "Дээл бол бүс бүслэн өмсдөг Монголын уламжлалт хувцас юм. Эсгүүр, оёдол, гоёл чимэглэлд урчуудын ур чадвар шингэдэг. Баяраар дээлээ өмсөхдөө хүүхдүүд энэ өвийг өөрийн биеэр мэдэрдэг."),
          images: [aboutMedia.impact.stories[1]],
        },
        {
          id: "ger-craftsmanship",
          title: text("The Ger & Traditional Craftsmanship", "Монгол гэр, уламжлалт урлал"),
          body: text("The ger is a portable, round home with a wooden frame and felt coverings. Building one brings generations together to share skills in woodworking, painting, sewing, and felt-making.", "Монгол гэр нь модон араг, эсгий бүрээстэй, нүүлгэн зөөхөд тохиромжтой дугуй сууц юм. Гэр бүтээхдээ үе үеийнхэн модон урлал, хээ будаг, оёдол, эсгий хийх ухаанаа хуваалцдаг."),
          images: [aboutMedia.impact.stories[3]],
        },
        {
          id: "naadam-customs",
          title: text("Naadam & Shared Celebrations", "Наадам, хамтын баяр"),
          body: text("Naadam brings wrestling, archery, and horse racing together with music, food, storytelling, and crafts. Families share the customs and memories behind the celebration.", "Наадмаар бөх барилдаж, сур харваж, хурдан морь уралдахын зэрэгцээ дуу хөгжим, идээ ундаа, аман өв, гар урлалаа хуваалцдаг. Айл гэр бүр баярын ёс заншил, дурсамжаа үр хүүхдэдээ ярьж өгдөг."),
          images: [aboutMedia.impact.stories[0], aboutMedia.impact.stories[2]],
        },
      ],
    },
    {
      id: "practice-tradition",
      title: copy.categoryTitles.traditionalGames,
      description: text("Wrestling, Shagaa, and archery keep traditions active and shared.", "Бөх, шагай, сур харваагаар уламжлалаа хамтдаа амьд байлгана."),
      cover: { images: aboutMedia.impact.wrestling, coverIndex: 2 },
      impact: text("Playing together makes these traditions part of everyday community life. Children and youth can learn from older generations, build patience and confidence, and make friendships that keep them connected to their roots.", "Хамтдаа тоглосноор эдгээр уламжлал хамт олны амьдралын нэг хэсэг болдог. Хүүхэд залуус ахмад үеэсээ суралцаж, тэвчээр, өөртөө итгэх итгэлээ хөгжүүлэн, уг үндэстэй нь холбох нөхөрлөлийг бүтээдэг."),
      exhibits: [
        {
          id: "wrestling",
          title: text("Mongolian Wrestling", "Монгол бөх"),
          body: text("Bökh is one of Naadam’s three traditional sports. Wrestlers use balance, grips, and throws to bring an opponent to the ground. Ceremonial movements and distinctive clothing are part of the tradition.", "Монгол бөх нь Наадмын эрийн гурван наадмын нэг юм. Бөхчүүд тэнцвэр, барьц, мэхээр өрсөлдөгчөө давдаг. Зодог шуудаг, дэвээ шаваа нь энэ уламжлалын салшгүй хэсэг юм."),
          images: aboutMedia.impact.wrestling,
        },
        {
          id: "shagaa",
          title: text("Shagaa — Traditional Ankle Bone Games", "Шагайн наадам"),
          body: text("Players toss, collect, or aim small livestock ankle bones called shagai. In knuckle-bone shooting, players flick pieces at sheep knuckle-bone targets, a test of patience and precision.", "Малын шагайгаар шүүрэх, цуглуулах, онилох зэрэг олон төрлийн наадам тоглодог. Шагайн харваанд хасааг нясалж, өрсөн шагайг оноход тэвчээр, гарын эв дүй хэрэгтэй."),
          images: [aboutMedia.impact.archery[2], aboutMedia.impact.archery[1]],
        },
        {
          id: "archery",
          title: text("Traditional Archery", "Сур харваа"),
          body: text("In sur kharvaa, archers aim at small targets set on the ground. The calls of fellow archers encourage each competitor in this traditional Naadam sport.", "Наадмын эрийн гурван наадмын нэг болох сур харваанд харваачид газарт өрсөн жижиг сурыг онилдог. Бусад харваачид уухайлан нэгнээ дэмждэг."),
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
