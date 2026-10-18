# About Us

Each page owns its entry point, main component, content, and supporting code:

```text
about/
  story/
    StoryPage.tsx
    OurStoryMain.tsx
    animations.ts
    components/StoryRow.tsx
    data/storyContent.ts
    data/storyLayout.ts
    styles/storyOrnaments.css
  team/
    MeetTeamPage.tsx
    MeetTeamMain.tsx
    components/
    data/teamContent.ts
    data/teamMembers.ts
    hooks/
    styles/
    types/teamTypes.ts
    utils/teamDisplayName.ts
  impact/
    OurImpactPage.tsx
    OurImpactMain.tsx
    components/
    data/impactContent.ts
    data/impactCategories.ts
    styles/impactGallery.css
  shared/
    animations.ts
    content.ts
    assets/ornaments/
    media/aboutMedia.ts
```

## Updating content

- Edit headings, descriptions, navigation labels, and accessibility labels in
  each page's `data/*Content.ts`. All three use the shared
  `LocalizedContent<T>` schema: an `en` and `mn` entry with the same typed fields.
  Keep both languages up to date; types check missing fields.
- Edit story paragraphs and image keys in `story/data/storyContent.ts`.
  The first four entries use the established row layouts in `storyLayout.ts`;
  the fifth uses the closing story layout. Preserve this order when changing copy.
- Edit team names, roles, biographies, portrait paths, and display order in
  `team/data/teamMembers.ts`. Keep member IDs stable. The `TeamMember` type
  documents the profile schema; display-name formatting lives in `team/utils/`.
- Edit impact card descriptions, covers, and dialog exhibits in
  `impact/data/impactCategories.ts`. Each category and exhibit needs a stable ID.
  Covers are independent of dialog images. Exhibits support images, YouTube
  links, navigation links, or text alone. Category order also determines the
  two existing chapter groups on the page.

## Media and decoration

`shared/media/aboutMedia.ts` is the registry for story and impact media paths.
Team portrait paths remain with their profiles. Public files keep their existing
URLs and organization: `public/about/`, `public/images/site/team/`, and
`public/images/site/impact/`. Avoid renaming these just to change content.

Bundled decorative SVGs live in `shared/assets/ornaments/`; page styles reference
them directly. Only animations used across pages belong in `shared/animations.ts`.
Story-specific row animation settings stay in `story/animations.ts`.

Routes import page entry points directly from their owning folders. Keep
page-specific components and interaction hooks with their page; extract shared
code only when another page actually needs it.

## Checks

From `client/`, run `npm run typecheck`, `npm run lint`, `npm test`, and
`npm run build`. For appearance or interaction changes, also review all three
routes at desktop and mobile widths in both languages, including team profiles,
impact dialogs, image fallbacks, video playback, keyboard dismissal, focus
restoration, and reduced-motion behavior.
