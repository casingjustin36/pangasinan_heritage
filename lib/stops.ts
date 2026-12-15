/**
 * All content for the site. Each heritage place is a "stop" on one of three
 * "lines" that run across Pangasinan, like a transit map. Pages are built from
 * this file at build time (Static Site Generation), one page per stop.
 */

export type LineId = "coast" | "gulf" | "pilgrim";
export type Kind = "Nature" | "History" | "Faith" | "Architecture" | "Festival";

export interface Line {
  id: LineId;
  code: "C" | "G" | "P";
  name: string;
  route: string;
  description: string;
}

export interface Stop {
  slug: string;
  name: string;
  town: string;
  line: LineId;
  kind: Kind;
  image: string;
  alt: string;
  summary: string;
  about: string[];
  facts: { label: string; value: string }[];
  tip: string;
}

export const lines: Line[] = [
  {
    id: "coast",
    code: "C",
    name: "Coast Line",
    route: "Bolinao → Alaminos",
    description: "Cliffs, a coral-stone church and the islands of the west coast.",
  },
  {
    id: "gulf",
    code: "G",
    name: "Gulf Line",
    route: "Lingayen → Dagupan",
    description: "War history, the old Capitol and the food of the Lingayen Gulf shore.",
  },
  {
    id: "pilgrim",
    code: "P",
    name: "Pilgrim Line",
    route: "San Carlos → Urdaneta",
    description: "Old churches of the central plains, ending at the Manaoag shrine and Urdaneta.",
  },
];

export const stops: Stop[] = [
  // ---------------- Coast Line ----------------
  {
    slug: "cape-bolinao-lighthouse",
    name: "Cape Bolinao Lighthouse",
    town: "Bolinao",
    line: "coast",
    kind: "History",
    image: "/images/bolinao-lighthouse.webp",
    alt: "The white tower of Cape Bolinao Lighthouse rising above green trees under a blue sky.",
    summary: "An American-era lighthouse on Punta Piedra Point, first lit in 1905.",
    about: [
      "The lighthouse stands on a hill at Punta Piedra Point in Barangay Patar, at the northwestern tip of Pangasinan. It was built by the American colonial government and first lit in 1905 to guide ships around this part of Luzon.",
      "At about 31 metres, it is one of the tallest lighthouses in the Philippines. From the top of the hill you can see the open sea to the west and the coves of Patar below.",
    ],
    facts: [
      { label: "First lit", value: "1905" },
      { label: "Height", value: "About 31 m (101 ft)" },
      { label: "Best time", value: "Late afternoon, for the sunset" },
      { label: "Nearby", value: "Patar Beach" },
    ],
    tip: "The road up the hill is steep and narrow. Tricycles from Bolinao town can take you to the gate.",
  },
  {
    slug: "bolinao-church",
    name: "St. James the Great Church",
    town: "Bolinao",
    line: "coast",
    kind: "Architecture",
    image: "/images/bolinao-church.webp",
    alt: "White statues of saints in front of the weathered coral-stone facade of Bolinao Church.",
    summary: "A coral-stone church from the early Spanish period, one of the oldest in the province.",
    about: [
      "Bolinao's parish dates back to the early 1600s, making it one of the oldest in Pangasinan. Its thick walls are built of coral stone cut from the coast nearby.",
      "The weathered facade has turned dark with age. Statues of saints stand in front of it, and the church is still used for Mass every day.",
    ],
    facts: [
      { label: "Patron", value: "St. James the Great" },
      { label: "Founded", value: "Early 1600s" },
      { label: "Walls", value: "Coral stone" },
      { label: "Where", value: "Bolinao town center" },
    ],
    tip: "It is an active church. Visit outside Mass times and keep your voice down inside.",
  },
  {
    slug: "hundred-islands",
    name: "Hundred Islands National Park",
    town: "Alaminos City",
    line: "coast",
    kind: "Nature",
    image: "/images/hundred-islands.webp",
    alt: "Visitors walking along a green-railed boardwalk beside limestone rock and clear green water at Hundred Islands.",
    summary: "124 limestone islands in the Lingayen Gulf, a national park since 1940.",
    about: [
      "Off the coast of Alaminos City, 124 small limestone islands rise out of the Lingayen Gulf at low tide (a few go under at high tide). The area was made a national park in 1940.",
      "Only a few islands are developed. Governor's Island has a viewpoint over the whole park, while Quezon and Children's Islands have beaches and shallow water for swimming.",
    ],
    facts: [
      { label: "Islands", value: "124 at low tide" },
      { label: "Park since", value: "1940" },
      { label: "Boats leave from", value: "Lucap Wharf" },
      { label: "Try", value: "Island hopping, snorkeling" },
    ],
    tip: "Register and rent a boat at Lucap Wharf. Bring water and sunscreen, as most islands have no shade.",
  },
  {
    slug: "alaminos-houses",
    name: "Alaminos Heritage Houses",
    town: "Alaminos City",
    line: "coast",
    kind: "Architecture",
    image: "/images/alaminos-houses.webp",
    alt: "An old two-storey house in Alaminos with a red-brick ground floor and a wooden upper floor with sliding windows.",
    summary: "Old two-storey houses with brick ground floors and wooden upper floors.",
    about: [
      "Around the old town center of Alaminos, a few ancestral houses still stand. They follow the bahay na bato style: a ground floor of brick or stone, and a wooden upper floor where the family lived.",
      "The upper floors have rows of wide sliding windows that let the sea breeze through. Some ground floors are now shops, so the houses are still part of daily life.",
    ],
    facts: [
      { label: "Style", value: "Bahay na bato" },
      { label: "Ground floor", value: "Brick" },
      { label: "Upper floor", value: "Wood with sliding windows" },
      { label: "Where", value: "Old town center" },
    ],
    tip: "These are private homes and shops. Take photos from the street and do not go inside without permission.",
  },

  // ---------------- Gulf Line ----------------
  {
    slug: "gulf-landing",
    name: "Lingayen Gulf Landing",
    town: "Lingayen",
    line: "gulf",
    kind: "History",
    image: "/images/gulf-landing.webp",
    alt: "Black-and-white photo of US battleships in a line entering Lingayen Gulf in 1945.",
    summary: "Where Allied forces came ashore on 9 January 1945 to free Luzon.",
    about: [
      "On 9 January 1945, Allied forces of the U.S. Sixth Army landed on the beaches of Lingayen Gulf. The landing began the campaign to free Luzon in the Second World War.",
      "The Veterans Memorial Park on Lingayen beach remembers the landing. It displays aircraft and military vehicles from the war.",
    ],
    facts: [
      { label: "Date", value: "9 January 1945" },
      { label: "Memorial", value: "Veterans Memorial Park" },
      { label: "Where", value: "Lingayen beach" },
      { label: "Photo", value: "U.S. Navy, 1945" },
    ],
    tip: "The memorial park is next to the Capitol grounds, so you can visit both on foot.",
  },
  {
    slug: "provincial-capitol",
    name: "Pangasinan Provincial Capitol",
    town: "Lingayen",
    line: "gulf",
    kind: "Architecture",
    image: "/images/provincial-capitol.webp",
    alt: "Old black-and-white photo of crowds in front of the columned Pangasinan Provincial Capitol on its inauguration day.",
    summary: "A neoclassical Capitol opened in 1918, damaged in the war and restored.",
    about: [
      "The Capitol in Lingayen was opened in 1918. With its tall columns and triangular pediment, it is one of the finest neoclassical buildings in the country. The old photo shows the crowd on its inauguration day.",
      "The building was badly damaged in 1945 and rebuilt after the war. Today it is still the seat of the provincial government, with wide lawns facing the gulf.",
    ],
    facts: [
      { label: "Opened", value: "1918" },
      { label: "Style", value: "Neoclassical" },
      { label: "Today", value: "Seat of the provincial government" },
      { label: "Where", value: "Lingayen, beside the beach" },
    ],
    tip: "The building is a working office. The grounds are open to walk around, and they are lit up at night.",
  },
  {
    slug: "bangus-festival",
    name: "Bangus Festival",
    town: "Dagupan City",
    line: "gulf",
    kind: "Festival",
    image: "/images/bangus-festival.webp",
    alt: "Street dancers in yellow costumes holding big milkfish-shaped props during the Bangus Festival in Dagupan.",
    summary: "Dagupan's yearly celebration of the bangus (milkfish).",
    about: [
      "Dagupan is known for its bangus (milkfish), raised in the fishponds and rivers around the city. Every year around April and May, the Bangus Festival celebrates it with street dancing, contests and food fairs.",
      "The highlight is Kalutan ed Dalan, where grills line the streets and the whole city grills bangus together. \"Dalan\" means road in Pangasinan, the same word that names this site.",
    ],
    facts: [
      { label: "When", value: "Around April to May" },
      { label: "Highlight", value: "Kalutan ed Dalan (street grilling)" },
      { label: "Taste", value: "Grilled bangus, bangus sisig" },
      { label: "Where", value: "Dagupan city center" },
    ],
    tip: "Check the city's announcements for the exact dates, as the schedule changes each year.",
  },
  {
    slug: "tondaligan",
    name: "Tondaligan Baywalk",
    town: "Dagupan City",
    line: "gulf",
    kind: "Nature",
    image: "/images/tondaligan.webp",
    alt: "The wide paved baywalk and grey-sand beach of Tondaligan in Dagupan, with mountains far across the gulf.",
    summary: "A long grey-sand beach and baywalk on the Lingayen Gulf.",
    about: [
      "Tondaligan Beach runs along the Lingayen Gulf in Bonuan, Dagupan. A wide paved baywalk follows the shore, used by joggers in the morning and families at sunset.",
      "On a clear day you can see the mountains of La Union across the water.",
    ],
    facts: [
      { label: "Barangay", value: "Bonuan, Dagupan" },
      { label: "Sand", value: "Grey" },
      { label: "Best time", value: "Early morning or sunset" },
      { label: "Good for", value: "Walking, picnics" },
    ],
    tip: "Waves can be strong in the rainy season. Swim only where it is allowed and when the flags say it is safe.",
  },

  // ---------------- Pilgrim Line ----------------
  {
    slug: "san-carlos",
    name: "St. Dominic Basilica",
    town: "San Carlos City",
    line: "pilgrim",
    kind: "Faith",
    image: "/images/san-carlos.webp",
    alt: "The cream-coloured St. Dominic Memorial Chapel beside the old red-brick walls of the San Carlos church.",
    summary: "A large brick church of the Dominicans, now a minor basilica.",
    about: [
      "The church of San Carlos was built by the Dominican friars, who led many of the parishes in Pangasinan. Its walls are made of red brick, and parts of the old walls can still be seen around the grounds.",
      "Beside the church is the St. Dominic Memorial Chapel, with a stained-glass window over its door. The church has since been named a minor basilica.",
    ],
    facts: [
      { label: "Patron", value: "St. Dominic" },
      { label: "Walls", value: "Red brick" },
      { label: "Status", value: "Minor basilica" },
      { label: "Where", value: "San Carlos city center" },
    ],
    tip: "Look for the old brick walls behind the chapel. They are the oldest part of the church grounds.",
  },
  {
    slug: "manaoag",
    name: "Basilica of Our Lady of Manaoag",
    town: "Manaoag",
    line: "pilgrim",
    kind: "Faith",
    image: "/images/manaoag.webp",
    alt: "The yellow facade and tall bell tower of the Manaoag Basilica, with pilgrims in the plaza in front.",
    summary: "One of the most visited pilgrim churches in the Philippines.",
    about: [
      "The Manaoag church keeps the image of Our Lady of the Rosary of Manaoag, which has been here since the early Spanish period. The image was canonically crowned in 1926, and the church was named a minor basilica in 2011.",
      "Pilgrims come from all over Luzon, especially on weekends and in Holy Week. Many light candles at the candle gallery and visit the museum behind the church.",
    ],
    facts: [
      { label: "Run by", value: "Dominican friars" },
      { label: "Image crowned", value: "1926" },
      { label: "Basilica since", value: "2011" },
      { label: "Busiest", value: "Weekends and Holy Week" },
    ],
    tip: "Wear modest clothes. Come early on weekdays if you want a quiet visit.",
  },
  {
    slug: "urdaneta",
    name: "Urdaneta Cathedral",
    town: "Urdaneta City",
    line: "pilgrim",
    kind: "Faith",
    image: "/images/urdaneta.webp",
    alt: "Urdaneta Cathedral with a cream facade and a red-trimmed bell tower behind palm trees.",
    summary: "The cathedral of the Diocese of Urdaneta, with a red-trimmed bell tower.",
    about: [
      "Urdaneta's church became a cathedral when the Diocese of Urdaneta was created in 1985. It serves the towns of eastern Pangasinan.",
      "Its cream walls and red-trimmed bell tower stand out from the road. The garden in front is shaded by palm trees.",
    ],
    facts: [
      { label: "Diocese since", value: "1985" },
      { label: "Look for", value: "The red-trimmed bell tower" },
      { label: "Where", value: "Urdaneta city proper" },
      { label: "Good for", value: "A quiet stop on the way east" },
    ],
    tip: "Urdaneta is on the main highway, so this is an easy last stop before heading home by bus.",
  },
];

export const lineById = (id: LineId) => lines.find((l) => l.id === id)!;
export const stopsOnLine = (id: LineId) => stops.filter((s) => s.line === id);

/** Station code like "C1" or "G3": line letter plus position on that line. */
export const stopCode = (stop: Stop) =>
  `${lineById(stop.line).code}${stopsOnLine(stop.line).findIndex((s) => s.slug === stop.slug) + 1}`;

export const kinds: Kind[] = ["Nature", "History", "Faith", "Architecture", "Festival"];
