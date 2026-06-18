export interface SecurityFeature {
  title: string
  text: string
}

export interface Note {
  id: string
  denomination: number
  figure: string
  figureRole: string
  frontDescription: string
  backDescription: string
  landmark: string
  portrait: string   // filename in /public/portraits — figure shown beside the obverse description
  place: string      // filename in /public/places — landmark shown beside the reverse description
  year: number
  size: string
  material: string
  securityIntro: string
  security: SecurityFeature[]
  color: string
  accent: string
}

export const notes: Note[] = [
  {
    id: '5',
    denomination: 5,
    figure: 'Bohdan Khmelnytsky',
    figureRole: 'Hetman of Ukraine · 1648–1657',
    frontDescription:
      'Bohdan Khmelnytsky (1595–1657) was a great hetman of Ukraine, a public figure and a military leader who established the Ukrainian State by uniting the left-bank and right-bank territories of Ukraine.',
    backDescription:
      'Illyinska (St. Elias) Church in Subotiv village was built in 1653 as a Khmelnytsky family burial-vault. B. Khmelnytsky and his son Tymish are buried there.',
    landmark: 'Church of Transfiguration, Subotiv',
    portrait: 'Bohdan-Khmelnytsky.jpg',
    place: 'Subotiv.jpg',
    year: 2005,
    size: '122 × 62 mm',
    material: 'Cotton paper',
    securityIntro:
      'The banknote is printed on tinted paper of blue color, which is the dominating color of the design of the banknote.',
    security: [
      { title: '1. Watermark', text: 'A multi-tone portrait, formed by the internal structure of the paper, has a fixed position on the banknote and becomes visible when it is held up to the light. It repeats the portrait printed on the face of the note.' },
      { title: '1a. Light Watermark Element', text: 'An imprint of the numerical indication of the denomination is visible when looking at the banknote against the light.' },
      { title: '2. Coded Security Thread', text: 'A polymer coded thread fully embedded into the paper, with the following transparent direct and inversed images: “5 ГРН”, a trident and the underlined denomination “5”.' },
      { title: '3. Latent (Hidden) Image', text: 'A numerical indication of the denomination becomes visible when the banknote is tilted at a sharp angle to the light.' },
      { title: '4. Relief Images', text: 'Graphic elements on the face of the banknote are printed so the ink is raised above the paper surface and can be felt by touch: a) the sign for the blind; b) the portrait; c) inscriptions; d) IZARD; e) numerical indication of the denomination.' },
      { title: '5. See-Through Element', text: 'Printed elements on the face and on the back of the banknote complement each other and form the letter “Y” when the note is held up to the light.' },
      { title: '6. “Orloff” Printing', text: 'A special type of printing which forms a pattern with inks of different colors, ensuring an abrupt change from one color into another without intermittence and displacement of graphic elements of the pattern (lines, planes).' },
      { title: '7. Microtext', text: 'Repeated inscriptions which can be read with a magnifying glass.' },
      { title: '8. Rainbow Printing', text: 'A special type of printing ensuring a smooth change from one color into another without intermittence and displacement of graphic elements of the pattern.' },
      { title: '9. Serial Number', text: 'The serial number is printed in letterpress with black inks having magnetic properties.' },
      { title: '10. Serial Number', text: 'The serial number printed with red inks glowing under UV light in a yellow-red color.' },
      { title: '11. Antiscanning Grid', text: 'Thin lines placed at different angles which form a moiré pattern when copied or scanned.' },
      { title: '12. Security Fibers', text: 'Fibers chaotically embedded into the paper, invisible in daylight, glowing in red and green under UV light.' },
      { title: '13. Security Thread', text: 'The 15 mm parts of the thread glow in green-yellow and blue (except at the edges of the note).' },
    ],
    color: '#1A4A5C',
    accent: '#4A9EB8',
  },
  {
    id: '10',
    denomination: 10,
    figure: 'Ivan Mazepa',
    figureRole: 'Hetman of Ukraine · 1687–1709',
    frontDescription:
      `To the right of the centre of the banknote's front side there is a portrait of Ivan Mazepa. Beneath the portrait, on the right, is the inscription “ІВАН МАЗЕПА” (Ivan Mazepa). These design elements are printed in dark-grey ink.

To the left of the portrait, in the upper part of the banknote, there is a decorative element with the Small State Coat of Arms of Ukraine, executed in two colours: crimson and olive.

In the upper part of the watermark area, parallel to the long side of the banknote, the inscription “НАЦІОНАЛЬНИЙ БАНК УКРАЇНИ” (National Bank of Ukraine) is printed, divided into crimson and greenish-yellow zones. Below it are the signature of the Governor of the National Bank of Ukraine and the inscription “ГОЛОВА” (Governor), printed in greenish-yellow ink.

Near the left edge of the banknote there is an element for the visually impaired in the form of two horizontal greenish-yellow strokes.

In the lower part of the watermark area, within a rosette divided into crimson and greenish-yellow zones, the numerical denomination “10” is printed. To the right of it is part of the see-through element — an image of a hryvnia coin from the times of Kyivan Rus.

Along the right edge of the short side of the banknote there is a strip of ornament in which the numerical denomination is printed twice. To the right of the strip, the inscription “ДЕСЯТЬ ГРИВЕНЬ” (Ten Hryvnias) is placed vertically. The strip and inscription are executed in two colours: crimson and greenish-yellow.

The background of the central part of the banknote is formed by an image of Ivan Mazepa's coat of arms together with a grid of the numerals “10”.

The design of the front side is complemented by ornaments and protective anti-scanner grids.`,
    backDescription:
      `The central element of the reverse design is an image of the Dormition Cathedral of the Kyiv-Pechersk Lavra in dark-grey. To the right of the cathedral is an artistic composition including attributes of the life and work of Ivan Mazepa. The colour of the composition shifts from dark-grey to burgundy.

Near the left edge of the banknote the inscription “ДЕСЯТЬ ГРИВЕНЬ” (Ten Hryvnias) is placed vertically.

Along three sides of the banknote there are geometric ornaments executed in pinkish-brown, dark-pink, violet, pink, light-brown and grey-blue colours.

In the upper part of the vertical ornament is the logo of the National Bank of Ukraine, beneath which is the inscription “НАЦІОНАЛЬНИЙ БАНК УКРАЇНИ” (National Bank of Ukraine); in the central part is the numerical denomination “10”. All these design elements are printed in burgundy ink.

In the centre of the lower ornament the numerical denomination “10” is rendered in a thin line (negative).

In the lower part of the banknote on the right is part of the see-through element — an image of a hryvnia coin from the times of Kyivan Rus, to the left of which is the year of approval of the banknote design, “2004”.

In the lower right corner is the numerical denomination “10” in burgundy.

The serial number is printed horizontally twice: in the lower left corner in red ink and in the upper right corner in black ink. Each number consists of a two-letter series and a seven-digit number.

The design of the reverse side is complemented by protective anti-scanner grids.`,
    landmark: 'Kyiv-Pechersk Lavra, Kyiv',
    portrait: 'Iwan-Mazepa.jpg',
    place: 'Lavra.jpg',
    year: 2004,
    size: '122 × 62 mm',
    material: 'Cotton paper',
    securityIntro:
      'The banknote is printed on special tinted paper with a red tint, corresponding to the dominant colour of the images on the banknote. The paper contains a multi-tone local watermark, a light watermark element, a security thread and security fibres invisible in daylight.',
    security: [
      { title: '1. Watermark', text: 'An image of the portrait of Ivan Mazepa repeating the portrait printed on the front of the banknote. It is located locally at the left edge of the front side and is visible when the banknote is held up to the light.' },
      { title: '2. Light Watermark Element', text: 'An image of the numerical denomination, located in the lower right part of the portrait of Ivan Mazepa.' },
      { title: '3. Security Thread', text: 'A polymer strip fully embedded in the paper, visible to the left of the centre when the front of the banknote is held up to the light. Under a magnifying glass the thread shows transparent direct and inverse images: “10 ГРН”, the trident element of the Small State Coat of Arms of Ukraine and the underlined numerical denomination “10”.' },
      { title: '4. See-Through Element (Combined Image)', text: 'An image whose elements coincide and complement one another when the banknote is held up to the light (a hryvnia coin from the times of Kyivan Rus), placed at the edge of the watermark area in the lower part of the front and back. When the front is held up to the light, the letter “У” appears in the image.' },
      { title: '5. Relief Elements', text: 'Elements printed with ink raised above the paper surface whose roughness can be felt by touch (portrait, inscriptions, numerical denominations, microtext). Present only on the front of the banknote. Raised relief is found on separate areas of the hand-engraved portrait, the inscription “НАЦІОНАЛЬНИЙ БАНК УКРАЇНИ” in the upper watermark area, the element for the visually impaired, the rosette with the denomination in the lower watermark area, and the inscription “ДЕСЯТЬ ГРИВЕНЬ” along the right edge.' },
      { title: '6. Element for the Visually Impaired', text: 'A relief denomination mark in the form of two horizontal strokes, located near the left edge of the front of the banknote.' },
      { title: '7. Latent (Hidden) Image', text: 'A relief image of the numerical denomination “10”, hidden in the decorative element with the Small State Coat of Arms of Ukraine in the upper left of the front. The numeral “10” becomes visible when the banknote is viewed at a sharp angle to the light source.' },
      { title: '8. Microtext', text: 'Repeated inscriptions readable with a magnifying glass. On the front: “НБУ” in offset microprint (positive) framing the watermark area on the right; “УКРАЇНА” in offset microprint (negative), repeated four times along the contour of the see-through element; an intaglio ornament strip with positive and negative microprint “10” (figures of variable thickness) along the right edge, bordered on the left by a band of microtext “ДЕСЯТЬ ГРИВЕНЬ” (positive). On the back: two bands in microprint “УКРАЇНА” (positive) framing the ornament strip along the left side; the Dormition Cathedral rendered in microprint “10”; the numerical denomination in the lower right corner filled with microprint “10”.' },
      { title: '9. Orloff Printing', text: 'Special printing that ensures the precise coincidence of inks at the boundary of two different colours without breaks or displacement of design elements. On the front: the portrait, the inscription “НАЦІОНАЛЬНИЙ БАНК УКРАЇНИ”, the decorative element with the Small State Coat of Arms, the rosette with the denomination in the lower watermark area, and the ornament strip along the right edge. On the back: anti-scanner grids, ornaments and the underprint beneath the images.' },
      { title: '10. Rainbow Printing', text: 'Special printing ensuring a gradual transition of one colour into another without breaks or displacement (on the front — transitions in the ornaments along the upper and lower edges and in the anti-scanner grid framing the watermark area; on the back — transitions in the horizontal ornaments and in the underprint beneath the Dormition Cathedral).' },
      { title: '11. Anti-Scanner Grid', text: 'Thin lines placed at different angles which can form a moiré pattern on copies when the banknote is copied or scanned (protective grids on both sides). In addition to the visual security features, the banknote has elements detectable under ultraviolet and infrared light and with magnetic properties.' },
    ],
    color: '#7A2A3A',
    accent: '#C05A70',
  },
  {
    id: '20',
    denomination: 20,
    figure: 'Ivan Franko',
    figureRole: 'Poet & Writer · 1856–1916',
    frontDescription:
      `On the front of the banknote there is a portrait of Ivan Franko.

Ivan Franko (1856–1916) was a prominent Ukrainian writer, critic, translator, opinion journalist, sociologist, ethnographer, historian and philosopher whose activities were guided by the idea of promoting the interests of Ukrainians and universal human values. A unique phenomenon, his works represent an entire spiritual epoch in Ukrainian history and a significant contribution to world literature.`,
    backDescription:
      `On the back of the banknote there is an image of the Lviv Opera House.

The Lviv Opera House was built in 1900 to a design by the architect Zygmunt Gorgolewski.`,
    landmark: 'Lviv Opera House, Lviv',
    portrait: 'Iwan-Franko.jpg',
    place: 'Lviv-Theatre.jpg',
    year: 2018,
    size: '130 × 69 mm',
    material: 'Cotton paper',
    securityIntro:
      'The banknote is printed on tinted paper of greenish color, which is the dominant color of the images on the banknote. The size of the banknote is 69 × 130 mm. The paper contains a local multi-tone watermark, a light watermark element, a security thread and security fibers.',
    security: [
      { title: '1. Watermarks', text: 'Visible when the banknote is held up to the light: the multi-tone watermark is a repeated portrait of Ivan Franko formed by the paper’s internal texture in different tones; the light watermark element represents the denomination figures, placed vertically in the lower right part of the multi-tone watermark.' },
      { title: '2. Optically Variable Element', text: 'A stylized image of a flower to the right of the portrait of Ivan Franko. When the banknote is tilted, the color of the flower changes from purple to olive green.' },
      { title: '3. Security Thread', text: 'An embedded polymer strip with the images of “20 ГРН”, the trident and the denomination figures “20” in two lines, which are visible (normal and reverse images) through a magnifying glass.' },
      { title: '4. Relief Images', text: 'Graphic images on the front of the banknote which, as a result of raised printing, feel rough to the touch: a sign for the partially sighted, a fragment of the portrait, inscriptions and images.' },
      { title: '5. Latent Image', text: 'When the banknote is held at a sharp angle to the light at eye level, the denomination numerals become visible — dark against a light background if looked at from the long side, or light against a dark background if looked at from the short side.' },
      { title: '6. See-Through Element', text: 'A composite image of the denomination numerals that forms the full image when the banknote is held up to the light.' },
      { title: '7. Orloff Printing', text: 'A special printing technique that provides for an abrupt transition of one color into another without breaks in, and displacements of, the image elements.' },
      { title: '8. Rainbow Printing', text: 'A special printing technique that allows a gradual transition from one color to another without breaks in, and displacements of, the image elements.' },
      { title: '9. Microtext', text: 'Repeated inscriptions that can only be read with a magnifying glass.' },
      { title: '10. Serial Numbers', text: 'Printed in letterpress printing: horizontally in red ink, and vertically (with a change in the height of the figures) in black ink.' },
      { title: '11. Copy-Evident Pattern', text: 'Thin lines of different geometric shapes that form a moiré pattern when copied or scanned.' },
    ],
    color: '#2A4A1A',
    accent: '#5A9A40',
  },
  {
    id: '50',
    denomination: 50,
    figure: 'Mykhailo Hrushevsky',
    figureRole: 'Historian & President · 1866–1934',
    frontDescription:
      `The front of the note features a portrait of Mykhailo Hrushevsky.

Mykhailo Hrushevsky was the founder and president of the Ukrainian People’s Republic, the chair of the Central Council, a renowned historian, scientist, writer, civic and political activist, and a public figure.`,
    backDescription:
      `The back of the note depicts the Central Council building.

The Central Council building was constructed in 1912 to a design by the famous Kyiv architect Pavlo Alioshyn. In this building, the Central Council, the first national government of Ukraine, adopted its landmark universals.`,
    landmark: 'Ukrainian Central Rada, Kyiv',
    portrait: 'Hrushevskyi-Mykhailo.jpg',
    place: 'Tsentralna-rada.JPG',
    year: 2019,
    size: '133 × 66 mm',
    material: 'Cotton paper',
    securityIntro:
      'The banknote is printed on special tinted magenta paper, which is the dominant color of the banknote images. The banknote incorporates a multi-tone local watermark, a light watermark element, security threads and security fibers.',
    security: [
      { title: '1. Watermarks', text: 'Become visible when the banknote is held up to the light: the multi-tone watermark is a repeated portrait of Mykhailo Hrushevsky formed by paper fibers in different shades; the light watermark element is the numerical indication of the denomination, vertical, in the right bottom part of the multi-tone watermark.' },
      { title: '2. Security Thread', text: 'A polymer stripe, fully embedded into the paper, on which the words “50 ГРН”, a trident, and the underlined numeral “50” can be seen as direct and inverse images under a magnifying glass.' },
      { title: '3. Optically Variable Feature', text: 'A stylized image of a flag depicted to the right of Mykhailo Hrushevsky’s portrait. When the banknote is tilted, the image gradually changes color from raspberry-purple to olive-green.' },
      { title: '4. Relief Elements', text: 'Elements that are rough to the touch, present only on the front of the note (the portrait, inscriptions, numerical indications of the denomination, and microlettering).' },
      { title: '5. Tactile Feature for the Partially Sighted', text: 'A dark-turquoise circle placed in the bottom left corner on the front of the note to help people identify the value of the note.' },
      { title: '6. Latent Image', text: 'The numeral “50” hidden in a bicolor ornament located in the center of the right edge on the front of the note. When held at a sharp angle to the light at eye level, the numerals become visible: dark against a light background from the long side, light against a dark background from the short side.' },
      { title: '7. See-Through Register', text: 'When the note is held up to the light, irregular shapes printed on the back and front combine to form the denomination “50”. These elements are in the top left corner on the front and the top right corner on the back.' },
      { title: '8. Microlettering', text: 'Repeated inscriptions that can only be read under a magnifying glass.' },
      { title: '9. Orlov Printing', text: 'A special type of printing that ensures an abrupt change of one color into another, without breaking and shifting.' },
      { title: '10. Rainbow Printing', text: 'A special type of printing that ensures a smooth transition among the main colors of an image, avoiding breaks and displacements.' },
      { title: '11. Serial Numbers', text: 'Printed in relief printing: horizontally in red ink, and vertically (with the numbers having a variable height) in black ink.' },
      { title: '12. Anti-Scan / Anti-Copy Pattern', text: 'Made of fine, multi-shaped lines that impede reproduction by copying or scanning equipment, which will produce a moiré pattern.' },
    ],
    color: '#3A2A6A',
    accent: '#7A6AB8',
  },
  {
    id: '100',
    denomination: 100,
    figure: 'Taras Shevchenko',
    figureRole: 'Poet & National Symbol · 1814–1861',
    frontDescription:
      `On the banknote's front side there is a self-portrait of Taras Shevchenko, painted in 1840–1841.

Taras Shevchenko (1814–1861) was an outstanding Ukrainian poet, artist and thinker, the founder of modern Ukrainian literature. His collection of poetry “Kobzar” has been translated into many languages.`,
    backDescription:
      `On the banknote's back side there is an image of the Taras Shevchenko National University of Kyiv.

On 15 July 1834, the university inauguration took place. Taras Shevchenko worked as a teacher of drawing at the University school of painters, while also holding a post in the Archaeographic Commission of the University (an ad hoc commission for the study and publishing of historical documents). In March 1939, on the 125th anniversary of Shevchenko's birth, the University was named after him.`,
    landmark: 'Kyiv National University, Kyiv',
    portrait: 'Taras-Schevchenko.jpg',
    place: 'KNU.jpg',
    year: 2014,
    size: '133 × 66 mm',
    material: 'Cotton paper',
    securityIntro:
      'The banknote is printed on special tinted paper of light-olive color, which is the dominant color of the images on the banknote. The paper contains a local multi-tone watermark, a light watermark element, security threads and security fibers.',
    security: [
      { title: '1. Watermarks', text: 'Visible when the banknote is held up to the light: a multi-tone watermark is a repeated portrait of Taras Shevchenko formed by the paper’s internal texture in different tones; the light watermark element represents denomination figures, placed vertically in the lower right part of the multi-tone watermark.' },
      { title: '2. SPARK Element', text: 'The optically-variable image of a painter’s palette with a kinematic effect. When the banknote is tilted, some areas of the image gradually change color from golden to green.' },
      { title: '3. Security Thread', text: 'A polymer strip fully embedded in the paper, with the images of “100 ГРН”, the trident and underlined numerals “100” indicating the denomination, visible (normal and reverse images) through a magnifying glass.' },
      { title: '4. Window Security Thread', text: 'A brown thread partially embedded in the paper with a pronounced kinematic effect, bearing images of the denomination figures and the hryvnia currency symbol. When the banknote is tilted, the background image moves in the opposite direction.' },
      { title: '5. Latent Image', text: 'When held at a sharp angle to the light at eye level, the denomination numerals become visible — dark against a light background from the long side, or light against a dark background from the short side.' },
      { title: '6. Relief Images', text: 'Graphic images on the banknote front which, as a result of raised printing, feel rough to the touch: the sign for the partially sighted, a fragment of the portrait, inscriptions and images.' },
      { title: '7. See-Through Element', text: 'The image of the denomination numerals that supplement each other and form the full image when the banknote is held up to the light.' },
      { title: '8. Orloff Printing', text: 'Special printing ensuring the abrupt transition of one color into another without ruptures and displacements of the image elements.' },
      { title: '9. Rainbow Printing', text: 'Special printing ensuring the gradual transition of one color into another without ruptures and displacements of the image elements.' },
      { title: '10. Microtext', text: 'Repeated inscriptions that can be read only with a magnifying glass.' },
      { title: '11. Serial Numbers', text: 'Printed in letterpress printing: horizontally in red ink and vertically (with the changing height of the figures) in black ink.' },
      { title: '12. Copy-Evident Pattern', text: 'Thin lines of different geometric shapes that form a moiré pattern when copied or scanned.' },
    ],
    color: '#5A3A1A',
    accent: '#C07840',
  },
  {
    id: '200',
    denomination: 200,
    figure: 'Lesya Ukrainka',
    figureRole: 'Poet & Playwright · 1871–1913',
    frontDescription:
      `On the front of the banknote, to the left of the centre, there is a portrait of Lesia Ukrainka in violet-pink. Near the portrait on the right there is the legend “ЛЕСЯ УКРАЇНКА” (Lesia Ukrainka) and her years of life in violet-pink. To the right of the portrait, along the upper side of the note, there is a design of the Small National Emblem of Ukraine and the legend “УКРАЇНА” in violet ink. At the top of the watermark area, along the upper side, there is the legend “НАЦІОНАЛЬНИЙ БАНК УКРАЇНИ” (National Bank of Ukraine) in red and violet inks, under which there is the signature of the NBU Governor and the legend “ГОЛОВА” in violet ink.

In the middle of the right side of the note there is a symbol for the partially-sighted in the form of two vertical lines in violet ink.

In the right-hand bottom corner there is a numerical indication of the denomination “200” printed in ink that switches from purple (crimson-violet) to olive-green when viewed at different angles.

A part of the see-through element, the numerical indication “200”, is printed in a blank space in the shape of a parallelogram that adjoins the watermark area at the top on the left.

Along the left short side of the note there is the legend “ДВІСТІ ГРИВЕНЬ” (200 hryvnias) and the numerical denomination “200”: the word “ДВІСТІ” in violet ink, the word “ГРИВЕНЬ” in negative font against a red background, and the numerical denomination “200” in violet ink filled with negative wavy lines.

In the background of the note’s centre there is a composition consisting of a line drawing of the Literary and Memorial Homestead Museum of Lesia Ukrainka in the Kolodiazhne village, done in negative strokes, and a tone drawing of a Ukrainian wreath with coloured ribbons.

There are guilloché and antiscanning grids on the front of the note.`,
    backDescription:
      `In the background there is an artistic composition of an architectural structure — a tower (on the right) — and a flying stork (in the centre). The colour of the composition switches from vinous to deep-blue (from left to right). The legend “В'ЇЗНА ВЕЖА ЛУЦЬКОГО ЗАМКУ” (The Gate Tower of the Lutsk Castle) is deep-blue, printed in calligraphic font, and forms an arch on the right of the structure.

Beneath the design of a stork there is the legend “КИЇВ 2007” (Kyiv 2007) in vinous ink.

Along the left side of the note there is a vertical legend “УКРАЇНА” (Ukraine) in vinous ink; along the right side there is the legend “ГРИВЕНЬ” in contour font, on the edges of which there are numerical indications of the denomination “200” in deep-blue ink.

At the top of the note, on the right of the centre, there is the legend “ДВІСТІ ГРИВЕНЬ” (200 hryvnias) set in italics, the colour of which switches from vinous to deep-grey.

A part of the see-through element, the numerical denomination “200”, is printed in a blank space in the shape of a parallelogram that adjoins the watermark area at the top on the right.

At the bottom of the watermark area there is a numerical denomination “200” in vinous ink. At the bottom of the note, on the right of the centre, there is a numerical denomination “200” printed in a thin line (negative).

The serial number is printed horizontally twice: in the top left-hand corner in black ink and in the bottom right-hand corner in red ink. Each serial number consists of a two-letter series and a seven-digit number.

There are geometric fragments and antiscanning grids on the back of the note.`,
    landmark: "Lubart's Castle, Lutsk",
    portrait: 'Lesya-Ukrainkajpg.jpg',
    place: 'Lutsk-castle.jpg',
    year: 2007,
    size: '133 × 66 mm',
    material: 'Cotton paper',
    securityIntro:
      'The note is printed on special tinted paper with a pink tone corresponding to the dominating color of the note. There is a multi-color local watermark, a light watermark element, a security thread and security fibers invisible under ordinary light.',
    security: [
      { title: '1. Watermark', text: 'The portrait of Lesia Ukrainka repeating that printed on the face of the note. The image is located on the right of the note front and is visible when the note is held up to the light.' },
      { title: '1a. Light Watermark Element', text: 'The image of a graphic symbol of the national monetary unit of Ukraine, the hryvnia, placed in the left bottom part of the portrait of Lesia Ukrainka.' },
      { title: '2. Optically Variable Ink', text: 'The ink with which the numerical denomination “200” is intaglio-printed in the bottom right-hand corner on the front. The ink switches color when the note is viewed at different angles: from purple (crimson-violet) straight-on to olive-green at a sharp angle.' },
      { title: '3. Security Thread', text: 'A polymer thread fully embedded into the paper, visible on the left of the watermark area when the note front is held up to the light. Under a magnifying glass the following transparent direct and inverse images are visible: “200 ГРН”, the trident, and microlettering of the numerical denomination “200”.' },
      { title: '4. Latent (Hidden) Image', text: 'The numerical denomination “200” hidden behind a geometric ornament printed in red ink on the left of the portrait. The images become visible when the note is held up to the light at a sharp angle: dark against a light background from the short side, light against a dark background from the long side.' },
      { title: '5. Raised Print', text: 'A special type of printing where the ink is raised above the paper and can be felt by touch (portrait, legends, numerical denominations and microlettering), on the front only. Used on the Small National Emblem and the legends “УКРАЇНА” and “НАЦІОНАЛЬНИЙ БАНК УКРАЇНИ” along the upper side, the legend “ДВІСТІ” along the left side, graphic elements at the top of the conventionalized tree on the left of the portrait, the symbol for the partially sighted, the numerical denominations in the bottom right and top left corners, and two groups of seven strokes near the short sides.' },
      { title: '6. See-Through Element', text: 'Elements that complement each other to form the denomination “200” when the note is held up to the light. The parts are printed in a blank parallelogram adjoining the watermark area — at the top on the left on the front (green ink) and on the right on the back (violet ink). When held up to the light, the figure “200” becomes visible.' },
      { title: '7. “Orloff” Print', text: 'A special type of printing ensuring an abrupt change of one color into another without intermittence and displacement of graphic elements. On the front: the portrait and the legend “НАЦІОНАЛЬНИЙ БАНК УКРАЇНИ”. On the back: the antiscanning and central background grids, geometric fragments, and central image background.' },
      { title: '8. Microlettering', text: 'Repeating inscriptions readable under a magnifying glass: the intaglio inscription “ЛЕСЯ УКРАЇНКА 1871—1913” on the portrait; the intaglio abbreviation “НБУ” at the bottom of the portrait on the right; an offset quotation “БЕРІМОСЬ КРАЩЕ ДО РОБОТИ, ЗМАГАЙМОСЬ ЗА НОВЕ ЖИТТЯ!” framing the blank space in the watermark area; and the offset inscription naming the Literary and Memorial Homestead Museum of Lesia Ukrainka in Kolodiazhne, Volyn region.' },
      { title: '9. Rainbow Print', text: 'A special type of printing ensuring a smooth change of one color into another without intermittence and displacement. On the front: color change in the background grid and some ribbons of the Ukrainian wreath. On the back: color changes in the central background grid, fragments of the Gate Tower of the Lutsk Castle and some design elements.' },
      { title: '10. Antiscanning Grid', text: 'Thin lines placed at different angles which form a moiré pattern when the banknote is copied or scanned.' },
    ],
    color: '#2A3A7A',
    accent: '#5A70C8',
  },
  {
    id: '500',
    denomination: 500,
    figure: 'Hryhorii Skovoroda',
    figureRole: 'Philosopher & Poet · 1722–1794',
    frontDescription:
      `On the banknote's front side there is a portrait of Hryhorii Skovoroda.

Hryhorii Skovoroda (1722–1794) was an outstanding Ukrainian philosopher, poet, writer, enlightener, pedagogue and musician. He epitomized the spiritual awakening of Ukrainian society at the end of the 18th century.`,
    backDescription:
      `On the banknote's back side there is an image of the Kyiv-Mohyla Academy.

The Kyiv-Mohyla Academy — the first higher education school in Ukraine, founded in 1632 — was the largest centre of general education in the 17th–18th centuries. It trained teachers for Slavo-Greek-Latin academies, clerical educators and theological seminary teachers. H. Skovoroda was among its most famous alumni.`,
    landmark: 'Kyiv-Mohyla Academy, Kyiv',
    portrait: 'Hryhoriy-Skovoroda.jpg',
    place: 'mohulyanskya-academyu.jpeg',
    year: 2015,
    size: '133 × 66 mm',
    material: 'Cotton paper',
    securityIntro:
      'The banknote is printed on special tinted paper of beige color, which is the dominant color of the images on the banknote. The paper contains a local multi-tone watermark, a light watermark element, security threads and security fibers.',
    security: [
      { title: '1. Watermarks', text: 'Visible when the banknote is held up to the light: a multi-tone watermark is a repeated portrait of Hryhorii Skovoroda formed by the paper’s internal texture in different tones; the light watermark element represents denomination figures, placed vertically in the lower right part of the multi-tone watermark.' },
      { title: '2. SPARK Element', text: 'The optically-variable image of an open book with a kinematic effect. When the banknote is tilted, some areas of the image gradually change color from green to blue.' },
      { title: '3. Security Thread', text: 'A polymer strip fully embedded in the paper, with the images of “500 ГРН”, the trident and underlined numerals “500” indicating the denomination, visible (normal and reverse images) through a magnifying glass.' },
      { title: '4. Window Security Thread', text: 'A dark-grey thread partially embedded in the paper with a pronounced kinematic effect, bearing images of the denomination figures and the hryvnia currency symbol. When the banknote is tilted, the background image moves in the opposite direction.' },
      { title: '5. Latent Image', text: 'When held at a sharp angle to the light at eye level, the denomination numerals become visible — dark against a light background from the long side, or light against a dark background from the short side.' },
      { title: '6. Relief Images', text: 'Graphic images on the banknote front which, as a result of raised printing, feel rough to the touch: the sign for the partially sighted, a fragment of the portrait, inscriptions and images.' },
      { title: '7. See-Through Element', text: 'The image of the denomination numerals that supplement each other and form the full image when the banknote is held up to the light.' },
      { title: '8. Orloff Printing', text: 'Special printing ensuring the abrupt transition of one color into another without ruptures and displacements of the image elements.' },
      { title: '9. Rainbow Printing', text: 'Special printing ensuring the gradual transition of one color into another without ruptures and displacements of the image elements.' },
      { title: '10. Microtext', text: 'Repeated inscriptions that can be read only with a magnifying glass.' },
      { title: '11. Serial Numbers', text: 'Printed in letterpress printing: horizontally in red ink and vertically (with the changing height of the figures) in black ink.' },
      { title: '12. Copy-Evident Pattern', text: 'Thin lines of different geometric shapes that form a moiré pattern when copied or scanned.' },
    ],
    color: '#4A2A1A',
    accent: '#B86A30',
  },
  {
    id: '1000',
    denomination: 1000,
    figure: 'Volodymyr Vernadsky',
    figureRole: 'Scientist & Philosopher · 1863–1945',
    frontDescription:
      `The front of the note features a portrait of Volodymyr Vernadskyi.

Volodymyr Vernadskyi (1863–1945) was a famous Ukrainian scientist, philosopher and natural scientist, the founder of the scientific fields of geochemistry, biogeochemistry and radiogeology. He was also one of the founders and the first president of the Ukrainian Academy of Sciences, which was established in 1918.`,
    backDescription:
      `The back of the note features the Presidium of Ukraine's National Academy of Sciences.

The Presidium of Ukraine's National Academy of Sciences was built in the 1850s to a design by architect Alexander Beretti. In 1892, a third floor was added to the building. Its facade features rustication and an attic decorative element with a cast-iron grid. The building was transferred to the Academy of Sciences in 1918.`,
    landmark: 'National Academy of Sciences, Kyiv',
    portrait: 'Volodymyr-Vernadsky.jpg',
    place: 'Academy-Sciences.png',
    year: 2019,
    size: '154 × 77 mm',
    material: 'Cotton paper',
    securityIntro:
      'The banknote is printed on special tinted light-blue paper, which is the dominant color of the banknote. The paper contains a local multi-tone watermark, a light watermark element, security threads and security fibers.',
    security: [
      { title: '1. Watermarks', text: 'Visible when the banknote is held up to the light: a multi-tone watermark is a repeated portrait of Volodymyr Vernadskyi formed by the paper’s internal texture in different tones; the light watermark element represents denomination figures, placed horizontally in the lower right part of the multi-tone watermark.' },
      { title: '2. SPARK Element', text: 'The optically-variable image of a composition made of conventionalized fragments of a crystalline grid and a floral ornament, with dynamic light effects. When the banknote is tilted, some areas gradually change color from gold to jade green.' },
      { title: '3. Security Thread', text: 'A polymer strip fully embedded in the paper, with the images of “1000 ГРН”, the trident and underlined numerals “1000” indicating the denomination, visible (normal and reverse images) through a magnifying glass.' },
      { title: '4. Window Security Thread', text: 'A magenta thread partially embedded in the paper with pronounced dynamic light effects, bearing images of the denomination figures and the trident. When the banknote is tilted, the background image moves in the opposite direction.' },
      { title: '5. Latent Image', text: 'When held at a sharp angle to the light at eye level, the denomination numerals become visible — dark against a light background from the long side, or light against a dark background from the short side.' },
      { title: '6. Relief Images', text: 'Graphic images on the banknote front which, as a result of raised printing, feel rough to the touch: the sign for the partially sighted, a fragment of the portrait, inscriptions and images.' },
      { title: '7. See-Through Element', text: 'The image of the denomination numerals that supplement each other and form the full image when the banknote is held up to the light.' },
      { title: '8. Orloff Printing', text: 'Special printing ensuring the abrupt transition of one color into another without ruptures and displacements of the image elements.' },
      { title: '9. Rainbow Printing', text: 'Special printing ensuring the gradual transition of one color into another without ruptures and displacements of the image elements.' },
      { title: '10. Microtext', text: 'Repeated inscriptions that can be read only with a magnifying glass.' },
      { title: '11. Serial Numbers', text: 'Printed in letterpress printing: horizontally in red ink and vertically (with the changing height of the figures) in black ink.' },
      { title: '12. Copy-Evident Pattern', text: 'Thin lines of different geometric shapes that form a moiré pattern when copied or scanned.' },
    ],
    color: '#1A3A5A',
    accent: '#3A80B8',
  },
]

export function getNoteById(id: string): Note | undefined {
  return notes.find((n) => n.id === id)
}

export function getAdjacentNotes(id: string): { prev: Note; next: Note } {
  const idx = notes.findIndex((n) => n.id === id)
  const prev = notes[(idx - 1 + notes.length) % notes.length]
  const next = notes[(idx + 1) % notes.length]
  return { prev, next }
}
