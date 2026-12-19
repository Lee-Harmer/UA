export interface JournalArticle {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  coverImage: string;
  publishedAt: string; // ISO date string
  readingTime: number; // minutes
  body: JournalSection[];
}

export type JournalSection =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'blockquote'; text: string }
  | { type: 'tip'; label: string; text: string };

export const articles: JournalArticle[] = [
  // ── JANUARY ────────────────────────────────────────────────────────────────

  {
    slug: 'guide-to-umhlanga-beach',
    title: "The Complete Guide to Umhlanga's Beaches",
    category: 'Local Guide',
    excerpt: "From the iconic lighthouse strand to the wild dunes of Bronze Beach, Umhlanga's coastline is as varied as it is beautiful. Here's everything you need to know before you go.",
    coverImage: 'https://pub-c515ece99fde425db8502f06def905f9.r2.dev/wp-content/uploads/2023/08/1-3.jpg',
    publishedAt: '2026-01-08',
    readingTime: 6,
    body: [
      {
        type: 'p',
        text: "Umhlanga Rocks sits on the KwaZulu-Natal north coast, where the warm Indian Ocean meets a shoreline of golden sand, rocky outcrops, and coastal forest. In a stretch of just a few kilometres you can find the busy, well-patrolled main beach, the quieter bronze sands to the north, and the wild, undeveloped dunes beyond - each with a distinct character.",
      },
      {
        type: 'h2',
        text: 'Umhlanga Main Beach',
      },
      {
        type: 'p',
        text: "The most visited, and for good reason. Flanked by the iconic red-and-white lighthouse to the north and the Umhlanga promenade to the south, Main Beach is patrolled by lifeguards, netted against sharks, and backed by a wide lawn where families spread out under umbrellas. The ocean here is reliably warm from October through April, and the waves are gentle enough for young swimmers.",
      },
      {
        type: 'tip',
        label: 'Parking tip',
        text: "Arrive before 9 am in peak season to secure parking on Lagoon Drive. The multi-storey Chartwell Centre car park is a short walk and usually has space.",
      },
      {
        type: 'h2',
        text: 'Bronze Beach',
      },
      {
        type: 'p',
        text: "A kilometre north of the lighthouse, Bronze Beach feels like a different world. The sand is broader, the crowd thinner, and the coastal dune forest presses right up to the shore. The lagoon mouth - where the Ohlanga River meets the sea - creates a natural tidal pool popular with children. The surrounding nature reserve is the last patch of indigenous coastal forest on this stretch of coast.",
      },
      {
        type: 'p',
        text: "Several of our most popular apartments - Bronze Beach units 6, 11, 12, 19 and 26 - sit directly across from this beach, many with balcony views over the lagoon. It is a rare thing to wake up, open the sliding door, and see the sea before you have even made coffee.",
      },
      {
        type: 'h2',
        text: 'The Promenade',
      },
      {
        type: 'p',
        text: "Linking Umhlanga Main Beach to Lagoon Beach in the south is the 2.5 km promenade - flat, wide, and shaded in places by dune vegetation. Joggers use it at dawn; families stroll it at dusk; and in between, it is the social artery of Umhlanga. Stop for coffee at one of the kiosks and watch the tankers sitting on the horizon while dolphins cruise by.",
      },
      {
        type: 'h2',
        text: 'Swimming Safety',
      },
      {
        type: 'ul',
        items: [
          'Always swim between the flags on patrolled beaches.',
          'Main Beach and Lagoon Beach are shark-netted; Bronze Beach is not - check conditions with lifeguards before swimming.',
          'Rip currents can develop quickly after heavy rain - if in doubt, stay out.',
          'Jellyfish are occasional visitors; the red-flag system will warn you.',
        ],
      },
      {
        type: 'blockquote',
        text: '"The beach is the reason people come to Umhlanga once. The village is the reason they keep coming back."',
      },
      {
        type: 'h2',
        text: 'Best Time to Visit',
      },
      {
        type: 'p',
        text: "Water temperatures peak between January and March at around 25–27 °C - warm enough to stay in all afternoon. December and January are the busiest months; if you prefer the beach to yourself, consider visiting in late October or early November, when the weather is perfect and the school-holiday crowds have not yet arrived. Winter (June–August) brings clear skies, mild temperatures, and exceptional whale-watching - humpback and southern right whales pass close to shore on their annual migration.",
      },
    ],
  },

  {
    slug: 'umhlanga-family-holiday',
    title: "Why Umhlanga Is South Africa's Best Family Holiday Destination",
    category: 'Travel',
    excerpt: "Safe beaches, world-class shopping, the uShaka Marine World day-trip, and enough restaurants to keep everyone happy - Umhlanga has the complete family holiday formula.",
    coverImage: 'https://pub-c515ece99fde425db8502f06def905f9.r2.dev/wp-content/uploads/2025/01/1-3.jpg',
    publishedAt: '2026-01-22',
    readingTime: 7,
    body: [
      {
        type: 'p',
        text: "South Africa is a big country with a lot of competing claims on your holiday time. So why do so many families return to Umhlanga, year after year, when they could be anywhere else? The answer is the same one it has always been: Umhlanga simply works.",
      },
      {
        type: 'h2',
        text: 'The Beach Factor',
      },
      {
        type: 'p',
        text: "Umhlanga Main Beach is one of the few beaches in South Africa that is both netted against sharks and patrolled by lifeguards every day of the week. That combination means parents can sit back and breathe while the children swim. The waves are manageable - big enough to be exciting, gentle enough to be safe for a six-year-old. The sand is clean. The walk from most of our properties is under ten minutes.",
      },
      {
        type: 'h2',
        text: 'Everything Is Within Reach',
      },
      {
        type: 'p',
        text: "Part of what makes Umhlanga so easy for families is the density of its offer. The Village - a few blocks of boutique shops, delis, and restaurants - is walkable from the beach. Gateway Theatre of Shopping, one of the largest malls in the southern hemisphere, is a five-minute drive. Durban itself, with uShaka Marine World and the Moses Mabhida Stadium, is 15 minutes along the N2.",
      },
      {
        type: 'tip',
        label: 'Day trip idea',
        text: "uShaka Marine World in Durban is a full day out - combine the aquarium in the morning with the water park after lunch. Book tickets online to skip the queues.",
      },
      {
        type: 'h2',
        text: 'Eating Well With Kids',
      },
      {
        type: 'p',
        text: "Umhlanga Village has an unusually high concentration of good restaurants for its size - and most of them are genuinely child-friendly rather than grudgingly so. La Bella, Ile Maurice, and Chez Nous line the main drag. For something more casual, the beachfront kiosks do toasted sandwiches and ice cream that are the stuff of childhood holiday memories.",
      },
      {
        type: 'h2',
        text: 'Choosing the Right Apartment',
      },
      {
        type: 'p',
        text: "For families, the choice of apartment matters as much as the destination. We recommend looking for units with at least two bathrooms, a washing machine (sand happens), a braai for those evenings when you do not want to go out, and - ideally - undercover parking. Our Sea Lodge apartments are perennial family favourites for their generous floor plans and direct beach access. The Shades offers a larger complex with a pool, which younger children particularly love.",
      },
      {
        type: 'ul',
        items: [
          'Beacon Rock 416 - 3 bedrooms, 3.5 bathrooms, sleeps 6, pool, secure parking.',
          'Stanley Grace - 4 bedrooms, 3 bathrooms, sleeps 8, private pool, braai, double garage.',
          'Sea Lodge - multiple units, steps from the beach, pool, great for extended families.',
          'The Shades - 8 different units available, complex pool, quiet side streets.',
        ],
      },
      {
        type: 'blockquote',
        text: "\"We've been coming to Umhlanga every December for twelve years. It is the place our children will bring their children.\"",
      },
      {
        type: 'h2',
        text: 'A Word on Timing',
      },
      {
        type: 'p',
        text: "School holidays in KwaZulu-Natal are peak season - prices reflect that and availability is limited. If you have flexibility, early December (before the 10th) or late January offers the same weather at lower rates and with fewer crowds on the beach. Book as far in advance as possible; our most popular apartments are reserved by August for the following Christmas.",
      },
    ],
  },

  // ── FEBRUARY ───────────────────────────────────────────────────────────────

  {
    slug: 'whale-watching-umhlanga',
    title: 'Whale Season in Umhlanga: What to Expect and Where to Watch',
    category: 'Wildlife',
    excerpt: "Between June and November, humpback and southern right whales pass within metres of the Umhlanga coast on their annual migration. No boat required.",
    coverImage: 'https://pub-c515ece99fde425db8502f06def905f9.r2.dev/wp-content/uploads/2024/12/1-3.jpg',
    publishedAt: '2026-02-05',
    readingTime: 5,
    body: [
      {
        type: 'p',
        text: "There are very few coastal towns in the world where you can watch whales from the pavement, but Umhlanga is one of them. Every year from approximately June to November, the humpback and southern right whale populations pass along the KwaZulu-Natal coastline in one of nature's great migrations - and the Umhlanga headland and promenade are among the best shore-based viewing spots on the entire coast.",
      },
      {
        type: 'h2',
        text: 'The Migration',
      },
      {
        type: 'p',
        text: "Humpback whales travel north from Antarctica in late May and June, hugging the South African coastline as they head to warmer breeding waters off Mozambique. By August and September they begin moving south again - and this southward leg is when sightings are most frequent and most spectacular, as mothers travel with calves born during the winter breeding season. Southern right whales use different waters but are increasingly spotted off Umhlanga between August and October.",
      },
      {
        type: 'h2',
        text: 'Best Viewing Spots',
      },
      {
        type: 'ul',
        items: [
          'The Umhlanga lighthouse headland - elevated and exposed, with a wide view north and south.',
          'The upper terrace of the Breakers Resort - good elevation with an unobstructed horizon.',
          'The promenade itself - walk south from the lighthouse and scan the horizon.',
          'Any elevated apartment balcony facing the sea - our Bronze Beach and Sea Lodge units are ideal.',
        ],
      },
      {
        type: 'tip',
        label: 'Best viewing time',
        text: "Early morning, before the sea haze builds, gives the clearest sightlines. Bring binoculars - even when whales breach close to shore, the detail is far better with magnification.",
      },
      {
        type: 'h2',
        text: 'What You Might See',
      },
      {
        type: 'p',
        text: "Humpbacks are spectacular performers - breaching fully clear of the water, spy-hopping (raising their heads vertically), and fin-slapping. The sound of a humpback breach reaching the shore before the visual is a remarkable experience. Mothers with calves are more sedate, the calf often rolling and experimenting at the surface while the mother rests.",
      },
      {
        type: 'h2',
        text: 'Boat-Based Whale Watching',
      },
      {
        type: 'p',
        text: "For those who want to get closer, several operators run whale-watching charters from the Durban harbour, around 15 minutes south of Umhlanga. Trips run for approximately two hours and are operated in accordance with South Africa's whale-watching regulations, which specify minimum approach distances to avoid disturbing the animals. Booking in advance is essential in peak season (August–October).",
      },
      {
        type: 'blockquote',
        text: '"Watching a humpback breach from a balcony in the morning, coffee in hand - it is one of those moments where you remember why you came."',
      },
    ],
  },

  {
    slug: 'best-day-trips-from-umhlanga',
    title: 'The Best Day Trips from Umhlanga',
    category: 'Travel',
    excerpt: "Umhlanga makes an outstanding base for exploring the broader KwaZulu-Natal region. From Valley of a Thousand Hills to the Drakensberg foothills, here are the day trips worth planning.",
    coverImage: 'https://pub-c515ece99fde425db8502f06def905f9.r2.dev/wp-content/uploads/2023/08/1-3.jpg',
    publishedAt: '2026-02-19',
    readingTime: 6,
    body: [
      {
        type: 'p',
        text: "One of the quiet pleasures of basing yourself in Umhlanga is how much of KwaZulu-Natal becomes accessible without the need to move accommodation. The N2 motorway connects you south to Durban in 15 minutes, the N3 inland opens up a different country entirely, and to the north the Dolphin Coast stretches through sugarcane and sea to the Zulu heartland. Here are the day trips our guests return to most.",
      },
      {
        type: 'h2',
        text: 'Durban City & uShaka Marine World',
      },
      {
        type: 'p',
        text: "The obvious first port of call. Durban's beachfront has been extensively redeveloped and is worth revisiting even if you know it from years past. uShaka Marine World on the Point is a world-class facility - the aquarium tunnels alone are worth the entrance fee, and the attached water park, Wet 'n Wild, is excellent for children. The Florida Road precinct handles lunch. Allow a full day.",
      },
      {
        type: 'tip',
        label: 'Practical note',
        text: "Parking on the Durban beachfront is managed and paid - arrive before 10 am on weekends. Alternatively, take an Uber from Umhlanga and avoid the problem entirely.",
      },
      {
        type: 'h2',
        text: "Valley of a Thousand Hills",
      },
      {
        type: 'p',
        text: "Forty minutes inland, the Valley of a Thousand Hills is one of the most dramatic landscapes in KwaZulu-Natal - a corrugated series of green valleys running down to the Mngeni River, dotted with traditional Zulu homesteads and craft markets. The Rob Roy Hotel sits on a ridge with views that make lunch feel like an event. The Phezulu Safari Park offers a structured introduction to Zulu culture and a small reptile park that children find compelling.",
      },
      {
        type: 'h2',
        text: 'Ballito & The Dolphin Coast',
      },
      {
        type: 'p',
        text: "Head north on the N2 and within 40 minutes you are in Ballito - a smaller, quieter coastal town that feels a generation removed from Umhlanga's pace. The Shelly Beach tidal pools are exceptional for snorkelling. The Salt Rock Hotel has a beachfront bar that is worth the drive. Continue north to Blythedale for long, empty beach and a fish-and-chips lunch at the caravan park stall that has been there since the 1980s.",
      },
      {
        type: 'h2',
        text: 'Midlands Meander',
      },
      {
        type: 'p',
        text: "At around 90 minutes each way, the Midlands Meander is the full-day option. The route winds through the KwaZulu-Natal midlands between Pietermaritzburg and Mooi River, passing farmstalls, craft galleries, cheese producers, and trout fishing lodges. The air is noticeably cooler than the coast - bring a layer. Nottingham Road's cluster of pubs and restaurants make a natural midpoint. It is worth doing in the dry winter months when the landscape has a golden clarity.",
      },
      {
        type: 'h2',
        text: 'iSimangaliso Wetland Park',
      },
      {
        type: 'p',
        text: "Two and a half hours north, iSimangaliso is a UNESCO World Heritage Site and one of the most diverse ecosystems on the African continent - where hippos share the lake shore with crocodiles, whale sharks cruise the Indian Ocean, and leatherback turtles nest on the beaches at night. St Lucia is the gateway town and makes a worthwhile overnight if you want to do the park justice, but a day trip - leaving Umhlanga at 6 am and returning by 7 pm - is achievable and spectacular.",
      },
      {
        type: 'blockquote',
        text: '"We went to iSimangaliso for the day and couldn\'t believe what we\'d been missing an hour and a half up the road."',
      },
    ],
  },

  // ── MARCH ──────────────────────────────────────────────────────────────────

  {
    slug: 'umhlanga-dining-guide',
    title: "Where to Eat in Umhlanga: A Local's Dining Guide",
    category: 'Food & Drink',
    excerpt: "From sunset cocktails on the beachfront to long lunches in the village, Umhlanga punches well above its weight in the dining department.",
    coverImage: 'https://pub-c515ece99fde425db8502f06def905f9.r2.dev/wp-content/uploads/2025/02/DSC_8980-Edit.jpg',
    publishedAt: '2026-03-05',
    readingTime: 6,
    body: [
      {
        type: 'p',
        text: "For a town of its size, Umhlanga has an extraordinary concentration of good restaurants. The village strip - McCausland Crescent and Chartwell Drive - is lined with options that would hold their own in any major city, and the beachfront adds a layer of atmosphere that no amount of interior design can replicate.",
      },
      {
        type: 'h2',
        text: 'The Village Strip',
      },
      {
        type: 'p',
        text: "Umhlanga Village is compact enough to walk end to end in ten minutes - which makes it easy to stroll and see what takes your fancy. The anchor restaurants here have been fixtures for decades: Ile Maurice does Mauritian seafood with an elegance that has made it one of the most consistently booked restaurants in KwaZulu-Natal. Chez Nous brings a European bistro sensibility to the South African coast. La Bella is the choice for long, convivial Italian dinners that stretch into the night.",
      },
      {
        type: 'h2',
        text: 'Beachfront and Sunset Drinks',
      },
      {
        type: 'p',
        text: "The Umhlanga beachfront is not as built up as some resort towns - which is a good thing. The Breakers Resort has a bar with an open deck facing the ocean, and the sunsets here in winter are extraordinary. For more casual drinks, the kiosks along the promenade do cold drinks and beer in an atmosphere that needs no embellishment.",
      },
      {
        type: 'h2',
        text: 'Breakfast',
      },
      {
        type: 'p',
        text: "Breakfast in Umhlanga is a ritual taken seriously. Remo's on Chartwell Drive is the long-standing favourite - arrive early on weekends or expect a wait. The more recently arrived Café de la Plage pitches slightly more formally but does excellent eggs. If you are self-catering, the Woolworths Food at the Chartwell Centre does a remarkable selection of prepared breakfast foods and fresh pastries.",
      },
      {
        type: 'tip',
        label: 'Local tip',
        text: "Make dinner reservations, particularly for Friday and Saturday evenings in peak season. Even mid-sized restaurants fill up quickly, and Umhlanga has limited walk-in capacity at the popular spots.",
      },
      {
        type: 'h2',
        text: 'Seafood',
      },
      {
        type: 'p',
        text: "You are on the Indian Ocean - eat seafood. The crayfish (spiny lobster) is caught locally when in season. Grilled linefish - kingklip, yellowtail, dorado - is ubiquitous and excellent. For the full seafood experience, Ile Maurice does a magnificent plateau de fruits de mer that is worth planning an evening around.",
      },
      {
        type: 'h2',
        text: 'Self-Catering',
      },
      {
        type: 'p',
        text: "One of the great advantages of staying in a self-catering apartment is being able to braai. Almost all our properties have braai facilities, and the combination of fresh seafood from the local fish shops with a coastal evening breeze and a good South African red is hard to beat. The Chartwell Centre Pick n Pay and the Village's deli options make provisioning easy.",
      },
    ],
  },

  {
    slug: 'umhlanga-in-autumn',
    title: "Umhlanga in Autumn: The Quiet Season That Surprises Everyone",
    category: 'Travel',
    excerpt: "March to May is Umhlanga's best-kept secret. The summer crowds have gone, the sea is still warm, the restaurants are easy to book, and the light is extraordinary.",
    coverImage: 'https://pub-c515ece99fde425db8502f06def905f9.r2.dev/wp-content/uploads/2024/12/1-3.jpg',
    publishedAt: '2026-03-19',
    readingTime: 5,
    body: [
      {
        type: 'p',
        text: "Every year, the January school holiday crowd departs, and Umhlanga exhales. The beach stretches out again. The restaurant queues disappear. Parking on Lagoon Drive becomes a non-event. And the weather - warm, clear, and mercifully less humid than the peak summer months - settles into something close to perfect. This is the quiet season, and it is when many of us who live here most enjoy our town.",
      },
      {
        type: 'h2',
        text: 'The Weather',
      },
      {
        type: 'p',
        text: "KwaZulu-Natal's subtropical climate means autumn here bears no resemblance to the season further south. March temperatures average 26–28 °C during the day and drop to a comfortable 18–20 °C overnight. April and May follow similar patterns - warm enough for the beach, cool enough to sleep without air conditioning. The sea temperature, which lags slightly behind the air, stays above 24 °C through April. The heavy afternoon thunderstorms of summer become less frequent, giving way to long, clear evenings.",
      },
      {
        type: 'h2',
        text: 'The Beach Without the Crowds',
      },
      {
        type: 'p',
        text: "In January, Main Beach is shoulder-to-shoulder. In March, you can lay your towel anywhere you please and walk the promenade at 5 pm without negotiating pedestrian traffic. The water is calm - the swells that can make December and January challenging for young swimmers tend to moderate in autumn - and visibility for snorkelling around the rocky headlands improves as the seas settle.",
      },
      {
        type: 'tip',
        label: 'For photographers',
        text: "The autumn light in Umhlanga - particularly in the late afternoon - is soft, warm, and remarkable. The lighthouse at golden hour, the promenade at dusk: these are photographs worth making an effort for.",
      },
      {
        type: 'h2',
        text: 'Value for Money',
      },
      {
        type: 'p',
        text: "Off-peak rates across our properties are significantly lower than the December–January peak. The same beachfront apartment that commands a premium in summer can be remarkably affordable in April. There are no hidden trade-offs - the beaches are open, the restaurants are operating, the shops are all there. The only thing missing is the crowds.",
      },
      {
        type: 'h2',
        text: 'What to Do',
      },
      {
        type: 'ul',
        items: [
          'Long morning walks along the promenade before the day heats up.',
          'Snorkelling around the lighthouse point - visibility is best in settled autumn conditions.',
          'A day trip to the Valley of a Thousand Hills, which turns golden-green in autumn.',
          'Dinner reservations without a wait - book the restaurants you could not get into in January.',
          'The Midlands Meander, where farmstalls come into their own in the cooler inland air.',
        ],
      },
      {
        type: 'blockquote',
        text: '"We started coming in April three years ago after a friend recommended it. We have not booked a December week since."',
      },
      {
        type: 'p',
        text: "If you have the flexibility to choose when you visit, autumn in Umhlanga is our honest recommendation. It is the same place - just quieter, cheaper, and in many ways more itself.",
      },
    ],
  },

  // ── APRIL ──────────────────────────────────────────────────────────────────

  {
    slug: 'what-to-pack-for-umhlanga',
    title: 'What to Pack for an Umhlanga Holiday',
    category: 'Travel Tips',
    excerpt: "Packing for a coastal holiday should be simple - but a few overlooked items can make the difference between a good trip and a great one.",
    coverImage: 'https://pub-c515ece99fde425db8502f06def905f9.r2.dev/wp-content/uploads/2024/09/1a-1.jpg',
    publishedAt: '2026-04-02',
    readingTime: 4,
    body: [
      {
        type: 'p',
        text: "Umhlanga's climate is subtropical - warm and humid in summer, mild in winter. Packing for a self-catering apartment holiday here requires less than you think for clothing and more than you think for the beach.",
      },
      {
        type: 'h2',
        text: 'Beach Essentials',
      },
      {
        type: 'ul',
        items: [
          'High-factor reef-safe sunscreen - the KwaZulu-Natal sun is intense year-round.',
          'Rash vest or long-sleeve swim top - particularly for children who spend long periods in the water.',
          'Beach umbrella - the sand can get hot and afternoon sun in summer is fierce.',
          'Microfibre towels - they dry faster than cotton and take up less space.',
          'Waterproof dry bag for phones, keys, and wallets.',
        ],
      },
      {
        type: 'h2',
        text: 'Clothing',
      },
      {
        type: 'p',
        text: "Summer (October–April): light cotton and linen, swimwear, sandals. One smart-casual outfit for nicer restaurants. A light waterproof layer - Umhlanga gets intense afternoon thunderstorms in summer that pass quickly but drench everything.",
      },
      {
        type: 'p',
        text: "Winter (May–September): the days are typically clear and warm (22–26 °C), but evenings drop. A fleece and a light down jacket are useful. One pair of closed shoes for cool evenings in the village.",
      },
      {
        type: 'h2',
        text: 'For the Apartment',
      },
      {
        type: 'p',
        text: "Our apartments are fully equipped with linen, towels, kitchen equipment, and basic pantry staples. You do not need to bring anything for the kitchen beyond personal preferences - good coffee, specific spices, your preferred wine. If you are planning to braai, most apartments have the equipment; you will just need to purchase charcoal or wood from the local supermarkets.",
      },
      {
        type: 'tip',
        label: 'Tip',
        text: "All our apartments have washing machines. Pack for a week even if you are staying for two - do laundry and repack. It keeps luggage manageable and leaves space for things you want to bring home.",
      },
      {
        type: 'h2',
        text: 'Things People Forget',
      },
      {
        type: 'ul',
        items: [
          'After-sun lotion - you will want it.',
          'Insect repellent for evenings on the balcony.',
          'A power bank - long beach days mean low phone batteries.',
          'Binoculars - for whale season (June–November) and dolphin spotting year-round.',
          'A good book - Umhlanga rewards those who are prepared to slow down.',
        ],
      },
    ],
  },

  {
    slug: 'gateway-shopping-guide',
    title: "Inside Gateway: Umhlanga's World-Class Shopping Mall",
    category: 'Local Guide',
    excerpt: "Over 300 stores, South Africa's largest IMAX screen, a wave pool, and a farmers' market on weekends - Gateway Theatre of Shopping is a destination in itself.",
    coverImage: 'https://pub-c515ece99fde425db8502f06def905f9.r2.dev/wp-content/uploads/2023/03/20230315_104252-scaled.jpg',
    publishedAt: '2026-04-16',
    readingTime: 5,
    body: [
      {
        type: 'p',
        text: "Gateway Theatre of Shopping has been the anchor of Umhlanga's retail scene since it opened in 2001. With over 300 stores across 150,000 m² of retail space, it is consistently ranked as one of the top five malls in South Africa - and for visitors staying in Umhlanga, it is close enough to be a genuine convenience rather than a detour.",
      },
      {
        type: 'h2',
        text: 'Getting There',
      },
      {
        type: 'p',
        text: "Gateway is a five-minute drive from Umhlanga Village, and most of our apartments have undercover parking - so you can drive, park, and walk back without worry. There is also a regular shuttle service from the Village in peak season. The mall is open seven days a week, 09:00–21:00.",
      },
      {
        type: 'h2',
        text: 'Shopping',
      },
      {
        type: 'p',
        text: "The retail mix covers everything from high-street anchors (Woolworths, Edgars, Checkers) to local designers and international brands. The top-floor lifestyle section has a concentration of homeware and décor stores worth browsing even if you are not buying. For groceries and deli supplies, the Woolworths Food on the ground floor is excellent.",
      },
      {
        type: 'h2',
        text: 'Entertainment',
      },
      {
        type: 'ul',
        items: [
          "Nu Metro IMAX - South Africa's largest IMAX screen. Book ahead for new releases.",
          'Wave House - a standing wave machine and the only FlowRider in Africa, plus a leisure pool.',
          'Skate rink - open most evenings and weekends.',
          'Games arcade - a reliable wet-day fallback for older children.',
        ],
      },
      {
        type: 'h2',
        text: 'Eating at Gateway',
      },
      {
        type: 'p',
        text: "The food court covers the usual fast-food circuit, but the dedicated restaurant zone on the first floor is a cut above - Primi Piatti, Spur, and a rotating selection of local restaurants compete for the lunchtime trade. For a proper sit-down meal, Spiga d'Oro consistently does well. If the queue is long, the courtyard restaurants outside the main entrance are often quieter and equally good.",
      },
      {
        type: 'tip',
        label: 'Weekend market',
        text: "The Gateway Craft Market runs on most Saturday and Sunday mornings on the lower deck facing the N2. Local food, handmade crafts, and a good excuse to get out early.",
      },
      {
        type: 'h2',
        text: 'Practical Notes',
      },
      {
        type: 'p',
        text: "Parking at Gateway is free and plentiful - but in peak season, the upper decks fill quickly. The lower-level parking off the N2 offramp is usually easier. The mall has a dedicated taxi rank and Uber drop-off zone at the main entrance. Most major retailers have a returns desk if you need to exchange beach holiday purchases.",
      },
    ],
  },

  // ── MAY ────────────────────────────────────────────────────────────────────

  {
    slug: 'umhlanga-village-neighbourhood-guide',
    title: 'The Umhlanga Village Guide: Walking, Coffee & Evening Strolls',
    category: 'Local Guide',
    excerpt: "Compact, walkable, and full of character - Umhlanga Village is the kind of neighbourhood that reveals itself slowly. Here is how to make the most of it.",
    coverImage: 'https://pub-c515ece99fde425db8502f06def905f9.r2.dev/wp-content/uploads/2023/08/1-3.jpg',
    publishedAt: '2026-05-07',
    readingTime: 5,
    body: [
      {
        type: 'p',
        text: "Umhlanga Village is not large. You can walk from one end to the other in ten minutes without breaking a sweat. But within that small footprint sits a neighbourhood of real quality - a tight grid of tree-lined streets where good coffee, independent shops, and the Indian Ocean are all within easy reach of one another. It is one of the things our guests consistently mention: the walkability. You do not need a car here.",
      },
      {
        type: 'h2',
        text: 'The Morning Walk',
      },
      {
        type: 'p',
        text: "Start at the top of Chartwell Drive and walk toward the sea. The light in the morning comes in at a low angle off the water and turns the street golden. Stop at Remo's or Café de la Plage for coffee and something to eat - the wait on weekends is worth it. Then continue down to the beachfront and turn right along the promenade. The 2.5 km walk to Lagoon Beach and back is a near-perfect morning: flat, sea-facing, and usually accompanied by dolphins.",
      },
      {
        type: 'h2',
        text: 'The Village Shops',
      },
      {
        type: 'p',
        text: "The retail offer in the Village skews toward independent boutiques and lifestyle stores rather than chain retail - which is what gives it character. There are surf shops, homeware stores with a coastal sensibility, and several galleries representing local KwaZulu-Natal artists. The Chartwell Centre, just back from the main strip, has a Pick n Pay and a Woolworths Food for self-catering provisions, plus a pharmacy and a good deli counter.",
      },
      {
        type: 'h2',
        text: 'The Evening Ritual',
      },
      {
        type: 'p',
        text: "In the late afternoon, the Village comes alive in a particular way. Families walk back from the beach. Restaurants open and put their tables out. The quality of the light - warm and horizontal - is the best it gets all day. This is when Umhlanga most resembles a European coastal village: people are unhurried, well-fed, and glad to be where they are. A drink on the terrace at the Breakers, or a table at Ile Maurice for sunset, are both worth the evening.",
      },
      {
        type: 'tip',
        label: 'Hidden gem',
        text: "The path behind the lighthouse, heading north along the coastal forest edge, is almost unknown to visitors. It is a five-minute walk from the main beach and feels like a different world - indigenous forest, bird life, and the ocean below.",
      },
      {
        type: 'h2',
        text: 'Getting Around Without a Car',
      },
      {
        type: 'p',
        text: "Most of our properties are within a ten-minute walk of the beach, the Village restaurants, and the Chartwell Centre. For Gateway, a five-minute Uber is the obvious choice. For Durban, the N2 is fast and Ubers are readily available from Umhlanga. If you are spending most of your time in the Village - which is the right choice - you genuinely do not need a car for the duration of your stay.",
      },
      {
        type: 'blockquote',
        text: '"We left the car keys in the apartment for the first three days and barely noticed. Everything is just there."',
      },
    ],
  },

  {
    slug: 'choosing-the-right-self-catering-apartment',
    title: 'How to Choose the Right Self-Catering Apartment in Umhlanga',
    category: 'Travel Tips',
    excerpt: "Not all apartments are equal - and the difference between a good one and a great one often comes down to a handful of details. Here is what to look for before you book.",
    coverImage: 'https://pub-c515ece99fde425db8502f06def905f9.r2.dev/wp-content/uploads/2024/09/1a-1.jpg',
    publishedAt: '2026-05-21',
    readingTime: 6,
    body: [
      {
        type: 'p',
        text: "We have been placing guests in Umhlanga self-catering apartments since 1988 - and in that time we have learned, often through the feedback of returning guests, exactly what makes the difference between a good stay and a great one. The view matters. The kitchen matters. The parking matters more than almost anyone anticipates. Here is the framework we give to guests who are not sure where to start.",
      },
      {
        type: 'h2',
        text: 'Location: Proximity vs Quietness',
      },
      {
        type: 'p',
        text: "The beachfront apartments - Sea Lodge, Bronze Beach, our various lighthouse-adjacent units - offer the obvious advantage of a sea view and a short walk to the sand. But they also sit on the busier roads. The quieter side streets off Chartwell Drive and in the Umhlanga residential belt are a two-minute walk from the same beach, significantly calmer, and often better value. For families with young children, proximity wins. For couples and smaller groups, the quieter options are worth considering.",
      },
      {
        type: 'h2',
        text: 'Bedrooms and Bathrooms',
      },
      {
        type: 'p',
        text: "The golden rule for families: as many bathrooms as possible. A party of six sharing one bathroom is a different holiday to the same party sharing three. Our larger properties - Beacon Rock 416, Stanley Grace, Umhlanga Mansions - are specifically configured for families and groups who need space to spread out. For couples or small groups, a compact but well-appointed one or two-bedroom unit often provides a better experience than a larger apartment that is half-empty.",
      },
      {
        type: 'h2',
        text: 'The Kitchen',
      },
      {
        type: 'p',
        text: "Self-catering means different things to different people. Some guests want the option to cook breakfast and braai dinner; others want a fully equipped kitchen for daily cooking. Check whether the kitchen has a gas hob (better for braaing and cooking) or electric, whether there is a dishwasher if that matters to you, and - for longer stays - whether the apartment has a chest freezer for bulk shopping. All our properties are fully stocked with cookware, crockery, and utensils.",
      },
      {
        type: 'tip',
        label: 'Braai checklist',
        text: "Most apartments have a built-in braai or a Weber on the balcony. Confirm this at booking if it is important to you - and remember to pick up charcoal or wood from Pick n Pay before you arrive. The village stores often run low on busy summer weekends.",
      },
      {
        type: 'h2',
        text: 'Parking',
      },
      {
        type: 'p',
        text: "In peak season, street parking in Umhlanga is genuinely difficult. An apartment with a garage or undercover bay removes this stress entirely. If you are arriving on a December weekend, the difference between having allocated parking and not is significant. We flag parking arrangements clearly for every property - always check this detail before you book.",
      },
      {
        type: 'h2',
        text: 'Pools and Shared Facilities',
      },
      {
        type: 'p',
        text: "A pool makes a meaningful difference to a holiday with children - it gives younger guests a safe, supervised option when they are not ready for the sea. Complex pools tend to be heated and calmer than the ocean, which extends the swimming day. The Shades, Sea Lodge, and Beacon Rock all have excellent pool facilities. For guests without children, pool access is a pleasant addition but rarely the deciding factor.",
      },
      {
        type: 'h2',
        text: 'Asking the Right Questions',
      },
      {
        type: 'ul',
        items: [
          'Is there air conditioning in the bedrooms? (Summer nights can be warm and humid.)',
          'Is the Wi-Fi fibre or ADSL? (Increasingly matters for working guests.)',
          'How far is the walk to the beach - and is it flat?',
          'Is there a washing machine? (Essential for stays of more than five days.)',
          'What is the check-in process, and is there 24-hour contact available?',
        ],
      },
      {
        type: 'p',
        text: "We know every property we manage personally - and if you are not sure which one is right for your group, get in touch. Matching the right apartment to the right guests is something we have been doing for a long time, and it is one of the things we do best.",
      },
      {
        type: 'blockquote',
        text: '"We called to ask which apartment suited us best. They asked three questions, recommended one option, and it was perfect. We have gone back to the same unit three times."',
      },
    ],
  },

  {
    slug: 'new-year-getaway-umhlanga',
    title: 'Start the Year Right: New Year Getaways in Umhlanga',
    category: 'Travel',
    excerpt: "January is one of the best-kept secrets on the KZN coast. The crowds have thinned, the ocean is at its warmest, and Umhlanga slips back into its easy, unhurried rhythm. Here is how to make the most of it.",
    coverImage: 'https://pub-c515ece99fde425db8502f06def905f9.r2.dev/wp-content/uploads/2023/08/1-3.jpg',
    publishedAt: '2026-01-10',
    readingTime: 5,
    body: [
      {
        type: 'p',
        text: "The festive rush is over. The family has scattered back to Johannesburg and Pretoria. And Umhlanga, for a brief and glorious few weeks, belongs to the people who know to come in January. Water temperatures hover around 26–27 °C. The beach is wide and clean. Restaurants are no longer taking three-hour waits. This is the Umhlanga most visitors never see — and it is worth coming for.",
      },
      {
        type: 'h2',
        text: 'Why January Beats December',
      },
      {
        type: 'p',
        text: "December in Umhlanga is spectacular — and it shows. Every apartment is full, every parking bay is taken, and the promenade is shoulder-to-shoulder from sunrise to sunset. By the second week of January, the school-holiday crowd has largely gone home, rates drop, and availability opens up. The weather, if anything, improves: slightly fewer storms, longer clear days, and that deep summer warmth that makes even doing nothing feel like an achievement.",
      },
      {
        type: 'tip',
        label: 'Best value window',
        text: "Book between 10–31 January for the best combination of availability, lower rates, and uncrowded beaches. Most schools return in the third week of January, which is when things quiet down fastest.",
      },
      {
        type: 'h2',
        text: 'Set Intentions, Not Alarms',
      },
      {
        type: 'p',
        text: "A January Umhlanga break works best when it is unstructured. Sleep past seven. Walk the promenade before the heat builds. Swim, dry off, swim again. Spend an afternoon on the balcony doing absolutely nothing in particular. The point is not to see everything — it is to decompress properly before the year begins in earnest.",
      },
      {
        type: 'h2',
        text: 'A Few Things Worth Doing',
      },
      {
        type: 'ul',
        items: [
          'Sunrise walk to the lighthouse — the beach is yours at 6 am.',
          'Breakfast at one of the village cafés; January queues are short.',
          'An afternoon at Bronze Beach lagoon, especially good for young children.',
          'Dinner at any of the beachfront restaurants without a reservation — a January luxury.',
          'A day trip to Ballito (30 minutes north) for a change of scenery and excellent seafood.',
        ],
      },
      {
        type: 'h2',
        text: 'Choosing the Right Apartment',
      },
      {
        type: 'p',
        text: "January is a good time to go for something you might not stretch to in peak season. With rates lower and availability better, it is easier to secure a sea-facing unit or a property with a private braai. If you have been eyeing one of the larger apartments — something with three bedrooms and a full ocean view — January is when it becomes realistic.",
      },
      {
        type: 'blockquote',
        text: '"January in Umhlanga is the reward for everyone who had somewhere else to be in December."',
      },
    ],
  },

  {
    slug: 'winter-in-umhlanga',
    title: "Winter in Umhlanga: Why the Off-Season Is Worth It",
    category: 'Local Guide',
    excerpt: "Mild temperatures, empty beaches, whale sightings from the shore, and the best restaurant availability of the year — Umhlanga in winter is a different experience, and a quietly brilliant one.",
    coverImage: 'https://pub-c515ece99fde425db8502f06def905f9.r2.dev/wp-content/uploads/2025/01/1-3.jpg',
    publishedAt: '2026-06-01',
    readingTime: 6,
    body: [
      {
        type: 'p',
        text: "Most people think of Umhlanga as a summer destination. They are not wrong — but they are missing something. Winter on the KwaZulu-Natal north coast is unlike winter almost anywhere else in South Africa. The days are clear and sunny. Temperatures sit in the low-to-mid twenties. The sea, though cooler than in summer, is still swimmable for those with a reasonable cold tolerance. And the town, freed from the school-holiday crowds, becomes a genuinely pleasant place to move through at your own pace.",
      },
      {
        type: 'h2',
        text: 'The Weather',
      },
      {
        type: 'p',
        text: "Umhlanga's winter (June through August) is characterised by dry, clear days and cool nights. Daytime highs typically reach 20–24 °C — warm enough for the beach, comfortable enough for walking. The humidity that makes summer afternoons heavy is gone. Rain is rare. If you are coming from the Highveld, where winter means frost and brown grass and grey skies, arriving in Umhlanga in July feels like being let out early.",
      },
      {
        type: 'tip',
        label: 'Packing note',
        text: "Bring a light jacket or fleece for evenings — sea breezes can be cool after dark. Days, however, are comfortably t-shirt weather in most years.",
      },
      {
        type: 'h2',
        text: 'Whale Season',
      },
      {
        type: 'p',
        text: "This is the real headline. Between June and November, humpback whales migrate northward past Umhlanga on their way to their breeding grounds, then return south from August onwards. On a calm winter morning, it is not unusual to spot spouts and breaches from the beach, or even from a high-floor apartment balcony. The whales often pass surprisingly close to shore.",
      },
      {
        type: 'p',
        text: "For those who want to get closer, several operators run whale-watching charters from the Durban harbour. Trips run for approximately two hours and are conducted in accordance with South Africa's whale-watching regulations, which specify minimum approach distances to avoid disturbing the animals. Booking in advance is recommended.",
      },
      {
        type: 'h2',
        text: 'The Town Without the Crowds',
      },
      {
        type: 'p',
        text: "Winter Umhlanga is unhurried in a way that summer never quite manages. Tables at good restaurants are available without a week's notice. Parking on the beachfront is straightforward. The promenade in the early morning is yours, more or less, apart from the regular joggers and the occasional dog-walker. It is easier to appreciate the architecture of the village, the quality of the light, the sound of the sea — when you are not navigating around a crowd.",
      },
      {
        type: 'h2',
        text: 'What to Do in Winter',
      },
      {
        type: 'ul',
        items: [
          'Whale watching from the beach or the lighthouse point — peak season is July to October.',
          'Long lunches at beachfront restaurants — no queue, no rush.',
          'Walking the full promenade from Lagoon Beach to Bronze Beach without breaking a sweat.',
          'Gateway Theatre of Shopping for an afternoon — fully enclosed, great for a cooler day.',
          'Exploring the Village on foot — the boutiques and coffee shops are far more accessible off-season.',
        ],
      },
      {
        type: 'h2',
        text: 'Rates and Availability',
      },
      {
        type: 'p',
        text: "Low-season rates apply across most of our properties from June through July, making it the most affordable time of year to stay in Umhlanga. Properties that are frequently booked solid in December — particularly our larger sea-facing apartments — are often available at short notice in winter. If you have been considering a longer stay, a two- or three-week winter break is both practical and well-priced.",
      },
      {
        type: 'blockquote',
        text: '"I have come in December three times and in June twice. June wins, every time. The town is yours."',
      },
    ],
  },

  // ── JUNE ───────────────────────────────────────────────────────────────────

  {
    slug: 'whale-watching-umhlanga',
    title: 'Whale Watching in Umhlanga: Your Winter Guide',
    category: 'Local Guide',
    excerpt: "Every June, humpback whales begin passing the KwaZulu-Natal coast on their northward migration — and Umhlanga is one of the best places in South Africa to watch them from the shore.",
    coverImage: 'https://pub-c515ece99fde425db8502f06def905f9.r2.dev/wp-content/uploads/2025/01/1-3.jpg',
    publishedAt: '2026-06-23',
    readingTime: 5,
    body: [
      {
        type: 'p',
        text: "Each year between June and November, humpback whales migrate northward along the KwaZulu-Natal coastline on their way to warmer breeding grounds — and then return south again in the months that follow. The KZN coast sits directly in their path, and from Umhlanga's elevated promenade and sea-facing balconies, sightings are a near-daily occurrence at the peak of the season.",
      },
      {
        type: 'h2',
        text: 'When to Look',
      },
      {
        type: 'p',
        text: "The northward migration runs from June through August — this is when you are most likely to spot humpbacks close to shore, sometimes in groups, occasionally breaching. The southward return from September through November brings mothers with calves. Both phases are worth watching, but the June–August window tends to produce the most dramatic sightings.",
      },
      {
        type: 'tip',
        label: 'Best time of day',
        text: 'Early morning on a calm day gives the clearest viewing conditions. The sea surface is flatter, the light is good, and whales are often more active. Bring binoculars — sightings can be as close as a few hundred metres.',
      },
      {
        type: 'h2',
        text: 'Where to Watch From',
      },
      {
        type: 'ul',
        items: [
          'The Umhlanga promenade — elevated above the shore and stretching 2.5 km, it gives an unobstructed view of the ocean. Walk slowly and scan the horizon.',
          'The lighthouse headland — the rocky point at the north end of Main Beach offers height and a wide field of view.',
          'Bronze Beach — quieter and further north, with an open horizon and fewer people to look past.',
          'Your apartment balcony — any sea-facing upper-floor apartment is well-positioned. Humpbacks are large enough to spot without binoculars when they breach.',
        ],
      },
      {
        type: 'h2',
        text: 'What You Might See',
      },
      {
        type: 'p',
        text: "Humpback whales are the most commonly sighted species along this stretch of coast, recognisable by their long pectoral fins and habit of breaching — launching their full body clear of the water. Southern right whales are also occasionally spotted, identifiable by the callosities on their heads and the absence of a dorsal fin. Dolphins are a year-round presence and will often appear in the same area.",
      },
      {
        type: 'blockquote',
        text: '"We watched three humpbacks from the balcony for nearly an hour. It was completely unexpected and entirely unforgettable."',
      },
      {
        type: 'h2',
        text: 'Boat-Based Whale Watching',
      },
      {
        type: 'p',
        text: "For a closer encounter, several operators run whale-watching boat trips from Durban harbour, approximately 20 minutes south of Umhlanga. These trips go out specifically to find and follow the whales at a respectful distance, and on a good day you can be within metres of an animal the length of a bus. Trips typically run two to three hours — worth booking a day or two in advance during peak season.",
      },
      {
        type: 'tip',
        label: 'No trip needed',
        text: "Shore-based sightings from Umhlanga are genuinely common in winter. Before booking a boat trip, spend a morning on the promenade — you may not need to go any further.",
      },
      {
        type: 'h2',
        text: 'Winter Is Worth It',
      },
      {
        type: 'p',
        text: "Whale season coincides with Umhlanga's best winter weather — clear skies, low humidity, and temperatures in the low-to-mid twenties. The beaches are quieter, the restaurants are easier to get into, and low-season rates apply across most of our properties. If you have been considering a winter stay, this is the reason to book it.",
      },
    ],
  },

  {
    slug: 'sardine-run-kzn',
    title: "The Sardine Run: KwaZulu-Natal's Greatest Wildlife Spectacle",
    category: 'Wildlife',
    excerpt:
      "Every June and July, billions of sardines surge up the KZN coastline in one of nature's most dramatic migrations. Here's what it is, why it happens, and how to see it from Umhlanga.",
    coverImage:
      'https://pub-c515ece99fde425db8502f06def905f9.r2.dev/wp-content/uploads/2025/07/sardine-run.jpg',
    publishedAt: '2026-07-10',
    readingTime: 6,
    body: [
      {
        type: 'p',
        text: "It is billed as one of the greatest wildlife events on the planet, and for once the hype is justified. Every winter, billions of sardines migrate northward along the KwaZulu-Natal coast in a dense, churning mass that can stretch for kilometres. In their wake comes everything that eats them — Cape gannets diving from height, common dolphins herding the shoals, sharks cutting through from below, and humpback whales drawn in by the commotion. If you are staying in Umhlanga in July, you are right in the middle of it.",
      },
      {
        type: 'h2',
        text: 'Why Does It Happen?',
      },
      {
        type: 'p',
        text: "The sardines — technically South African pilchard — spawn in cold Agulhas Bank waters off the Eastern Cape each winter. When a cold current hugs the KZN coastline, it creates a corridor of suitable water temperature and the fish move north in vast numbers. The run typically begins around June and can continue into late July, though timing and intensity vary from year to year. Some years the cold current never quite reaches, and the run stays further out to sea. Other years it comes close enough to the shore that you can see the black mass of fish from the beach.",
      },
      {
        type: 'h2',
        text: 'What You Can See from Shore',
      },
      {
        type: 'p',
        text: "The most dramatic shore-based sightings happen when a bait ball forms close to the coast. Dolphins herd the sardines into a tight sphere near the surface, and then the gannets arrive — folding their wings and dropping from 20 metres or more in rapid succession, hitting the water like white darts. It is chaotic, loud, and over in minutes before the ball disperses and re-forms somewhere else. The Umhlanga promenade and the beach below the lighthouse both offer clear views north and south along the coast, and early morning is when activity tends to peak.",
      },
      {
        type: 'tip',
        label: 'What to bring',
        text: "Binoculars make a significant difference for shore-based viewing. Look for the gannets first — their plunge-diving is visible from a long distance and will lead your eye straight to the action below.",
      },
      {
        type: 'h2',
        text: 'Getting in the Water',
      },
      {
        type: 'p',
        text: "For those who want to be in the middle of it, Aliwal Shoal — about 90 minutes south of Umhlanga near Scottburgh — is the most celebrated dive site for sardine run encounters. Dive operators on the South Coast run blacktip shark dives and open-water sardine run trips throughout the season. If you are a certified diver, this is one of the most extraordinary things you can do in South Africa. Boats go out early, conditions permitting, and the window of opportunity in any given spot can be brief — so having a flexible schedule helps.",
      },
      {
        type: 'h2',
        text: 'Snorkelling and Boat Trips',
      },
      {
        type: 'p',
        text: "You do not need to be a diver to get close. Several operators run snorkel charters during the sardine season, and these can be just as rewarding when a shoal is at depth and a bait ball pushes toward the surface. Boat trips from Durban Harbour also go out to track the migration and, while they are less guaranteed than a guided dive, they cover a lot of water and give you a good chance of witnessing something remarkable.",
      },
      {
        type: 'h2',
        text: 'July Timing at a Glance',
      },
      {
        type: 'ul',
        items: [
          'The run is active from roughly mid-June to late July — peak action varies each year',
          'Shore sightings are most likely early morning when light is flat and seas are calm',
          'Dive and snorkel operators monitor conditions daily and will advise on whether to go out',
          'Umhlanga sits in the middle of the migration corridor — no long drives needed for shore-based viewing',
          'The whales that follow the sardines north add to the spectacle; binoculars will earn their keep',
        ],
      },
      {
        type: 'blockquote',
        text: '"We watched from the promenade for about twenty minutes before the dolphins arrived and then the whole thing just erupted. Gannets everywhere. I have never seen anything like it and we live five minutes away."',
      },
      {
        type: 'h2',
        text: 'Plan Around It',
      },
      {
        type: 'p',
        text: "The sardine run is one of the few reasons to deliberately choose July for a KZN holiday over the more obvious summer months. Combine it with quieter beaches, lower accommodation rates, and Durban's famously mild winter — clear days in the low twenties, almost no rain, low humidity — and July becomes one of the most underrated months on the calendar. If you are planning a stay and want to maximise your chances of seeing the run, aim for mid-July and keep your mornings free.",
      },
    ],
  },

  {
    slug: 'durban-july-umhlanga',
    title: "The Durban July: South Africa's Greatest Day Out, Right on Your Doorstep",
    category: 'Local Guide',
    excerpt:
      "The Durban July is one of Africa's premier horse racing events and the country's biggest fashion moment. If you are staying in Umhlanga, you are perfectly placed for it.",
    coverImage:
      'https://pub-c515ece99fde425db8502f06def905f9.r2.dev/wp-content/uploads/2025/07/durban-july.jpg',
    publishedAt: '2026-07-22',
    readingTime: 5,
    body: [
      {
        type: 'p',
        text: "On the last Saturday of July every year, Greyville Racecourse in Durban hosts one of the most celebrated days on the South African social calendar. The Durban July has been run since 1897 and today draws tens of thousands of people — some there for the racing, most there for the fashion, all of them there for the occasion. If you are staying in Umhlanga, you are about 20 minutes from the gates and perfectly placed to make a day of it.",
      },
      {
        type: 'h2',
        text: 'What Actually Happens',
      },
      {
        type: 'p',
        text: "The headline race — the Hollywoodbets Durban July Handicap — is a 2200-metre Group 1 race that attracts the best horses in the country and significant prize money. But if you asked most attendees what they came for, the racing would not be the first thing they mention. The Durban July is as much a fashion event as a sporting one. The Best Dressed competitions are fiercely contested and the outfits — elaborate hats, statement looks, and considerable creativity — are half the entertainment before a horse has even reached the starting gates.",
      },
      {
        type: 'h2',
        text: 'The Fashion Element',
      },
      {
        type: 'p',
        text: "Each year has a theme, and attendees take it seriously. The Best Dressed Lady and Best Dressed Gentleman competitions draw real crowds and the winners receive meaningful prizes. You will see everything from extravagant couture to sharp interpretations of the theme, and the spectacle in the stands and enclosures is as worth watching as anything on the track. If you are planning to dress up — and you should — sort your outfit well in advance. Milliners in KZN book out weeks beforehand.",
      },
      {
        type: 'tip',
        label: 'Ticket types',
        text: "Greyville has several enclosures at different price points. The Paddock and Grandstand areas give you good views of the horses and access to hospitality. Premium hospitality packages sell out early — book as soon as the race date is confirmed.",
      },
      {
        type: 'h2',
        text: 'Getting There from Umhlanga',
      },
      {
        type: 'p',
        text: "Greyville Racecourse is in central Durban, roughly 20 minutes from Umhlanga by car. On race day, traffic builds significantly in the hours before the main race, so leaving early is worth it. Rideshare and taxi services run throughout the day, which makes it easy to leave the car behind and enjoy the hospitality properly. Several Umhlanga hotels and apartments put on shuttle packages for the July — ask when you book.",
      },
      {
        type: 'h2',
        text: 'The Day Before and After',
      },
      {
        type: 'p',
        text: "The Durban July weekend has grown into more than a single day. The Friday before often has warm-up events and fashion previews, and the Sunday tends to be a quieter recovery day on the beach. If you are building a long weekend around the race, arriving Thursday or Friday gives you time to settle in, and staying through Sunday means you can decompress without rushing back on Saturday evening.",
      },
      {
        type: 'h2',
        text: 'Umhlanga After the Races',
      },
      {
        type: 'p',
        text: "Race day winds down in the late afternoon, and the Umhlanga restaurant strip picks up the evening from there. The beachfront and Village restaurants fill with people still in their finery, and the atmosphere on the last Saturday of July is unlike any other night in the Umhlanga calendar. Booking a table for dinner on race day is strongly advised — walk-ins are difficult.",
      },
      {
        type: 'ul',
        items: [
          'Dress to the theme — it is worth the effort and the atmosphere rewards it',
          'Book race tickets and hospitality early, especially for premium enclosures',
          'Leave Umhlanga before 10am to beat the worst of the traffic',
          'Consider a rideshare or shuttle to keep the day stress-free',
          'Book dinner before you go — restaurants fill fast on race day evening',
          'Build a long weekend around it — the Friday and Sunday are part of the occasion',
        ],
      },
      {
        type: 'blockquote',
        text: '"We had never been racing in our lives and ended up going three years in a row. It is one of those days that just has an energy to it — everyone is dressed up, everyone is in a good mood, and the racing is genuinely exciting even if you have no idea what you are doing."',
      },
      {
        type: 'h2',
        text: 'Plan Your Stay Around It',
      },
      {
        type: 'p',
        text: "The Durban July is the kind of event that turns a winter weekend into a proper occasion. Umhlanga gives you the beach, the restaurants, and the easy access to Greyville — without being in the thick of the city. If you have been thinking about a July stay, this is a good reason to lock in dates around the last weekend of the month.",
      },
    ],
  },

  {
    slug: 'umhlanga-lagoon-nature-reserve',
    title: "Umhlanga Lagoon Nature Reserve: The Hidden Walk Five Minutes from Your Apartment",
    category: 'Local Guide',
    excerpt:
      "Most visitors walk past it without knowing it exists. The Umhlanga Lagoon Nature Reserve — a protected strip of indigenous coastal forest, wetland, and shoreline — is one of the most rewarding things you can do in winter, and almost nobody does it.",
    coverImage:
      'https://pub-c515ece99fde425db8502f06def905f9.r2.dev/wp-content/uploads/2023/08/1-3.jpg',
    publishedAt: '2026-08-18',
    readingTime: 5,
    body: [
      {
        type: 'p',
        text: "At the northern end of Umhlanga's beachfront, past the lighthouse and just beyond Bronze Beach, the coastal suburbia abruptly stops. What begins is one of the last intact fragments of indigenous coastal dune forest on the KwaZulu-Natal north coast — the Umhlanga Lagoon Nature Reserve. Managed by eThekwini Municipality, the reserve protects 26 hectares of forest, wetland, estuarine habitat, and open beach, and it sits roughly five minutes on foot from several of the apartments we manage. Most of our guests never go in.",
      },
      {
        type: 'h2',
        text: 'Why It Is Worth Your Time',
      },
      {
        type: 'p',
        text: "The reserve offers something the beach itself cannot: stillness. Inside the forest canopy, the sound of the ocean drops away and is replaced by birdsong, the creak of milkwood trees, and the occasional rustle of something moving through the undergrowth. The path system is not long — the full loop takes around 45 minutes at a relaxed pace — but it covers an unusual amount of ecological variety for such a small area: open beach, the sheltered lagoon mouth where the Ohlanga River meets the sea, dense coastal forest, and a boardwalk section through the wetland.",
      },
      {
        type: 'h2',
        text: 'Getting There',
      },
      {
        type: 'p',
        text: "Walk north from the Umhlanga lighthouse along the beach until the developed shoreline ends — it takes about ten minutes. The reserve entrance is clearly marked at the top of the beach access steps. Alternatively, drive to the Bronze Beach car park off Lagoon Drive and enter from the northern end, which drops you into the forest almost immediately. There is no entrance fee.",
      },
      {
        type: 'h2',
        text: 'The Walk',
      },
      {
        type: 'p',
        text: "The most rewarding route enters from the beach side and moves inland through the forest before looping back via the boardwalk and lagoon. The canopy here is dominated by white milkwood — the same species that lines much of the Umhlanga promenade — with wild banana, coastal podberry, and a dense understorey that feels genuinely tropical. The path is uneven in places but not difficult; comfortable walking shoes are fine.",
      },
      {
        type: 'p',
        text: "The boardwalk section crosses the wetland and gives you a close view of the Ohlanga River's final stretch before it reaches the sea. In August and September, with low rainfall and clear water, the lagoon mouth is a particularly good spot to stop. Kingfishers work the edges. Grey herons stand in the shallows with the patience of people who have nowhere else to be.",
      },
      {
        type: 'tip',
        label: 'Best time to go',
        text: "Early morning in winter gives you the clearest light, the most active birdlife, and the best chance of having the forest almost entirely to yourself. The path can be slippery after rain — the dry winter months are the easiest conditions.",
      },
      {
        type: 'h2',
        text: 'The Birdlife',
      },
      {
        type: 'p',
        text: "The reserve's bird list is substantial for its size. Permanent residents include the purple-crested turaco — a spectacularly coloured bird that moves through the canopy like a rumour, heard more often than seen. Narina trogons have been recorded here. Mangrove kingfishers work the estuary edge. And along the beach section, terns and waders are reliably present in winter. If you are a birder, bring a field guide; if you are not, the reserve will give you a good reason to become one.",
      },
      {
        type: 'h2',
        text: 'Why August Is the Right Month',
      },
      {
        type: 'p',
        text: "The reserve is rewarding year-round, but August hits a particular sweet spot. The summer humidity is months away. The rain is minimal. The bush is dry-season clear — visibility through the forest is at its best, which makes spotting birds considerably easier. And the light on a clear August morning in KwaZulu-Natal is extraordinary: hard-edged and golden, the kind of light photographers come to Africa for. The path exits back onto the beach near the lighthouse, which, on a winter morning with a flat sea, is one of the better views in the country.",
      },
      {
        type: 'ul',
        items: [
          'No entrance fee — the reserve is open to the public during daylight hours.',
          'Bring water and binoculars; a field guide is optional but rewarding.',
          'The path is suitable for confident walkers; not ideal for pushchairs on the forest section.',
          'Keep to the marked paths — the dune vegetation is fragile and the forest is protected.',
          'Dogs are not permitted in the reserve.',
        ],
      },
      {
        type: 'h2',
        text: 'Back to the Beach',
      },
      {
        type: 'p',
        text: "The loop brings you out near the lagoon mouth at Bronze Beach — one of the best spots on the entire Umhlanga coastline for a quiet swim when conditions are calm. In winter the water is cooler than summer but still swimmable for those willing, and the lagoon itself is sheltered and popular with younger children who prefer a gentler current. Several of our Bronze Beach apartments are directly across the road from this point, which makes the whole circuit — apartment to forest to lagoon to sea — a genuinely excellent way to spend a winter morning.",
      },
      {
        type: 'blockquote',
        text: '"We walked in expecting five minutes and stayed for nearly an hour. A turaco flew over us about twenty metres up and we both just stopped. You forget this kind of thing exists two minutes from the beach."',
      },
      {
        type: 'p',
        text: "Umhlanga is easy to enjoy without ever leaving the promenade. But the Lagoon Nature Reserve is a reminder that the best things here are often the quieter ones — and that the walk worth taking is sometimes the one most people miss.",
      },
    ],
  },

  {
    slug: 'umhlanga-restaurants-guide',
    title: "Where to Eat in Umhlanga: A Local's Guide to the Best Restaurants",
    category: 'Local Guide',
    excerpt: "From beachfront casual to proper fine dining, Umhlanga's restaurant scene punches well above its size. Here are the spots worth knowing about — and a few things to keep in mind before you go.",
    coverImage: 'https://pub-c515ece99fde425db8502f06def905f9.r2.dev/wp-content/uploads/2023/08/1-3.jpg',
    publishedAt: '2026-08-13',
    readingTime: 6,
    body: [
      {
        type: 'p',
        text: "Umhlanga has more good restaurants per square kilometre than most South African towns twice its size. The combination of a wealthy residential base, consistent tourist traffic, and proximity to Durban has created a dining scene with genuine range — you can eat fresh sushi, a wood-fired steak, a proper curry, or the kind of unhurried breakfast that sets a holiday up correctly, all within a fifteen-minute walk of the beach.",
      },
      {
        type: 'h2',
        text: 'The Village',
      },
      {
        type: 'p',
        text: "The heart of Umhlanga dining is the Village — a compact cluster of restaurants, cafés, and bars around Chartwell Drive and the streets running off it. Tables spill onto pavements, the atmosphere on a Friday or Saturday evening is genuinely lively, and the range of options means even a group with differing preferences will find something. The Village is walkable from most of our beachfront apartments and is where most guests spend the majority of their evenings.",
      },
      {
        type: 'h2',
        text: 'Gateway and Oceans',
      },
      {
        type: 'p',
        text: "For sheer volume of choice, Gateway Theatre of Shopping — ten minutes inland — has a large food court and a solid selection of sit-down restaurants around its perimeter. Oceans Mall, newer and smaller, sits closer to the beach and has a handful of well-regarded options. Both are useful on rainy days or when the Village is fully booked, though the atmosphere is predictably more mall-like.",
      },
      {
        type: 'h2',
        text: 'What Umhlanga Does Well',
      },
      {
        type: 'ul',
        items: [
          'Seafood — fresh linefish, prawns, and calamari are staples done well across most menus.',
          'Breakfast and brunch — the café culture here is strong; expect proper coffee and long weekend menus.',
          'Curry — the KZN coast has some of the best Indian food in the country, and Umhlanga is no exception.',
          'Steaks — the red meat culture is alive and well; portions tend to be generous.',
          'Sundowners — several spots have rooftop or elevated decks with ocean views that are hard to argue with.',
        ],
      },
      {
        type: 'tip',
        label: 'Booking ahead',
        text: "In December and over long weekends, the best restaurants book out days in advance. If you have somewhere specific in mind, call ahead — walk-in tables are difficult to come by in peak season.",
      },
      {
        type: 'h2',
        text: 'A Note on Price',
      },
      {
        type: 'p',
        text: "Umhlanga sits at the upper end of the KZN dining price spectrum, but not unreasonably so. A main course at a mid-range restaurant runs between R180 and R280; fine dining starts around R350. The good news is that quality is generally consistent — it is hard to have a genuinely bad meal here, which cannot be said of every tourist town.",
      },
      {
        type: 'h2',
        text: 'Self-Catering and the Local Shops',
      },
      {
        type: 'p',
        text: "All our apartments are fully self-catering, and the local Pick n Pay and Checkers both stock everything you need for cooking in — including a solid selection of local wines, fresh produce, and braai supplies. The fish shop on Chartwell Drive is worth knowing about for fresh catch bought directly. Many guests settle into a rhythm of cooking most evenings and eating out two or three times — which is a comfortable and cost-effective way to holiday.",
      },
      {
        type: 'blockquote',
        text: '"We ate out every night and never had a bad meal. The hardest part was choosing where to go."',
      },
    ],
  },

  // ── OCTOBER ────────────────────────────────────────────────────────────────

  {
    slug: 'october-in-umhlanga',
    title: "October in Umhlanga: The Last Good Month Before Everyone Else Arrives",
    category: 'Travel',
    excerpt: "The sea is warm, the sun is reliable, and the December crowds are still six weeks away. October is the month that regular visitors keep to themselves — and for good reason.",
    coverImage: 'https://pub-c515ece99fde425db8502f06def905f9.r2.dev/wp-content/uploads/2023/08/1-3.jpg',
    publishedAt: '2026-10-13',
    readingTime: 6,
    body: [
      {
        type: 'p',
        text: "There is a category of Umhlanga guest that nobody talks about publicly but everyone notices: the people who come back in October, every year, without exception. They are not telling anyone about it. They book early, they take the same apartment they always take, and they spend a week experiencing Umhlanga at what many regulars consider its actual best — warm, uncrowded, and fully operational. This is that month.",
      },
      {
        type: 'h2',
        text: 'The Weather Gets It Right',
      },
      {
        type: 'p',
        text: "October sits at the point in the KwaZulu-Natal year where the spring warmth has accumulated into something genuinely summery without yet tipping into the heavy humidity that characterises December and January. Daytime temperatures typically run between 26 and 30 °C. The sea, which climbs steadily through September, hits around 22–24 °C by mid-October — warm enough for long afternoon swims and comfortable enough for children who object to any water that requires courage. The afternoon thunderstorms that arrive toward the end of the month are short and theatrical rather than the sustained downpours of high summer.",
      },
      {
        type: 'h2',
        text: 'The Ocean Is Ready',
      },
      {
        type: 'p',
        text: "October is when the Indian Ocean off Umhlanga becomes genuinely inviting. The transition from the cooler winter water is complete. The waves on Main Beach settle into the gentle, consistent swell that makes it one of the better family swimming beaches on the coast — nothing punishing, nothing underwhelming. The rocky headland around the lighthouse, which rewards snorkellers in calm conditions, is at its most accessible now: the winter swells are gone, the visibility is improving ahead of the full summer clarity, and the fish life that clusters around the rocks is active and worth seeing.",
      },
      {
        type: 'tip',
        label: 'Snorkelling note',
        text: "The rocks immediately north of the Umhlanga lighthouse are the best snorkelling spot on this stretch of coast. Go at high tide on a calm morning — October delivers both more reliably than any other spring month. Bring a mask and fins; there is nothing to buy on the beach.",
      },
      {
        type: 'h2',
        text: 'The Whales Have Not Quite Gone',
      },
      {
        type: 'p',
        text: "The main humpback migration is largely complete by October, but the tail of the southward run — mothers with late-season calves moving back toward Antarctica — can produce sightings well into the month. October whale sightings are less reliable than August or September, but more common than most visitors expect. A calm morning on the promenade with binoculars is still worth the effort. When they come, late-season sightings tend to be close to shore and unhurried — the urgency of the migration is over, and the mothers and calves move with a different quality of attention.",
      },
      {
        type: 'h2',
        text: 'Six Weeks Before It Changes',
      },
      {
        type: 'p',
        text: "The school holidays begin in earnest in the second week of December. Rates go up, availability drops, and the beach goes from pleasantly busy to properly crowded. In October, you are six weeks ahead of that. The apartments that are fully booked from the 10th of December onward are available. The restaurants that require advance booking in high season are taking same-day reservations. The parking on Lagoon Drive is not a problem. This is not a minor advantage — it is the whole point of coming in October.",
      },
      {
        type: 'h2',
        text: 'What October Does Better Than December',
      },
      {
        type: 'ul',
        items: [
          'The beach without the umbrella negotiation — you choose where you sit.',
          'Restaurants at their attentive best — fully staffed, unhurried, bookable on the night.',
          'Parking within two minutes of the beach, on any day of the week.',
          'The promenade at 5 pm as a walk rather than a crowd-management exercise.',
          'Sea temperatures warm enough for a full afternoon swim without the summer humidity overhead.',
          'Shoulder-season rates on properties that cost significantly more in six weeks.',
        ],
      },
      {
        type: 'h2',
        text: 'A Word on the Light',
      },
      {
        type: 'p',
        text: "October light on the KwaZulu-Natal coast has a quality that is difficult to describe and easy to remember. The sun is already high and strong, but the atmosphere is cleaner than in summer — lower humidity means the distances are sharp and the colours are saturated. The lighthouse at 6 pm. The lagoon at Bronze Beach in the late afternoon. The sea from a high-floor balcony on a clear morning. These are things worth building a trip around.",
      },
      {
        type: 'h2',
        text: 'Choosing the Right Apartment',
      },
      {
        type: 'p',
        text: "October is one of the best months to secure a property you might not be able to get in December. The larger sea-facing apartments — those with full ocean views, private braai balconies, and multiple bedrooms — are available and well-priced. If you have a group of six or eight who want to share something special rather than book separate rooms in a hotel, this is the window. Our Bronze Beach units, the upper floors at Sea Lodge, and the larger Shades apartments all become genuinely accessible in October in a way they simply are not from mid-December onward.",
      },
      {
        type: 'blockquote',
        text: '"We discovered October by accident — a December booking fell through and we had to shift. Three years later we have not gone back to December. The town is quieter, the sea is warm, and we always get the apartment we want."',
      },
      {
        type: 'p',
        text: "The people who know about October are not going to start talking about it now. But if you have been trying to find a version of Umhlanga that feels like what people say it is — warm, relaxed, beautiful, and genuinely easy — this is the month. It will not stay a secret forever.",
      },
    ],
  },

  {
    slug: 'dolphins-at-umhlanga',
    title: "Dolphins at Umhlanga: The Wildlife Sighting You Will See Without Even Trying",
    category: 'Wildlife',
    excerpt: "Common and bottlenose dolphins are a near-daily presence off the Umhlanga coast in spring and summer — surfing the bow waves of fishing boats, riding the shorebreak, and occasionally swimming alongside people in the water. No boat required.",
    coverImage: 'https://pub-c515ece99fde425db8502f06def905f9.r2.dev/wp-content/uploads/2023/08/1-3.jpg',
    publishedAt: '2026-10-26',
    readingTime: 5,
    body: [
      {
        type: 'p',
        text: "The first thing most visitors notice on the Umhlanga promenade is the sea. The second thing, usually within the first morning, is the dolphins. Common and bottlenose dolphins are a near-constant presence along this stretch of the KwaZulu-Natal coast — moving in pods of anywhere from a handful to several hundred, surfing the shorebreak, working the inshore current, and occasionally coming close enough to the beach that you can hear them breathe. It is one of those things that sounds like tourist brochure language until you are standing there watching it happen.",
      },
      {
        type: 'h2',
        text: 'Why So Many Dolphins?',
      },
      {
        type: 'p',
        text: "The KwaZulu-Natal north coast sits at the intersection of the warm Agulhas Current and the rich upwellings that bring nutrients to the inshore zone. The result is a food-dense stretch of ocean — sardines, anchovies, mullet, and a rotating cast of other prey species that keep dolphin populations well-fed and resident year-round. Common dolphins (Delphinus delphis) and bottlenose dolphins (Tursiops truncatus) are both regularly sighted; Indian Ocean humpback dolphins, a much rarer inshore species, are also recorded here on occasion.",
      },
      {
        type: 'h2',
        text: 'When and Where to Look',
      },
      {
        type: 'p',
        text: "The honest answer is: almost anywhere, almost any time. But early morning gives the best conditions — a flat sea, low glare, and dolphins that tend to be actively feeding rather than resting. The Umhlanga promenade is the obvious starting point. Walk slowly, scan the water between the shark net buoys and the horizon, and watch for the distinctive dark arc of a dorsal fin followed by the next, and the next — dolphins rarely travel alone. The headland beside the lighthouse, which offers slightly more elevation, is the best single vantage point on the coast.",
      },
      {
        type: 'tip',
        label: 'Best viewing spot',
        text: "The rocks at the lighthouse point give you elevation and a wide view north and south. Arrive before 8 am when the sea is at its calmest, and scan slowly — the first sighting is usually a splash or a fin that you almost miss. Once your eye adjusts, you will start seeing them everywhere.",
      },
      {
        type: 'h2',
        text: 'Spring and Summer Are Peak Season',
      },
      {
        type: 'p',
        text: "Dolphins are present year-round, but October through March sees the largest and most visible pods. The warming water draws prey fish inshore in greater numbers, and the dolphins follow. It is not unusual in late October and November to see pods of fifty or more animals working the shorebreak at Main Beach — leaping, bow-riding the swells, and occasionally surfing the same waves as the people in the water beside them. The overlap between dolphins and swimmers is one of those genuinely unexpected wildlife encounters that Umhlanga delivers without any planning on your part.",
      },
      {
        type: 'h2',
        text: 'Swimming With Dolphins',
      },
      {
        type: 'p',
        text: "It happens more often than you would expect. Bottlenose dolphins in particular will approach swimmers and snorkellers, and the rocky area north of the lighthouse — accessible at high tide with a mask and fins — occasionally produces close encounters with small inshore pods. There is no guarantee and no operator involved; it is simply what happens when you are in the water in a place with a healthy dolphin population. Snorkelling at the lighthouse rocks in spring and coming up eye-to-eye with a bottlenose is not something you forget quickly.",
      },
      {
        type: 'h2',
        text: 'Dolphins and the Sardine Run',
      },
      {
        type: 'p',
        text: "In June and July, when the sardine run pushes up the coast, dolphins are the primary architects of the bait balls that make the event so spectacular. Common dolphins, sometimes in groups of hundreds, herd sardines into tight spheres near the surface — which then attracts the gannets diving from above and the sharks cutting in from below. The dolphins are the reason any of the visible surface action happens. Even in spring, when the sardine run is months away, watching a pod of common dolphins work an inshore shoal gives you a small version of that same extraordinary coordination.",
      },
      {
        type: 'blockquote',
        text: '"We were walking the promenade on the first morning and there were about thirty dolphins right there, just inside the shark nets. My daughter stood completely still for ten minutes watching them. I think it was the moment the holiday became real."',
      },
      {
        type: 'h2',
        text: 'From the Balcony',
      },
      {
        type: 'p',
        text: "One of the quieter pleasures of staying in a sea-facing apartment in Umhlanga is the wildlife that arrives without announcement. Dolphins are visible from any high-floor balcony on a calm morning, particularly in spring when they work the inshore zone actively. The upper floors of Sea Lodge, Bronze Beach, and the Shades all face the right direction. Binoculars will extend your viewing range significantly — but even without them, a large pod of common dolphins travelling at speed is hard to miss.",
      },
      {
        type: 'h2',
        text: 'A Note on Responsible Watching',
      },
      {
        type: 'ul',
        items: [
          'If dolphins approach you in the water, remain calm and passive — let them lead.',
          'Do not attempt to touch or feed dolphins; it habituates them to humans and creates risks for both.',
          'Boat operators are required to observe a 50-metre minimum approach distance; shore-based encounters involve no such restriction, but the same principle of not crowding applies.',
          'The presence of dolphins near the shark nets does not indicate that the nets are failing — dolphins and sharks often occupy the same water.',
        ],
      },
      {
        type: 'p',
        text: "Umhlanga offers a lot. But the dolphins — visible, unscheduled, and entirely unimpressed by your presence — are among the things that visitors remember most. Pack binoculars. Walk the promenade early. The show runs daily.",
      },
    ],
  },

  // ── NOVEMBER ───────────────────────────────────────────────────────────────

  {
    slug: 'turtle-season-kzn-coast',
    title: "Turtle Season: The Night Drive That Changes Everything",
    category: 'Wildlife',
    excerpt: "Every November, loggerhead and leatherback turtles haul themselves up the beaches of the iSimangaliso Wetland Park to nest — one of the most extraordinary wildlife events in Africa, two and a half hours north of Umhlanga.",
    coverImage: 'https://pub-c515ece99fde425db8502f06def905f9.r2.dev/wp-content/uploads/2023/08/1-3.jpg',
    publishedAt: '2026-11-14',
    readingTime: 5,
    body: [
      {
        type: 'p',
        text: "The guide cuts the lights and you roll slowly down a sand track in absolute dark. Somewhere ahead, on a beach that has looked the same for a hundred million years, a loggerhead turtle the size of a coffee table is pulling herself out of the Indian Ocean to lay eggs. The iSimangaliso Wetland Park night turtle tours are one of those wildlife experiences that feel genuinely improbable right up until they are happening — and then feel like the most obvious thing in the world. November is when they begin.",
      },
      {
        type: 'h2',
        text: 'The Two Species',
      },
      {
        type: 'p',
        text: "The KwaZulu-Natal north coast is the primary nesting ground in Africa for two of the ocean's most ancient animals. Loggerhead turtles (Caretta caretta) — powerful, wide-headed, and rust-brown — nest in numbers along these beaches from November through January, returning to the same stretch of shore where they were born, often after journeys of several thousand kilometres. Leatherback turtles (Dermochelys coriacea) — the largest reptile on Earth, reaching up to 900 kg — also nest here, in smaller numbers but to no less dramatic effect. Seeing either species at close range on a guided beach walk at night is something most people describe as a turning point. The scale alone is arresting; the ancientness of the whole situation stops you properly.",
      },
      {
        type: 'h2',
        text: 'The iSimangaliso Wetland Park',
      },
      {
        type: 'p',
        text: "Africa's first UNESCO World Heritage Site is about 2.5 hours north of Umhlanga along the N2 — close enough for a long day trip, better as a two-night stay. The park encompasses Lake St Lucia, the iSimangaliso estuary, the Sodwana Bay reefs, and the stretch of wilderness beach where the turtles nest. The town of St Lucia — small, low-key, and completely oriented toward the bush and the sea — is the base. The night turtle tours depart from Bhanga Nek, the most accessible nesting beach, and are run by KZN Wildlife-registered operators with strict protocols: no white lights on the beach, strict group sizes, guides who know the animals by season and habit.",
      },
      {
        type: 'tip',
        label: 'Book well ahead',
        text: "Turtle tour places are limited by regulation — group sizes are capped to protect the nesting turtles — and the November slots go quickly. Book your guided tour before you book your accommodation in St Lucia. The tours typically depart around 9 pm and return near midnight. Warm layers for the drive back.",
      },
      {
        type: 'h2',
        text: 'What the Tour Involves',
      },
      {
        type: 'p',
        text: "You drive in convoy to the nesting beach and wait in the dark — sometimes for twenty minutes, sometimes longer — until a scout locates a female on the beach. The timing is deliberate: approaching too early disturbs the turtle before she has begun laying; once she is in the laying trance, she is calm and largely oblivious to quiet human observers. The guide positions the group and uses a red-filtered torch to show you the eggs dropping — white, round, the size of ping-pong balls — into the chamber she has excavated with her back flippers. The count typically reaches eighty to a hundred and twenty before she begins covering them. Then she turns, orients herself by the horizon light off the sea, and heads back down the beach. The whole thing takes about an hour and leaves a silence in the group that no one seems to want to break.",
      },
      {
        type: 'h2',
        text: 'The Drive North From Umhlanga',
      },
      {
        type: 'p',
        text: "The N2 north of Umhlanga is one of the better drives in KwaZulu-Natal — the road climbs through cane fields and crosses the Tugela at the old pont before opening out onto the Zululand coastal plain. The turn-off to St Lucia and iSimangaliso is well-signposted. Leave Umhlanga by mid-morning, stop in Mtunzini for coffee, and arrive at St Lucia in time for lunch and an afternoon on the estuary before the tour that night. The drive back the following morning takes roughly the same time.",
      },
      {
        type: 'h2',
        text: 'The Season',
      },
      {
        type: 'ul',
        items: [
          'Nesting season runs November through January; hatchlings emerge from January through March.',
          'Peak nesting activity is typically December and early January — but November tours are less crowded and the full season stretches ahead of you.',
          'Leatherback sightings are rarer and not guaranteed; loggerhead encounters are reliable on a good November night.',
          'The St Lucia estuary offers hippo and crocodile boat tours during the day — a sensible addition to any overnight trip.',
          'Sodwana Bay, 90 minutes further north, is one of the top coral reef dive sites in Africa — worth extending the trip for certified divers.',
        ],
      },
      {
        type: 'blockquote',
        text: '"We went on a Thursday in mid-November — quiet, just our family and two other couples. The guide found a loggerhead within fifteen minutes. She was enormous. My kids are teenagers and they went completely silent. I think that is the highest possible review."',
      },
      {
        type: 'p',
        text: "Umhlanga makes an excellent base for exploring the KwaZulu-Natal north coast — and the turtle tour is the reason November outranks every other month on a list of things worth doing within a few hours of the beach. The sea will be there when you get back.",
      },
    ],
  },

  {
    slug: 'november-in-umhlanga',
    title: "November in Umhlanga: Summer Without the Noise",
    category: 'Travel',
    excerpt: "By November, the sea has stopped making you think about it and started making you stay in it. The summer is fully here — warm, clear, and not yet crowded. This is the window.",
    coverImage: 'https://pub-c515ece99fde425db8502f06def905f9.r2.dev/wp-content/uploads/2023/08/1-3.jpg',
    publishedAt: '2026-11-26',
    readingTime: 5,
    body: [
      {
        type: 'p',
        text: "In October you can feel summer approaching. In November it has arrived — and in Umhlanga, that arrival has a particular quality. The Indian Ocean is at 25–27 °C. The evenings are warm enough to eat outside without thinking about it. The restaurants are running at full capacity and enjoying it. The beach, in the last week of November, has the energy of a place that knows something good is coming — without yet having to manage the consequences. This is the best version of Umhlanga's summer, and it lasts for about six weeks.",
      },
      {
        type: 'h2',
        text: 'The Sea in November',
      },
      {
        type: 'p',
        text: "Water temperature in the high twenties is a qualitatively different thing from water temperature in the low twenties. By November, the Indian Ocean off Umhlanga has accumulated enough warmth that the sea stops being a destination and becomes a default — something you end up in several times a day without having planned it. The visibility is excellent ahead of the summer plankton bloom, the waves on Main Beach are consistent and gentle, and the marine life is at its most active. Dolphins are a near-daily presence inshore; the rocks around the lighthouse are worth a morning with a mask and fins.",
      },
      {
        type: 'h2',
        text: 'What the Town Feels Like',
      },
      {
        type: 'p',
        text: "Late November has a specific energy in Umhlanga — the town is awake and fully operational, but it has not yet had to absorb the volume that arrives from the second week of December. The restaurants are at their attentive best: fully staffed, creative with their menus, and still able to give you a window table on the night. The promenade in the late afternoon is busy without being a crowd-management exercise. Parking within two minutes of the beach is not yet something you need to plan around. It is summer on its own terms — which is a rarer thing than it sounds.",
      },
      {
        type: 'h2',
        text: 'The Afternoon Storms',
      },
      {
        type: 'p',
        text: "November brings the first of the KwaZulu-Natal summer thunderstorms — brief, theatrical, and often spectacular. They typically build over the Berea ridge through the early afternoon and arrive at the coast around 3 or 4 pm with a wind change, a darkening of the sky, and a rain that is as warm as the sea. Within an hour they are gone, the air is clean and 10 degrees cooler, and the beach empties and refills with people who had retreated to their apartments. The evening light after a November storm is some of the most vivid the coast produces.",
      },
      {
        type: 'tip',
        label: 'Work with the storms',
        text: "Build the storm window into your day: late morning and early afternoon on the beach, a long lunch while the rain passes, and a late afternoon back on the sand when it clears. The sea after a November storm is calm, freshly lit, and usually free of jellyfish.",
      },
      {
        type: 'h2',
        text: 'What November Does Better Than December',
      },
      {
        type: 'ul',
        items: [
          'Sea temperature at its sweetest point — warm enough to stay in all afternoon, without the high-summer heat overhead.',
          'Restaurants bookable without a week\'s notice; tables outside; service that is glad to see you.',
          'The beach still has space — your chosen spot, your towels, no negotiations.',
          'Properties that will be fully booked from the 10th of December are available and well-priced.',
          'The promenade at 6 pm as a walk rather than a procession.',
          'A town that is fully in summer mode without having tipped into festive-season management.',
        ],
      },
      {
        type: 'h2',
        text: 'The December Inflection Point',
      },
      {
        type: 'p',
        text: "Something changes around the 10th of December — a volume threshold that Umhlanga crosses every year around the same time. It is not that the town becomes unpleasant; it is simply that the ease disappears. Tables require booking. Parking requires planning. The beach requires arriving early. November sidesteps all of this. The same sea, the same restaurants, the same lighthouse at dusk — just without the queues. If you have flexibility in your schedule and have only ever visited in peak season, November is the most useful thing we can tell you about.",
      },
      {
        type: 'blockquote',
        text: '"We came for a long weekend at the end of November on a friend\'s recommendation. By the second afternoon we were changing our flights and staying the week. The sea was perfect, we got a table at Ile Maurice on two hours\' notice, and we had the promenade almost to ourselves at sunrise. We will not be making the same mistake of booking December again."',
      },
      {
        type: 'p',
        text: "The summer Umhlanga is famous for starts in November. The version without the crowds ends when December arrives. That window — warm, clear, easy — is exactly the right length for a week that feels like it lasted longer.",
      },
    ],
  },

  // ── DECEMBER ───────────────────────────────────────────────────────────────

  {
    slug: 'christmas-in-umhlanga',
    title: "Christmas in Umhlanga: How to Do the Festive Season Well",
    category: 'Travel',
    excerpt: "The town is full, the sea is warm, and the whole country seems to have come to the coast at once. Here is how to enjoy Umhlanga at its busiest — and still feel like you are on holiday.",
    coverImage: 'https://pub-c515ece99fde425db8502f06def905f9.r2.dev/wp-content/uploads/2023/08/1-3.jpg',
    publishedAt: '2026-12-19',
    readingTime: 5,
    body: [
      {
        type: 'p',
        text: "By the third week of December, Umhlanga has fully changed gear. Cars with Gauteng plates line the side streets, the promenade is busy from first light, and every balcony along the beachfront seems to have a braai going by late afternoon. This is the South African summer holiday at full volume — and for all the talk of crowds, there is a reason so many families come back to it year after year. The sea is warm, the days are long, and the whole town has the easy, generous mood of a place where nobody has to be anywhere. The trick is simply to know how the festive season works, and to plan around it.",
      },
      {
        type: 'h2',
        text: 'Mornings Are Everything',
      },
      {
        type: 'p',
        text: "The single most useful thing to know about December in Umhlanga is that the day belongs to early risers. At 6 am the beach is cool, the light is soft and gold over the lighthouse, and the sand is yours to choose from. Swim, walk the promenade, have breakfast with a sea view — and by the time the main wave of beachgoers arrives around ten, you have already had the best part of the day. The midday hours are for shade, a long lunch, or the cool of the apartment. Late afternoon brings the second window: the heat softens, the crowds begin to drift home, and the beach takes on that unhurried, end-of-day feeling again.",
      },
      {
        type: 'tip',
        label: 'Swim between the flags',
        text: "Umhlanga's main beaches are patrolled by lifeguards over the festive season, and the flags move with the conditions each day. Always swim between them, keep a close eye on children in the shore break, and ask the lifeguards if you are unsure about currents. If the wind swings to the north-east, watch out for bluebottles washed onto the sand.",
      },
      {
        type: 'h2',
        text: 'Book Ahead, Then Book Again',
      },
      {
        type: 'p',
        text: "In November you can walk into most Umhlanga restaurants on the night. In late December, that is no longer true. The popular spots in the Village and along the beachfront book out days in advance for dinner, and Christmas Eve, Christmas Day and New Year's Eve are often full weeks ahead. If there is a particular table you want — a sunset seat, a special occasion dinner, a family lunch for twelve — call as soon as you know your dates. For everything else, an early dinner at 6 pm is far easier to secure than the 8 pm rush, and the evening light is better anyway.",
      },
      {
        type: 'h2',
        text: 'A Self-Catering Christmas',
      },
      {
        type: 'p',
        text: "One of the quiet joys of a self-catering apartment at Christmas is that you get to do the day exactly your way. Some families keep it traditional, with a gammon and all the trimmings; many more go full coastal — prawns and line fish on the braai, a big salad, cold drinks on the balcony, and a swim between courses. Either way, a full kitchen and a sea view make Christmas lunch feel like an occasion without anyone having to leave the building.",
      },
      {
        type: 'ul',
        items: [
          'Do your big Christmas shop early in the week — supermarkets get very busy on the 23rd and 24th.',
          'Order seafood or a gammon in advance if you have your heart set on something specific.',
          'Stock up on ice, water and cold drinks on arrival; you will go through more than you think.',
          'Check what your apartment provides — braai, cooler box, beach umbrella — before you buy duplicates.',
          'Keep Christmas Day simple: a morning swim, a long lunch, and an afternoon nap is a very good plan.',
        ],
      },
      {
        type: 'h2',
        text: 'Getting Around',
      },
      {
        type: 'p',
        text: "Traffic is the one part of the festive season that tests everyone's patience. The roads into the Village, around Gateway and along the M4 slow considerably in the late morning and late afternoon. If you are staying close to the beach, the simplest solution is to park the car and walk — most of what you need is within reach on foot. For trips to the mall, go when it opens rather than in the afternoon. And for day trips up or down the coast, leave early and come home before the late-afternoon rush.",
      },
      {
        type: 'h2',
        text: 'Looking After Yourself in the Heat',
      },
      {
        type: 'p',
        text: "The December sun on the KwaZulu-Natal coast is stronger than many visitors expect, and the humidity can make a warm day feel considerably hotter. Sunscreen, hats and plenty of water are not optional, especially for children. The afternoon thunderstorms that roll in off the hills are part of the summer rhythm — usually short, often dramatic, and a welcome cool-down. When the lightning starts, leave the water and the beach and wait it out indoors; it rarely lasts long.",
      },
      {
        type: 'h2',
        text: 'Finding the Quiet Moments',
      },
      {
        type: 'p',
        text: "Even at the height of the season, Umhlanga has its calm corners. The boardwalk through the Umhlanga Lagoon Nature Reserve is cool and shaded in the morning. The northern end of the beach is noticeably quieter than the stretch below the lighthouse. And the hour after sunset, when families head in for dinner, the promenade empties out into something close to peaceful. The festive season is not about avoiding the crowd entirely — it is about knowing when to step out of it.",
      },
      {
        type: 'blockquote',
        text: '"We have spent Christmas in Umhlanga for six years running now. The kids still talk about the year we had prawns on the balcony and watched a thunderstorm come in over the sea during pudding. We swim at sunrise, do lunch at the apartment, and only go out once the day cools down. It has become our tradition."',
      },
      {
        type: 'p',
        text: "December in Umhlanga is busy, warm, loud and joyful — the coast at its most alive. Come with a plan, rise early, book what matters, and leave room for long afternoons that go nowhere in particular. From all of us at Umhlanga Accommodations, we wish you a very happy festive season, and we look forward to welcoming you to the coast.",
      },
    ],
  },

  // ── SEPTEMBER ──────────────────────────────────────────────────────────────

  {
    slug: 'spring-in-umhlanga',
    title: "Spring in Umhlanga: Why September Is the Season Worth Booking",
    category: 'Travel',
    excerpt: "The whales are heading south with calves, the jacarandas are in bloom inland, and the beach is warming up again — without the December crowds. September is quietly one of Umhlanga's best months.",
    coverImage: 'https://pub-c515ece99fde425db8502f06def905f9.r2.dev/wp-content/uploads/2023/08/1-3.jpg',
    publishedAt: '2026-09-05',
    readingTime: 5,
    body: [
      {
        type: 'p',
        text: "There is a particular quality to Umhlanga in September that is difficult to pin down and easy to miss if you only ever come in December. The town is emerging from its quietest months. The sea temperature is climbing back toward its summer peak. The days are lengthening noticeably. And the beach — still uncrowded, still easy to park near — is beginning to feel like the reason people move to the north coast in the first place.",
      },
      {
        type: 'h2',
        text: 'The Weather in September',
      },
      {
        type: 'p',
        text: "September sits at the hinge point of the KwaZulu-Natal year. Winter is done — the cool, dry conditions of July and August give way to warmer days and the first hints of the summer humidity that arrives properly in November. Daytime temperatures typically reach 24–27 °C, with overnight lows still comfortable in the low twenties. The sea, which bottoms out around 20 °C in August, starts climbing again — swimmable for most people by mid-September, and genuinely warm by month's end.",
      },
      {
        type: 'p',
        text: "You may get the first spring thunderstorms in the second half of the month — short, intense afternoon bursts that clear quickly and leave the air feeling clean and salt-sharp. They are nothing like the sustained summer rainfall that sometimes pins you indoors in January. In September, weather is almost entirely on your side.",
      },
      {
        type: 'h2',
        text: 'The Whales Are Still Here',
      },
      {
        type: 'p',
        text: "September sits in the second half of the humpback migration — the southward return. This is when mothers travel back toward Antarctica with calves born during the winter breeding season, and these pairs are reliably closer to shore and more visible than the northward-migrating adults of earlier in the season. The calves are curious and active at the surface, and watching one roll and spy-hop alongside its mother from the Umhlanga promenade is one of those experiences that stays with people.",
      },
      {
        type: 'tip',
        label: 'Whale watching in September',
        text: "The lighthouse headland and Bronze Beach are the best shore-based viewing points. Go early morning for calm conditions and the best light. Binoculars are worth carrying — mothers with calves are often moving slowly and can be watched for extended periods.",
      },
      {
        type: 'h2',
        text: 'The Beach Without the Crowds',
      },
      {
        type: 'p',
        text: "This is the point most people underestimate. The school-holiday season begins in earnest in December, and the gap between when the weather gets good (September) and when the crowds arrive is a window that regular visitors guard carefully. Main Beach in September is not empty — it is used, and it is lively — but you will not be negotiating your way through packed umbrellas. Parking is straightforward. The promenade at 5 pm has room to breathe. The restaurants are excellent and bookable.",
      },
      {
        type: 'h2',
        text: 'Rates and Availability',
      },
      {
        type: 'p',
        text: "September sits in the shoulder season for most of our properties — not the rock-bottom rates of July, but meaningfully lower than the December peak. It is also one of the more available months for the larger apartments that are snapped up immediately for school holidays. If you have had your eye on a three-bedroom sea-facing unit and could not secure it for Christmas, September is the month to try.",
      },
      {
        type: 'h2',
        text: 'What to Do',
      },
      {
        type: 'ul',
        items: [
          'Morning whale watching from the promenade — mothers with calves are most active in September.',
          'Long beach walks in the warming spring sun, without the summer heat.',
          'A day trip to the Midlands Meander — the spring wildflowers in the KZN midlands are excellent in September.',
          'Dinner at restaurants you could not book in January — tables are available, staff are attentive.',
          'An early evening braai on the balcony as the days lengthen and the temperature holds.',
        ],
      },
      {
        type: 'blockquote',
        text: '"We came in September on a friend\'s recommendation and have not booked December since. The beach, the weather, the whales — it has everything, and you can actually enjoy it."',
      },
      {
        type: 'p',
        text: "September is the season that rewards the guests who look past the school-holiday calendar. The same coastline, the same restaurants, the same warm Indian Ocean — with the added bonus of a whale or two off the point, and the whole town still quietly to yourself.",
      },
    ],
  },

  {
    slug: 'heritage-day-umhlanga',
    title: "Heritage Day in Umhlanga: South Africa's Greatest Braai, Right on the Coast",
    category: 'Local Guide',
    excerpt: "The 24th of September is Heritage Day — known to most South Africans simply as National Braai Day. Here is how to celebrate it properly in Umhlanga, with the ocean in front of you and a fire going.",
    coverImage: 'https://pub-c515ece99fde425db8502f06def905f9.r2.dev/wp-content/uploads/2024/09/1a-1.jpg',
    publishedAt: '2026-09-15',
    readingTime: 5,
    body: [
      {
        type: 'p',
        text: "On the 24th of September every year, South Africa celebrates Heritage Day — a public holiday officially dedicated to the country's cultural diversity. In practice, most South Africans celebrate it the same way: by lighting a fire, cooking meat, and spending the day with people they like. The braai has become the unofficial national symbol, and for one afternoon a year the whole country smells of woodsmoke and the good sense of not having anywhere else to be.",
      },
      {
        type: 'h2',
        text: 'Why Umhlanga Is an Excellent Place to Braai',
      },
      {
        type: 'p',
        text: "Umhlanga in late September is about as good as braai weather gets. The days are warm without the summer humidity — typically 25–28 °C by afternoon — and the sea breeze that picks up from around 4 pm keeps things comfortable without being cold. Almost all our apartments have braai facilities, whether a built-in Weber on the balcony, a communal braai area in the complex, or a proper hardwood setup with a cast-iron grid. The combination of a sea view, a fire, and a Heritage Day afternoon is difficult to improve on.",
      },
      {
        type: 'h2',
        text: 'What to Cook',
      },
      {
        type: 'p',
        text: "The traditional Heritage Day braai is democratic — boerewors, chops, and chicken on the fire, with pap or potato salad and chakalaka on the side. But Umhlanga adds a coastal dimension worth taking advantage of. The fish shops on Chartwell Drive do fresh linefish and prawns throughout the week; Heritage Day sees them busy, so go the morning before to get the pick of the catch. Whole yellowtail on the fire, basted simply with lemon and garlic, is a different experience to the Highveld braai — and a better one, most years.",
      },
      {
        type: 'tip',
        label: 'Braai supply tip',
        text: "Pick up charcoal or hardwood the day before Heritage Day — the Chartwell Centre Pick n Pay and the local hardware stores stock up but can run low by the afternoon of the 23rd. Hardwood (rather than charcoal briquettes) gives better heat and flavour for fish.",
      },
      {
        type: 'h2',
        text: 'Heritage Day on the Beach',
      },
      {
        type: 'p',
        text: "The beach itself takes on a particular atmosphere on Heritage Day. Families set up from early morning with portable braais and umbrellas, children run between the waves and the food, and the promenade develops an easy, convivial energy that is hard to manufacture any other time of year. It is one of those days when Umhlanga feels less like a holiday destination and more like a community — everyone outside, everyone fed, everyone content.",
      },
      {
        type: 'p',
        text: "Note that open fires are not permitted on the beach itself, but the grassed areas along the promenade and the braai facilities in apartment complexes are well-used on the day. The beach is for the afternoon swim.",
      },
      {
        type: 'h2',
        text: 'What the Restaurants Are Doing',
      },
      {
        type: 'p',
        text: "Several of the Umhlanga Village restaurants run Heritage Day specials — themed menus, outdoor setups, and braai-specific offerings that make eating out on the day genuinely worth considering if you want to leave the fire-lighting to someone else. Ile Maurice typically has a seafood focus; the more casual spots along the Village strip do a brisk trade in braai plates and local craft beer. If you plan to eat out, book ahead — Heritage Day is a busy dining day and walk-ins are difficult.",
      },
      {
        type: 'h2',
        text: 'The Day After',
      },
      {
        type: 'p',
        text: "Heritage Day falls on a Wednesday in 2026, which makes it a useful anchor for a midweek break. The surrounding days — Monday and Tuesday arriving, Thursday and Friday departing — are some of the most affordable nights of the spring calendar, and the beach mid-week has a weekday calm that the weekend cannot match. A three- or four-night stay built around the 24th is one of the quieter, more affordable ways to get a spring week in Umhlanga.",
      },
      {
        type: 'ul',
        items: [
          'Buy fresh fish and prawns from Chartwell Drive on the 23rd — shops are busy on the day.',
          'Stock up on braai supplies the day before — charcoal and hardwood sell out.',
          'Book restaurants in advance if you prefer to eat out — Heritage Day fills the Village.',
          'The beach is best in the early afternoon; morning is for the fire.',
          'A braai on the balcony with a sea view is one of the better Heritage Day options in the country.',
        ],
      },
      {
        type: 'blockquote',
        text: '"We came for Heritage Day three years ago — just a long weekend — and ended up staying a full week because we didn\'t want to leave. The apartment had a balcony braai facing the sea. It was the most South African thing we have ever done."',
      },
    ],
  },

];

export function getArticleBySlug(slug: string): JournalArticle | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getRelatedArticles(current: JournalArticle, count = 3): JournalArticle[] {
  return articles.filter((a) => a.slug !== current.slug).slice(0, count);
}
