# Visual assets

## Site-wide illustration system

Two additional original images were created with the built-in image-generation tool and compressed to WebP with their transparency preserved:

- `public/images/clay-workspace.webp`: 800 × 533, 74,502 bytes; used for software, pricing and planning illustrations.
- `public/images/community-companions.webp`: 720 × 658, 108,344 bytes; used for people-focused page headers and closing sections.

The reusable `PageArt` component treats these as decorative illustrations with empty alt text. They are fictional brand artwork, not product screenshots, customers or testimonials. Shared surfaces and responsive rules live in `app/site-theme.css`.

### Workspace prompt

Use case: stylized-concept. Asset type: transparent cutout illustration for a polished senior-living software website. A delightful small handcrafted clay-and-felt still life: an open deep teal laptop with a cream screen showing just three large simple rounded pastel dashboard blocks and a coral checkmark (no lettering); a pale ceramic coffee cup on an ochre saucer; a little terracotta planter with three sage green leaves; and a cream notebook with a coral pencil. Sophisticated rounded forms, subtle paper grain and felt texture, matte ceramic surfaces, soft realistic contact shadows. Restrained colors ivory #FBF8F3, navy #1F3A5F, teal #14686A, sage, coral #DE806C and warm ochre. Three-quarter view, compact balanced landscape 3:2 composition, laptop hero object with accessories surrounding, generous transparent margin on all sides. Warm approachable hospitality brand aesthetic, art-directed editorial quality, friendly and tactile, not shiny plastic. Actual transparent background, no room or background plane, no text, words, letters, logos, numbers, watermark or border.

### Companion characters prompt

Use case: stylized-concept. Asset type: transparent character cutout for premium senior-living software website. Two smiling older adult friends sitting close together on a simple curved ochre bench, looking at a small teal tablet held between them. A dignified cheerful older Black woman with short silver curls and coral knitted cardigan, cream trousers and coral flats; a cheerful older white man with silver hair and subtle round glasses, teal knitted sweater, cream trousers and brown shoes. Genuine friendly connection, gentle facial age details, clearly older adults, expressive sophisticated rounded cartoon proportions. Full bodies visible with shoes and bench, compact complete composition, generous transparent margin. High-end tactile 3D handcrafted clay and felt illustration, warm hospitality aesthetic, soft paper grain, fine knitted texture, matte surfaces, soft contact shadows. Colors cream #FBF8F3, deep teal #14686A, coral #DE806C, ochre, navy. Warm soft daylight. Actual transparent background without scene or room, no environment or ground plane, no text, lettering, logos, medical symbols, watermark, UI overlays or border. Avoid exaggerated caricature and glossy plastic.

## People and texture refresh

The current hero is `public/images/community-friends.webp` (1200 × 800, 156,854 bytes). It was created with the built-in image-generation tool, then resized and compressed to WebP. These are fictional illustrated characters, not customers or residents of a real community. The original architecture-only illustration remains available as an alternate asset.

The subtle repeating paper grain in `public/images/paper-grain.svg` is a local procedural SVG texture. It adds no external request or animation. Coral details, rounded panels and soft shadows complement the existing navy, teal and yellow palette.

### Character illustration prompt

Use case: stylized-concept. Asset type: original premium senior-living software website hero illustration, wide landscape 3:2. Create three happy older adult friends spending time together in a charming miniature garden courtyard. Center foreground: a smiling older Black woman with short silver curls and coral cardigan seated on an ochre bench, an older white man with silver hair and subtle glasses in a muted teal sweater seated beside her holding a simple coffee cup, and a smiling older East Asian woman with a silver bob, mustard cardigan and navy trousers standing beside the bench, greeting them. Clearly older adults with gentle facial age details, dignified relaxed natural expressions, distinctive personalities, sophisticated rounded cartoon proportions. Full bodies visible. Behind them a small pale cream senior-living building with teal roof, terracotta pots and simple sage trees. Style: high-end tactile 3D clay / hand-crafted paper illustration, welcoming hospitality brand aesthetic, soft rounded forms, subtle felt and ceramic surface texture, delicate paper grain. Warm ivory seamless background #FBF8F3, coral #DE806C, deep teal #14686A, sage, muted ochre, navy accents. Soft daylight, beautiful soft contact shadows. Cohesive compact scene with people large and clearly readable as the focal point, modest architecture behind, generous cream breathing room around every edge and bottom 15 percent. Clean editorial composition, no clutter, no logos, no lettering, no words, no watermark, no interface panels, no medical equipment, no exaggerated caricature, no shiny plastic.

The community illustration was created with the built-in image-generation tool. It is an illustration, not a client property or a stock photograph.

- Site image: `public/images/community.webp` (1200 × 800, about 140 KB; optimized from the generated original).
- Editable vector wordmark: `public/wordmark.svg`.
- The header and footer render the wordmark as accessible text with a matching gold underline.

## Image prompt

Use case: stylized-concept. Asset type: premium software company website hero illustration. Create an elegant editorial 3D miniature of a welcoming small Florida senior living community: two connected low-rise warm ivory buildings with broad teal standing-seam roofs, tall generous windows, a sheltered entry, a curved accessible walkway, subtropical trees and lush but restrained landscaping, a small courtyard with two ochre chairs. No people. Sophisticated tactile architectural model, soft matte ceramic and paper materials, finely detailed but uncluttered. Isometric three-quarter aerial viewpoint. Warm gentle afternoon sunlight from upper left, soft long shadows, warm ivory seamless background (#FBF8F3). Restrained palette deep navy #1F3A5F, dark teal #14686A, sage, warm yellow accents #FFD45C. Composition: landscape 3:2, complete freestanding model centered in upper two thirds with generous cream negative space around it and lower quarter left open for a separate HTML interface overlay. High-end friendly B2B brand visual, not cartoon, not a real property photo. No words, letters, signage, logos, crosses, plus icons, medical symbols, charts, interface elements, watermark or border.

## Interaction design

The three product examples are illustrative. Visitors choose the example; there is no automatic rotation. The short entrance transitions and hover effects respect reduced-motion preferences. Desktop has a sticky header booking button. Mobile has a fixed bottom booking button with reserved footer space.

