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
      title: copy.categoryTitles.danceMusic,
      description: text("Dance, music, and performance bring our community together.", "Бүжиг, хөгжим, тоглолт биднийг нэгтгэдэг."),
      cover: { images: aboutMedia.impact.dance, imagePosition: "center 10%" },
      exhibits: [
        {
          id: "community-performance",
          title: text("55-Person Community Performance", "55 хүний хамтын тоглолт"),
          youtubeUrl: "https://www.youtube.com/watch?v=NcmXN1s5kS8",
        },
        {
          id: "stampede-naadam",
          title: text("Stampede and Naadam Together", "Stampede болон Наадам хамтдаа"),
          youtubeUrl: "https://www.youtube.com/watch?v=a-yKYFF08eo",
          images: aboutMedia.impact.stampedeNaadam,
        },
      ],
    },
    {
      id: "stories-heritage",
      title: copy.categoryTitles.storiesHeritage,
      description: text("Dress, language, and shared memory connect generations.", "Хувцас, хэл, хамтын дурсамж үе үеийг холбодог."),
      cover: { images: aboutMedia.impact.stories, coverIndex: 0 },
      exhibits: [
        {
          id: "stories-language",
          title: text("Stories, Language & Shared Memory", "Түүх, хэл, хамтын дурсамж"),
          body: text("Mongolian oral heritage includes tales, proverbs, blessings, and heroic epics known as tuuli. Passed from one generation to the next, these traditions carry language, history, and values. Sharing family stories and speaking Mongolian with younger generations helps keep that connection alive.", "Монголын аман өвд үлгэр, зүйр цэцэн үг, ерөөл, баатарлаг тууль багтдаг. Үеэс үед уламжлагдсан энэ өв нь хэл, түүх, үнэт зүйлсийг тээдэг. Гэр бүлийнхээ түүхийг ярьж, хойч үетэйгээ монголоор харилцах нь тэрхүү холбоог амьд байлгахад тустай."),
        },
        {
          id: "traditional-dress",
          title: text("Deel & Traditional Dress", "Дээл, үндэсний хувцас"),
          body: text("The deel is a traditional Mongolian robe worn with a sash. Clothing, hats, and decorative details offer a way to explore cultural identity and the skills of the people who make them. Wearing traditional dress at gatherings gives children and youth a familiar, personal connection to their heritage.", "Дээл бол бүс бүслэн өмсдөг Монголын уламжлалт хувцас юм. Хувцас, малгай, гоёл чимэглэлээр дамжуулан соёлын онцлог, урчуудын ур чадвартай танилцаж болно. Уулзалт, баяраар үндэсний хувцсаа өмсөх нь хүүхэд залууст өв соёлоо өөрийн амьдралтай холбон мэдрэх боломж өгдөг."),
          images: [aboutMedia.impact.stories[1]],
        },
        {
          id: "ger-craftsmanship",
          title: text("The Ger & Traditional Craftsmanship", "Монгол гэр, уламжлалт урлал"),
          body: text("The Mongolian ger is a portable, round dwelling built with a wooden frame and felt coverings. Its making brings together woodworking, painting, sewing, and felt-making. These skills are traditionally shared through family work and learning from experienced makers, connecting practical knowledge with a sense of home.", "Монгол гэр нь модон араг, эсгий бүрээстэй, нүүлгэн зөөхөд тохиромжтой дугуй сууц юм. Гэр бүтээхэд модон урлал, хээ будаг, оёдол, эсгий хийх ухаан нэгддэг. Эдгээр чадварыг гэр бүлээрээ хамтран ажиллаж, туршлагатай урчуудаас суралцан өвлүүлдэг бөгөөд ахуйн мэдлэгийг гэр орон, нутаг усны мэдрэмжтэй холбодог."),
          images: [aboutMedia.impact.stories[3]],
        },
        {
          id: "naadam-customs",
          title: text("Naadam & Shared Celebrations", "Наадам, хамтын баяр"),
          body: text("Naadam brings wrestling, archery, and horse racing together with music, oral traditions, food, and craftsmanship. Learning the meaning behind a celebration helps younger generations understand more than the activities themselves: it connects them to the people, memories, and traditions that give it life.", "Наадам нь бөх, сур харваа, хурдан морины уралдааныг дуу хөгжим, аман өв, идээ ундаа, гар урлалтай нэгтгэдэг. Баярын утга учрыг танин мэдэх нь залуу үед зөвхөн үйл ажиллагааг нь бус, түүнийг амьдруулдаг хүмүүс, дурсамж, уламжлалтай холбогдоход тусалдаг."),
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
          body: text("Bökh, or Mongolian wrestling, is one of Naadam’s three traditional sports. Wrestlers use balance, grips, and throws to bring an opponent to the ground. The contest is also a cultural occasion, with distinctive clothing, ceremonial movements, and respect for fellow competitors.", "Монгол бөх нь Наадмын эрийн гурван наадмын нэг юм. Бөхчүүд тэнцвэр, барьц, мэхээр өрсөлдөгчөө давдаг. Зодог шуудаг, дэвээ шаваа, өрсөлдөгчөө хүндэтгэх ёс нь барилдааныг спорт төдийгүй соёлын үйл явдал болгодог."),
          images: aboutMedia.impact.wrestling,
        },
        {
          id: "shagaa",
          title: text("Shagaa — Traditional Ankle Bone Games", "Шагайн наадам"),
          body: text("Shagai are small livestock ankle bones used in Mongolian games. Shagai games include tossing, collecting, and aiming games. In the distinct tradition of knuckle-bone shooting, players flick small shooting pieces toward sheep knuckle-bone targets. Playing calls for a steady hand, concentration, and taking turns with others.", "Шагай нь малын шагайн яс бөгөөд монголчууд олон төрлийн наадамд ашигладаг. Шагайгаар шүүрэх, цуглуулах, онилох зэрэг тоглоом тоглодог. Шагайн харваанд хасааг нясалж, өрсөн шагайг онохыг зорьдог. Эдгээр наадамд гарын эв дүй, анхаарал төвлөрөл, ээлжээ хүлээх чадвар хэрэгтэй."),
          images: [aboutMedia.impact.archery[2], aboutMedia.impact.archery[1]],
        },
        {
          id: "archery",
          title: text("Archery", "Сур харваа"),
          body: text("Sur kharvaa, Mongolian archery, is another of Naadam’s three traditional sports. Archers use a bow and arrows to aim at small targets arranged on the ground. The practice brings together careful technique, concentration, and the shared encouragement of fellow archers.", "Сур харваа нь Наадмын эрийн гурван наадмын нэг юм. Харваачид нум сумаар газарт өрсөн жижиг сур, хасааг онохыг зорьдог. Энэ наадамд зөв техник, анхаарал төвлөрөл, бусад харваачдын уухай, дэмжлэг нэгддэг."),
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
