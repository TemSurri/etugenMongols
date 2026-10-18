import { aboutMedia } from "../../shared/media/aboutMedia";
import { impactContent, type Lang } from "./impactContent";

export type ImpactSection = {
  id: string;
  title: string;
  body: string;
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
};

/**
 * Edit modal content here. Each exhibits entry becomes one media + description row.
 * Add/reorder/remove entries freely; give each entry a unique, stable id.
 * images accepts local paths or full image URLs (or a group from ../../shared/media/aboutMedia.ts).
 * images, youtubeUrl, and href are optional. Omit images for video-only rows;
 * omit both images and youtubeUrl for a full-width text row.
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
          id: "dance-music-performance",
          title: text("Dance, Music, and Performance", "Бүжиг, хөгжим болон тоглолт"),
          body: text("Dance, music, food, and performance turn gatherings into cultural spaces people can feel and remember.", "Бүжиг, хөгжим, хоол болон тоглолт нь уулзалтыг хүмүүсийн мэдэрч, санаж үлдэх соёлын орон зай болгодог."),
          images: aboutMedia.impact.dance,
        },
        {
          id: "community-performance",
          title: text("55-Person Community Performance", "55 хүний хамтын тоглолт"),
          body: text("Presented during Naadam 2022, this performance brought together 55 children, parents, performers, and volunteers through music, storytelling, and shared preparation.", "Наадам 2022 арга хэмжээний үеэр толилуулсан энэхүү тоглолтод 55 хүүхэд, эцэг эх, уран бүтээлч, сайн дурынхан хөгжим, түүх болон хамтын бэлтгэлээр нэгдсэн."),
          youtubeUrl: "https://www.youtube.com/watch?v=NcmXN1s5kS8",
        },
        {
          id: "stampede-naadam",
          title: text("Stampede and Naadam Together", "Stampede болон Наадам хамтдаа"),
          body: text("A shared celebration connecting Calgary’s Stampede Breakfast spirit with Mongolian Naadam through performance and community.", "Calgary Stampede Breakfast-ийн уур амьсгалыг Монгол Наадамтай тоглолт, хамтын баяраар холбосон нь."),
          youtubeUrl: "https://www.youtube.com/watch?v=a-yKYFF08eo",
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
          id: "stories-memory",
          title: text("Stories and Shared Heritage", "Түүх, хэл, хамтын дурсамж"),
          body: text("Dress, language, and shared memory help connect generations and keep cultural knowledge alive.", "Түүх, хэл, хамтын дурсамж нь үе үеийг холбож, соёлын мэдлэгийг амьд байлгахад тусалдаг."),
          images: aboutMedia.impact.stories,
        },
      ],
    },
    {
      id: "practice-tradition",
      title: copy.categoryTitles.traditionalGames,
      description: text("Wrestling, Shagaa, and archery keep traditions active and shared.", "Бөх, шагай, сур харваагаар уламжлалаа хамтдаа амьд байлгана."),
      cover: { images: aboutMedia.impact.wrestling, coverIndex: 2 },
      exhibits: [
        {
          id: "wrestling",
          title: text("Mongolian Wrestling", "Монгол бөх"),
          body: text("Wrestling brings energy into our gatherings and connects participants and spectators to a familiar Mongolian tradition.", "Бөх нь цугларалтад эрч хүч нэмж, оролцогчид, үзэгчдийг Монгол уламжлалтай холбодог."),
          images: aboutMedia.impact.wrestling,
        },
        {
          id: "shagaa",
          title: text("Shagaa — Traditional Ankle Bone Games", "Шагайн наадам"),
          body: text("Shagaa brings generations together around traditional ankle bone games. Children can learn by watching, taking turns, and playing alongside others.", "Шагайн наадам үе үеийг нэгтгэдэг. Хүүхдүүд бусдыг ажиглаж, ээлжлэн тоглож, хамтдаа суралцдаг."),
          images: [aboutMedia.impact.archery[2], aboutMedia.impact.archery[1]],
        },
        {
          id: "archery",
          title: text("Archery", "Сур харваа"),
          body: text("Archery connects movement, focus, and cultural tradition, giving families another way to experience Mongolian heritage together.", "Сур харваа нь хөдөлгөөн, төвлөрөл, уламжлалыг холбож, гэр бүлүүдэд Монгол өв соёлоо хамтдаа мэдрэх боломж олгодог."),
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
          body: text("Programs and gatherings help young people experience Mongolian culture as something active and shared.", "Хөтөлбөрүүд болон цугларалтууд нь залууст Монгол соёлыг идэвхтэй, хамтын зүйл болгон мэдрэхэд тусалдаг."),
          images: aboutMedia.impact.youthCulture,
        },
      ],
    },
  ];
}
