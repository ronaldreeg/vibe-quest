const LISTING_TYPES = [
  "Pop-ups & Events",
  "Classes",
  "Tours & Culture",
  "Markets",
  "Food & Drink",
  "Groups",
  "Arts & Music",
  "Outdoors",
  "Wellness",
  "Nightlife",
  "Random"
];

const TYPE_FILTERS = [...LISTING_TYPES, "Free"];

const VIBE_FILTERS = [
  "Local Lore",
  "Game On",
  "Chill",
  "Adventure",
  "Getaway",
  "Random",
  "Divey",
  "Hidden Gem",
  "Crafty",
  "Wholesome",
  "Spooky",
  "Bazaar",
  "Creative",
  "Curious",
  "Groovy",
  "Healthy",
  "Weird",
  "Country",
  "Club",
  "Underground",
  "Gig",
  "Flea",
  "Tasty",
  "Shindig",
  "Fest"
];

const LISTING_MODES = ["one-time", "recurring", "anytime"];
const MAX_UPLOAD_MEGABYTES = 40;
const MAX_UPLOAD_BYTES = MAX_UPLOAD_MEGABYTES * 1024 * 1024;
const MAX_STORED_PHOTO_BYTES = 1400000;

const DEMO_SCHEDULES = {
  "tulsa-bowling-club": { listingMode: "one-time", dayOffset: 2, startTime: "18:30" },
  "athens-library-puzzle": { listingMode: "one-time", dayOffset: 1, startTime: "15:00" },
  "sunset-paddle": { listingMode: "one-time", dayOffset: 0, startTime: "18:30" },
  "secret-supper": { listingMode: "one-time", dayOffset: 1, startTime: "19:00" },
  "neon-sketch": { listingMode: "one-time", dayOffset: 2, startTime: "17:30" },
  "coffee-soft-launch": { listingMode: "one-time", dayOffset: 0, startTime: "09:00" },
  "dockside-dance": { listingMode: "one-time", dayOffset: 3, startTime: "19:30" },
  "night-ride": { listingMode: "anytime" },
  "market-morning": { listingMode: "anytime" },
  "silent-book-hour": { listingMode: "recurring", weekdayOffset: 3, startTime: "18:00" },
  "porch-sale-trail": { listingMode: "one-time", dayOffset: 0, startTime: "08:00" },
  "storm-stories-walk": { listingMode: "recurring", weekdayOffset: 1, startTime: "10:00" },
  "dumpling-class": { listingMode: "one-time", dayOffset: 5, startTime: "18:30" },
  "sunrise-run-club": { listingMode: "recurring", weekdayOffset: 0, startTime: "06:30" },
  "clarksdale-silo-cinema": { listingMode: "one-time", dayOffset: 3, startTime: "20:00" },
  "hendersonville-apple-flight": { listingMode: "one-time", dayOffset: 5, startTime: "11:00" },
  "bandera-boot-swap": { listingMode: "one-time", dayOffset: 2, startTime: "16:00" },
  "medora-ping-pong": { listingMode: "one-time", dayOffset: 4, startTime: "13:00" },
  "colorado-springs-balloon-breakfast": { listingMode: "one-time", dayOffset: 2, startTime: "06:15" },
  "portland-pet-peeve-press": { listingMode: "one-time", dayOffset: 5, startTime: "14:00" }
};

const TYPE_STYLE = {
  "Pop-ups & Events": ["#f45077", "#fa622e"],
  Classes: ["#0f8fb1", "#f8d23d"],
  "Tours & Culture": ["#f6a938", "#f45077"],
  Markets: ["#f8d23d", "#0f8fb1"],
  "Food & Drink": ["#fc8a43", "#fa622e"],
  Groups: ["#f45077", "#0f8fb1"],
  "Arts & Music": ["#f45077", "#f6a938"],
  Outdoors: ["#0f8fb1", "#f6a938"],
  Wellness: ["#f3e9c4", "#0f8fb1"],
  Nightlife: ["#2f3035", "#f45077"],
  Random: ["#fc8a43", "#f3e9c4"]
};

const MARKER_STYLE = {
  "Pop-ups & Events": "#f45077",
  Classes: "#0f8fb1",
  "Tours & Culture": "#f6a938",
  Markets: "#f8d23d",
  "Food & Drink": "#fa622e",
  Groups: "#fc8a43",
  "Arts & Music": "#d93f68",
  Outdoors: "#087d9c",
  Wellness: "#d9cda6",
  Nightlife: "#7a4058",
  Random: "#8f7854",
  Free: "#536b57"
};

const VIBE_FILTER_STYLE = {
  "Local Lore": ["#f6a938", "#2f3035"],
  "Game On": ["#f45077", "#2f3035"],
  Chill: ["#0f8fb1", "#f3e9c4"],
  Adventure: ["#fa622e", "#2f3035"],
  Getaway: ["#087d9c", "#f3e9c4"],
  Random: ["#fc8a43", "#2f3035"],
  Divey: ["#8f7854", "#f3e9c4"],
  "Hidden Gem": ["#f8d23d", "#2f3035"],
  Crafty: ["#d93f68", "#f3e9c4"],
  Wholesome: ["#d9cda6", "#2f3035"],
  Spooky: ["#7a4058", "#f3e9c4"],
  Bazaar: ["#f6a938", "#2f3035"],
  Creative: ["#f45077", "#2f3035"],
  Curious: ["#0f8fb1", "#f3e9c4"],
  Groovy: ["#fc8a43", "#2f3035"],
  Healthy: ["#536b57", "#f3e9c4"],
  Weird: ["#fa622e", "#2f3035"],
  Country: ["#8f7854", "#f3e9c4"],
  Club: ["#f45077", "#2f3035"],
  Underground: ["#7a4058", "#f3e9c4"],
  Gig: ["#d93f68", "#f3e9c4"],
  Flea: ["#d9cda6", "#2f3035"],
  Tasty: ["#fa622e", "#2f3035"],
  Shindig: ["#f6a938", "#2f3035"],
  Fest: ["#f8d23d", "#2f3035"]
};

// Horizontal centers in the master icon sprite.
const QUEST_MARKS = [
  { key: "tent", label: "Tent", center: 30.62, centerY: 62.12 },
  { key: "paddle-ball", label: "Flashlight", center: 90.87, centerY: 62.62 },
  { key: "party-popper", label: "Party popper", center: 155.12, centerY: 62.62 },
  { key: "bowl", label: "Cowboy hat", center: 224.87, centerY: 62.37 },
  { key: "beer-mug", label: "Beer mug", center: 295.5, centerY: 60.5 },
  { key: "sparkles", label: "Sparkles", center: 348.37, centerY: 61.25 },
  { key: "gift", label: "Portal", center: 403.37, centerY: 62.62 },
  { key: "key", label: "Key", center: 461.62, centerY: 63.25 },
  { key: "finish-flag", label: "Finish flag", center: 520.5, centerY: 63.25 },
  { key: "skull", label: "Paw print", center: 581.62, centerY: 61.75 },
  { key: "bicycle", label: "Bicycle", center: 646.99, centerY: 65 },
  { key: "lounge-chair", label: "Lounge chair", center: 721.12, centerY: 59.87 },
  { key: "ghost", label: "Secret emoji", center: 784.62, centerY: 63.62 },
  { key: "dice", label: "Dice", center: 849.12, centerY: 63.12 },
  { key: "music-note", label: "Music note", center: 913.37, centerY: 63.25 },
  { key: "taco", label: "Skateboard", center: 981.49, centerY: 66.12 },
  { key: "apple", label: "Apple", center: 1043.12, centerY: 59.87 },
  { key: "artist-palette", label: "Artist palette", center: 1100.49, centerY: 62.12 },
  { key: "typewriter", label: "Scroll", center: 1158.99, centerY: 62 },
  { key: "baseball", label: "Baseball", center: 1218.74, centerY: 64.12 },
  { key: "sword", label: "Sword", center: 1271.36, centerY: 64 },
  { key: "mushroom", label: "Mushroom", center: 1324.61, centerY: 65.5 },
  { key: "dumbbell", label: "Dumbbell", center: 1384.36, centerY: 64.25 },
  { key: "market-bag", label: "Coin purse", center: 1438.49, centerY: 65.25 },
  { key: "craft-tools", label: "Pointer finger", center: 1482.74, centerY: 63.25 },
  { key: "table-tennis", label: "Paddle", center: 1532.11, centerY: 63.37 },
  { key: "cheese", label: "Compass", center: 1592.61, centerY: 62.75 },
  { key: "hot-dog", label: "Hot dog", center: 1647.11, centerY: 64.62 },
  { key: "map", label: "Gem", center: 1704.61, centerY: 62.25 },
  { key: "bird", label: "Bird", center: 1760.98, centerY: 65.12 },
  { key: "cooking-pot", label: "Pottery", center: 1817.86, centerY: 65.25 },
  { key: "arcade", label: "Treasure", center: 1878.11, centerY: 66.25 },
  { key: "ship", label: "Boat", center: 1944.86, centerY: 62.25 },
  { key: "lightning", label: "Lightning", center: 2006.86, centerY: 63.25 },
  { key: "cassette", label: "Cassette", center: 2068.11, centerY: 65 },
  { key: "laptop", label: "Laptop", center: 2135.73, centerY: 63.75 },
  { key: "alien", label: "Ghost", center: 2200.73, centerY: 62 },
  { key: "puzzle", label: "Puzzle piece", center: 2264.73, centerY: 59.62 },
  { key: "horse", label: "Horse", center: 2326.73, centerY: 60.62 },
  { key: "trophy", label: "Trophy", center: 2386.1, centerY: 63.37 },
  { key: "feather", label: "Corn", center: 2441.1, centerY: 62.75 },
  { key: "roller-skate", label: "Roller skate", center: 2495.98, centerY: 59.62 },
  { key: "film-strip", label: "Film strip", center: 2553.23, centerY: 62 },
  { key: "magic-wand", label: "Magic wand", center: 2609.73, centerY: 62.87 },
  { key: "playground-slide", label: "Jersey", center: 2659.22, centerY: 62.37 },
  { key: "shopping-cart", label: "Shopping cart", center: 2710.6, centerY: 62.37 },
  { key: "barber-pole", label: "Barber pole", center: 2755.6, centerY: 63.25 },
  { key: "knitting", label: "Knitting", center: 2803.22, centerY: 64.12 },
  { key: "fork-knife", label: "Fork and knife", center: 2856.47, centerY: 64.87 },
  { key: "unicorn", label: "Unicorn", center: 2915.85, centerY: 64.37 },
  { key: "night-owl", label: "Night owl", center: 2977.97, centerY: 63.37 },
  { key: "camera", label: "Camera", center: 3041.97, centerY: 64.12 },
  { key: "vintage-shirt", label: "Vintage shirt", center: 3103.72, centerY: 64.12 }
];

// Longest painted edge in the source sprite, used to equalize visual weight.
const QUEST_MARK_ART_SIZE = {
  tent: 50.75,
  "paddle-ball": 49.75,
  "party-popper": 44.75,
  bowl: 55.75,
  "beer-mug": 47,
  sparkles: 40.25,
  gift: 43.25,
  key: 46,
  "finish-flag": 46.5,
  skull: 44,
  bicycle: 62.5,
  "lounge-chair": 50.25,
  ghost: 44.25,
  dice: 48.25,
  "music-note": 47,
  taco: 51,
  apple: 50.75,
  "artist-palette": 43,
  typewriter: 43.5,
  baseball: 43.5,
  sword: 44,
  mushroom: 45.25,
  dumbbell: 49.75,
  "market-bag": 36.5,
  "craft-tools": 45.5,
  "table-tennis": 46.25,
  cheese: 41.25,
  "hot-dog": 43.75,
  map: 39.75,
  bird: 43,
  "cooking-pot": 41,
  arcade: 39.75,
  ship: 52.25,
  lightning: 40.5,
  cassette: 44.25,
  laptop: 46,
  alien: 45.5,
  puzzle: 42.5,
  horse: 42.75,
  trophy: 40.25,
  feather: 39.25,
  "roller-skate": 43.75,
  "film-strip": 38.5,
  "magic-wand": 35.5,
  "playground-slide": 39.75,
  "shopping-cart": 39.25,
  "barber-pole": 40.5,
  knitting: 39.25,
  "fork-knife": 39.25,
  unicorn: 40.75,
  "night-owl": 44.5,
  camera: 43,
  "vintage-shirt": 48
};

const QUEST_MARK_REFERENCE_SIZE = QUEST_MARK_ART_SIZE.tent;

const QUEST_MARK_BY_KEY = new Map(QUEST_MARKS.map((mark) => [mark.key, mark]));

const VIBE_ICON_KEY = {
  "Local Lore": "typewriter",
  "Game On": "trophy",
  Chill: "lounge-chair",
  Adventure: "sword",
  Getaway: "cheese",
  Random: "dice",
  Divey: "beer-mug",
  "Hidden Gem": "map",
  Crafty: "knitting",
  Wholesome: "apple",
  Spooky: "alien",
  Bazaar: "market-bag",
  Creative: "artist-palette",
  Curious: "puzzle",
  Groovy: "cassette",
  Healthy: "dumbbell",
  Weird: "unicorn",
  Country: "horse",
  Club: "sparkles",
  Underground: "gift",
  Gig: "music-note",
  Flea: "vintage-shirt",
  Tasty: "fork-knife",
  Shindig: "party-popper",
  Fest: "tent"
};

const TYPE_ICON_KEY = {
  "Pop-ups & Events": "party-popper",
  Classes: "typewriter",
  "Tours & Culture": "cheese",
  Markets: "market-bag",
  "Food & Drink": "fork-knife",
  Groups: "sparkles",
  "Arts & Music": "artist-palette",
  Outdoors: "tent",
  Wellness: "apple",
  Nightlife: "night-owl",
  Random: "dice"
};

const VIBE_ICON_SPRITE_HEIGHT = 40;
const VIBE_ICON_MAX_WIDTH = 20;
const VIBE_ICON_CROP_HEIGHT = 20;
const QUEST_MARK_PICKER_SPRITE_HEIGHT = 72;
const QUEST_MARK_PICKER_MAX_WIDTH = 44;
const QUEST_MARK_PICKER_CROP_HEIGHT = 54;

const LEGACY_TYPE_MAP = {
  Chill: "Wellness",
  Thrill: "Outdoors",
  Foodie: "Food & Drink",
  Artsy: "Arts & Music",
  Social: "Groups",
  Nature: "Outdoors",
  "Markets & Sales": "Markets"
};

const LEGACY_VIBE_MAP = {
  Chill: ["Chill"],
  Thrill: ["Adventure"],
  Foodie: ["Local Lore"],
  Artsy: ["Creative"],
  Social: ["Groovy"],
  Nature: ["Adventure", "Healthy"]
};

const LEGACY_VIBE_LABEL_MAP = {
  "Low-key": "Chill",
  Easygoing: "Chill",
  Lively: "Groovy",
  Buzzing: "Groovy",
  Social: "Groovy",
  "Meet People": "Groovy",
  Creative: "Creative",
  "Make Something": "Crafty",
  Active: "Healthy",
  "Get Moving": "Healthy",
  Curious: "Curious",
  Offbeat: "Weird",
  "Wonder Hunt": "Curious",
  "Side Quest": "Weird",
  "Date Night": "Getaway",
  "Date Quest": "Getaway",
  "Date-worthy": "Getaway",
  "Solo Quest": "Curious",
  "Solo-friendly": "Curious",
  Play: "Game On",
  "Game On": "Game On",
  "Local Lore": "Local Lore",
  "Local Flavor": "Local Lore",
  "Swap Meet": "Underground",
  Expedition: "Fest"
};

const CITY_CENTERS = {
  galveston: [29.3013, -94.7977],
  "galveston, tx": [29.3013, -94.7977],
  houston: [29.7604, -95.3698],
  "houston, tx": [29.7604, -95.3698],
  austin: [30.2672, -97.7431],
  "austin, tx": [30.2672, -97.7431],
  "east austin": [30.264, -97.715],
  "east austin, tx": [30.264, -97.715],
  "san antonio": [29.4241, -98.4936],
  "san antonio, tx": [29.4241, -98.4936],
  dallas: [32.7767, -96.797],
  "dallas, tx": [32.7767, -96.797],
  "new orleans": [29.9511, -90.0715],
  "new orleans, la": [29.9511, -90.0715],
  junction: [30.4906, -99.7725],
  "junction, tx": [30.4906, -99.7725],
  marfa: [30.3095, -104.0206],
  "marfa, tx": [30.3095, -104.0206],
  athens: [33.958, -83.377],
  "athens, ga": [33.958, -83.377],
  "baltimore, md": [39.3, -76.6105],
  "bandera, tx": [29.7251, -99.0743],
  boise: [43.616, -116.202],
  "boise, id": [43.616, -116.202],
  "cape elizabeth, me": [43.59, -70.23],
  "cedar key, fl": [29.1503, -83.0374],
  chicago: [41.837, -87.6849],
  "chicago, il": [41.837, -87.6849],
  "clarksdale, ms": [34.1938, -90.5686],
  "colorado springs, co": [38.8673, -104.761],
  "des moines": [41.586, -93.625],
  "des moines, ia": [41.586, -93.625],
  "detroit, mi": [42.383, -83.1022],
  "forks, wa": [47.9528, -124.3903],
  "goodland, ks": [39.3485, -101.7138],
  "hendersonville, nc": [35.3234, -82.4558],
  "kearney, ne": [40.7017, -99.0823],
  "lanesboro, mn": [43.7151, -91.9702],
  "los angeles": [34.0522, -118.2437],
  "los angeles, ca": [34.0522, -118.2437],
  "medora, nd": [46.9113, -103.5265],
  milwaukee: [43.0633, -87.9667],
  "milwaukee, wi": [43.0633, -87.9667],
  "missoula, mt": [46.8744, -114.0261],
  "mountain view, ar": [35.8616, -92.1097],
  "new york": [40.7128, -74.006],
  "new york, ny": [40.7128, -74.006],
  "oakland, ca": [37.7698, -122.2257],
  paducah: [37.0709, -88.6445],
  "paducah, ky": [37.0709, -88.6445],
  philadelphia: [39.9526, -75.1652],
  "philadelphia, pa": [39.9526, -75.1652],
  "pittsburgh, pa": [40.4399, -79.9757],
  "port aransas, tx": [27.8209, -97.0892],
  "portland, or": [45.537, -122.65],
  queens: [40.7282, -73.7949],
  "queens, ny": [40.7282, -73.7949],
  richmond: [37.541, -77.436],
  "richmond, va": [37.541, -77.436],
  "san fran": [37.7749, -122.4194],
  "san francisco": [37.7749, -122.4194],
  "san francisco, ca": [37.7749, -122.4194],
  "santa fe": [35.662, -105.9818],
  "santa fe, nm": [35.662, -105.9818],
  "saranac lake, ny": [44.3259, -74.1309],
  "savannah, ga": [32.018, -81.1965],
  tacoma: [47.2522, -122.4598],
  "tacoma, wa": [47.2522, -122.4598],
  "tonopah, nv": [38.0822, -117.2246],
  "tucson, az": [32.153, -110.8708],
  "tucumcari, nm": [35.1703, -103.705],
  tulsa: [36.154, -95.993],
  "tulsa, ok": [36.154, -95.993]
};

const DEFAULT_MAP_CENTER = [39.8283, -98.5795];
const LOCATION_STORAGE_KEY = "vv_location_preference";
const PUBLIC_SITE_URL = "https://www.vibe-quest.net/";
const SHARED_ACTIVITY_PARAM = "activity";
const INCLUDE_EXAMPLE_LISTINGS = true;
const SHOW_EXAMPLES_STORAGE_KEY = "vv_show_examples";
const DISCOVERY_ORIGIN = "https://discover.vibe-quest.net";

const DEFAULT_ADVENTURES = [
  {
    id: "sunset-paddle",
    title: "Sunset Paddle Meet-up",
    city: "Galveston, TX",
    area: "East End Lagoon",
    category: "Outdoors",
    type: "Outdoors",
    vibes: ["Adventure", "Chill", "Local Lore"],
    price: "$42",
    seats: 6,
    distance: 2.4,
    lat: 29.3247406,
    lng: -94.7540168,
    photo: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    host: "Bay Current Guides",
    description: "Easygoing water time with a small group, golden-hour views, and a simple post-paddle snack stop.",
    links: [
      { label: "Website", url: "https://example.com/bay-current-guides" },
      { label: "Reserve", url: "https://example.com/bay-current-guides/sunset-paddle" }
    ],
    x: 74,
    y: 28
  },
  {
    id: "secret-supper",
    title: "Back Patio Secret Supper",
    city: "Galveston, TX",
    area: "The Strand",
    category: "Food & Drink",
    type: "Food & Drink",
    vibes: ["Local Lore", "Hidden Gem", "Getaway"],
    price: "$58",
    seats: 10,
    distance: 1.1,
    lat: 29.3069,
    lng: -94.7932,
    photo: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    host: "Mina's Table",
    description: "A compact tasting menu built around Gulf flavors, shared tables, and an after-dinner walk route.",
    links: [
      { label: "Website", url: "https://example.com/minas-table" },
      { label: "Sign up", url: "https://example.com/minas-table/secret-supper" }
    ],
    x: 48,
    y: 54
  },
  {
    id: "neon-sketch",
    title: "Neon Sketch Crawl",
    city: "Galveston, TX",
    area: "Downtown",
    category: "Arts & Music",
    type: "Arts & Music",
    vibes: ["Crafty", "Creative", "Curious"],
    price: "$24",
    seats: 12,
    distance: 1.7,
    lat: 29.3035,
    lng: -94.7975,
    photo: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80",
    host: "Local Lines Studio",
    description: "Bring a pencil, visit three bright corners of the city, and leave with a mini field journal.",
    links: [
      { label: "Studio page", url: "https://example.com/local-lines" },
      { label: "Instagram", url: "https://example.com/local-lines/social" }
    ],
    x: 42,
    y: 39
  },
  {
    id: "coffee-soft-launch",
    title: "Coffee Shop Soft Launch",
    city: "Galveston, TX",
    area: "Postoffice District",
    category: "Pop-ups & Events",
    type: "Pop-ups & Events",
    vibes: ["Chill", "Local Lore", "Hidden Gem"],
    price: "Free",
    seats: 18,
    distance: 0.8,
    lat: 29.305,
    lng: -94.7921,
    photo: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80",
    host: "Third Light Coffee",
    description: "Low-pressure tasting flight, playlist voting, and a first look at a neighborhood coffee bar.",
    links: [
      { label: "Instagram", url: "https://example.com/third-light/social" },
      { label: "Menu", url: "https://example.com/third-light/menu" }
    ],
    x: 36,
    y: 62
  },
  {
    id: "dockside-dance",
    title: "Dockside Dance Hour",
    city: "Galveston, TX",
    area: "Pier 21",
    category: "Nightlife",
    type: "Nightlife",
    vibes: ["Groovy", "Getaway", "Divey"],
    price: "$18",
    seats: 20,
    distance: 1.9,
    lat: 29.3095,
    lng: -94.79,
    photo: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200&q=80",
    host: "Harbor Social Club",
    description: "Beginner-friendly salsa basics on the pier with a casual group walk to live music afterward.",
    links: [
      { label: "Event page", url: "https://example.com/harbor-social/dance" },
      { label: "Tickets", url: "https://example.com/harbor-social/tickets" }
    ],
    x: 55,
    y: 24
  },
  {
    id: "night-ride",
    title: "Seawall Night Ride",
    city: "Galveston, TX",
    area: "Seawall",
    category: "Outdoors",
    type: "Outdoors",
    vibes: ["Adventure", "Weird", "Game On"],
    price: "$31",
    seats: 8,
    distance: 3.5,
    lat: 29.2722,
    lng: -94.8171,
    photo: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1200&q=80",
    host: "Island Wheel Co.",
    description: "A guided electric bike loop with ocean air, glow lights, and a few photo stops along the way.",
    links: [
      { label: "Website", url: "https://example.com/island-wheel" },
      { label: "Book ride", url: "https://example.com/island-wheel/night-ride" }
    ],
    x: 67,
    y: 72
  },
  {
    id: "market-morning",
    title: "Market Morning Loop",
    city: "Houston, TX",
    area: "Heights",
    category: "Markets",
    type: "Markets",
    vibes: ["Bazaar", "Wholesome", "Local Lore"],
    price: "$16",
    seats: 14,
    distance: 52,
    lat: 29.8024,
    lng: -95.3988,
    photo: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=1200&q=80",
    host: "Northside Tastemakers",
    description: "A flexible weekend route through coffee, flowers, baked goods, and two tiny hidden shops.",
    links: [
      { label: "Route map", url: "https://example.com/northside-tastemakers/market-loop" },
      { label: "Instagram", url: "https://example.com/northside-tastemakers/social" }
    ],
    x: 22,
    y: 31
  },
  {
    id: "silent-book-hour",
    title: "Silent Book Hour",
    city: "Austin, TX",
    area: "East Austin",
    category: "Groups",
    type: "Groups",
    vibes: ["Chill", "Curious", "Wholesome"],
    price: "$8",
    seats: 16,
    distance: 210,
    lat: 30.2626,
    lng: -97.7145,
    photo: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=1200&q=80",
    host: "Paper Lantern",
    description: "A cozy no-pressure reading hour with tea, optional intros, and a tiny take-home recommendation card.",
    links: [
      { label: "Meetup page", url: "https://example.com/paper-lantern/book-hour" },
      { label: "Book list", url: "https://example.com/paper-lantern/recs" }
    ],
    x: 25,
    y: 68
  },
  {
    id: "marfa-night-signal",
    title: "Marfa Night Signal",
    city: "Marfa, TX",
    area: "Downtown Marfa",
    category: "Arts & Music",
    type: "Arts & Music",
    vibes: ["Weird", "Hidden Gem", "Local Lore"],
    price: "Free",
    seats: 24,
    distance: 375,
    lat: 30.3095,
    lng: -104.0206,
    photo: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1200&q=80",
    host: "Vibe Quest Field Office",
    description: "A dusk listening session with desert field recordings, short stories, and a clear view of the high-country sky.",
    links: [],
    x: 31,
    y: 43
  },
  {
    id: "porch-sale-trail",
    title: "East End Porch Sale Trail",
    city: "Galveston, TX",
    area: "East End Historic District",
    category: "Markets",
    type: "Markets",
    vibes: ["Bazaar", "Hidden Gem", "Local Lore"],
    price: "Free",
    seats: 40,
    distance: 1.4,
    lat: 29.3048,
    lng: -94.7749,
    photo: "https://images.unsplash.com/photo-1532372576444-dda954194ad0?auto=format&fit=crop&w=1200&q=80",
    host: "East End Neighbors",
    description: "A casual garage-sale route with porch tables, vintage finds, lemonade stands, and handwritten maps.",
    links: [
      { label: "Map", url: "https://example.com/east-end/porch-sale-map" },
      { label: "Facebook event", url: "https://example.com/east-end/porch-sale-social" }
    ],
    x: 60,
    y: 46
  },
  {
    id: "storm-stories-walk",
    title: "Storm Stories Walking Tour",
    city: "Galveston, TX",
    area: "Historic Strand",
    category: "Tours & Culture",
    type: "Tours & Culture",
    vibes: ["Spooky", "Local Lore", "Curious"],
    price: "$22",
    seats: 14,
    distance: 0.9,
    lat: 29.3061,
    lng: -94.7967,
    photo: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80",
    host: "Island History Walks",
    description: "A local guide connects architecture, legends, hurricanes, and a few overlooked corners downtown.",
    links: [
      { label: "Tour page", url: "https://example.com/island-history/storm-stories" },
      { label: "Tickets", url: "https://example.com/island-history/tickets" }
    ],
    x: 45,
    y: 44
  },
  {
    id: "dumpling-class",
    title: "Island Dumpling Class",
    city: "Galveston, TX",
    area: "Midtown",
    category: "Classes",
    type: "Classes",
    vibes: ["Crafty", "Creative", "Wholesome"],
    price: "$35",
    seats: 10,
    distance: 2.1,
    lat: 29.2879,
    lng: -94.8064,
    photo: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=80",
    host: "Kitchen Table Club",
    description: "Hands-on folding, sauces, and a shared table at the end. Beginners very welcome.",
    links: [
      { label: "Class page", url: "https://example.com/kitchen-table/dumpling-class" },
      { label: "Sign up", url: "https://example.com/kitchen-table/register" }
    ],
    x: 52,
    y: 69
  },
  {
    id: "sunrise-run-club",
    title: "Seawall Sunrise Run Club",
    city: "Galveston, TX",
    area: "39th Street Seawall",
    category: "Groups",
    type: "Groups",
    vibes: ["Healthy", "Game On", "Adventure"],
    price: "Free",
    seats: 30,
    distance: 2.8,
    lat: 29.2728,
    lng: -94.8124,
    photo: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=1200&q=80",
    host: "Island Miles",
    description: "A no-drop morning run with pace groups, coffee after, and an easy way to meet active locals.",
    links: [
      { label: "Run club page", url: "https://example.com/island-miles" },
      { label: "Instagram", url: "https://example.com/island-miles/social" }
    ],
    x: 63,
    y: 75
  },
  {
    id: "austin-sunprint-walk",
    title: "Creekside Sunprint Walk",
    city: "Austin, TX",
    area: "South Austin",
    category: "Classes",
    type: "Classes",
    vibes: ["Creative", "Curious", "Chill"],
    price: "$18",
    seats: 12,
    distance: 212,
    lat: 30.244,
    lng: -97.761,
    locationAccuracy: "approximate",
    listingMode: "recurring",
    recurringDay: 6,
    recurringTime: "10:00",
    photo: "https://images.unsplash.com/photo-1753972295699-d5e017672956?auto=format&fit=crop&w=1200&q=80",
    host: "Sunprint Social",
    description: "Gather fallen leaves on a gentle walk, make blue sun prints, and take home a little field guide.",
    links: [],
    x: 25,
    y: 64
  },
  {
    id: "san-antonio-courtyard-clay",
    title: "Courtyard Clay Night",
    city: "San Antonio, TX",
    area: "Southtown",
    category: "Classes",
    type: "Classes",
    vibes: ["Crafty", "Creative", "Chill"],
    price: "$32",
    seats: 12,
    distance: 250,
    lat: 29.41,
    lng: -98.49,
    locationAccuracy: "approximate",
    listingMode: "recurring",
    recurringDay: 4,
    recurringTime: "18:30",
    photo: "https://images.unsplash.com/photo-1778698992792-3b86bf961a51?auto=format&fit=crop&w=1200&q=80",
    host: "Clay & Company",
    description: "Shape a small clay keepsake, swap stories, and spend an easy evening under the courtyard lights.",
    links: [],
    x: 20,
    y: 70
  },
  {
    id: "dallas-pocket-zine-jam",
    title: "Pocket Zine Jam",
    city: "Dallas, TX",
    area: "Deep Ellum",
    category: "Arts & Music",
    type: "Arts & Music",
    vibes: ["Creative", "Curious", "Underground"],
    price: "Free",
    seats: 16,
    distance: 295,
    lat: 32.785,
    lng: -96.783,
    locationAccuracy: "approximate",
    listingMode: "recurring",
    recurringDay: 0,
    recurringTime: "14:00",
    photo: "https://images.unsplash.com/photo-1781445561924-416a43d56adb?auto=format&fit=crop&w=1200&q=80",
    host: "Fold & Gather",
    description: "Cut, collage, and trade mini zines with a laid-back group of local makers. Supplies and beginners welcome.",
    links: [],
    x: 38,
    y: 30
  },
  {
    id: "new-orleans-porch-rhythm",
    title: "Porch Rhythm Circle",
    city: "New Orleans, LA",
    area: "Marigny",
    category: "Groups",
    type: "Groups",
    vibes: ["Groovy", "Creative", "Local Lore"],
    price: "Free",
    seats: 20,
    distance: 350,
    lat: 29.963,
    lng: -90.052,
    locationAccuracy: "approximate",
    listingMode: "recurring",
    recurringDay: 5,
    recurringTime: "19:00",
    photo: "https://images.unsplash.com/photo-1750110722835-40a46666f14c?auto=format&fit=crop&w=1200&q=80",
    host: "Lantern Rhythm Club",
    description: "Bring a beat or just listen: an easy evening of rhythm, neighborly stories, and porch-side music.",
    links: [],
    x: 82,
    y: 62
  },
  {
    id: "junction-pick-and-learn",
    title: "Pick & Learn Farm Day",
    city: "Junction, TX",
    area: "Kimble County countryside",
    category: "Outdoors",
    type: "Outdoors",
    vibes: ["Country", "Wholesome", "Curious"],
    price: "$24",
    seats: 12,
    distance: 360,
    lat: 30.48,
    lng: -99.8,
    locationAccuracy: "approximate",
    listingMode: "recurring",
    recurringDay: 6,
    recurringTime: "09:00",
    photo: "https://images.unsplash.com/photo-1624668430039-0175a0fbf006?auto=format&fit=crop&w=1200&q=80",
    host: "Little Prairie Field School",
    description: "Head out to the countryside, meet a grower, learn what's in season, and pick a basket of vegetables to take home.",
    links: [],
    x: 13,
    y: 51
  },
  {
    id: "tonopah-constellations",
    title: "Name Your Own Constellation",
    city: "Tonopah, NV",
    area: "High desert outside Tonopah",
    type: "Outdoors",
    vibes: ["Adventure", "Getaway", "Curious"],
    iconKey: "sparkles",
    price: "Free",
    lat: 38.08,
    lng: -117.25,
    locationAccuracy: "approximate",
    listingMode: "recurring",
    recurringDay: 5,
    recurringTime: "21:00",
    // Hamid Khaleghi — https://unsplash.com/photos/bNWXW7ZvYGo
    photo: "https://images.unsplash.com/photo-1511201632232-3e4a6e76a142?auto=format&fit=crop&w=960&q=78",
    host: "The Spare Stars Club",
    description: "Bring a blanket and borrow a red flashlight. Connect the stars on a blank sky chart, invent a constellation and tell the group how it got up there.",
    links: []
  },
  {
    id: "tucumcari-neon",
    title: "Six Frames on Route 66",
    city: "Tucumcari, NM",
    area: "Old Route 66",
    type: "Tours & Culture",
    vibes: ["Local Lore", "Creative", "Hidden Gem"],
    iconKey: "camera",
    price: "$12",
    lat: 35.17,
    lng: -103.72,
    locationAccuracy: "approximate",
    listingMode: "recurring",
    recurringDay: 4,
    recurringTime: "18:30",
    // Spencer Plouzek — https://unsplash.com/photos/Jbhht90NToc
    photo: "https://images.unsplash.com/photo-1767462315183-424930690063?auto=format&fit=crop&w=960&q=78",
    host: "Last Frame Walks",
    description: "You get six shots on a shared roll of film. Walk the old motel strip at dusk, hunt for hand-painted signs and trade prints at the next walk.",
    links: []
  },
  {
    id: "forks-mushroom-portraits",
    title: "Tiny Mushroom Portrait Club",
    city: "Forks, WA",
    area: "Forest edge near Forks",
    type: "Groups",
    vibes: ["Curious", "Weird", "Wholesome"],
    iconKey: "mushroom",
    price: "Free",
    lat: 47.95,
    lng: -124.39,
    locationAccuracy: "approximate",
    listingMode: "recurring",
    recurringDay: 0,
    recurringTime: "10:00",
    // Jesse Bauer — https://unsplash.com/photos/pzwH-a4aF3s
    photo: "https://images.unsplash.com/photo-1600995616615-52152934de1d?auto=format&fit=crop&w=960&q=78",
    host: "The Moss Appreciation Society",
    description: "Get down to moss level and photograph the tiniest mushroom you can find. Leave it where it grows. Back at the picnic table, give your subject a name and a job.",
    links: []
  },
  {
    id: "oakland-roller-disco",
    title: "Wobbly Knees Roller Disco",
    city: "Oakland, CA",
    area: "Lake Merritt area",
    type: "Nightlife",
    vibes: ["Groovy", "Club", "Game On"],
    iconKey: "roller-skate",
    price: "$8",
    lat: 37.8,
    lng: -122.26,
    locationAccuracy: "approximate",
    listingMode: "recurring",
    recurringDay: 6,
    recurringTime: "19:00",
    // Joao Viegas — https://unsplash.com/photos/TWB3doeVRps
    photo: "https://images.unsplash.com/photo-1735673670177-96046a596322?auto=format&fit=crop&w=960&q=78",
    host: "Eight Wheels Social",
    description: "The first half hour is for learning to stop. Then the lights go low and the disco records come out. Bring skates or borrow a pair at the door.",
    links: []
  },
  {
    id: "goodland-kite-lab",
    title: "Prairie Kite Lab",
    city: "Goodland, KS",
    area: "Fields outside Goodland",
    type: "Classes",
    vibes: ["Crafty", "Country", "Adventure"],
    iconKey: "artist-palette",
    price: "$10",
    lat: 39.35,
    lng: -101.73,
    locationAccuracy: "approximate",
    listingMode: "recurring",
    recurringDay: 6,
    recurringTime: "14:00",
    // James Lo — https://unsplash.com/photos/LoDLhxtEkYI
    photo: "https://images.unsplash.com/photo-1759846865683-b66e59f48a9c?auto=format&fit=crop&w=960&q=78",
    host: "Crosswind Workshop",
    description: "Turn two sticks, paper and a strip of old bedsheet into a kite. Test it in the field, tinker with the tail and see whose stays up longest.",
    links: []
  },
  {
    id: "tucson-hot-sauce",
    title: "Hot Sauce Mix Tape",
    city: "Tucson, AZ",
    area: "Barrio Viejo",
    type: "Food & Drink",
    vibes: ["Tasty", "Creative", "Shindig"],
    iconKey: "fork-knife",
    price: "$15",
    lat: 32.21,
    lng: -110.97,
    locationAccuracy: "approximate",
    listingMode: "recurring",
    recurringDay: 3,
    recurringTime: "18:00",
    // NADER AYMAN — https://unsplash.com/photos/WqnEY0yPID8
    photo: "https://images.unsplash.com/photo-1741210492364-c1aad9b018fd?auto=format&fit=crop&w=960&q=78",
    host: "Side B Salsa Club",
    description: "Taste three roasted chiles, blend a sauce and design a cassette label for your bottle. Your pick for the kitchen playlist goes on the B-side.",
    links: []
  },
  {
    id: "clarksdale-silo-cinema",
    title: "Five-Minute Films on a Grain Silo",
    city: "Clarksdale, MS",
    area: "Delta farmland near Clarksdale",
    type: "Pop-ups & Events",
    vibes: ["Fest", "Country", "Underground"],
    iconKey: "film-strip",
    price: "Free",
    lat: 34.21,
    lng: -90.6,
    locationAccuracy: "approximate",
    // Dan Williams — https://unsplash.com/photos/yVU9mugW-JE
    photo: "https://images.unsplash.com/photo-1755445477650-a362f70cc718?auto=format&fit=crop&w=960&q=78",
    host: "Back Forty Cinema",
    description: "Pull up a lawn chair for a reel of local short films projected onto a grain silo. Each filmmaker gets five minutes on the wall and one question from the crowd.",
    links: []
  },
  {
    id: "detroit-record-roulette",
    title: "Five-Dollar Record Roulette",
    city: "Detroit, MI",
    area: "Eastern Market district",
    type: "Markets",
    vibes: ["Flea", "Groovy", "Random"],
    iconKey: "cassette",
    price: "Free entry",
    lat: 42.35,
    lng: -83.04,
    locationAccuracy: "approximate",
    listingMode: "recurring",
    recurringDay: 0,
    recurringTime: "12:00",
    // Ivett M — https://unsplash.com/photos/IgdczJtbNnQ
    photo: "https://images.unsplash.com/photo-1786418289106-7c1c44cc0388?auto=format&fit=crop&w=960&q=78",
    host: "Needle Drop Exchange",
    description: "Every record in the mystery crate costs five bucks. Pick one by its cover, drop the needle at the listening booth and trade with another digger if you dare.",
    links: []
  },
  {
    id: "lanesboro-goat-walk",
    title: "A Walk at Goat Speed",
    city: "Lanesboro, MN",
    area: "Bluff country outside Lanesboro",
    type: "Wellness",
    vibes: ["Chill", "Wholesome", "Country"],
    iconKey: "skull",
    price: "$14",
    lat: 43.72,
    lng: -91.99,
    locationAccuracy: "approximate",
    listingMode: "recurring",
    recurringDay: 0,
    recurringTime: "09:30",
    // Ivy Tang — https://unsplash.com/photos/g9IQ7H5nzGw
    photo: "https://images.unsplash.com/photo-1761329804655-472dd2bd5626?auto=format&fit=crop&w=960&q=78",
    host: "Thistle & Hoof",
    description: "Pair up with a farm goat for a slow pasture walk. The goats set the pace, which means plenty of time to watch the clouds while somebody eats a thistle.",
    links: []
  },
  {
    id: "missoula-denim",
    title: "The Emergency Denim Department",
    city: "Missoula, MT",
    area: "Missoula Northside",
    type: "Classes",
    vibes: ["Crafty", "Creative", "Wholesome"],
    iconKey: "knitting",
    price: "$6",
    lat: 46.88,
    lng: -114,
    locationAccuracy: "approximate",
    listingMode: "recurring",
    recurringDay: 2,
    recurringTime: "18:00",
    // Art Institute of Chicago — https://unsplash.com/photos/Pbld0MHNy9c
    photo: "https://images.unsplash.com/photo-1702633958558-c33da74cfb7c?auto=format&fit=crop&w=960&q=78",
    host: "Second Knees Sewing Circle",
    description: "Bring your most beat-up jeans. Pick a patch from the quilt scrap bin and learn a bright, visible stitch that turns a blown-out knee into your favorite part.",
    links: []
  },
  {
    id: "cape-elizabeth-ghost-mail",
    title: "Postcards from a Lighthouse Ghost",
    city: "Cape Elizabeth, ME",
    area: "Portland Head coast",
    type: "Tours & Culture",
    vibes: ["Spooky", "Local Lore", "Creative"],
    iconKey: "alien",
    price: "$9",
    lat: 43.62,
    lng: -70.21,
    locationAccuracy: "approximate",
    listingMode: "recurring",
    recurringDay: 6,
    recurringTime: "15:00",
    // Nicholas Ledoux — https://unsplash.com/photos/L3DiRDBnXNw
    photo: "https://images.unsplash.com/photo-1662995847409-2bfd73a3c828?auto=format&fit=crop&w=960&q=78",
    host: "Fogbound Post Office",
    description: "Walk the headland with a storyteller, then write a postcard in the voice of a fictional lighthouse ghost. Trade with a stranger to see who haunts the other end.",
    links: []
  },
  {
    id: "pittsburgh-pinball",
    title: "Pinball for People Who Tilt",
    city: "Pittsburgh, PA",
    area: "Lawrenceville",
    type: "Groups",
    vibes: ["Game On", "Divey", "Club"],
    iconKey: "lightning",
    price: "$5",
    lat: 40.47,
    lng: -79.96,
    locationAccuracy: "approximate",
    listingMode: "recurring",
    recurringDay: 1,
    recurringTime: "19:00",
    // Denise Jans — https://unsplash.com/photos/1rbsb36JcUE
    photo: "https://images.unsplash.com/photo-1700085664099-f72e833d14b1?auto=format&fit=crop&w=960&q=78",
    host: "The Extra Ball League",
    description: "Two people, one machine, one flipper each. Switch partners after every game and learn a trick from the regulars. Your first handful of tokens is included.",
    links: []
  },
  {
    id: "cedar-key-sound-hunt",
    title: "The Harbor Sound Hunt",
    city: "Cedar Key, FL",
    area: "Cedar Key waterfront",
    type: "Random",
    vibes: ["Hidden Gem", "Weird", "Curious"],
    iconKey: "ship",
    price: "Free",
    lat: 29.14,
    lng: -83.03,
    locationAccuracy: "approximate",
    listingMode: "anytime",
    // Gabriele Terranova — https://unsplash.com/photos/WdD12XuOB9I
    photo: "https://images.unsplash.com/photo-1788340808455-31cc5252fef0?auto=format&fit=crop&w=960&q=78",
    host: "Dockside Listening Club",
    description: "Take a friend on a waterfront scavenger hunt for sounds. Record a rope creak, a bird call and a mystery noise on your phone. Swap recordings and guess the sources.",
    links: []
  },
  {
    id: "hendersonville-apple-flight",
    title: "The Great Apple Blind Taste Test",
    city: "Hendersonville, NC",
    area: "Henderson County orchard country",
    type: "Food & Drink",
    vibes: ["Tasty", "Country", "Curious"],
    iconKey: "apple",
    price: "$7",
    lat: 35.33,
    lng: -82.43,
    locationAccuracy: "approximate",
    // Nana Nakazwe — https://unsplash.com/photos/ZDux3IuWd_0
    photo: "https://images.unsplash.com/photo-1792511672055-b87743d0d529?auto=format&fit=crop&w=960&q=78",
    host: "The Little Orchard Table",
    description: "Try six unmarked apple slices and score each one for crunch, tang and pie potential. A grower reveals the names before you fill a bag with your winner.",
    links: []
  },
  {
    id: "mountain-view-banjo",
    title: "One-Chord Porch Jam",
    city: "Mountain View, AR",
    area: "Mountain View town square",
    type: "Arts & Music",
    vibes: ["Gig", "Country", "Shindig"],
    iconKey: "music-note",
    price: "Free",
    lat: 35.87,
    lng: -92.12,
    locationAccuracy: "approximate",
    listingMode: "recurring",
    recurringDay: 5,
    recurringTime: "18:00",
    // Daniel Campbell — https://unsplash.com/photos/eL_kfWsKKo4
    photo: "https://images.unsplash.com/photo-1564232737482-5514b6ac3c40?auto=format&fit=crop&w=960&q=78",
    host: "Side Porch Pickers",
    description: "A banjo player starts a tune with one chord. Join in on guitar, spoons or the bottom of a coffee can. The last round belongs to first-timers.",
    links: []
  },
  {
    id: "kearney-bird-bingo",
    title: "Bird Bingo Before Breakfast",
    city: "Kearney, NE",
    area: "Platte River valley",
    type: "Outdoors",
    vibes: ["Healthy", "Chill", "Wholesome"],
    iconKey: "bird",
    price: "Free",
    lat: 40.66,
    lng: -99.08,
    locationAccuracy: "approximate",
    listingMode: "recurring",
    recurringDay: 6,
    recurringTime: "07:30",
    // Amit Rai — https://unsplash.com/photos/HX34l4nlAJA
    photo: "https://images.unsplash.com/photo-1774433273807-7648467e94cd?auto=format&fit=crop&w=960&q=78",
    host: "Early Birds & Thermoses",
    description: "Grab a bingo card and borrow binoculars for a riverside stroll. Spot a bird on one leg, a perfect V or a very messy landing. First bingo gets the last cinnamon roll.",
    links: []
  },
  {
    id: "port-aransas-pocket-museum",
    title: "The Ten-Minute Beach Museum",
    city: "Port Aransas, TX",
    area: "Mustang Island beachfront",
    type: "Random",
    vibes: ["Creative", "Getaway", "Random"],
    iconKey: "arcade",
    price: "Free",
    lat: 27.82,
    lng: -97.06,
    locationAccuracy: "approximate",
    listingMode: "anytime",
    // Joshua Woroniecki — https://unsplash.com/photos/IrVXp6DmrtU
    photo: "https://images.unsplash.com/photo-1676875425059-045706c9e85f?auto=format&fit=crop&w=960&q=78",
    host: "The Tide Line Museum",
    description: "Find three empty shells, arrange a tiny exhibit in the sand and write its grand title with a stick. Take a photo, return the shells and let the tide close the museum.",
    links: []
  },
  {
    id: "bandera-boot-swap",
    title: "Boot Swap & Two-Step",
    city: "Bandera, TX",
    area: "Downtown Bandera",
    type: "Markets",
    vibes: ["Bazaar", "Flea", "Country"],
    iconKey: "bowl",
    price: "Free",
    lat: 29.73,
    lng: -99.07,
    locationAccuracy: "approximate",
    // Kathya Meza — https://unsplash.com/photos/KMxS7daId9E
    photo: "https://images.unsplash.com/photo-1730749222215-969f89c79e16?auto=format&fit=crop&w=960&q=78",
    host: "Scuff & Shuffle",
    description: "Bring a pair of boots you never wear, browse the size racks and trade stories about the scuffs. A ten-minute two-step lesson lets you try out your new pair.",
    links: []
  },
  {
    id: "medora-ping-pong",
    title: "Badlands Ping-Pong Open",
    city: "Medora, ND",
    area: "Medora town center",
    type: "Pop-ups & Events",
    vibes: ["Game On", "Weird", "Shindig"],
    iconKey: "table-tennis",
    price: "Free",
    lat: 46.91,
    lng: -103.53,
    locationAccuracy: "approximate",
    // Katja Ano — https://unsplash.com/photos/cGLfMt2T1BI
    photo: "https://images.unsplash.com/photo-1708268418738-4863baa9cf72?auto=format&fit=crop&w=960&q=78",
    host: "One Table Athletic Club",
    description: "One folding table, a hat full of names and a tiny trophy made of bottle caps. Draw a doubles partner and play to seven. Spare paddles are on the house.",
    links: []
  },
  {
    id: "baltimore-one-line-press",
    title: "The One-Sentence Newspaper",
    city: "Baltimore, MD",
    area: "Station North",
    type: "Arts & Music",
    vibes: ["Local Lore", "Underground", "Creative"],
    iconKey: "typewriter",
    price: "Free",
    lat: 39.31,
    lng: -76.62,
    locationAccuracy: "approximate",
    listingMode: "recurring",
    recurringDay: 3,
    recurringTime: "17:30",
    // Debby Hudson — https://unsplash.com/photos/wfJPGVnAWR0
    photo: "https://images.unsplash.com/photo-1609172308393-af1abbf3a2f5?auto=format&fit=crop&w=960&q=78",
    host: "The Tiny Evening Edition",
    description: "Sit down at a sidewalk typewriter and report one thing you saw today in a single sentence. Come back at sunset for a fresh copy of the whole block’s news.",
    links: []
  },
  {
    id: "colorado-springs-balloon-breakfast",
    title: "Hot Air Balloon Breakfast Club",
    city: "Colorado Springs, CO",
    area: "Memorial Park area",
    type: "Pop-ups & Events",
    vibes: ["Wholesome", "Chill", "Fest"],
    iconKey: "sparkles",
    price: "Free",
    lat: 38.83,
    lng: -104.8,
    locationAccuracy: "approximate",
    // AJ Alao — https://unsplash.com/photos/45xYLfbewe8
    photo: "https://images.unsplash.com/photo-1780663684616-386130e7b978?auto=format&fit=crop&w=960&q=78",
    host: "The Thermos Society",
    description: "Bring a blanket and bet a breakfast burrito on which balloon lifts off first. We’ll pour the coffee and hand out tiny flags in team colors.",
    links: []
  },
  {
    id: "portland-pet-peeve-press",
    title: "Print Your Pet Peeve",
    city: "Portland, OR",
    area: "Inner Southeast",
    type: "Classes",
    vibes: ["Crafty", "Creative", "Weird"],
    iconKey: "artist-palette",
    price: "$18",
    lat: 45.51,
    lng: -122.66,
    locationAccuracy: "approximate",
    // Egor Myznik — https://unsplash.com/photos/IIeILbUe8Eo
    photo: "https://images.unsplash.com/photo-1792978081628-4cc533b2ef74?auto=format&fit=crop&w=960&q=78",
    host: "Small Grievances Press",
    description: "Wet socks? Loud chewing? Set your smallest complaint in giant wooden type, ink the letterpress and pull three posters to take home.",
    links: []
  },
  {
    id: "chicago-noodle-night",
    title: "The Midnight Noodle Lab",
    city: "Chicago, IL",
    area: "Bridgeport",
    type: "Food & Drink",
    vibes: ["Tasty", "Underground", "Curious"],
    iconKey: "fork-knife",
    price: "$16",
    lat: 41.84,
    lng: -87.65,
    locationAccuracy: "approximate",
    listingMode: "recurring",
    recurringDay: 5,
    recurringTime: "23:30",
    // Frank Zhang — https://unsplash.com/photos/zzFM-Lg29Nc
    photo: "https://images.unsplash.com/photo-1542308743-80f875fec614?auto=format&fit=crop&w=960&q=78",
    host: "Third Shift Kitchen",
    description: "Taste three mystery broths, mix your own chili crisp and build a bowl of noodles. At midnight we reveal the secret ingredients.",
    links: []
  },
  {
    id: "saranac-lake-pancake-paddle",
    title: "Paddle to the Pancakes",
    city: "Saranac Lake, NY",
    area: "Lake Flower",
    type: "Outdoors",
    vibes: ["Adventure", "Getaway", "Country"],
    iconKey: "ship",
    price: "$24",
    lat: 44.32,
    lng: -74.13,
    locationAccuracy: "approximate",
    listingMode: "recurring",
    recurringDay: 0,
    recurringTime: "07:00",
    // Dan DeAlmeida — https://unsplash.com/photos/ho_3FQkkZas
    photo: "https://images.unsplash.com/photo-1790278844149-6ea4675066fa?auto=format&fit=crop&w=960&q=78",
    host: "Short Stack Canoe Club",
    description: "Learn two canoe strokes, follow a guide across the lake and flip blueberry pancakes on the far shore. Boats, life jackets and maple syrup included.",
    links: []
  },
  {
    id: "savannah-laundromat-chess",
    title: "Checkmate at the Laundromat",
    city: "Savannah, GA",
    area: "Starland District",
    type: "Groups",
    vibes: ["Game On", "Random", "Club"],
    iconKey: "trophy",
    price: "Free",
    lat: 32.05,
    lng: -81.1,
    locationAccuracy: "approximate",
    listingMode: "recurring",
    recurringDay: 2,
    recurringTime: "19:00",
    // Jay Bhadreshwara — https://unsplash.com/photos/zwIl_z0QRzY
    photo: "https://images.unsplash.com/photo-1721490571166-356691cfd62d?auto=format&fit=crop&w=960&q=78",
    host: "Spin Cycle Chess Club",
    description: "The dryer is your chess clock. Grab a board on the folding table and play until the buzzer. We’ll teach you the moves. Laundry optional.",
    links: []
  },
  {
    id: "san-francisco-bay-windows",
    title: "What Holds Up a Bay Window?",
    city: "San Francisco, CA",
    area: "Duboce Triangle",
    type: "Tours & Culture",
    vibes: ["Curious", "Local Lore", "Creative"],
    iconKey: "puzzle",
    price: "Free",
    lat: 37.767,
    lng: -122.432,
    locationAccuracy: "approximate",
    listingMode: "recurring",
    recurringDay: 6,
    recurringTime: "10:00",
    // Peter Muniz — https://unsplash.com/photos/dciSGwiCsm8
    photo: "https://images.unsplash.com/photo-1750725013221-be6bbfaf64c6?auto=format&fit=crop&w=960&q=78",
    host: "The Sidewalk Engineers",
    description: "Take a three-block architecture walk with a structural engineer in Duboce Triangle. Pick a bay window and sketch what you think is holding it up. Then unfold a cutaway drawing to see what’s hiding behind the gingerbread trim.",
    links: []
  },
  {
    id: "chicago-bridge-balance",
    title: "How to Lift a Street",
    city: "Chicago, IL",
    area: "Chicago River between Lake and Wells",
    type: "Tours & Culture",
    vibes: ["Local Lore", "Curious", "Game On"],
    iconKey: "craft-tools",
    price: "$8",
    lat: 41.887,
    lng: -87.636,
    locationAccuracy: "approximate",
    listingMode: "recurring",
    recurringDay: 3,
    recurringTime: "12:15",
    // desean robinson — https://unsplash.com/photos/6pC5YBvwis0
    photo: "https://images.unsplash.com/photo-1591758203655-05949582b073?auto=format&fit=crop&w=960&q=78",
    host: "Lunch Break Bridge Club",
    description: "Walk the river with a retired bridge mechanic. Find the seam where the street splits and feel the L rattle overhead. At the last stop, use a handful of washers to balance a model drawbridge so you can lift it with one pinky.",
    links: []
  },
  {
    id: "philadelphia-ghost-signs",
    title: "Ghost Signs of Old City",
    city: "Philadelphia, PA",
    area: "Old City near Vine Street",
    type: "Tours & Culture",
    vibes: ["Hidden Gem", "Crafty", "Local Lore"],
    iconKey: "ghost",
    price: "Free",
    lat: 39.956,
    lng: -75.145,
    locationAccuracy: "approximate",
    listingMode: "recurring",
    recurringDay: 0,
    recurringTime: "15:00",
    // Dan Mall — https://unsplash.com/photos/HdOwStCrFvM
    photo: "https://images.unsplash.com/photo-1615596282559-8abe2d8640ca?auto=format&fit=crop&w=960&q=78",
    host: "Second Coat Lettering Club",
    description: "A sign painter leads a hunt for old ads fading into the brick above Vine Street. Take a postcard with half a word on it, find the wall it came from and draw in the missing letters before the old photos come out.",
    links: []
  },
  {
    id: "los-angeles-foley-walk",
    title: "A Heist in Three Sounds",
    city: "Los Angeles, CA",
    area: "Broadway Theater District",
    type: "Tours & Culture",
    vibes: ["Creative", "Weird", "Adventure"],
    iconKey: "film-strip",
    price: "$12",
    lat: 34.045,
    lng: -118.253,
    locationAccuracy: "approximate",
    listingMode: "recurring",
    recurringDay: 5,
    recurringTime: "18:30",
    // Qihang Fan — https://unsplash.com/photos/aS6KlgSXbOo
    photo: "https://images.unsplash.com/photo-1770958421033-3ee3e4583e93?auto=format&fit=crop&w=960&q=78",
    host: "Sidewalk Sound Department",
    description: "Walk Broadway with a film Foley artist and give a silent getaway scene its sound effects. Try your shoes on tile, shake a ring of keys and catch a bus hissing to a stop. We’ll play your take against the film at the last marquee.",
    links: []
  },
  {
    id: "queens-bakery-dawn",
    title: "First Batch on 37th Avenue",
    city: "New York, NY",
    area: "Jackson Heights, Queens",
    type: "Tours & Culture",
    vibes: ["Tasty", "Wholesome", "Chill"],
    iconKey: "market-bag",
    price: "$15",
    lat: 40.75,
    lng: -73.884,
    locationAccuracy: "approximate",
    listingMode: "recurring",
    recurringDay: 4,
    recurringTime: "07:00",
    // Ines Iachelini — https://unsplash.com/photos/va95n2gZ43E
    photo: "https://images.unsplash.com/photo-1775201667588-dba5403ea1a1?auto=format&fit=crop&w=960&q=78",
    host: "The Crumb Patrol",
    description: "Follow a baker fresh off the night shift to three Jackson Heights bakeries. Split a warm pandebono, listen to the crust of a cooling loaf crackle and guess the spice in the last shop’s sweet roll. All three tastes included.",
    links: []
  },
  {
    id: "east-austin-poster-crawl",
    title: "Three Studios, One Poster",
    city: "Austin, TX",
    area: "Govalle, East Austin",
    type: "Tours & Culture",
    vibes: ["Creative", "Crafty", "Underground"],
    iconKey: "map",
    price: "Free",
    lat: 30.264,
    lng: -97.699,
    locationAccuracy: "approximate",
    listingMode: "recurring",
    recurringDay: 6,
    recurringTime: "12:00",
    // Anthony Roberts — https://unsplash.com/photos/adDExqFJC0M
    photo: "https://images.unsplash.com/photo-1773525912489-9e04df48f639?auto=format&fit=crop&w=960&q=78",
    host: "East Side Ink Relay",
    description: "Carry one sheet of paper through three East Austin print studios. Each artist pulls a different color over the last one. By the third stop you’ve got a gig poster for a band that doesn’t exist. Drop in Saturdays from noon to 4. New band every week.",
    links: []
  },
  {
    id: "santa-fe-clay-walk",
    title: "The Railyard Clay Walk",
    city: "Santa Fe, NM",
    area: "Railyard District",
    type: "Tours & Culture",
    vibes: ["Crafty", "Creative", "Curious"],
    iconKey: "bowl",
    price: "Free",
    lat: 35.683,
    lng: -105.949,
    locationAccuracy: "approximate",
    listingMode: "recurring",
    recurringDay: 0,
    recurringTime: "11:00",
    // Ivan Pergasi — https://unsplash.com/photos/LMYTyZ6Sq3s
    photo: "https://images.unsplash.com/photo-1703289628837-5c24147b34df?auto=format&fit=crop&w=960&q=78",
    host: "The Crooked Handle Club",
    description: "Follow a coffee mug from a lump of clay to the shelf. Three potters open their studios Sundays from 11 to 2. Watch one throw the shape, see how another fits a handle and try to match the glaze samples to last week’s fired mugs.",
    links: []
  },
  {
    id: "milwaukee-neighborhood-rug",
    title: "The Neighborhood Rug",
    city: "Milwaukee, WI",
    area: "Walker’s Point",
    type: "Tours & Culture",
    vibes: ["Wholesome", "Crafty", "Creative"],
    iconKey: "knitting",
    price: "Free",
    lat: 43.026,
    lng: -87.916,
    locationAccuracy: "approximate",
    listingMode: "recurring",
    recurringDay: 4,
    recurringTime: "17:00",
    // Jos Zwaan — https://unsplash.com/photos/HAa4e6oNWsU
    photo: "https://images.unsplash.com/photo-1775403908946-8c8237001a65?auto=format&fit=crop&w=960&q=78",
    host: "The Long Loom",
    description: "Two textile studios share a courtyard and one very long rug. Pick a strip of fabric in the dye studio, then cross over to the weavers and add a row. Come back any Thursday from 5 to 8 to see who wove next to you.",
    links: []
  },
  {
    id: "tacoma-doodle-to-glass",
    title: "From Doodle to Glass",
    city: "Tacoma, WA",
    area: "Downtown near the Foss Waterway",
    type: "Tours & Culture",
    vibes: ["Weird", "Creative", "Curious"],
    iconKey: "sparkles",
    price: "Free",
    lat: 47.246,
    lng: -122.435,
    locationAccuracy: "approximate",
    listingMode: "recurring",
    recurringDay: 5,
    recurringTime: "16:00",
    // MChe Lee — https://unsplash.com/photos/ELKDiIxqeTo
    photo: "https://images.unsplash.com/photo-1756177020158-652470772056?auto=format&fit=crop&w=960&q=78",
    host: "The Molten Sketchbook",
    description: "Draw a creature on a scrap of paper in the sketch studio. Next door, watch glassblowers turn one visitor’s drawing into a little glass beast. Open Fridays from 4 to 7. Last week’s creatures sit beside their original sketches.",
    links: []
  },
  {
    id: "paducah-still-wet",
    title: "Still Wet in Lower Town",
    city: "Paducah, KY",
    area: "Lower Town Arts District",
    type: "Tours & Culture",
    vibes: ["Hidden Gem", "Creative", "Chill"],
    iconKey: "artist-palette",
    price: "Free",
    lat: 37.091,
    lng: -88.605,
    locationAccuracy: "approximate",
    listingMode: "recurring",
    recurringDay: 3,
    recurringTime: "15:00",
    // Vitaly Gariev — https://unsplash.com/photos/1R_BI7Y_32M
    photo: "https://images.unsplash.com/photo-1752649935693-d73c1e8800a1?auto=format&fit=crop&w=960&q=78",
    host: "Lower Town Still Life Society",
    description: "Four painters, four open studios, one odd object borrowed from a neighbor. Follow the hand-drawn map to see what each painter did with it. Stop by Wednesdays from 3 to 6 and nominate next week’s object. The rubber chicken has already had its turn.",
    links: []
  },
  {
    id: "boise-birding",
    title: "Let’s go birding!",
    city: "Boise, ID",
    area: "Kathryn Albertson Park, Boise",
    type: "Outdoors",
    vibes: ["Wholesome", "Curious", "Chill"],
    iconKey: "bird",
    price: "Free",
    lat: 43.616,
    lng: -116.228,
    locationAccuracy: "approximate",
    listingMode: "recurring",
    recurringDay: 6,
    recurringTime: "08:00",
    // Thomas — https://unsplash.com/photos/1dqWs42aEVU
    photo: "https://images.unsplash.com/photo-1780672456788-45d7b5b7ef91?auto=format&fit=crop&w=960&q=78",
    host: "Nina",
    description: "I’m new to birding. Want to walk around the ponds with me? I’ve got spare binoculars!",
    links: []
  },
  {
    id: "tulsa-bowling-club",
    title: "Anyone want to start a bowling club?",
    city: "Tulsa, OK",
    area: "Midtown Tulsa",
    type: "Groups",
    vibes: ["Wholesome", "Club", "Game On"],
    iconKey: "trophy",
    price: "Split the lane",
    lat: 36.118,
    lng: -95.91,
    locationAccuracy: "approximate",
    // Persnickety Prints — https://unsplash.com/photos/PpiSQO21htY
    photo: "https://images.unsplash.com/photo-1551500357-f50395bb3f75?auto=format&fit=crop&w=960&q=78",
    host: "Ben",
    description: "So far it’s just me and my sister. Two games after work? We’ll split the lane. Shoes are extra.",
    links: []
  },
  {
    id: "richmond-walk-with-gus",
    title: "A slow walk with Gus",
    city: "Richmond, VA",
    area: "Byrd Park, Richmond",
    type: "Outdoors",
    vibes: ["Wholesome", "Chill", "Healthy"],
    iconKey: "skull",
    price: "Free",
    lat: 37.547,
    lng: -77.478,
    locationAccuracy: "approximate",
    listingMode: "recurring",
    recurringDay: 3,
    recurringTime: "16:30",
    // Anton Borzenkov — https://unsplash.com/photos/VaupD41HWjI
    photo: "https://images.unsplash.com/photo-1780255529086-126a862de7e1?auto=format&fit=crop&w=960&q=78",
    host: "Jo",
    description: "My dog Gus is 12 and stops at every tree. Come walk a lap with us, with or without a dog.",
    links: []
  },
  {
    id: "des-moines-catch",
    title: "Want to play catch?",
    city: "Des Moines, IA",
    area: "Water Works Park, Des Moines",
    type: "Outdoors",
    vibes: ["Wholesome", "Game On", "Chill"],
    iconKey: "baseball",
    price: "Free",
    lat: 41.565,
    lng: -93.67,
    locationAccuracy: "approximate",
    listingMode: "recurring",
    recurringDay: 0,
    recurringTime: "10:00",
    // Sharon Waldron — https://unsplash.com/photos/0GBqOCztlOk
    photo: "https://images.unsplash.com/photo-1651002488585-1ed4a57f5d76?auto=format&fit=crop&w=960&q=78",
    host: "Eli",
    description: "I miss playing catch. Anyone up for half an hour on Sunday? I’ve got a ball and two gloves.",
    links: []
  },
  {
    id: "athens-library-puzzle",
    title: "Help me finish this puzzle",
    city: "Athens, GA",
    area: "Baxter Street, Athens",
    type: "Groups",
    vibes: ["Wholesome", "Chill", "Curious"],
    iconKey: "puzzle",
    price: "Free",
    lat: 33.944,
    lng: -83.403,
    locationAccuracy: "approximate",
    // Katt Yukawa — https://unsplash.com/photos/7wRnNHHGe9E
    photo: "https://images.unsplash.com/photo-1595110045856-a6addbdbcd8b?auto=format&fit=crop&w=960&q=78",
    host: "Ruth",
    description: "The lighthouse is done. Just 300 pieces of blue sky left. Come sit with me at the library!",
    links: []
  }
];

const EXAMPLE_ADVENTURES = DEFAULT_ADVENTURES.map((adventure) => ({
  ...adventure,
  isExample: true
}));

const store = {
  get(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }
};

const initialWorkshopPath = workshopNavigation.pathFromLocation();
const state = {
  view: initialWorkshopPath ? "share" : "discover",
  workshopPath: initialWorkshopPath,
  authMode: "signin",
  activeTiming: "all",
  showExamples: store.get(SHOW_EXAMPLES_STORAGE_KEY, true) !== false,
  activeTypes: [],
  activeVibes: [],
  location: "",
  locationSource: "",
  locationStatus: "idle",
  locationIntentVersion: 0,
  mapCenter: DEFAULT_MAP_CENTER,
  mapNeedsFit: true,
  mapBounds: null,
  mapBrowseActive: false,
  session: store.get("vv_session", null),
  authBusy: false,
  reportBusy: false,
  moderationBusy: false,
  accountBusy: false,
  pendingReportId: null,
  editingAdventureId: null,
  pendingBadgeBlob: null,
  pendingBadgeDataUrl: "",
  badgeRemoved: false,
  badgeBusy: false,
  pendingDeleteId: null,
  outThereSlideIndex: 0,
  outThereFallback: null,
  activeFieldNoteId: null,
  publishedFieldNotes: [],
  editorialPosts: [],
  editorialBusy: false,
  editingFieldNoteId: null,
  pendingEditorialFiles: [],
  removedEditorialMediaIds: [],
  backendEnabled: Boolean(window.vvSupabase),
  remoteUser: null,
  remoteActivities: [],
  remoteOwnedActivities: [],
  remoteSavedActivities: [],
  moderationReports: [],
  remoteSavedIds: []
};

const REMOTE_ACTIVITY_LIMIT = 250;
const EDITORIAL_MEDIA_BUCKET = "editorial-media";
const FIELD_NOTE_LIMIT = 24;
const FIELD_NOTE_MEDIA_LIMIT = 8;
const MAP_QUERY_PADDING_RATIO = 0.75;
const MAX_CACHED_MAP_AREAS = 12;
const DISCOVERY_AREA_ZOOM = 9;
let cachedRemoteMapAreas = [];

let lastRolledAdventureId = "";

const els = {
  topbar: document.querySelector(".topbar"),
  mobileNavToggle: document.querySelector(".mobile-nav-toggle"),
  mobileNavPanel: document.querySelector(".mobile-nav-panel"),
  navTabs: document.querySelectorAll(".nav-tab"),
  locationInput: document.querySelector("#locationInput"),
  locationButton: document.querySelector(".location-button"),
  timingFilters: document.querySelector("#timingFilters"),
  showExamples: document.querySelector("#showExamples"),
  typeFilters: document.querySelector("#typeFilters"),
  vibeFilters: document.querySelector("#vibeFilters"),
  typeFilterSummary: document.querySelector("#typeFilterSummary"),
  vibeFilterSummary: document.querySelector("#vibeFilterSummary"),
  adventureGrid: document.querySelector("#adventureGrid"),
  savedGrid: document.querySelector("#savedGrid"),
  realMap: document.querySelector("#realMap"),
  mapFilterStep: document.querySelector(".map-filter-step"),
  mapFilterStepLeft: document.querySelector(".map-filter-step-left"),
  mapInteractionButton: document.querySelector(".map-interaction-button"),
  mapInteractionLabel: document.querySelector("[data-map-interaction-label]"),
  legendCount: document.querySelector("#legendCount"),
  resultsMeta: document.querySelector("#resultsMeta"),
  resultsTitle: document.querySelector("#resultsTitle"),
  savedView: document.querySelector("#savedView"),
  outThereView: document.querySelector("#outThereView"),
  outThereAdminTools: document.querySelector("#outThereAdminTools"),
  outThereSlides: document.querySelector("#outThereSlides"),
  outThereSlideDots: document.querySelector("#outThereSlideDots"),
  outThereMap: document.querySelector("#outThereMap"),
  outThereMapTitle: document.querySelector("#outThereMapTitle"),
  outThereMapNote: document.querySelector("#outThereMapNote"),
  outThereExploreLink: document.querySelector("#outThereExploreLink"),
  outThereFieldLabel: document.querySelector("#outThereFieldLabel"),
  outThereStoryTitle: document.querySelector("#outThereStoryTitle"),
  outThereStoryBody: document.querySelector("#outThereStoryBody"),
  outThereSlideCount: document.querySelector("#outThereSlideCount"),
  outThereFieldNoteLibrary: document.querySelector("#outThereFieldNoteLibrary"),
  outThereFieldNoteGrid: document.querySelector("#outThereFieldNoteGrid"),
  hostView: document.querySelector("#hostView"),
  shareView: document.querySelector("#shareView"),
  profilePills: document.querySelectorAll(".profile-pill"),
  authModal: document.querySelector("#authModal"),
  authForm: document.querySelector("#authForm"),
  authTitle: document.querySelector("#authTitle"),
  authModeLabel: document.querySelector("#authModeLabel"),
  authSubmit: document.querySelector("#authSubmit"),
  authMessage: document.querySelector("#authMessage"),
  profileModal: document.querySelector("#profileModal"),
  profileForm: document.querySelector("#profileForm"),
  profileSavedList: document.querySelector("#profileSavedList"),
  profileHostedList: document.querySelector("#profileHostedList"),
  profileEmailStatus: document.querySelector("#profileEmailStatus"),
  moderationPanel: document.querySelector("#moderationPanel"),
  moderationSummary: document.querySelector("#moderationSummary"),
  moderationList: document.querySelector("#moderationList"),
  editorialAdminPanel: document.querySelector("#editorialAdminPanel"),
  editorialAdminSummary: document.querySelector("#editorialAdminSummary"),
  editorialAdminList: document.querySelector("#editorialAdminList"),
  fieldNoteModal: document.querySelector("#fieldNoteModal"),
  fieldNoteForm: document.querySelector("#fieldNoteForm"),
  fieldNoteEditorTitle: document.querySelector("#fieldNoteEditorTitle"),
  fieldNoteMediaList: document.querySelector("#fieldNoteMediaList"),
  fieldNoteMessage: document.querySelector("#fieldNoteMessage"),
  fieldNoteSubmit: document.querySelector("#fieldNoteSubmit"),
  detailModal: document.querySelector("#detailModal"),
  detailContent: document.querySelector("#detailContent"),
  reportModal: document.querySelector("#reportModal"),
  reportForm: document.querySelector("#reportForm"),
  reportActivityTitle: document.querySelector("#reportActivityTitle"),
  reportMessage: document.querySelector("#reportMessage"),
  reportSubmit: document.querySelector("#reportSubmit"),
  passwordResetModal: document.querySelector("#passwordResetModal"),
  passwordResetForm: document.querySelector("#passwordResetForm"),
  passwordResetMessage: document.querySelector("#passwordResetMessage"),
  accountDeleteModal: document.querySelector("#accountDeleteModal"),
  accountDeleteForm: document.querySelector("#accountDeleteForm"),
  accountDeleteMessage: document.querySelector("#accountDeleteMessage"),
  deleteModal: document.querySelector("#deleteModal"),
  deletePostTitle: document.querySelector("#deletePostTitle"),
  hostForm: document.querySelector("#hostForm"),
  shareAuthPrompt: document.querySelector("#shareAuthPrompt"),
  hostModeLabel: document.querySelector("#hostModeLabel"),
  hostFormTitle: document.querySelector("#hostFormTitle"),
  hostFormCopy: document.querySelector("#hostFormCopy"),
  hostSubmitButton: document.querySelector("#hostSubmitButton"),
  cancelEditButton: document.querySelector("#cancelEditButton"),
  questMarkInput: document.querySelector("#questMarkInput"),
  questMarkSuggestions: document.querySelector("#questMarkSuggestions"),
  questMarkBank: document.querySelector("#questMarkBank"),
  questMarkBrowserToggle: document.querySelector("#questMarkBrowserToggle"),
  questMarkSuggestedButton: document.querySelector("#questMarkSuggestedButton"),
  questMarkPreviewPin: document.querySelector("#questMarkPreviewPin"),
  questMarkPreviewIcon: document.querySelector("#questMarkPreviewIcon"),
  questMarkPreviewLabel: document.querySelector("#questMarkPreviewLabel"),
  locationFeedback: document.querySelector("#locationFeedback"),
  toast: document.querySelector("#toast")
};

function getUsers() {
  const users = store.get("vv_users", []);
  return Array.isArray(users) ? users : [];
}

function setUsers(users) {
  return store.set("vv_users", users);
}

function getCurrentUser() {
  if (state.backendEnabled) return state.remoteUser;
  if (!state.session) return null;
  return getUsers().find((user) => user.id === state.session.userId) || null;
}

function hashString(value) {
  return String(value || "").split("").reduce((hash, char) => hash + char.charCodeAt(0), 0);
}

function approximatePrivateCoordinates(latitude, longitude, seed) {
  const hash = hashString(seed);
  const angle = ((hash * 137.508) % 360) * (Math.PI / 180);
  const miles = 0.45 + ((hash % 37) / 100);
  const latitudeOffset = (miles / 69) * Math.sin(angle);
  const longitudeScale = Math.max(0.25, Math.cos(Number(latitude) * (Math.PI / 180)));
  const longitudeOffset = (miles / (69 * longitudeScale)) * Math.cos(angle);
  return [Number(latitude) + latitudeOffset, Number(longitude) + longitudeOffset];
}

function createId(prefix = "id") {
  return typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function isUuid(value) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(String(value || ""));
}

function isPlaceholderArea(value) {
  return ["host submitted", "shared locally"].includes(normalize(value));
}

function looksLikeStreetAddress(value) {
  return /\d/.test(String(value || ""));
}

function normalizeAdventureRecord(adventure, index, users = getUsers()) {
  const owner = adventure.createdBy
    ? users.find((user) => user.id === adventure.createdBy)
    : null;
  const normalizedAdventure = isPlaceholderArea(adventure.area) && adventure.city
    ? {
        ...adventure,
        area: adventure.locationQuery
          || (looksLikeStreetAddress(adventure.city) ? adventure.city : "Location shared by host"),
        city: owner?.city || adventure.city
      }
    : adventure;
  if (Number.isFinite(normalizedAdventure.lat) && Number.isFinite(normalizedAdventure.lng)) {
    return normalizedAdventure;
  }
  const center = knownCenterForLocation(normalizedAdventure.city) || DEFAULT_MAP_CENTER;
  const hash = hashString(normalizedAdventure.id || normalizedAdventure.title || index);
  return {
    ...normalizedAdventure,
    lat: center[0] + ((hash % 17) - 8) * 0.0022,
    lng: center[1] + (((hash / 17) % 17) - 8) * 0.0022
  };
}

function getAdventures() {
  const exampleListings = INCLUDE_EXAMPLE_LISTINGS ? EXAMPLE_ADVENTURES : [];
  if (state.backendEnabled) {
    return [...exampleListings, ...state.remoteActivities].map((adventure, index) => normalizeAdventureRecord(adventure, index));
  }
  const userAdventures = store.get("vv_adventures", []);
  const hosted = Array.isArray(userAdventures) ? userAdventures : [];
  const users = getUsers();
  return [...exampleListings, ...hosted].map((adventure, index) => normalizeAdventureRecord(adventure, index, users));
}

function getOwnedAdventures() {
  if (state.backendEnabled) return state.remoteOwnedActivities;
  const user = getCurrentUser();
  if (!user) return [];
  const stored = store.get("vv_adventures", []);
  return (Array.isArray(stored) ? stored : [])
    .filter((adventure) => adventure.createdBy === user.id)
    .map((adventure, index) => normalizeAdventureRecord(adventure, index));
}

function getSavedAdventures() {
  if (state.backendEnabled) return state.remoteSavedActivities;
  const savedIds = getSavedIds();
  return getAdventures().filter((item) => savedIds.includes(item.id));
}

function getSavedIds() {
  if (state.backendEnabled) return state.remoteSavedIds;
  const user = getCurrentUser();
  if (!user) return [];
  const storedSaves = store.get("vv_saves", {});
  const saves = storedSaves && typeof storedSaves === "object" && !Array.isArray(storedSaves) ? storedSaves : {};
  return Array.isArray(saves[user.id]) ? saves[user.id] : [];
}

function setSavedIds(ids) {
  if (state.backendEnabled) {
    state.remoteSavedIds = ids;
    return true;
  }
  const user = getCurrentUser();
  if (!user) return false;
  const storedSaves = store.get("vv_saves", {});
  const saves = storedSaves && typeof storedSaves === "object" && !Array.isArray(storedSaves) ? storedSaves : {};
  saves[user.id] = ids;
  return store.set("vv_saves", saves);
}

function publicActivityPhoto(path) {
  if (!path || !window.vvSupabase) return "";
  return window.vvSupabase.storage.from("activity-media").getPublicUrl(path).data.publicUrl || "";
}

function publicEditorialPhoto(path) {
  if (!path) return "";
  if (String(path).startsWith("site:")) {
    const assetPath = String(path).slice(5).replace(/^\/+/, "");
    return new URL(`./${assetPath}`, document.baseURI).href;
  }
  if (!window.vvSupabase) return "";
  return window.vvSupabase.storage.from(EDITORIAL_MEDIA_BUCKET).getPublicUrl(path).data.publicUrl || "";
}

function isStaticEditorialPhoto(path) {
  return String(path || "").startsWith("site:");
}

function normalizeDatabaseTime(value) {
  const normalized = String(value || "");
  return normalized.match(/^\d{1,2}:\d{2}/)?.[0] || "";
}

function mapRemoteActivity(row, linkRows, profileMap) {
  const links = linkRows
    .filter((link) => link.activity_id === row.id)
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((link) => ({ label: link.label, url: link.url }));
  const host = profileMap.get(row.owner_id)?.display_name || "Vibe Explorer";
  return {
    id: row.id,
    title: row.title,
    city: row.city,
    area: row.location_name,
    locationQuery: row.location_query || row.location_name,
    locationAccuracy: row.location_accuracy,
    locationVisibility: row.location_visibility || "public",
    geocodeLabel: row.location_name,
    category: row.type,
    type: row.type,
    vibes: Array.isArray(row.vibes) ? row.vibes : [],
    iconKey: row.icon_key || "",
    price: row.price_label || "Free",
    seats: 12,
    distance: 1.5,
    lat: Number(row.latitude),
    lng: Number(row.longitude),
    photo: publicActivityPhoto(row.cover_photo_path),
    photoPath: row.cover_photo_path || "",
    badge: publicActivityPhoto(row.badge_storage_path),
    badgePath: row.badge_storage_path || "",
    host,
    description: row.description,
    links,
    listingMode: row.listing_mode,
    status: row.status || "published",
    timeZone: row.time_zone || "America/Chicago",
    lastConfirmedAt: row.last_confirmed_at || row.updated_at || row.created_at,
    startDate: row.start_date || "",
    startTime: normalizeDatabaseTime(row.start_time),
    recurringDay: row.recurring_day,
    recurringTime: normalizeDatabaseTime(row.recurring_time),
    createdBy: row.owner_id,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function dateKeyInTimeZone(timeZone) {
  try {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: timeZone || "UTC",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).formatToParts(new Date());
    const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
    return `${values.year}-${values.month}-${values.day}`;
  } catch {
    return formatInputDate(startOfToday());
  }
}

function isRemoteActivityDiscoverable(activity) {
  if (activity.status !== "published") return false;
  if (activity.listingMode === "one-time") {
    return Boolean(activity.startDate && activity.startDate >= dateKeyInTimeZone(activity.timeZone));
  }
  const confirmedAt = new Date(activity.lastConfirmedAt || 0).getTime();
  return Number.isFinite(confirmedAt) && confirmedAt >= Date.now() - (90 * 86400000);
}

async function hydrateRemoteActivities(rows) {
  const activities = Array.isArray(rows) ? rows : [];
  const ids = activities.map((row) => row.id);
  const ownerIds = [...new Set(activities.map((row) => row.owner_id).filter(Boolean))];
  const [linksResult, profilesResult] = await Promise.all([
    ids.length
      ? window.vvSupabase.from("activity_links").select("*").in("activity_id", ids)
      : Promise.resolve({ data: [], error: null }),
    ownerIds.length
      ? window.vvSupabase.from("profiles").select("id, display_name").in("id", ownerIds)
      : Promise.resolve({ data: [], error: null })
  ]);
  if (linksResult.error) throw linksResult.error;
  if (profilesResult.error) throw profilesResult.error;
  const profileMap = new Map((profilesResult.data || []).map((profile) => [profile.id, profile]));
  return activities.map((row) => mapRemoteActivity(row, linksResult.data || [], profileMap));
}

function mergeRemoteActivities(activities) {
  const byId = new Map(state.remoteActivities.map((activity) => [activity.id, activity]));
  activities.forEach((activity) => byId.set(activity.id, activity));
  state.remoteActivities = [...byId.values()].sort((first, second) => (
    new Date(second.createdAt || 0).getTime() - new Date(first.createdAt || 0).getTime()
  ));
}

async function loadRemoteActivities({ bounds = null, merge = false } = {}) {
  if (!state.backendEnabled) return;
  let query = window.vvSupabase
    .from("activities")
    .select("*")
    .eq("status", "published")
    .order("created_at", { ascending: false })
    .limit(REMOTE_ACTIVITY_LIMIT);

  if (bounds) {
    query = query
      .gte("latitude", bounds.south)
      .lte("latitude", bounds.north);
    query = bounds.west <= bounds.east
      ? query.gte("longitude", bounds.west).lte("longitude", bounds.east)
      : query.or(`longitude.gte.${bounds.west},longitude.lte.${bounds.east}`);
  }

  const { data: rows, error } = await query;
  if (error) throw error;
  const hydrated = await hydrateRemoteActivities(rows);
  const activities = hydrated.filter(isRemoteActivityDiscoverable);
  if (merge) mergeRemoteActivities(activities);
  else {
    state.remoteActivities = activities;
    cachedRemoteMapAreas = [];
  }
  return activities;
}

async function loadRemoteActivityById(id) {
  if (!state.backendEnabled || !isUuid(id)) return null;
  const { data: row, error } = await window.vvSupabase
    .from("activities")
    .select("*")
    .eq("id", id)
    .eq("status", "published")
    .maybeSingle();
  if (error) throw error;
  if (!row) return null;
  const [activity] = await hydrateRemoteActivities([row]);
  if (!activity || !isRemoteActivityDiscoverable(activity)) return null;
  mergeRemoteActivities([activity]);
  return activity;
}

async function loadRemoteOwnedActivities() {
  const user = getCurrentUser();
  if (!state.backendEnabled || !user) {
    state.remoteOwnedActivities = [];
    return [];
  }
  const { data: rows, error } = await window.vvSupabase
    .from("activities")
    .select("*")
    .eq("owner_id", user.id)
    .order("created_at", { ascending: false });
  if (error) throw error;
  state.remoteOwnedActivities = await hydrateRemoteActivities(rows || []);
  return state.remoteOwnedActivities;
}

async function loadRemoteSavedIds() {
  const user = getCurrentUser();
  if (!state.backendEnabled || !user) {
    state.remoteSavedIds = [];
    state.remoteSavedActivities = [];
    return;
  }
  const { data, error } = await window.vvSupabase
    .from("saved_activities")
    .select("activity_id")
    .eq("user_id", user.id);
  if (error) throw error;
  const demoSaves = store.get("vv_demo_saves", {});
  const localDemoIds = Array.isArray(demoSaves?.[user.id]) ? demoSaves[user.id] : [];
  state.remoteSavedIds = [...new Set([...(data || []).map((item) => item.activity_id), ...localDemoIds])];
  const remoteIds = state.remoteSavedIds.filter(isUuid);
  if (!remoteIds.length) {
    state.remoteSavedActivities = INCLUDE_EXAMPLE_LISTINGS
      ? EXAMPLE_ADVENTURES.filter((item) => localDemoIds.includes(item.id))
      : [];
    return;
  }
  const { data: savedRows, error: savedError } = await window.vvSupabase
    .from("activities")
    .select("*")
    .in("id", remoteIds)
    .limit(REMOTE_ACTIVITY_LIMIT);
  if (savedError) throw savedError;
  const remoteSaved = await hydrateRemoteActivities(savedRows || []);
  const demoSaved = INCLUDE_EXAMPLE_LISTINGS
    ? EXAMPLE_ADVENTURES.filter((item) => localDemoIds.includes(item.id))
    : [];
  state.remoteSavedActivities = [...remoteSaved, ...demoSaved]
    .map((item, index) => normalizeAdventureRecord(item, index));
}

async function hydrateFieldNotes(posts = []) {
  if (!posts.length) return [];
  const postIds = posts.map((post) => post.id);
  const { data: mediaRows, error } = await window.vvSupabase
    .from("out_there_media")
    .select("id, post_id, storage_path, alt_text, caption, sort_order, created_at")
    .in("post_id", postIds)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });
  if (error) throw error;
  const mediaByPost = new Map();
  (mediaRows || []).forEach((media) => {
    const items = mediaByPost.get(media.post_id) || [];
    items.push({
      ...media,
      url: publicEditorialPhoto(media.storage_path)
    });
    mediaByPost.set(media.post_id, items);
  });
  return posts.map((post) => ({
    ...post,
    latitude: post.latitude == null ? null : Number(post.latitude),
    longitude: post.longitude == null ? null : Number(post.longitude),
    media: mediaByPost.get(post.id) || []
  }));
}

async function loadPublishedFieldNotes() {
  if (!state.backendEnabled) return [];
  const { data, error } = await window.vvSupabase
    .from("out_there_posts")
    .select("id, author_id, field_note_number, title, dek, body, city, address, map_label, map_note, latitude, longitude, map_places, cover_photo_path, status, featured, published_at, created_at, updated_at")
    .eq("status", "published")
    .order("featured", { ascending: false })
    .order("published_at", { ascending: false, nullsFirst: false })
    .limit(FIELD_NOTE_LIMIT);
  if (error) throw error;
  state.publishedFieldNotes = await hydrateFieldNotes(data || []);
  if (!state.publishedFieldNotes.some((post) => post.id === state.activeFieldNoteId)) {
    state.activeFieldNoteId = state.publishedFieldNotes[0]?.id || null;
  }
  renderOutThereFeature();
  renderOutThereFieldNoteLibrary();
  return state.publishedFieldNotes;
}

async function loadEditorialPosts() {
  const user = getCurrentUser();
  if (!state.backendEnabled || !user?.isAdmin) {
    state.editorialPosts = [];
    return [];
  }
  const { data, error } = await window.vvSupabase
    .from("out_there_posts")
    .select("id, author_id, field_note_number, title, dek, body, city, address, map_label, map_note, latitude, longitude, map_places, cover_photo_path, status, featured, published_at, created_at, updated_at")
    .order("updated_at", { ascending: false })
    .limit(FIELD_NOTE_LIMIT);
  if (error) throw error;
  state.editorialPosts = await hydrateFieldNotes(data || []);
  renderEditorialAdmin();
  return state.editorialPosts;
}

async function syncRemoteSession(session) {
  state.remoteUser = null;
  state.remoteSavedIds = [];
  state.remoteSavedActivities = [];
  state.remoteOwnedActivities = [];
  state.moderationReports = [];
  state.editorialPosts = [];
  if (!session?.user) {
    render();
    return;
  }
  const authUser = session.user;
  const { data: profile, error } = await window.vvSupabase
    .from("profiles")
    .select("id, display_name, city, bio, avatar_path, role, created_at")
    .eq("id", authUser.id)
    .maybeSingle();
  if (error) throw error;
  state.remoteUser = {
    id: authUser.id,
    name: profile?.display_name || authUser.user_metadata?.name || "Vibe Explorer",
    email: authUser.email || "",
    city: profile?.city || authUser.user_metadata?.city || "",
    bio: profile?.bio || "",
    avatarPath: profile?.avatar_path || "",
    role: profile?.role || "member",
    isAdmin: profile?.role === "admin",
    emailConfirmed: Boolean(authUser.email_confirmed_at),
    createdAt: profile?.created_at || authUser.created_at
  };
  state.location = state.remoteUser.city || state.location;
  prepareMapFocus(knownCenterForLocation(state.location) || state.mapCenter);
  els.locationInput.value = state.location;
  // Show the authenticated shell immediately. Saved items and admin desks are
  // independent enhancements and should never hold up the signed-in state.
  render();
  const loadResults = await Promise.allSettled([
    loadRemoteSavedIds(),
    loadRemoteOwnedActivities(),
    profile?.role === "admin" ? loadModerationReports() : Promise.resolve([]),
    profile?.role === "admin" ? loadEditorialPosts() : Promise.resolve([])
  ]);
  render();
  if (profile?.role === "admin") {
    if (loadResults[2].status === "rejected" && els.moderationSummary) {
      els.moderationSummary.textContent = "The moderation queue could not be loaded yet.";
    }
    if (loadResults[3].status === "rejected" && els.editorialAdminSummary) {
      els.editorialAdminSummary.textContent = "The Editorial Desk could not be loaded yet.";
    }
  }
}

async function handleRemoteAuthState(event, session) {
  await syncRemoteSession(session);
  if (event === "PASSWORD_RECOVERY") {
    els.passwordResetForm.reset();
    els.passwordResetMessage.textContent = "";
    if (!els.passwordResetModal.open) els.passwordResetModal.showModal();
  }
}

async function bootstrapSupabase() {
  if (!state.backendEnabled) return false;
  try {
    window.vvSupabase.auth.onAuthStateChange((event, session) => {
      window.setTimeout(() => handleRemoteAuthState(event, session).catch(() => {
        toast("Your account session needs a refresh. Please sign in again.");
      }), 0);
    });
    const { data, error } = await window.vvSupabase.auth.getSession();
    if (error) throw error;
    const publicLoadResults = await Promise.allSettled([
      loadRemoteActivities(),
      loadPublishedFieldNotes()
    ]);
    if (publicLoadResults[0].status === "rejected") state.remoteActivities = [];
    if (publicLoadResults[1].status === "rejected") state.publishedFieldNotes = [];
    await syncRemoteSession(data.session);
    return true;
  } catch {
    state.remoteActivities = [];
    toast("The discovery backend is waking up. Demo listings are still available.");
    return false;
  }
}

async function legacyHashPassword(value) {
  const encoded = new TextEncoder().encode(`vibeventure-demo:${value}`);
  const buffer = await crypto.subtle.digest("SHA-256", encoded);
  return Array.from(new Uint8Array(buffer), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function hashPassword(value, salt) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(String(value || "")),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const buffer = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: new TextEncoder().encode(String(salt || "vibeventure-demo")),
      iterations: 120000,
      hash: "SHA-256"
    },
    key,
    256
  );
  return Array.from(new Uint8Array(buffer), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function normalize(value) {
  return String(value || "").trim().toLowerCase();
}

function listingRank(adventure) {
  const schedule = getListingSchedule(adventure);
  if (schedule.occurrence) {
    return schedule.occurrence.getTime();
  }
  const hostedBoost = adventure.createdAt ? -2 : 0;
  return Number.MAX_SAFE_INTEGER - 1000 + Number(adventure.distance || 999) + hostedBoost;
}

function startOfToday() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
}

function addDays(date, amount) {
  const next = new Date(date);
  next.setDate(next.getDate() + amount);
  return next;
}

function parseLocalDate(value) {
  const match = String(value || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  if (Number.isNaN(date.getTime())) return null;
  return date.getFullYear() === Number(match[1])
    && date.getMonth() === Number(match[2]) - 1
    && date.getDate() === Number(match[3])
    ? date
    : null;
}

function formatInputDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatClock(value) {
  const match = String(value || "").match(/^(\d{1,2}):(\d{2})$/);
  if (!match) return "";
  const date = new Date();
  date.setHours(Number(match[1]), Number(match[2]), 0, 0);
  return new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" }).format(date);
}

function applyTime(date, value) {
  const match = String(value || "").match(/^(\d{1,2}):(\d{2})$/);
  if (!match) return date;
  date.setHours(Number(match[1]), Number(match[2]), 0, 0);
  return date;
}

function isSameDay(a, b) {
  return a.getFullYear() === b.getFullYear()
    && a.getMonth() === b.getMonth()
    && a.getDate() === b.getDate();
}

function getListingSchedule(adventure) {
  const demo = DEMO_SCHEDULES[adventure.id] || {};
  const listingMode = adventure.listingMode || demo.listingMode || "anytime";
  const today = startOfToday();

  if (listingMode === "anytime") {
    return { listingMode, bucket: "anytime", occurrence: null, time: "" };
  }

  if (listingMode === "one-time") {
    const date = parseLocalDate(adventure.startDate)
      || (Number.isFinite(demo.dayOffset) ? addDays(today, demo.dayOffset) : null);
    if (!date) return { listingMode, bucket: "expired", occurrence: null, time: adventure.startTime || demo.startTime || "" };
    const delta = Math.round((date.getTime() - today.getTime()) / 86400000);
    const time = adventure.startTime || demo.startTime || "";
    return {
      listingMode,
      bucket: delta === 0 ? "today" : delta > 0 ? "coming-up" : "expired",
      occurrence: applyTime(date, time),
      time
    };
  }

  const storedDay = Number(adventure.recurringDay);
  const weekday = Number.isInteger(storedDay) && storedDay >= 0 && storedDay <= 6
    ? storedDay
    : (today.getDay() + Number(demo.weekdayOffset || 0)) % 7;
  const daysAhead = (weekday - today.getDay() + 7) % 7;
  const time = adventure.recurringTime || demo.startTime || "";
  return {
    listingMode: "recurring",
    bucket: daysAhead === 0 ? "today" : "coming-up",
    occurrence: applyTime(addDays(today, daysAhead), time),
    weekday,
    time
  };
}

function timingLabel(adventure, full = false) {
  const schedule = getListingSchedule(adventure);
  const time = formatClock(schedule.time);
  if (schedule.listingMode === "anytime") return "Available anytime";
  if (!schedule.occurrence) return "Date unavailable";

  if (schedule.listingMode === "recurring" && full) {
    const weekday = new Intl.DateTimeFormat(undefined, { weekday: "long" }).format(schedule.occurrence);
    return `Every ${weekday}${time ? ` · ${time}` : ""}`;
  }
  if (schedule.bucket === "today") return `Today${time ? ` · ${time}` : ""}`;

  const tomorrow = addDays(startOfToday(), 1);
  const dateLabel = isSameDay(schedule.occurrence, tomorrow)
    ? "Tomorrow"
    : new Intl.DateTimeFormat(undefined, { weekday: "short", month: "short", day: "numeric" }).format(schedule.occurrence);
  return `${dateLabel}${time ? ` · ${time}` : ""}`;
}

function getListingType(adventure) {
  const raw = String(adventure.type || adventure.category || "").trim();
  if (!raw) return "Pop-ups & Events";
  if (LISTING_TYPES.includes(raw)) return raw;
  return LEGACY_TYPE_MAP[raw] || "Pop-ups & Events";
}

function isFreeListing(adventure) {
  return normalize(adventure.price).includes("free");
}

function matchesActiveTypes(adventure) {
  if (state.activeTypes.length === 0) return true;
  return state.activeTypes.includes(getListingType(adventure))
    || (state.activeTypes.includes("Free") && isFreeListing(adventure));
}

function getListingVibes(adventure) {
  const stored = Array.isArray(adventure.vibes) ? adventure.vibes : [];
  const legacy = LEGACY_VIBE_MAP[String(adventure.category || "").trim()] || [];
  const migrated = [
    ...stored.map((value) => LEGACY_VIBE_LABEL_MAP[value] || value),
    ...(Array.isArray(adventure.goodFor)
      ? adventure.goodFor.map((value) => LEGACY_VIBE_LABEL_MAP[value]).filter(Boolean)
      : [])
  ];
  return [...new Set([...migrated, ...legacy])].filter((vibe) => VIBE_FILTERS.includes(vibe));
}

function defaultQuestMarkKey(vibes, type) {
  return vibes.map((vibe) => VIBE_ICON_KEY[vibe]).find((key) => QUEST_MARK_BY_KEY.has(key))
    || TYPE_ICON_KEY[type]
    || "puzzle";
}

function suggestedQuestMarkKeys(vibes, type) {
  return [...new Set([
    ...vibes.map((vibe) => VIBE_ICON_KEY[vibe]),
    TYPE_ICON_KEY[type],
    "sparkles",
    "key",
    "map",
    "dice"
  ])]
    .filter((key) => QUEST_MARK_BY_KEY.has(key))
    .slice(0, 3);
}

function getAdventureQuestMarkKey(adventure) {
  const storedKey = String(adventure.iconKey || adventure.icon_key || "");
  if (QUEST_MARK_BY_KEY.has(storedKey)) return storedKey;
  return defaultQuestMarkKey(getListingVibes(adventure), getListingType(adventure));
}

function questMarkSpriteMetrics(mark, spriteHeight, maxWidth, cropHeight) {
  const index = QUEST_MARKS.indexOf(mark);
  const previousGap = index > 0 ? mark.center - QUEST_MARKS[index - 1].center : Infinity;
  const nextGap = index < QUEST_MARKS.length - 1 ? QUEST_MARKS[index + 1].center - mark.center : Infinity;
  const artSize = QUEST_MARK_ART_SIZE[mark.key] || QUEST_MARK_REFERENCE_SIZE;
  const scale = (spriteHeight / 115.56) * (QUEST_MARK_REFERENCE_SIZE / artSize);
  const safeWidth = Math.min(previousGap, nextGap) * scale;
  const width = Math.min(maxWidth, Number.isFinite(safeWidth) ? safeWidth : maxWidth);
  return {
    width,
    backgroundHeight: 115.56 * scale,
    offsetX: width / 2 - mark.center * scale,
    offsetY: cropHeight / 2 - mark.centerY * scale
  };
}

function matchesActiveTiming(adventure) {
  const bucket = getListingSchedule(adventure).bucket;
  return state.activeTiming === "all" ? bucket !== "expired" : bucket === state.activeTiming;
}

function matchesCurrentLocation(adventure) {
  const location = normalize(state.location);
  if (!location) return true;
  return normalize(adventure.city).includes(location) || normalize(adventure.area).includes(location);
}

function isWithinMapBounds(adventure, bounds) {
  const latitude = Number(adventure.lat);
  const longitude = Number(adventure.lng);
  if (!bounds || !Number.isFinite(latitude) || !Number.isFinite(longitude)) return false;
  const { step } = bounds;
  if (step && longitude <= step.east && latitude <= (longitude < step.west ? step.leftTop : step.top)) return false;
  const withinLongitude = bounds.west <= bounds.east
    ? longitude >= bounds.west && longitude <= bounds.east
    : longitude >= bounds.west || longitude <= bounds.east;
  return latitude >= bounds.south && latitude <= bounds.north && withinLongitude;
}

function matchesDiscoveryArea(adventure) {
  if (state.mapBrowseActive && state.mapBounds && !state.mapNeedsFit) {
    return isWithinMapBounds(adventure, state.mapBounds);
  }
  return matchesCurrentLocation(adventure);
}

function setShowExamples(show) {
  state.showExamples = show;
  store.set(SHOW_EXAMPLES_STORAGE_KEY, show);
}

// Keep saved examples and direct links accessible even when hidden in discovery.
function discoveryListings() {
  return getAdventures()
    .filter((adventure) => state.showExamples || !adventure.isExample)
    .filter(matchesActiveTiming);
}

function discoveryCandidates() {
  return discoveryListings()
    .filter(matchesActiveTypes)
    .filter((adventure) => {
      if (state.activeVibes.length === 0) return true;
      const listingVibes = getListingVibes(adventure);
      return state.activeVibes.some((vibe) => listingVibes.includes(vibe));
    })
    .sort((a, b) => listingRank(a) - listingRank(b));
}

function rollTheDice() {
  const candidates = discoveryListings().filter(matchesDiscoveryArea);

  if (candidates.length === 0) {
    toast(state.mapBrowseActive
      ? "No adventures are pinned in this map area yet. Try zooming out."
      : state.location
      ? `No adventures are ready to roll near ${state.location} yet.`
      : "No adventures are ready to roll yet.");
    return;
  }

  const pool = candidates.length > 1
    ? candidates.filter((adventure) => adventure.id !== lastRolledAdventureId)
    : candidates;
  const choice = pool[Math.floor(Math.random() * pool.length)];
  lastRolledAdventureId = choice.id;
  openDetail(choice.id);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function safeImageSrc(src) {
  const value = String(src || "").trim();
  if (!value) return "";
  if (value.startsWith("data:image/")) return value;
  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

function safeExternalUrl(src) {
  const rawValue = String(src || "").trim();
  if (!rawValue) return "";
  const value = /^@[a-z\d._-]+$/i.test(rawValue)
    ? `https://instagram.com/${rawValue.slice(1)}`
    : rawValue;
  if (/^[a-z][a-z\d+.-]*:/i.test(value) && !/^https?:\/\//i.test(value)) return "";
  const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  try {
    const url = new URL(withProtocol);
    return ["https:", "http:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

function getAdventureLinks(adventure) {
  const candidates = [
    ...(Array.isArray(adventure.links) ? adventure.links : []),
    adventure.websiteUrl ? { label: "Website or social", url: adventure.websiteUrl } : null,
    adventure.signupUrl ? { label: "Sign up", url: adventure.signupUrl } : null,
    adventure.linkUrl ? { label: "Website or social", url: adventure.linkUrl } : null
  ]
    .filter(Boolean)
    .filter((item) => normalize(item.label) !== "more info");

  const seen = new Set();
  return candidates.reduce((links, item) => {
    const url = safeExternalUrl(item.url);
    if (!url || seen.has(url)) return links;
    seen.add(url);
    links.push({
      label: String(item.label || "Open link").trim() || "Open link",
      url
    });
    return links;
  }, []);
}

function linkHost(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "external link";
  }
}

function formText(data, form, ...names) {
  for (const name of names) {
    const field = form?.querySelector(`[name="${name}"]`);
    if (field && typeof field.value === "string" && field.value.trim()) return field.value.trim();
  }
  for (const name of names) {
    const value = data?.get?.(name);
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return "";
}

function hostLinkInputs(data, form = null) {
  return [
    { label: "Website or social", value: formText(data, form, "websiteUrl", "linkUrl", "socialUrl", "instagramUrl") },
    { label: "Sign up", value: formText(data, form, "signupUrl", "registerUrl", "ticketUrl") }
  ];
}

function normalizeHostLinks(items) {
  return items
    .map((item) => ({ ...item, url: safeExternalUrl(item.value) }))
    .filter((item) => item.url)
    .map(({ label, url }) => ({ label, url }));
}

function photoMarkup(adventure, className = "card-photo") {
  const src = safeImageSrc(adventure.photo);
  if (!src) {
    return `<div class="${className} photo-fallback" aria-hidden="true"></div>`;
  }
  const alt = `${adventure.title || "Activity"}${adventure.area ? ` at ${adventure.area}` : ""}`;
  const loading = className === "detail-photo" ? "eager" : "lazy";
  return `<img class="${className}" src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" loading="${loading}" decoding="async" />`;
}

function questBadgeMarkup(adventure, className = "quest-custom-badge") {
  const src = safeImageSrc(adventure.badge);
  return src ? `<img class="${className}" src="${escapeHtml(src)}" alt="" loading="lazy" decoding="async" />` : "";
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => resolve(String(reader.result || "")));
    reader.addEventListener("error", () => reject(reader.error));
    reader.readAsDataURL(file);
  });
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.addEventListener("load", () => resolve(image));
    image.addEventListener("error", () => reject(new Error("image-load-failed")));
    image.src = src;
  });
}

function canvasToBlob(canvas, type, quality) {
  return new Promise((resolve) => canvas.toBlob(resolve, type, quality));
}

function isHeicFile(file) {
  return /^image\/(heic|heif)(-sequence)?$/i.test(String(file?.type || ""))
    || /\.(heic|heif)$/i.test(String(file?.name || ""));
}

async function decodeHeicFile(file) {
  try {
    // The decoder is only downloaded when the browser cannot read a HEIC itself.
    const { heicTo } = await import("./vendor/heic-to-1.6.7.min.js");
    const converted = await heicTo({ blob: file, type: "image/jpeg", quality: 0.92 });
    if (!(converted instanceof Blob) || !converted.size) throw new Error("empty-heic");
    return converted;
  } catch {
    throw new Error("heic-conversion-failed");
  }
}

function photoErrorMessage(error) {
  if (error?.message === "image-too-large") {
    return `That original photo is over ${MAX_UPLOAD_MEGABYTES} MB. Choose a standard photo instead of a RAW or ProRAW file.`;
  }
  if (error?.message === "image-too-large-after-optimization") {
    return "We could not prepare that photo. Try a smaller photo or upload a screenshot.";
  }
  if (error?.message === "heic-conversion-failed") {
    return "We could not read that HEIC photo. Try exporting it as a JPG or upload a screenshot.";
  }
  if (["image-type", "image-load-failed", "canvas-unavailable"].includes(error?.message)) {
    return "We could not read that photo. Try a JPG, PNG, or WebP image.";
  }
  return "We could not finish that post. Check the details and try again.";
}

async function encodeCanvasPhoto(canvas, quality) {
  const webp = await canvasToBlob(canvas, "image/webp", quality);
  if (webp?.type === "image/webp" && webp.size <= MAX_STORED_PHOTO_BYTES) return webp;

  const jpeg = await canvasToBlob(canvas, "image/jpeg", quality);
  const candidates = [webp, jpeg]
    .filter((blob) => blob && ["image/webp", "image/jpeg"].includes(blob.type))
    .sort((first, second) => first.size - second.size);
  return candidates[0] || null;
}

async function optimizeImageFile(file) {
  if (!(file instanceof File) || !file.size) return "";
  const isImage = String(file.type || "").startsWith("image/")
    || /\.(avif|gif|heic|heif|jpe?g|png|webp)$/i.test(String(file.name || ""));
  if (!isImage) throw new Error("image-type");
  if (file.size > MAX_UPLOAD_BYTES) throw new Error("image-too-large");

  let source = URL.createObjectURL(file);
  try {
    let image;
    try {
      image = await loadImage(source);
    } catch (error) {
      if (!isHeicFile(file)) throw error;
      const converted = await decodeHeicFile(file);
      URL.revokeObjectURL(source);
      source = URL.createObjectURL(converted);
      try {
        image = await loadImage(source);
      } catch {
        throw new Error("heic-conversion-failed");
      }
    }
    const sourceWidth = image.naturalWidth || image.width;
    const sourceHeight = image.naturalHeight || image.height;
    if (!sourceWidth || !sourceHeight) throw new Error("image-load-failed");

    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d", { alpha: false });
    if (!context) throw new Error("canvas-unavailable");

    let blob = null;
    let previousSize = "";
    for (const maxDimension of [1600, 1400, 1200, 1000, 800]) {
      const scale = Math.min(1, maxDimension / Math.max(sourceWidth, sourceHeight));
      const width = Math.max(1, Math.round(sourceWidth * scale));
      const height = Math.max(1, Math.round(sourceHeight * scale));
      const sizeKey = `${width}x${height}`;
      if (sizeKey === previousSize) continue;
      previousSize = sizeKey;

      canvas.width = width;
      canvas.height = height;
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, width, height);
      context.drawImage(image, 0, 0, width, height);

      for (const quality of [0.82, 0.68, 0.54, 0.4, 0.3]) {
        blob = await encodeCanvasPhoto(canvas, quality);
        if (blob && blob.size <= MAX_STORED_PHOTO_BYTES) return fileToDataUrl(blob);
      }
    }
    throw new Error("image-too-large-after-optimization");
  } finally {
    URL.revokeObjectURL(source);
  }
}

function styleVars(source) {
  const type = typeof source === "string" ? source : getListingType(source);
  const [a, b] = TYPE_STYLE[type] || TYPE_STYLE["Pop-ups & Events"];
  return `--card-a:${a};--card-b:${b};--pin-color:${a}`;
}

function typeFilterMarkup() {
  return ["All", ...TYPE_FILTERS].map((type) => {
    const markerColor = MARKER_STYLE[type];
    return `
    <button
      class="chip type-chip ${type === "All" ? "type-all" : ""}"
      data-type-filter="${escapeHtml(type)}"
      ${markerColor ? `style="--type-color:${markerColor}"` : ""}
    >
      ${escapeHtml(type)}
    </button>
  `;
  }).join("");
}

function vibeFilterMarkup() {
  return ["All", ...VIBE_FILTERS].map((vibe) => {
    const [background, text] = VIBE_FILTER_STYLE[vibe] || [];
    return `
      <button
        class="chip vibe-chip ${vibe === "All" ? "vibe-all" : ""}"
        data-vibe-filter="${escapeHtml(vibe)}"
        ${background ? `style="--vibe-color:${background};--vibe-text:${text}"` : ""}
      >
        ${escapeHtml(vibe)}
      </button>
    `;
  }).join("");
}

function toggleFilterValue(values, value) {
  return values.includes(value)
    ? values.filter((item) => item !== value)
    : [...values, value];
}

function updateFilterGroup(group, summary, values, key) {
  summary.textContent = values.length > 1 ? `${values[0]} +${values.length - 1}` : values[0] || "All";
  group.querySelectorAll("button").forEach((button) => {
    const value = button.dataset[key];
    const active = value === "All" ? values.length === 0 : values.includes(value);
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function renderFilters() {
  els.showExamples.closest("label").hidden = !INCLUDE_EXAMPLE_LISTINGS;
  els.showExamples.checked = state.showExamples;
  els.timingFilters.querySelectorAll("[data-timing-filter]").forEach((button) => {
    const active = button.dataset.timingFilter === state.activeTiming;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  updateFilterGroup(els.typeFilters, els.typeFilterSummary, state.activeTypes, "typeFilter");
  updateFilterGroup(els.vibeFilters, els.vibeFilterSummary, state.activeVibes, "vibeFilter");
}

function adventureCard(adventure) {
  const saved = getSavedIds().includes(adventure.id);
  const type = getListingType(adventure);
  const vibes = getListingVibes(adventure).slice(0, 3);
  const discoveryUrl = discoveryActivityUrl(adventure);
  const detailAction = `data-action="open-detail" data-id="${escapeHtml(adventure.id)}"`;
  return `
    <article class="adventure-card" style="${styleVars(adventure)}" ${detailAction}>
      <div class="card-art">
        ${photoMarkup(adventure)}
        ${questBadgeMarkup(adventure)}
        <div class="badge-row">
          ${adventure.isExample ? `<span class="badge example-badge">Example</span>` : ""}
          <span class="badge timing-badge">${escapeHtml(timingLabel(adventure))}</span>
          <span class="badge">${escapeHtml(type)}</span>
          <span class="badge">${escapeHtml(adventure.price)}</span>
        </div>
      </div>
      <div class="card-body">
        <h3>${discoveryUrl ? `<a class="adventure-title-link" href="${escapeHtml(discoveryUrl)}" ${detailAction}>${escapeHtml(adventure.title)}</a>` : `<button class="adventure-title-link" type="button" ${detailAction}>${escapeHtml(adventure.title)}</button>`}</h3>
        <p>${escapeHtml(adventure.description)}</p>
        <div class="tag-row">
          ${vibes.map((vibe) => `<span class="mini-tag">${escapeHtml(vibe)}</span>`).join("")}
        </div>
        <div class="card-meta">
          <span>${escapeHtml(adventure.area)}</span>
          <span>Posted by ${escapeHtml(adventure.host)}</span>
        </div>
        <div class="card-actions">
          ${discoveryUrl ? `<a class="secondary-button adventure-detail-link" href="${escapeHtml(discoveryUrl)}" ${detailAction}>Details</a>` : `<button class="secondary-button" ${detailAction}>Details</button>`}
          <button class="save-button ${saved ? "is-saved" : ""}" data-action="toggle-save" data-id="${adventure.id}" aria-label="${saved ? "Unsave" : "Save"} ${escapeHtml(adventure.title)}">★</button>
        </div>
      </div>
    </article>
  `;
}

let map;
let mapMarkers = [];
let outThereMap;
let outThereMapMarkers = [];
let outThereMapNeedsFit = false;
let mobileMapInteractionEnabled = false;
const compactMapQuery = window.matchMedia("(max-width: 900px), (pointer: coarse)");
const MAX_MAP_MARKERS = 150;
const MAP_MARKER_COLLISION_DISTANCE = 28;
const MAP_MARKER_SPACING = 32;
const MAP_OVERVIEW_ZOOM = 6;
const MAP_COMPACT_PIN_ZOOM = 4;
let mapPinchDelta = 0;
let mapPinchResetTimer;
let mapViewportRenderTimer;
let mapZoomInProgress = false;
let suppressMapViewportSync = false;
let latestLocationSearchRequest = 0;
const geocodeCache = new Map();
const GEOCODE_CACHE_TTL_MS = 48 * 60 * 60 * 1000;

const BROAD_GEOCODE_TYPES = new Set([
  "administrative",
  "city",
  "county",
  "country",
  "municipality",
  "state",
  "town",
  "village"
]);

const APPROXIMATE_GEOCODE_TYPES = new Set([
  "borough",
  "neighbourhood",
  "quarter",
  "road",
  "route",
  "street",
  "suburb"
]);

const ROAD_GEOCODE_TYPES = new Set([
  "road",
  "route",
  "street"
]);

function knownCenterForLocation(location) {
  const key = normalize(location);
  return CITY_CENTERS[key] || null;
}

function prepareMapFocus(center = state.mapCenter) {
  if (Array.isArray(center) && center.length === 2) state.mapCenter = center;
  state.mapBounds = null;
  state.mapBrowseActive = false;
  state.mapNeedsFit = true;
}

function visibleMapCenterPoint(view) {
  const size = view.getSize();
  return L.point(size.x / 2, (size.y - els.mapFilterStep.offsetHeight) / 2);
}

function visibleMapBounds() {
  if (!map) return null;
  const bounds = map.getBounds();
  if (!bounds?.isValid()) return null;
  // The right-hand strip stays visible down to the bottom of the map.
  const panel = els.mapFilterStep;
  const step = panel.offsetHeight ? {
    top: map.containerPointToLatLng([0, panel.offsetTop]).lat,
    leftTop: map.containerPointToLatLng([0, els.mapFilterStepLeft.offsetTop]).lat,
    west: map.containerPointToLatLng([panel.offsetLeft, 0]).lng,
    east: map.containerPointToLatLng([panel.offsetLeft + panel.offsetWidth, 0]).lng
  } : null;
  return {
    step,
    south: bounds.getSouth(),
    west: bounds.getWest(),
    north: bounds.getNorth(),
    east: bounds.getEast()
  };
}

function wrapLongitude(value) {
  return ((value + 180) % 360 + 360) % 360 - 180;
}

function expandMapBounds(bounds, ratio = MAP_QUERY_PADDING_RATIO) {
  const latitudeSpan = Math.max(0.01, bounds.north - bounds.south);
  const longitudeSpan = bounds.west <= bounds.east
    ? Math.max(0.01, bounds.east - bounds.west)
    : Math.max(0.01, 360 - bounds.west + bounds.east);
  const expandedLongitudeSpan = Math.min(360, longitudeSpan * (1 + ratio * 2));
  const longitudeCenter = wrapLongitude(bounds.west + longitudeSpan / 2);

  return {
    south: Math.max(-90, bounds.south - latitudeSpan * ratio),
    west: expandedLongitudeSpan >= 360
      ? -180
      : wrapLongitude(longitudeCenter - expandedLongitudeSpan / 2),
    north: Math.min(90, bounds.north + latitudeSpan * ratio),
    east: expandedLongitudeSpan >= 360
      ? 180
      : wrapLongitude(longitudeCenter + expandedLongitudeSpan / 2)
  };
}

function longitudeRanges(bounds) {
  if (bounds.west <= bounds.east) return [[bounds.west, bounds.east]];
  return [[bounds.west, 180], [-180, bounds.east]];
}

function mapBoundsContain(outer, inner) {
  if (!outer || !inner || outer.south > inner.south || outer.north < inner.north) return false;
  const outerRanges = longitudeRanges(outer);
  return longitudeRanges(inner).every(([innerWest, innerEast]) => (
    outerRanges.some(([outerWest, outerEast]) => outerWest <= innerWest && outerEast >= innerEast)
  ));
}

async function loadRemoteActivitiesForMap(bounds) {
  if (!state.backendEnabled || !bounds) return false;
  const queryBounds = expandMapBounds(bounds);
  if (cachedRemoteMapAreas.some((area) => mapBoundsContain(area, bounds))) return false;

  cachedRemoteMapAreas.push(queryBounds);
  cachedRemoteMapAreas = cachedRemoteMapAreas.slice(-MAX_CACHED_MAP_AREAS);
  try {
    const activities = await loadRemoteActivities({ bounds: queryBounds, merge: true });
    return activities.length > 0;
  } catch (error) {
    cachedRemoteMapAreas = cachedRemoteMapAreas.filter((area) => area !== queryBounds);
    console.warn("Could not refresh activities for this map area.", error);
    return false;
  }
}

function mapBoundsMatch(first, second) {
  if (!first || !second) return false;
  if (["top", "leftTop", "west", "east"].some(key => first.step?.[key] !== second.step?.[key])) return false;
  return ["south", "west", "north", "east"]
    .every((edge) => Math.abs(first[edge] - second[edge]) < 0.000001);
}

function syncResultsToMapViewport({ force = false } = {}) {
  if (!map || suppressMapViewportSync || state.view !== "discover") return;
  const nextBounds = visibleMapBounds();
  if (!nextBounds) return;
  if (!force && state.mapBrowseActive && mapBoundsMatch(state.mapBounds, nextBounds)) return;

  const center = nextBounds.step ? map.containerPointToLatLng(visibleMapCenterPoint(map)) : map.getCenter();
  state.mapBounds = nextBounds;
  state.mapBrowseActive = true;
  state.locationSource = "map";
  state.mapCenter = [center.lat, center.lng];
  renderAdventures();
  loadRemoteActivitiesForMap(nextBounds).then((foundActivities) => {
    if (foundActivities && state.view === "discover") renderAdventures();
  });
}

function scheduleMapViewportSync() {
  if (suppressMapViewportSync || state.view !== "discover") return;
  window.clearTimeout(mapViewportRenderTimer);
  mapViewportRenderTimer = window.setTimeout(() => syncResultsToMapViewport(), 90);
}

function updateMapInteractionMode(enabled = mobileMapInteractionEnabled) {
  const compact = compactMapQuery.matches;
  mobileMapInteractionEnabled = compact && Boolean(enabled);

  if (map) {
    map.scrollWheelZoom.disable();
    if (compact && !mobileMapInteractionEnabled) {
      map.dragging.disable();
      map.touchZoom.disable();
    } else {
      map.dragging.enable();
      map.touchZoom.enable();
    }
  }

  const mapBoard = els.realMap?.closest(".hero-map");
  mapBoard?.classList.toggle("is-page-scroll-mode", compact && !mobileMapInteractionEnabled);
  mapBoard?.classList.toggle("is-map-interaction-mode", compact && mobileMapInteractionEnabled);

  if (els.mapInteractionButton) {
    els.mapInteractionButton.hidden = !compact;
    els.mapInteractionButton.classList.toggle("is-active", mobileMapInteractionEnabled);
    els.mapInteractionButton.setAttribute("aria-pressed", mobileMapInteractionEnabled ? "true" : "false");
    els.mapInteractionButton.setAttribute(
      "aria-label",
      mobileMapInteractionEnabled ? "Stop moving the map and scroll the page" : "Enable map movement"
    );
  }
  if (els.mapInteractionLabel) {
    els.mapInteractionLabel.textContent = mobileMapInteractionEnabled ? "Scroll page" : "Move map";
  }
}

function handleMapPinchZoom(event) {
  if (!map || compactMapQuery.matches || !event.ctrlKey) return;
  event.preventDefault();
  window.clearTimeout(mapPinchResetTimer);
  mapPinchDelta += event.deltaY;
  mapPinchResetTimer = window.setTimeout(() => {
    mapPinchDelta = 0;
  }, 140);
  if (Math.abs(mapPinchDelta) < 18) return;

  const zoomDirection = mapPinchDelta < 0 ? 1 : -1;
  const nextZoom = Math.max(map.getMinZoom(), Math.min(map.getMaxZoom(), map.getZoom() + zoomDirection));
  map.setZoomAround(map.mouseEventToContainerPoint(event), nextZoom);
  mapPinchDelta = 0;
}

const VECTOR_MAP_STYLE_URL = "https://tiles.openfreemap.org/styles/dark";
const VECTOR_MAP_PAINT = [
  ["background", "background-color", "#2f3035"],
  ["water", "fill-color", "#143f4b"],
  ["waterway", "line-color", "#1b5969"],
  ["waterway", "line-opacity", 0.5],
  ["landuse_park", "fill-color", "#263a34"],
  ["landuse_park", "fill-opacity", 0.72],
  ["landuse_residential", "fill-color", "#2b2d32"],
  ["landuse_residential", "fill-opacity", 0.24],
  ["road_area_pier", "fill-color", "#36383d"],
  ["road_pier", "line-color", "#626064"],
  ["road_pier", "line-opacity", 0.42],
  ["highway_minor", "line-color", "#53636a"],
  ["highway_minor", "line-opacity", 0.36],
  ["highway_minor", "line-width", ["interpolate", ["linear"], ["zoom"], 16, 0.55, 18, 1.4, 20, 2.2]],
  ["highway_major_casing", "line-color", "#20252a"],
  ["highway_major_inner", "line-color", "#0f8fb1"],
  ["highway_major_inner", "line-opacity", 0.88],
  ["highway_major_subtle", "line-color", "#0b6f89"],
  ["highway_major_subtle", "line-opacity", 0.42],
  ["highway_motorway_casing", "line-color", "#3a2420"],
  ["highway_motorway_inner", "line-color", "#fa622e"],
  ["highway_motorway_inner", "line-opacity", 0.92],
  ["highway_motorway_subtle", "line-color", "#b94726"],
  ["highway_name_other", "text-color", "#d8d1b4"],
  ["highway_name_other", "text-opacity", 0.72],
  ["highway_name_other", "text-halo-color", "#2f3035"],
  ["highway_name_other", "text-halo-width", 1.5],
  ["highway_name_motorway", "text-color", "#f8d23d"],
  ["highway_name_motorway", "text-halo-color", "#2f3035"],
  ["place_town", "text-color", "#f3e9c4"],
  ["place_city", "text-color", "#f8d23d"],
  ["place_city_large", "text-color", "#f8d23d"],
  ["boundary_state", "line-color", "#495057"],
  ["boundary_state", "line-opacity", 0.28]
];

const VECTOR_MAP_HIDDEN_LAYERS = [
  "landcover_wood",
  "water_name",
  "building",
  "aeroway-area",
  "aeroway-taxiway",
  "aeroway-runway-casing",
  "aeroway-runway",
  "highway_path",
  "road_oneway",
  "road_oneway_opposite",
  "railway_transit",
  "railway_transit_dashline",
  "railway_minor",
  "railway_minor_dashline",
  "railway",
  "railway_dashline",
  "place_other",
  "place_suburb",
  "place_village",
  "place_state",
  "place_country_other",
  "place_country_minor"
];

const VECTOR_MAP_ZOOM_RANGES = [
  ["highway_minor", 16, 24],
  ["highway_name_other", 15, 24]
];

const VECTOR_MAP_MAJOR_ROAD_FILTER = [
  "all",
  ["match", ["geometry-type"], ["LineString", "MultiLineString"], true, false],
  ["match", ["get", "class"], ["primary", "secondary", "trunk"], true, false]
];

const VECTOR_MAP_FILTERS = [
  [
    "highway_minor",
    [
      "all",
      ["match", ["geometry-type"], ["LineString", "MultiLineString"], true, false],
      ["==", ["get", "class"], "minor"]
    ]
  ],
  ["highway_major_casing", VECTOR_MAP_MAJOR_ROAD_FILTER],
  ["highway_major_inner", VECTOR_MAP_MAJOR_ROAD_FILTER],
  ["highway_major_subtle", VECTOR_MAP_MAJOR_ROAD_FILTER],
  ["highway_name_other", VECTOR_MAP_MAJOR_ROAD_FILTER]
];

const EDITORIAL_MAP_ZOOM = 15;
const EDITORIAL_ROAD_NAME_FILTER = [
  "match",
  ["geometry-type"],
  ["LineString", "MultiLineString"],
  true,
  false
];

function addRasterBasemap() {
  els.realMap.classList.remove("uses-vector-basemap");
  els.realMap.classList.add("uses-raster-basemap");
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap contributors"
  }).addTo(map);
}

function styleVectorBasemap(vectorMap) {
  VECTOR_MAP_PAINT.forEach(([layerId, property, value]) => {
    if (vectorMap.getLayer(layerId)) vectorMap.setPaintProperty(layerId, property, value);
  });
  VECTOR_MAP_HIDDEN_LAYERS.forEach((layerId) => {
    if (vectorMap.getLayer(layerId)) vectorMap.setLayoutProperty(layerId, "visibility", "none");
  });
  VECTOR_MAP_ZOOM_RANGES.forEach(([layerId, minZoom, maxZoom]) => {
    if (vectorMap.getLayer(layerId)) vectorMap.setLayerZoomRange(layerId, minZoom, maxZoom);
  });
  VECTOR_MAP_FILTERS.forEach(([layerId, filter]) => {
    if (vectorMap.getLayer(layerId)) vectorMap.setFilter(layerId, filter);
  });
}

function styleEditorialVectorBasemap(vectorMap) {
  if (vectorMap.getLayer("highway_minor")) {
    vectorMap.setLayerZoomRange("highway_minor", 13, 24);
    vectorMap.setPaintProperty("highway_minor", "line-color", "#78858a");
    vectorMap.setPaintProperty("highway_minor", "line-opacity", 0.62);
  }
  if (vectorMap.getLayer("highway_name_other")) {
    vectorMap.setLayerZoomRange("highway_name_other", 12, 24);
    vectorMap.setFilter("highway_name_other", EDITORIAL_ROAD_NAME_FILTER);
    vectorMap.setPaintProperty("highway_name_other", "text-color", "#f3e9c4");
    vectorMap.setPaintProperty("highway_name_other", "text-opacity", 0.92);
    vectorMap.setPaintProperty("highway_name_other", "text-halo-color", "#20252a");
    vectorMap.setPaintProperty("highway_name_other", "text-halo-width", 2);
  }
  if (vectorMap.getLayer("highway_name_motorway")) {
    vectorMap.setLayerZoomRange("highway_name_motorway", 10, 24);
    vectorMap.setPaintProperty("highway_name_motorway", "text-opacity", 0.9);
  }
}

function prepareVectorBasemap(vectorMap, { editorial = false } = {}) {
  vectorMap.on("styleimagemissing", (event) => {
    if (vectorMap.hasImage(event.id)) return;
    if (event.id === "circle-11") {
      vectorMap.addImage(event.id, { width: 1, height: 1, data: new Uint8Array([0, 0, 0, 0]) });
    }
    if (event.id === "wood-pattern") {
      vectorMap.addImage(event.id, { width: 1, height: 1, data: new Uint8Array([24, 37, 31, 255]) });
    }
  });
  vectorMap.once("load", () => {
    styleVectorBasemap(vectorMap);
    if (editorial) styleEditorialVectorBasemap(vectorMap);
  });
}

function addPrimaryBasemap() {
  if (typeof L.maplibreGL !== "function") {
    addRasterBasemap();
    return;
  }

  try {
    els.realMap.classList.remove("uses-raster-basemap");
    els.realMap.classList.add("uses-vector-basemap");
    const vectorLayer = L.maplibreGL({
      style: VECTOR_MAP_STYLE_URL,
      interactive: false
    }).addTo(map);
    const vectorMap = vectorLayer.getMaplibreMap();
    prepareVectorBasemap(vectorMap);
  } catch (error) {
    console.warn("Vector basemap unavailable; using the raster fallback.", error);
    addRasterBasemap();
  }
}

function addOutThereBasemap() {
  if (!outThereMap || !els.outThereMap) return;
  if (typeof L.maplibreGL !== "function") {
    els.outThereMap.classList.add("uses-raster-basemap");
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap contributors"
    }).addTo(outThereMap);
    return;
  }

  try {
    els.outThereMap.classList.add("uses-vector-basemap");
    const vectorLayer = L.maplibreGL({
      style: VECTOR_MAP_STYLE_URL,
      interactive: false,
      attribution: "&copy; OpenStreetMap contributors &middot; OpenFreeMap"
    }).addTo(outThereMap);
    prepareVectorBasemap(vectorLayer.getMaplibreMap(), { editorial: true });
  } catch (error) {
    console.warn("Editorial vector map unavailable; using the raster fallback.", error);
    els.outThereMap.classList.remove("uses-vector-basemap");
    els.outThereMap.classList.add("uses-raster-basemap");
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap contributors"
    }).addTo(outThereMap);
  }
}

function fieldNoteCoordinates(post) {
  const validNumber = (value, limit) => {
    if ((typeof value !== "number" && typeof value !== "string") || (typeof value === "string" && !value.trim())) return null;
    const number = Number(value);
    return Number.isFinite(number) && Math.abs(number) <= limit ? number : null;
  };
  const latitude = validNumber(post?.latitude, 90);
  const longitude = validNumber(post?.longitude, 180);
  return latitude !== null && longitude !== null ? [latitude, longitude] : null;
}

function fieldNoteMapPlaces(post) {
  const primaryCoordinates = fieldNoteCoordinates(post);
  const places = primaryCoordinates
    ? [{ name: post.map_label || post.city || "Field note location", coordinates: primaryCoordinates }]
    : [];
  if (Array.isArray(post?.map_places)) {
    post.map_places.forEach((place) => {
      const coordinates = fieldNoteCoordinates(place);
      if (coordinates) places.push({ name: place.name || place.address || place.city || "A place worth noticing", coordinates });
    });
  }
  return places;
}

function renderOutThereMapLegend(places) {
  const footer = els.outThereMap?.closest(".editorial-map-window")?.querySelector(".editorial-map-footer");
  if (!footer) return;
  footer.querySelector(".editorial-map-places")?.remove();
  if (places.length < 2) return;
  const list = document.createElement("ol");
  list.className = "editorial-map-places";
  list.setAttribute("aria-label", "Places on this map");
  list.style.cssText = "margin: 0 0 10px; padding-left: 1.5em; max-height: 90px; overflow-y: auto; color: var(--muted-strong); font-size: 0.82rem; line-height: 1.4";
  places.forEach((place) => {
    const item = document.createElement("li");
    item.textContent = place.name;
    list.appendChild(item);
  });
  footer.insertBefore(list, els.outThereExploreLink || null);
}

function renderOutThereMapFallback(message = "Location unavailable") {
  if (!els.outThereMap) return;
  if (outThereMap) {
    outThereMap.remove();
    outThereMap = null;
    outThereMapMarkers = [];
  }
  outThereMapNeedsFit = false;
  renderOutThereMapLegend([]);
  els.outThereMap.classList.remove("uses-vector-basemap", "uses-raster-basemap", "leaflet-container");
  delete els.outThereMap.dataset.lat;
  delete els.outThereMap.dataset.lng;
  els.outThereMap.innerHTML = `<span class="editorial-map-loading">${escapeHtml(message)}</span>`;
}

function fitOutThereMapLocations() {
  if (!outThereMap || !outThereMapMarkers.length || !els.outThereMap?.offsetWidth || !els.outThereMap?.offsetHeight) return;
  outThereMap.invalidateSize({ animate: false });
  const coordinates = outThereMapMarkers.map((marker) => marker.getLatLng());
  const mobile = window.matchMedia("(max-width: 620px)").matches;
  const zoom = mobile ? 13 : EDITORIAL_MAP_ZOOM;
  const padding = mobile ? 14 : 28;
  if (coordinates.length === 1) outThereMap.setView(coordinates[0], zoom, { animate: false });
  else outThereMap.fitBounds(L.latLngBounds(coordinates), { padding: [padding, padding], maxZoom: zoom, animate: false });
  outThereMapNeedsFit = false;
}

function updateOutThereLocationMap(post) {
  if (!els.outThereMap) return;
  const places = fieldNoteMapPlaces(post);
  if (!places.length || !window.L) {
    renderOutThereMapFallback(places.length ? "Map is loading..." : "Location unavailable");
    return;
  }

  if (!outThereMap) {
    els.outThereMap.replaceChildren();
    outThereMap = L.map(els.outThereMap, {
      zoomControl: false,
      attributionControl: false,
      dragging: false,
      touchZoom: true,
      scrollWheelZoom: false,
      doubleClickZoom: false,
      boxZoom: false,
      keyboard: false,
      tap: false
    }).setView(places[0].coordinates, EDITORIAL_MAP_ZOOM);
    addOutThereBasemap();
    els.outThereMap.insertAdjacentHTML(
      "beforeend",
      `<span class="editorial-map-controls" aria-label="Photo location map zoom controls">
        <button type="button" data-editorial-map-zoom="out" aria-label="Zoom out photo location map" title="Zoom out">&minus;</button>
        <button type="button" data-editorial-map-zoom="in" aria-label="Zoom in photo location map" title="Zoom in">&plus;</button>
      </span>
      <span class="editorial-map-credit"><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">&copy; OSM</a> &middot; <a href="https://openfreemap.org" target="_blank" rel="noreferrer">OpenFreeMap</a></span>`
    );
    els.outThereMap.querySelectorAll("[data-editorial-map-zoom]").forEach((button) => {
      button.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        if (button.dataset.editorialMapZoom === "out") outThereMap?.zoomOut(1);
        else outThereMap?.zoomIn(1);
      });
    });
  }

  outThereMapMarkers.forEach((marker) => marker.remove());
  outThereMapMarkers = places.map((place, index) => {
    const numbered = places.length > 1;
    const label = `${numbered ? `${index + 1}. ` : ""}${place.name}`;
    const marker = L.marker(place.coordinates, {
      title: label,
      alt: label,
      icon: L.divIcon({
        className: "editorial-map-pin-shell",
        html: `<span class="editorial-map-pin" aria-hidden="true"${numbered ? ' style="display:grid;place-items:center;color:#2f3035;font:bold 11px/1 sans-serif"' : ""}>${numbered ? index + 1 : ""}</span>`,
        iconSize: [22, 30],
        iconAnchor: [11, 27]
      })
    }).addTo(outThereMap);
    marker.bindTooltip(escapeHtml(label), { direction: "top", offset: [0, -20] });
    return marker;
  });
  renderOutThereMapLegend(places);
  els.outThereMap.setAttribute("aria-label", places.length === 1
    ? `Map showing the field note location near ${places[0].name}`
    : `Map showing ${places.length} field note locations`);
  els.outThereMap.dataset.lat = String(places[0].coordinates[0]);
  els.outThereMap.dataset.lng = String(places[0].coordinates[1]);
  outThereMapNeedsFit = true;
  window.requestAnimationFrame(fitOutThereMapLocations);
}

function initMap() {
  if (map || !els.realMap) return Boolean(map);
  if (!window.L) {
    els.realMap.innerHTML = `<div class="map-fallback">Map tiles are loading. Listings still work below.</div>`;
    return false;
  }
  // Keep button and keyboard zoom anchored in the full-width part of this map.
  class DiscoveryMap extends L.Map {
    setZoom(zoom, options) {
      if (!els.mapFilterStep.offsetHeight || this.getZoom() == null) return super.setZoom(zoom, options);
      const level = Math.max(this.getMinZoom(), Math.min(this.getMaxZoom(), zoom));
      return this.setZoomAround(visibleMapCenterPoint(this), level, options);
    }
  }
  map = new DiscoveryMap(els.realMap, {
    zoomControl: false,
    zoomSnap: 0.25,
    scrollWheelZoom: false,
    touchZoom: !compactMapQuery.matches,
    dragging: !compactMapQuery.matches,
    wheelDebounceTime: 40
  }).setView(state.mapCenter, 13);
  L.control.zoom({ position: "bottomright" }).addTo(map);
  addPrimaryBasemap();
  map.on("zoomstart", () => { mapZoomInProgress = true; });
  map.on("zoomend", () => { mapZoomInProgress = false; });
  map.on("moveend zoomend dragend", scheduleMapViewportSync);
  updateMapInteractionMode(false);
  setTimeout(() => map.invalidateSize(), 50);
  return true;
}

function mapMarkerOffsets(count) {
  if (count <= 1) return [{ x: 0, y: 0 }];
  if (count === 2) {
    return [
      { x: -MAP_MARKER_SPACING / 2, y: 0 },
      { x: MAP_MARKER_SPACING / 2, y: 0 }
    ];
  }
  if (count === 3) {
    return [
      { x: 0, y: -20 },
      { x: -18, y: 11 },
      { x: 18, y: 11 }
    ];
  }
  if (count === 4) {
    return [
      { x: 0, y: -23 },
      { x: 23, y: 0 },
      { x: 0, y: 23 },
      { x: -23, y: 0 }
    ];
  }

  const columns = Math.ceil(Math.sqrt(count));
  const rows = Math.ceil(count / columns);
  const offsets = [];
  for (let row = 0; row < rows; row += 1) {
    const remaining = count - row * columns;
    const itemsInRow = Math.min(columns, remaining);
    const rowWidth = (itemsInRow - 1) * MAP_MARKER_SPACING;
    const y = (row - (rows - 1) / 2) * MAP_MARKER_SPACING;
    for (let column = 0; column < itemsInRow; column += 1) {
      offsets.push({
        x: column * MAP_MARKER_SPACING - rowWidth / 2,
        y
      });
    }
  }
  return offsets;
}

function compareMapListings(first, second) {
  const scheduleOrder = { today: 0, upcoming: 1, anytime: 2 };
  const firstSchedule = scheduleOrder[getListingSchedule(first).bucket] ?? 3;
  const secondSchedule = scheduleOrder[getListingSchedule(second).bucket] ?? 3;
  if (firstSchedule !== secondSchedule) return firstSchedule - secondSchedule;

  const titleOrder = String(first.title || "").localeCompare(String(second.title || ""));
  if (titleOrder) return titleOrder;
  return String(first.id || "").localeCompare(String(second.id || ""));
}

function mapPinSize(zoom) {
  return zoom <= MAP_COMPACT_PIN_ZOOM ? 24 : 26;
}

// After fan-out, neighboring groups can cover each other. Reserve isolated
// pins first, then move only overlapping targets to the nearest free space.
function placeOverviewPins(layouts, zoom) {
  const occupied = [];
  const size = mapPinSize(zoom);
  const fits = (point) => occupied.every(other =>
    Math.abs(other.x - point.x) >= size || Math.abs(other.y - point.y) >= size);

  for (const pin of layouts.sort((a, b) => a.sharedSpotCount - b.sharedSpotCount)) {
    const origin = map.project(pin.displayLatLng, zoom).round();
    let target = origin;
    // Search in six-pixel increments, independent of viewport position.
    for (let radius = 6; !fits(target); radius += 6) {
      const steps = Math.ceil(2 * Math.PI * radius / 6);
      for (let i = 0; i < steps; i++) {
        const angle = 2 * Math.PI * i / steps;
        target = origin.add([Math.cos(angle) * radius, Math.sin(angle) * radius]).round();
        if (fits(target)) break;
      }
    }
    occupied.push(target);
    if (target !== origin) pin.displayLatLng = map.unproject(target, zoom);
  }
  return layouts;
}

function layoutMapMarkerPoints(points) {
  if (!map || !points.length) return [];
  const zoom = map.getZoom();
  const overview = zoom <= MAP_OVERVIEW_ZOOM;
  const collisionDistance = overview ? 12 : MAP_MARKER_COLLISION_DISTANCE;
  const offsetScale = zoom <= MAP_COMPACT_PIN_ZOOM ? 0.8 : 1;
  const candidates = points
    .map((adventure) => ({
      adventure,
      point: map.project([adventure.lat, adventure.lng], zoom)
    }))
    .sort((first, second) =>
      first.point.x - second.point.x ||
      first.point.y - second.point.y ||
      compareMapListings(first.adventure, second.adventure)
    );

  const visited = new Set();
  const groups = [];
  candidates.forEach((candidate, index) => {
    if (visited.has(index)) return;
    visited.add(index);
    const group = [candidate];
    const queue = [index];

    while (queue.length) {
      const currentIndex = queue.shift();
      candidates.forEach((nearby, nearbyIndex) => {
        if (visited.has(nearbyIndex)) return;
        if (candidates[currentIndex].point.distanceTo(nearby.point) > collisionDistance) return;
        visited.add(nearbyIndex);
        group.push(nearby);
        // At national scale, following a chain of neighbors can merge several states.
        if (!overview) queue.push(nearbyIndex);
      });
    }
    groups.push(group);
  });

  const layouts = groups.flatMap((group) => {
    const center = L.point(
      group.reduce((total, item) => total + item.point.x, 0) / group.length,
      group.reduce((total, item) => total + item.point.y, 0) / group.length
    );
    const ordered = [...group].sort((first, second) => compareMapListings(first.adventure, second.adventure));
    const offsets = mapMarkerOffsets(ordered.length);
    return ordered.map((item, index) => ({
      adventure: item.adventure,
      displayLatLng: map.unproject(center.add(L.point(offsets[index].x, offsets[index].y).multiplyBy(offsetScale)), zoom),
      sharedSpotCount: ordered.length
    }));
  });
  return overview ? placeOverviewPins(layouts, zoom) : layouts;
}

function markerIcon(adventure, sharedSpotCount = 1) {
  const size = mapPinSize(map.getZoom());
  const color = MARKER_STYLE[getListingType(adventure)] || MARKER_STYLE["Pop-ups & Events"];
  const mark = QUEST_MARK_BY_KEY.get(getAdventureQuestMarkKey(adventure)) || QUEST_MARK_BY_KEY.get("puzzle");
  const iconMetrics = questMarkSpriteMetrics(mark, VIBE_ICON_SPRITE_HEIGHT, VIBE_ICON_MAX_WIDTH, VIBE_ICON_CROP_HEIGHT);
  const isToday = getListingSchedule(adventure).bucket === "today";
  return L.divIcon({
    className: `vv-marker-shell${sharedSpotCount > 1 ? " is-collision-spread" : ""}${size === 24 ? " is-compact-pin" : ""}`,
    html: `
      <span class="vv-marker ${isToday ? "is-today" : ""}" data-shared-spot-count="${sharedSpotCount}" style="--pin-color:${color}" aria-hidden="true">
        <span class="vv-marker-icon" style="--vibe-icon-x:${iconMetrics.offsetX.toFixed(2)}px;--vibe-icon-y:${iconMetrics.offsetY.toFixed(2)}px;--vibe-icon-w:${iconMetrics.width.toFixed(2)}px;--vibe-icon-bg-h:${iconMetrics.backgroundHeight.toFixed(2)}px"></span>
      </span>
    `,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -15]
  });
}

function positionMapTooltip(tooltip) {
  const element = tooltip.getElement();
  if (!element) return;
  const mapBounds = map.getContainer().getBoundingClientRect();
  element.style.maxWidth = `${Math.max(1, Math.min(260, mapBounds.width - 16))}px`;
  element.style.marginLeft = "0px";
  element.style.setProperty("--vv-tooltip-shift", "0px");

  // Flip tooltips at the top edge, then keep their boxes inside the map.
  tooltip.options.direction = "top";
  tooltip.options.offset = L.point(0, -12);
  tooltip.update();
  if (element.getBoundingClientRect().top < mapBounds.top + 8) {
    tooltip.options.direction = "bottom";
    tooltip.options.offset = L.point(0, 12);
    tooltip.update();
  }
  let bounds = element.getBoundingClientRect();
  const panel = els.mapFilterStep.getBoundingClientRect();
  let rightEdge = mapBounds.right;
  if (panel.width && bounds.bottom > panel.top) {
    if (bounds.left < panel.left) {
      rightEdge = panel.left;
      element.style.maxWidth = `${Math.min(260, rightEdge - mapBounds.left - 16)}px`;
      tooltip.update();
      bounds = element.getBoundingClientRect();
    } else {
      // The strip fits a pin. Give its label room above the zoom buttons.
      const controls = els.realMap.querySelector(".leaflet-control-zoom").getBoundingClientRect();
      tooltip.options.offset = L.point(0, -12 - (bounds.bottom - controls.top + 8));
      tooltip.update();
    }
  }
  const shift = bounds.left < mapBounds.left + 8
    ? mapBounds.left + 8 - bounds.left
    : Math.min(0, rightEdge - 8 - bounds.right);
  element.style.marginLeft = `${shift}px`;
  element.style.setProperty("--vv-tooltip-shift", `${shift}px`);
}

function renderMap(markerAdventures, visibleAdventures = markerAdventures) {
  if (els.legendCount) {
    els.legendCount.textContent = `${visibleAdventures.length} ${visibleAdventures.length === 1 ? "activity" : "activities"}`;
  }
  const hasMap = initMap();
  if (!hasMap) return;

  mapMarkers.forEach((marker) => marker.remove());
  mapMarkers = [];

  const visibleIds = new Set(visibleAdventures.map((adventure) => adventure.id));
  const points = [...visibleAdventures, ...markerAdventures.filter((adventure) => !visibleIds.has(adventure.id))]
    .filter((adventure) => Number.isFinite(adventure.lat) && Number.isFinite(adventure.lng));
  const markerLayouts = layoutMapMarkerPoints(points.slice(0, MAX_MAP_MARKERS));
  markerLayouts.forEach(({ adventure, displayLatLng, sharedSpotCount }) => {
    const primaryVibe = getListingVibes(adventure)[0] || "Curious";
    const exampleLabel = adventure.isExample ? " · Example" : "";
    const sharedSpotLabel = sharedSpotCount > 1 ? ` — ${sharedSpotCount} listings in this map spot` : "";
    const marker = L.marker(displayLatLng, {
      icon: markerIcon(adventure, sharedSpotCount),
      title: `${adventure.title} — ${primaryVibe}${exampleLabel}${sharedSpotLabel}`,
      alt: `${adventure.title}, ${primaryVibe}${exampleLabel}${sharedSpotLabel}`,
      riseOnHover: true
    })
      .addTo(map)
      .bindPopup(
        `${questBadgeMarkup(adventure, "quest-map-popup-badge")}<strong>${escapeHtml(adventure.title)}</strong><br>${escapeHtml(primaryVibe)} · ${escapeHtml(timingLabel(adventure))}<br>${escapeHtml(getListingType(adventure))} · ${escapeHtml(adventure.area)}${
          adventure.locationAccuracy === "approximate" ? "<br><em>Approximate area</em>" : ""
        }${adventure.isExample ? "<br><em>Example listing</em>" : ""}${
          sharedSpotCount > 1 ? `<br><em>${sharedSpotCount} listings are grouped at this map spot</em>` : ""
        }`
      )
      .bindTooltip(`${escapeHtml(adventure.title)}<br><span>${escapeHtml(primaryVibe)} · ${escapeHtml(timingLabel(adventure))}${exampleLabel}${
        sharedSpotCount > 1 ? ` · ${sharedSpotCount} here` : ""
      }</span>`, {
        className: "vv-map-tooltip",
        direction: "top",
        offset: [0, -12],
        opacity: 1
      });
    marker.on("tooltipopen", (event) => positionMapTooltip(event.tooltip));
    marker.on("click", () => openDetail(adventure.id));
    marker.vvAdventureId = adventure.id;
    marker.vvSourceLatLng = [adventure.lat, adventure.lng];
    mapMarkers.push(marker);
  });

  if (state.mapNeedsFit) {
    // Keep the same national overview on reload while community posts are loading.
    const overview = INCLUDE_EXAMPLE_LISTINGS && !state.showExamples && !state.location && !state.locationSource;
    const fitPoints = (overview ? [...EXAMPLE_ADVENTURES, ...visibleAdventures] : visibleAdventures)
      .filter((adventure) => Number.isFinite(adventure.lat) && Number.isFinite(adventure.lng));
    state.mapNeedsFit = false;
    suppressMapViewportSync = true;
    window.clearTimeout(mapViewportRenderTimer);
    if (fitPoints.length > 1 && !(state.locationSource === "geolocation" && !state.location)) {
      // Give the dense East Coast pins a little more room to spread out on phones.
      map.fitBounds(fitPoints.map((item) => [item.lat, item.lng]), {
        paddingTopLeft: [34, 34],
        paddingBottomRight: [
          compactMapQuery.matches ? 40 : 34,
          34 + els.mapFilterStep.offsetHeight
        ],
        maxZoom: DISCOVERY_AREA_ZOOM,
        animate: false
      });
    } else {
      map.setView(mapFocusCenter(state.mapCenter, DISCOVERY_AREA_ZOOM), DISCOVERY_AREA_ZOOM, { animate: false });
    }
    window.setTimeout(() => {
      suppressMapViewportSync = false;
      syncResultsToMapViewport({ force: true });
    }, 80);
  }
  setTimeout(() => map.invalidateSize(), 50);
}

// Keep a single destination centered above the inset rather than behind the filters.
function mapFocusCenter(center, zoom) {
  const inset = els.mapFilterStep.offsetHeight;
  return inset ? map.unproject(map.project(center, zoom).add([0, inset / 2]), zoom) : center;
}

function showAdventureOnMap(id) {
  const adventure = getAdventures().find((item) => item.id === id);
  if (!adventure || !Number.isFinite(adventure.lat) || !Number.isFinite(adventure.lng)) {
    toast("This activity does not have a map pin yet.");
    return;
  }

  if (els.detailModal.open) els.detailModal.close();
  if (adventure.isExample && !state.showExamples) setShowExamples(true);
  state.view = "discover";
  state.location = adventure.city || "";
  prepareMapFocus([adventure.lat, adventure.lng]);
  state.activeTypes = [];
  state.activeVibes = [];
  state.activeTiming = "all";
  els.locationInput.value = state.location;
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });

  setTimeout(() => {
    if (!map) return;
    const zoom = adventure.locationAccuracy === "approximate" ? 12 : 16;
    map.setView(mapFocusCenter([adventure.lat, adventure.lng], zoom), zoom, { animate: true });
    const marker = mapMarkers.find((item) => item.vvAdventureId === id);
    if (marker) marker.openPopup();
  }, 120);
}

function fieldNoteLabel(number) {
  const parsed = Number(number);
  return `Field note ${Number.isFinite(parsed) ? String(parsed).padStart(3, "0") : ""}`.trim();
}

function captureOutThereFallback() {
  state.outThereFallback = {
    slides: els.outThereSlides?.innerHTML || "",
    dots: els.outThereSlideDots?.innerHTML || "",
    mapTitle: els.outThereMapTitle?.textContent || "",
    mapNote: els.outThereMapNote?.textContent || "",
    exploreText: els.outThereExploreLink?.textContent || "",
    exploreCity: els.outThereExploreLink?.dataset.city || "",
    fieldLabel: els.outThereFieldLabel?.textContent || "",
    storyTitle: els.outThereStoryTitle?.textContent || "",
    storyBody: els.outThereStoryBody?.innerHTML || ""
  };
}

function restoreOutThereFallback() {
  const fallback = state.outThereFallback;
  if (!fallback) return;
  if (els.outThereSlides) els.outThereSlides.innerHTML = fallback.slides;
  if (els.outThereSlideDots) els.outThereSlideDots.innerHTML = fallback.dots;
  if (els.outThereMapTitle) els.outThereMapTitle.textContent = fallback.mapTitle;
  if (els.outThereMapNote) els.outThereMapNote.textContent = fallback.mapNote;
  if (els.outThereExploreLink) {
    els.outThereExploreLink.textContent = fallback.exploreText;
    els.outThereExploreLink.dataset.city = fallback.exploreCity;
    delete els.outThereExploreLink.dataset.lat;
    delete els.outThereExploreLink.dataset.lng;
  }
  if (els.outThereFieldLabel) els.outThereFieldLabel.textContent = fallback.fieldLabel;
  if (els.outThereStoryTitle) els.outThereStoryTitle.textContent = fallback.storyTitle;
  if (els.outThereStoryBody) els.outThereStoryBody.innerHTML = fallback.storyBody;
  renderOutThereMapFallback("Location unavailable");
  document.querySelectorAll(".out-there-slide-button").forEach((button) => {
    button.hidden = false;
  });
  state.outThereSlideIndex = 0;
  updateOutThereSlideshow(0);
}

function renderOutThereFeature() {
  const post = state.publishedFieldNotes.find((item) => item.id === state.activeFieldNoteId)
    || state.publishedFieldNotes[0];
  if (!post) {
    restoreOutThereFallback();
    return;
  }
  state.activeFieldNoteId = post.id;

  const media = post.media?.length
    ? post.media
    : post.cover_photo_path
      ? [{
          storage_path: post.cover_photo_path,
          url: publicEditorialPhoto(post.cover_photo_path),
          alt_text: `${post.title} field note photograph`
        }]
      : [];

  if (media.length && els.outThereSlides && els.outThereSlideDots) {
    els.outThereSlides.innerHTML = media.map((photo, index) => `
      <img
        class="out-there-slide${index === 0 ? " is-active" : ""}"
        data-out-there-slide
        src="${escapeHtml(photo.url)}"
        alt="${escapeHtml(photo.alt_text || `${post.title} photograph ${index + 1}`)}"
        ${index === 0 ? "" : 'loading="lazy" aria-hidden="true"'}
        decoding="async"
      />
    `).join("");
    els.outThereSlideDots.innerHTML = media.map((_, index) => `
      <button
        class="out-there-slide-dot${index === 0 ? " is-active" : ""}"
        type="button"
        data-action="out-there-slide"
        data-slide-index="${index}"
        aria-label="Show photo ${index + 1}"
        ${index === 0 ? 'aria-current="true"' : ""}
      ></button>
    `).join("");
    document.querySelectorAll(".out-there-slide-button").forEach((button) => {
      button.hidden = media.length < 2;
    });
  }

  const city = post.city || post.map_label || "";
  const mapLabel = post.map_label || city || "Somewhere worth noticing";
  const coordinates = fieldNoteCoordinates(post);
  if (els.outThereMapTitle) els.outThereMapTitle.textContent = mapLabel;
  if (els.outThereMapNote) {
    els.outThereMapNote.textContent = post.map_note || post.dek || "A field note from out there.";
  }
  if (els.outThereExploreLink) {
    const shortCity = city.split(",")[0].trim() || "this area";
    els.outThereExploreLink.textContent = `Explore ${shortCity} vibes →`;
    els.outThereExploreLink.dataset.city = city;
    if (coordinates) {
      els.outThereExploreLink.dataset.lat = String(coordinates[0]);
      els.outThereExploreLink.dataset.lng = String(coordinates[1]);
    } else {
      delete els.outThereExploreLink.dataset.lat;
      delete els.outThereExploreLink.dataset.lng;
    }
  }
  if (els.outThereFieldLabel) els.outThereFieldLabel.textContent = fieldNoteLabel(post.field_note_number);
  if (els.outThereStoryTitle) els.outThereStoryTitle.textContent = post.title;
  if (els.outThereStoryBody) {
    const paragraphs = String(post.body || "")
      .split(/\n\s*\n/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean);
    const dek = String(post.dek || "").trim();
    els.outThereStoryBody.innerHTML = [
      dek ? `<p class="out-there-dek">${escapeHtml(dek)}</p>` : "",
      ...paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph).replace(/\n/g, "<br>")}</p>`)
    ].join("");
  }
  els.outThereMap?.setAttribute("aria-label", `Map showing the field note location near ${mapLabel}`);
  updateOutThereLocationMap(post);
  state.outThereSlideIndex = 0;
  updateOutThereSlideshow(0);
}

function fieldNoteCardPhoto(post) {
  const mediaPhoto = post.media?.[0];
  if (mediaPhoto?.url) return mediaPhoto.url;
  if (post.cover_photo_path) return publicEditorialPhoto(post.cover_photo_path);
  return "";
}

function fieldNoteCardMarkup(post) {
  const photoUrl = fieldNoteCardPhoto(post);
  const location = post.city || post.map_label || "Out there";
  const summary = String(post.dek || post.body || "A fresh field note from somewhere worth noticing.")
    .split(/\n\s*\n/)[0]
    .trim();
  const active = post.id === state.activeFieldNoteId;
  return `
    <button
      class="out-there-note-card${active ? " is-active" : ""}"
      type="button"
      data-action="open-field-note"
      data-id="${escapeHtml(post.id)}"
      aria-current="${active ? "true" : "false"}"
    >
      <span class="out-there-note-photo${photoUrl ? "" : " is-empty"}">
        ${photoUrl ? `<img src="${escapeHtml(photoUrl)}" alt="" loading="lazy" decoding="async" />` : ""}
      </span>
      <span class="out-there-note-copy">
        <span class="out-there-note-kicker">${escapeHtml(fieldNoteLabel(post.field_note_number))} / ${escapeHtml(location)}</span>
        <strong>${escapeHtml(post.title)}</strong>
        <span class="out-there-note-summary">${escapeHtml(summary)}</span>
      </span>
    </button>
  `;
}

function renderOutThereFieldNoteLibrary() {
  if (!els.outThereFieldNoteLibrary || !els.outThereFieldNoteGrid) return;
  const posts = state.publishedFieldNotes;
  els.outThereFieldNoteLibrary.hidden = posts.length < 2;
  els.outThereFieldNoteGrid.innerHTML = posts.length > 1
    ? posts.map(fieldNoteCardMarkup).join("")
    : "";
}

function updateOutThereSlideshow(index = state.outThereSlideIndex) {
  const slides = [...document.querySelectorAll("[data-out-there-slide]")];
  if (!slides.length) return;
  const parsedIndex = Number(index);
  const nextIndex = Number.isFinite(parsedIndex)
    ? ((parsedIndex % slides.length) + slides.length) % slides.length
    : 0;
  state.outThereSlideIndex = nextIndex;

  slides.forEach((slide, slideIndex) => {
    const active = slideIndex === nextIndex;
    slide.classList.toggle("is-active", active);
    slide.setAttribute("aria-hidden", active ? "false" : "true");
  });

  document.querySelectorAll("[data-action='out-there-slide']").forEach((dot) => {
    const active = Number(dot.dataset.slideIndex) === nextIndex;
    dot.classList.toggle("is-active", active);
    dot.setAttribute("aria-current", active ? "true" : "false");
  });

  if (els.outThereSlideCount) {
    els.outThereSlideCount.textContent = `${nextIndex + 1} / ${slides.length}`;
  }
}

function syncAdminSurfaces() {
  const user = getCurrentUser();
  const isAdmin = Boolean(user?.isAdmin);
  if (els.outThereAdminTools) els.outThereAdminTools.hidden = !isAdmin;
  if (els.moderationPanel) els.moderationPanel.hidden = !isAdmin;
  if (els.editorialAdminPanel) els.editorialAdminPanel.hidden = !isAdmin;
}

function renderStats() {
  const user = getCurrentUser();
  els.profilePills.forEach((pill) => {
    pill.textContent = user ? user.name.split(" ")[0] : "Sign in";
  });
  if (els.shareAuthPrompt) els.shareAuthPrompt.hidden = Boolean(user);
  syncAdminSurfaces();
}

let lastRenderedView = state.view;
function syncWorkshopUrl() {
  if (!["http:", "https:"].includes(window.location.protocol)) return;
  const nextPath = state.view === "share" ? state.workshopPath : "";
  if (workshopNavigation.pathFromLocation() === nextPath) return;
  // Remember the previous screen for Back, even for non-Workshop app views.
  window.history.replaceState({ ...window.history.state, vvView: lastRenderedView }, "", window.location.href);
  const url = new URL(window.location.href);
  url.pathname = nextPath || "/";
  if (state.view === "share") url.searchParams.delete(SHARED_ACTIVITY_PARAM);
  window.history.pushState({ ...window.history.state, vvView: state.view }, "", url);
}

window.addEventListener("popstate", (event) => {
  setMobileNavOpen(false);
  state.workshopPath = workshopNavigation.pathFromLocation();
  state.view = state.workshopPath ? "share" : event.state?.vvView && event.state.vvView !== "share" ? event.state.vvView : "discover";
  lastRenderedView = state.view;
  render();
  window.scrollTo({ top: 0, behavior: "auto" });
});

function renderViews() {
  syncWorkshopUrl();
  lastRenderedView = state.view;
  const isDiscover = state.view === "discover";
  const isOutThere = state.view === "out-there";
  const isSaved = state.view === "saved";
  const isHost = state.view === "host";
  const isShare = state.view === "share";
  document.querySelector(".workspace").hidden = !isDiscover;
  els.outThereView.hidden = !isOutThere;
  els.savedView.hidden = !isSaved;
  els.hostView.hidden = !isHost;
  els.shareView.hidden = !isShare;
  els.navTabs.forEach((tab) => {
    const active = tab.dataset.view === state.view;
    tab.classList.toggle("is-active", active);
    if (active) tab.setAttribute("aria-current", "page");
    else tab.removeAttribute("aria-current");
  });
  if (isDiscover && map) setTimeout(() => map.invalidateSize(), 50);
  if (isDiscover && state.locationStatus === "deferred") useBrowserLocation();
  if (isOutThere) {
    updateOutThereSlideshow();
    window.requestAnimationFrame(() => {
      if (outThereMapNeedsFit) fitOutThereMapLocations();
      else outThereMap?.invalidateSize({ animate: false });
    });
  }
  workshopNavigation.render(isShare ? state.workshopPath : "");
}

function renderAdventures() {
  const mapAdventures = discoveryCandidates();
  const adventures = mapAdventures.filter(matchesDiscoveryArea);
  if (adventures.length) {
    els.adventureGrid.innerHTML = adventures.map(adventureCard).join("");
  } else {
    const message = INCLUDE_EXAMPLE_LISTINGS && !state.showExamples
      ? "No community listings match here yet. Try another area, adjust your filters or turn on “Show examples.”"
      : state.mapBrowseActive
        ? "Nothing is pinned in this map area yet. Move the map or zoom out to keep exploring."
        : "Nothing matches this moment yet. Try another timing tab, city, type, or vibe.";
    els.adventureGrid.innerHTML = `<div class="empty-state">${message}</div>`;
  }
  renderMap(mapAdventures, adventures);
  const timingMeta = state.activeTiming === "today"
    ? "Happening today"
    : state.activeTiming === "coming-up" ? "Worth planning for" : "Nearby finds";
  const areaMeta = state.mapBrowseActive
    ? `${adventures.length} ${adventures.length === 1 ? "find" : "finds"} in this map area`
    : state.location;
  els.resultsMeta.textContent = areaMeta ? `${timingMeta} · ${areaMeta}` : timingMeta;
  const timingTitle = state.activeTiming === "today"
    ? "What’s happening today"
    : state.activeTiming === "coming-up" ? "Coming up" : "Local happenings";
  const activeFilterCount = state.activeTypes.length + state.activeVibes.length;
  const onlyFilter = state.activeTypes[0] || state.activeVibes[0];
  els.resultsTitle.textContent = activeFilterCount === 0
    ? timingTitle
    : activeFilterCount === 1 ? onlyFilter : "Matching happenings";
}

function renderSaved() {
  const savedIds = getSavedIds();
  const saved = getAdventures().filter((item) => savedIds.includes(item.id));
  els.savedGrid.innerHTML = saved.length
    ? saved.map(adventureCard).join("")
    : `<div class="empty-state">Your saved activities will live here after you tap the star.</div>`;
}

function isListingLive(item) {
  if ((item.status || "published") !== "published") return false;
  if (item.listingMode === "one-time") return getListingSchedule(item).bucket !== "expired";
  if (item.lastConfirmedAt) {
    return new Date(item.lastConfirmedAt).getTime() >= Date.now() - (90 * 86400000);
  }
  return true;
}

function activityStatusLabel(item) {
  if ((item.status || "published") === "published" && !isListingLive(item)) {
    return item.listingMode === "one-time" ? "Expired" : "Needs confirmation";
  }
  return {
    published: "Live",
    paused: "Paused",
    cancelled: "Cancelled",
    archived: "Archived",
    rejected: "Removed",
    pending: "Pending review",
    draft: "Draft"
  }[item.status] || "Live";
}

function profileListItem(item, { showStatus = false } = {}) {
  return `
    <button class="profile-list-item" type="button" data-action="open-detail" data-id="${item.id}">
      <span>
        <strong>${escapeHtml(item.title)}</strong>
        <small>${escapeHtml(item.area)} · ${escapeHtml(item.city)}</small>
      </span>
      <em class="${showStatus ? `status-${escapeHtml(item.status || "published")}` : ""}">${escapeHtml(showStatus ? activityStatusLabel(item) : item.price)}</em>
    </button>
  `;
}

function profileOwnedItem(item) {
  const schedule = getListingSchedule(item);
  const canPublish = item.status !== "published" && item.status !== "rejected" && !(item.listingMode === "one-time" && schedule.bucket === "expired");
  const canConfirm = item.status === "published" && ["recurring", "anytime"].includes(item.listingMode);
  return `
    <div class="profile-owned-item">
      ${profileListItem(item, { showStatus: true })}
      <div class="profile-item-actions" aria-label="Manage ${escapeHtml(item.title)}">
        <button class="compact-button" type="button" data-action="edit-post" data-id="${item.id}">Edit</button>
        ${item.status === "published" ? `<button class="compact-button" type="button" data-action="set-post-status" data-status="paused" data-id="${item.id}">Pause</button>` : ""}
        ${canPublish ? `<button class="compact-button" type="button" data-action="set-post-status" data-status="published" data-id="${item.id}">Publish</button>` : ""}
        ${item.status === "published" && item.listingMode === "one-time" ? `<button class="compact-button" type="button" data-action="set-post-status" data-status="cancelled" data-id="${item.id}">Cancel event</button>` : ""}
        ${canConfirm ? `<button class="compact-button" type="button" data-action="confirm-post" data-id="${item.id}">Confirm active</button>` : ""}
        ${item.status !== "archived" && item.status !== "rejected" ? `<button class="compact-button" type="button" data-action="set-post-status" data-status="archived" data-id="${item.id}">Archive</button>` : ""}
        <button class="compact-button danger-button" type="button" data-action="delete-post" data-id="${item.id}">Delete</button>
      </div>
    </div>
  `;
}

const REPORT_REASON_LABELS = {
  incorrect: "Location or details are incorrect",
  cancelled: "Cancelled or no longer happening",
  spam: "Spam or misleading",
  unsafe: "Safety concern",
  duplicate: "Duplicate listing",
  other: "Something else"
};

function moderationReportMarkup(report) {
  const created = report.created_at
    ? new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }).format(new Date(report.created_at))
    : "Recently";
  return `
    <article class="moderation-item">
      <div class="moderation-item-heading">
        <div>
          <span class="status-badge status-${escapeHtml(report.status)}">${escapeHtml(report.status)}</span>
          <strong>${escapeHtml(report.activity_title_snapshot || "Deleted listing")}</strong>
        </div>
        <time>${escapeHtml(created)}</time>
      </div>
      <p><strong>${escapeHtml(REPORT_REASON_LABELS[report.reason] || report.reason)}</strong>${report.details ? ` · ${escapeHtml(report.details)}` : ""}</p>
      <small>${escapeHtml(report.activity_location_snapshot || "Location unavailable")}</small>
      <div class="moderation-actions">
        ${report.status === "open" ? `<button class="compact-button" type="button" data-action="moderate-report" data-report-action="reviewing" data-report-id="${report.id}">Start review</button>` : ""}
        ${report.activity_id ? `<button class="compact-button danger-button" type="button" data-action="moderate-report" data-report-action="hide" data-report-id="${report.id}">Hide listing</button>` : ""}
        <button class="compact-button" type="button" data-action="moderate-report" data-report-action="resolve" data-report-id="${report.id}">Resolve</button>
        <button class="compact-button" type="button" data-action="moderate-report" data-report-action="dismiss" data-report-id="${report.id}">Dismiss</button>
      </div>
    </article>
  `;
}

function renderModerationQueue() {
  const user = getCurrentUser();
  if (!els.moderationPanel || !els.moderationList) return;
  els.moderationPanel.hidden = !user?.isAdmin;
  if (!user?.isAdmin) return;
  const reports = state.moderationReports;
  els.moderationSummary.textContent = reports.length
    ? `${reports.length} ${reports.length === 1 ? "report needs" : "reports need"} a decision.`
    : "The review queue is clear.";
  els.moderationList.innerHTML = reports.length
    ? reports.map(moderationReportMarkup).join("")
    : `<div class="empty-state">No open reports.</div>`;
}

function editorialPostMarkup(post) {
  const updated = post.updated_at
    ? new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", year: "numeric" }).format(new Date(post.updated_at))
    : "Recently";
  const photoCount = post.media?.length || 0;
  return `
    <article class="editorial-admin-row">
      <div class="editorial-admin-row-main">
        <span class="status-badge status-${escapeHtml(post.status)}">${escapeHtml(post.status)}</span>
        <div>
          <strong>${escapeHtml(post.title)}</strong>
          <small>${escapeHtml(fieldNoteLabel(post.field_note_number))} · ${photoCount} ${photoCount === 1 ? "photo" : "photos"} · ${escapeHtml(updated)}${post.featured ? " · featured" : ""}</small>
        </div>
      </div>
      <div class="editorial-admin-actions" aria-label="Manage ${escapeHtml(post.title)}">
        <button class="compact-button" type="button" data-action="edit-field-note" data-id="${post.id}">Edit</button>
        <button class="compact-button danger-button" type="button" data-action="delete-field-note" data-id="${post.id}">Delete</button>
      </div>
    </article>
  `;
}

function renderEditorialAdmin() {
  const user = getCurrentUser();
  if (!els.editorialAdminPanel || !els.editorialAdminList) return;
  els.editorialAdminPanel.hidden = !user?.isAdmin;
  if (!user?.isAdmin) return;
  const posts = state.editorialPosts;
  els.editorialAdminSummary.textContent = state.editorialBusy
    ? "Saving the editorial desk..."
    : posts.length
      ? `${posts.length} ${posts.length === 1 ? "field note" : "field notes"} across drafts, published stories, and the archive.`
      : "No field notes in the desk yet. Start with a draft and publish when it is ready.";
  els.editorialAdminList.innerHTML = posts.length
    ? posts.map(editorialPostMarkup).join("")
    : `<div class="empty-state">Your first Field Note starts here.</div>`;
}

function clearPendingEditorialFiles() {
  state.pendingEditorialFiles.forEach((item) => {
    if (item.previewUrl) URL.revokeObjectURL(item.previewUrl);
  });
  state.pendingEditorialFiles = [];
}

function activeEditorialPost() {
  return state.editorialPosts.find((post) => post.id === state.editingFieldNoteId) || null;
}

function renderFieldNoteMediaList() {
  if (!els.fieldNoteMediaList) return;
  const post = activeEditorialPost();
  const existing = (post?.media || []).filter((media) => !state.removedEditorialMediaIds.includes(media.id));
  const existingMarkup = existing.map((media) => `
    <figure class="field-note-media-item">
      <img src="${escapeHtml(media.url)}" alt="${escapeHtml(media.alt_text || "Field note photograph")}" />
      <button type="button" data-action="remove-field-note-media" data-media-id="${media.id}" aria-label="Remove this photo">×</button>
    </figure>
  `).join("");
  const pendingMarkup = state.pendingEditorialFiles.map((item, index) => `
    <figure class="field-note-media-item">
      <img src="${escapeHtml(item.previewUrl)}" alt="New upload preview ${index + 1}" />
      <button type="button" data-action="remove-field-note-media" data-file-index="${index}" aria-label="Remove this new photo">×</button>
    </figure>
  `).join("");
  els.fieldNoteMediaList.innerHTML = existingMarkup || pendingMarkup
    ? `${existingMarkup}${pendingMarkup}`
    : `<div class="field-note-media-empty">No slideshow photos yet.</div>`;
}

function isValidFieldNotePoint(latitude, longitude) {
  return Number.isFinite(latitude) && latitude >= -90 && latitude <= 90
    && Number.isFinite(longitude) && longitude >= -180 && longitude <= 180;
}

function addFieldNotePlace(place = {}) {
  const list = document.querySelector("#fieldNotePlaces");
  if (!list) return;
  const row = document.createElement("div");
  row.className = "field-note-place";
  row.originalPlace = place;
  row.innerHTML = `
    <label class="field"><span>Place name</span><input data-place-name maxlength="160" placeholder="e.g. Maceo Spice &amp; Import Co." value="${escapeHtml(place.name || "")}" /></label>
    <label class="field"><span>City <small>(optional if same as above)</small></span><input data-place-city maxlength="120" placeholder="Same as field note" value="${escapeHtml(place.city || "")}" /></label>
    <label class="field field-note-place-address"><span>Address or named place</span><input data-place-address maxlength="300" placeholder="Street address or recognizable venue" value="${escapeHtml(place.address || "")}" /></label>
    <button class="text-button" type="button" data-remove-place>Remove place</button>
  `;
  list.appendChild(row);
}

function openFieldNoteEditor(postId = "") {
  const user = getCurrentUser();
  if (!user?.isAdmin || !els.fieldNoteForm || !els.fieldNoteModal) {
    toast("The Editorial Desk is available to site admins.");
    return;
  }
  clearPendingEditorialFiles();
  state.removedEditorialMediaIds = [];
  state.editingFieldNoteId = postId || null;
  const post = activeEditorialPost();
  els.fieldNoteForm.reset();
  els.fieldNoteForm.elements.postId.value = post?.id || "";
  els.fieldNoteForm.elements.title.value = post?.title || "";
  els.fieldNoteForm.elements.dek.value = post?.dek || "";
  els.fieldNoteForm.elements.body.value = post?.body || "";
  els.fieldNoteForm.elements.city.value = post?.city || "";
  els.fieldNoteForm.elements.address.value = post?.address || "";
  els.fieldNoteForm.elements.mapLabel.value = post?.map_label || "";
  els.fieldNoteForm.elements.mapNote.value = post?.map_note || "";
  els.fieldNoteForm.elements.status.value = post?.status || "draft";
  els.fieldNoteForm.elements.featured.checked = Boolean(post?.featured);
  const places = document.querySelector("#fieldNotePlaces");
  if (places) places.replaceChildren();
  if (Array.isArray(post?.map_places)) post.map_places.forEach(addFieldNotePlace);
  els.fieldNoteEditorTitle.textContent = post ? `Edit ${fieldNoteLabel(post.field_note_number)}` : "New field note";
  els.fieldNoteMessage.textContent = "";
  els.fieldNoteSubmit.disabled = false;
  els.fieldNoteSubmit.textContent = post ? "Save changes" : "Create field note";
  renderFieldNoteMediaList();
  if (els.profileModal.open) els.profileModal.close();
  if (!els.fieldNoteModal.open) els.fieldNoteModal.showModal();
}

async function closeFieldNoteEditor({ reopenProfile = true } = {}) {
  clearPendingEditorialFiles();
  state.removedEditorialMediaIds = [];
  state.editingFieldNoteId = null;
  els.fieldNoteForm?.reset();
  if (els.fieldNoteModal?.open) els.fieldNoteModal.close();
  if (reopenProfile && getCurrentUser()?.isAdmin) await openProfile();
}

function removeFieldNoteMediaSelection(target) {
  if (target.dataset.mediaId) {
    state.removedEditorialMediaIds = [...new Set([...state.removedEditorialMediaIds, target.dataset.mediaId])];
  } else if (target.dataset.fileIndex != null) {
    const index = Number(target.dataset.fileIndex);
    const [removed] = state.pendingEditorialFiles.splice(index, 1);
    if (removed?.previewUrl) URL.revokeObjectURL(removed.previewUrl);
  }
  renderFieldNoteMediaList();
}

function renderProfileLists() {
  const user = getCurrentUser();
  if (!user || !els.profileSavedList || !els.profileHostedList) return;
  const saved = getSavedAdventures();
  const hosted = getOwnedAdventures();

  els.profileSavedList.innerHTML = saved.length
    ? saved.map(profileListItem).join("")
    : `<div class="empty-state">Saved activities will appear here.</div>`;

  els.profileHostedList.innerHTML = hosted.length
    ? hosted.map(profileOwnedItem).join("")
    : `<div class="empty-state">Activities you post will appear here.</div>`;
  if (els.profileEmailStatus) {
    els.profileEmailStatus.textContent = user.emailConfirmed
      ? `${user.email} · email verified`
      : `${user.email} · verification pending`;
  }
  renderModerationQueue();
  renderEditorialAdmin();
}

function render() {
  updateLocationUi();
  renderFilters();
  renderViews();
  renderAdventures();
  renderSaved();
  renderStats();
  renderProfileLists();
}

async function invokeGeocode(body) {
  for (let attempt = 0; attempt < 4; attempt += 1) {
    const { data, error } = await window.vvSupabase.functions.invoke("geocode", { body });
    if (!error) return data;
    const response = error.context;
    if (response?.status === 429 && attempt < 3) {
      const details = await response.clone().json().catch(() => ({}));
      if (Number.isFinite(details.retryAfterMs) && details.retryAfterMs > 0) {
        await new Promise((resolve) => setTimeout(resolve, Math.min(1500, details.retryAfterMs + 100)));
        continue;
      }
    }
    throw new Error("Location search is temporarily unavailable. Please try again in a moment.");
  }
  throw new Error("Location search is temporarily unavailable. Please try again in a moment.");
}

async function fetchGeocodeResults(location, limit = 5, { sensitive = true } = {}) {
  const query = String(location || "").trim();
  if (!query) return [];
  const cacheKey = `${normalize(query)}:${limit}`;
  const cached = !sensitive && geocodeCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) return cached.results;
  if (cached) geocodeCache.delete(cacheKey);
  const expiresAt = Date.now() + GEOCODE_CACHE_TTL_MS;
  if (window.vvSupabase) {
    try {
      const data = await invokeGeocode({ action: "search", query, limit, sensitive });
      if (Array.isArray(data?.results)) {
        // Only the gateway can verify that the city exists in its trusted
        // Census dataset and has a corresponding private-meetup cache entry.
        Object.defineProperty(data.results, "privateCitySupported", { value: data.privateCitySupported === true });
        if (!sensitive && data.cacheable !== false) geocodeCache.set(cacheKey, { results: data.results, expiresAt });
        return data.results;
      }
      throw new Error("Location search is temporarily unavailable. Please try again in a moment.");
    } catch {
      const isLocalPreview = window.location.protocol === "file:"
        || ["localhost", "127.0.0.1"].includes(window.location.hostname);
      if (!isLocalPreview || sensitive) {
        throw new Error("Location search is temporarily unavailable. Please try again in a moment.");
      }
    }
  }

  const isLocalPreview = window.location.protocol === "file:"
    || ["localhost", "127.0.0.1"].includes(window.location.hostname);
  if (!isLocalPreview || sensitive) throw new Error("Location search is temporarily unavailable. Please try again in a moment.");
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&countrycodes=us&limit=${limit}&q=${encodeURIComponent(query)}`
    );
    if (!response.ok) throw new Error("Location service unavailable");
    const results = await response.json();
    const places = Array.isArray(results) ? results : [];
    geocodeCache.set(cacheKey, { results: places, expiresAt });
    return places;
  } catch {
    throw new Error("Location search is temporarily unavailable. Please try again in a moment.");
  }
}

function formatReverseGeocodeLabel(address = {}) {
  const locality = address.city
    || address.town
    || address.village
    || address.municipality
    || address.county
    || "Your area";
  const stateCode = String(address.state_code || "")
    .replace(/^us-/i, "")
    .trim()
    .toUpperCase();
  const stateLabel = stateCode || String(address.state || "").trim();
  return stateLabel ? `${locality}, ${stateLabel}` : locality;
}

async function reverseGeocodeLocation(latitude, longitude) {
  if (window.vvSupabase) {
    try {
      const data = await invokeGeocode({ action: "reverse", latitude, longitude, sensitive: true });
      if (data?.result) {
        return formatReverseGeocodeLabel(data.result.address || {});
      }
    } catch {
      // The local preview fallback below keeps design work usable if the function is offline.
    }
  }

  const isLocalPreview = window.location.protocol === "file:"
    || ["localhost", "127.0.0.1"].includes(window.location.hostname);
  if (!isLocalPreview) return "";
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&addressdetails=1&zoom=10&lat=${encodeURIComponent(latitude)}&lon=${encodeURIComponent(longitude)}`
    );
    if (!response.ok) return "";
    const result = await response.json();
    return formatReverseGeocodeLabel(result?.address || {});
  } catch {
    return "";
  }
}

function getBrowserLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("geolocation-unavailable"));
      return;
    }
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: false,
      maximumAge: 300000,
      timeout: 8000
    });
  });
}

function readStoredLocationPreference() {
  const preference = store.get(LOCATION_STORAGE_KEY, null);
  if (!preference || typeof preference !== "object" || !preference.label) return null;
  const lat = Number(preference.lat);
  const lng = Number(preference.lng);
  return {
    label: String(preference.label),
    center: Number.isFinite(lat) && Number.isFinite(lng) ? [lat, lng] : null
  };
}

function applyStoredLocationPreference() {
  const preference = readStoredLocationPreference();
  if (!preference) return false;
  state.location = preference.label;
  state.locationSource = "manual";
  prepareMapFocus(preference.center || knownCenterForLocation(preference.label) || DEFAULT_MAP_CENTER);
  els.locationInput.value = state.location;
  return true;
}

function updateLocationUi() {
  if (els.locationInput && !els.locationInput.value) {
    els.locationInput.placeholder = state.locationStatus === "checking"
      ? "Finding your location..."
      : "City, town, village";
  }
  if (els.locationButton) {
    els.locationButton.setAttribute("aria-busy", state.locationStatus === "checking" ? "true" : "false");
  }
}

async function useBrowserLocation({ force = false } = {}) {
  const requestVersion = state.locationIntentVersion;
  state.locationStatus = "checking";
  updateLocationUi();
  try {
    const position = await getBrowserLocation();
    if (!force && requestVersion !== state.locationIntentVersion) return;
    const latitude = Number(position.coords.latitude);
    const longitude = Number(position.coords.longitude);
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) throw new Error("invalid-location");
    const label = await reverseGeocodeLocation(latitude, longitude);
    if (!force && requestVersion !== state.locationIntentVersion) return;
    state.location = label;
    state.locationSource = "geolocation";
    state.locationStatus = "ready";
    prepareMapFocus([latitude, longitude]);
    store.set(LOCATION_STORAGE_KEY, null);
    els.locationInput.value = label;
    render();
    if (state.view === "discover") toast(label ? `Showing finds near ${label}.` : "Showing the map near you.");
  } catch {
    if (!force && requestVersion !== state.locationIntentVersion) return;
    state.locationStatus = "error";
    updateLocationUi();
    if (state.view === "discover") toast("Location access is off. Search a city to get started.");
  }
}

async function initializeLocation() {
  const user = getCurrentUser();
  if (user?.city) {
    state.location = user.city;
    state.locationSource = "profile";
    prepareMapFocus(knownCenterForLocation(user.city) || state.mapCenter);
    els.locationInput.value = user.city;
    render();
    return;
  }
  if (applyStoredLocationPreference()) {
    render();
    return;
  }
  // Opening a shared editor shouldn't ask for the visitor's map location.
  if (state.view === "share") {
    state.locationStatus = "deferred";
    return;
  }
  await useBrowserLocation();
}

async function geocodeFreeformLocation(location) {
  const known = knownCenterForLocation(location);
  if (known) return known;
  try {
    const results = await fetchGeocodeResults(location, 5, { sensitive: looksLikeStreetAddress(location) });
    const queryParts = String(location || "").split(",").map((part) => part.trim());
    const requestedPlace = queryParts[0];
    const expectedState = queryParts.length > 1 ? geocodeStateCode(queryParts[queryParts.length - 1]) : "";
    const result = results.find((candidate) => {
      if (expectedState && candidateStateCode(candidate) !== expectedState) return false;
      if (!Number.isFinite(Number(candidate.lat)) || !Number.isFinite(Number(candidate.lon))) return false;
      if (isStreetAddressQuery(requestedPlace)) {
        const expectedCity = queryParts.length > 2 ? queryParts[queryParts.length - 2] : "";
        const candidateCity = candidate.address?.city || candidate.address?.town || candidate.address?.village || "";
        if (expectedCity && !samePlaceName(expectedCity, candidateCity)) return false;
        return addressMatchesQuery(candidate, requestedPlace);
      }
      // The map search is for cities and towns. Do not silently center on a
      // similarly named neighborhood, business, or city in another state.
      if (!BROAD_GEOCODE_TYPES.has(geocodeType(candidate))) return false;
      return samePlaceName(requestedPlace, candidate.name || String(candidate.display_name || "").split(",")[0]);
    });
    if (result) return [Number(result.lat), Number(result.lon)];
  } catch {
    return null;
  }
  return null;
}

function geocodeType(result) {
  return normalize(result?.addresstype || result?.type);
}

function geocodeBounds(result) {
  const values = Array.isArray(result?.boundingbox) ? result.boundingbox.map(Number) : [];
  if (values.length !== 4 || values.some((value) => !Number.isFinite(value))) return null;
  return {
    south: values[0],
    north: values[1],
    west: values[2],
    east: values[3]
  };
}

function pointNearBounds(lat, lng, bounds) {
  if (!bounds) return true;
  const latPadding = Math.max((bounds.north - bounds.south) * 0.35, 0.06);
  const lngPadding = Math.max((bounds.east - bounds.west) * 0.35, 0.06);
  return lat >= bounds.south - latPadding
    && lat <= bounds.north + latPadding
    && lng >= bounds.west - lngPadding
    && lng <= bounds.east + lngPadding;
}

function placeWords(value) {
  return normalize(value)
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 2);
}

// Normalize state names and postal abbreviations from Census and place providers.
const GEOCODE_STATE_CODES = {
  alabama: "AL", alaska: "AK", arizona: "AZ", arkansas: "AR", california: "CA", colorado: "CO", connecticut: "CT",
  delaware: "DE", "district of columbia": "DC", florida: "FL", georgia: "GA", hawaii: "HI", idaho: "ID", illinois: "IL",
  indiana: "IN", iowa: "IA", kansas: "KS", kentucky: "KY", louisiana: "LA", maine: "ME", maryland: "MD",
  massachusetts: "MA", michigan: "MI", minnesota: "MN", mississippi: "MS", missouri: "MO", montana: "MT", nebraska: "NE",
  nevada: "NV", "new hampshire": "NH", "new jersey": "NJ", "new mexico": "NM", "new york": "NY",
  "north carolina": "NC", "north dakota": "ND", ohio: "OH", oklahoma: "OK", oregon: "OR", pennsylvania: "PA",
  "rhode island": "RI", "south carolina": "SC", "south dakota": "SD", tennessee: "TN", texas: "TX", utah: "UT",
  vermont: "VT", virginia: "VA", washington: "WA", "west virginia": "WV", wisconsin: "WI", wyoming: "WY", "puerto rico": "PR"
};

function geocodeStateCode(value) {
  const cleaned = normalize(value).replace(/^us-/, "").replace(/\s+\d{5}(?:-\d{4})?$/, "");
  const code = GEOCODE_STATE_CODES[cleaned] || cleaned.toUpperCase();
  return Object.values(GEOCODE_STATE_CODES).includes(code) ? code : "";
}

function candidateStateCode(result) {
  const address = result?.address || {};
  const code = geocodeStateCode(address.state_code) || geocodeStateCode(address.state);
  if (code) return code;
  // Some providers omit structured state data but include it in display_name.
  const parts = [...new Set(String(result?.display_name || "").split(",").map(geocodeStateCode).filter(Boolean))];
  return parts.length === 1 ? parts[0] : "";
}

function normalizedPlaceName(value) {
  return normalize(value).normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ").replace(/['’]/g, "").replace(/[^a-z0-9]+/g, " ")
    .split(/\s+/).filter((word) => word && word !== "the").join(" ");
}

function samePlaceName(a, b) {
  const left = normalizedPlaceName(a);
  return Boolean(left && left === normalizedPlaceName(b));
}

function isStreetAddressQuery(value) {
  return /^\s*\d+\s+/.test(String(value || ""));
}

// Geocoders normally return the building's street address without a unit.
// Keep the submitted address intact; ignore its unit only for road matching.
function withoutAddressUnit(value) {
  return String(value || "").replace(
    /\s+(?:(?:apt|apartment|ste|suite|unit|floor|fl|room|rm)\.?\s*#?\s*(?:\d+[a-z0-9-]*|[a-z])|#\s*[a-z0-9-]+)\s*$/i,
    ""
  );
}

function addressMatchesQuery(result, location) {
  const query = String(location || "").split(",")[0].trim();
  const queryNumber = query.match(/^\s*(\d+)\s+/)?.[1];
  if (!queryNumber) return false;
  const address = result?.address || {};
  const display = String(result?.display_name || "").split(",").slice(0, 2).join(" ");
  // Census may put the start of the street range in house_number; its matched
  // address starts with the actual number. Prefer that explicit number when
  // present so the range start cannot be mistaken for the returned address.
  const matchedNumber = String(result?.display_name || "").match(/^\s*(\d+)\s+/)?.[1];
  const candidateNumber = String(matchedNumber || address.house_number || display.match(/\b\d+\b/)?.[0] || "");
  if (candidateNumber !== queryNumber) return false;
  const normalizeRoad = (value) => normalizedPlaceName(value)
    .replace(/\b(avenue|ave)\b/g, "ave").replace(/\b(street|st)\b/g, "st")
    .replace(/\b(road|rd)\b/g, "rd").replace(/\b(boulevard|blvd)\b/g, "blvd")
    .replace(/\b(drive|dr)\b/g, "dr").replace(/\b(lane|ln)\b/g, "ln");
  const requestedRoad = normalizeRoad(withoutAddressUnit(query.replace(/^\s*\d+\s+/, "")));
  const candidateRoad = normalizeRoad(address.road || display.replace(new RegExp(`\\b${queryNumber}\\b`), ""));
  return Boolean(requestedRoad && candidateRoad === requestedRoad);
}

function venueMatchesQuery(result, location) {
  const requestedName = String(location || "").split(",")[0];
  const primaryName = result?.name || String(result?.display_name || "").split(",")[0];
  return samePlaceName(requestedName, primaryName);
}

function candidateScore(result, location, city, cityBounds, expectedState) {
  const lat = Number(result?.lat);
  const lng = Number(result?.lon);
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || !pointNearBounds(lat, lng, cityBounds)) return -Infinity;
  if (expectedState && candidateStateCode(result) !== expectedState) return -Infinity;
  const display = normalize(result.display_name);
  const type = geocodeType(result);
  if (isStreetAddressQuery(location) ? !addressMatchesQuery(result, location) : !venueMatchesQuery(result, location)) return -Infinity;
  const locationWords = placeWords(location);
  const cityName = placeWords(String(city).split(",")[0]).join(" ");
  if (!cityBounds && cityName && !display.includes(cityName)) return -Infinity;
  const matchedWords = locationWords.filter((word) => display.includes(word)).length;
  let score = matchedWords * 12;
  if (cityName && display.includes(cityName)) score += 28;
  if (result.address?.house_number) score += 35;
  if (looksLikeStreetAddress(location) && ROAD_GEOCODE_TYPES.has(type)) score += 22;
  if (BROAD_GEOCODE_TYPES.has(type)) score -= 45;
  if (looksLikeStreetAddress(location) && APPROXIMATE_GEOCODE_TYPES.has(type) && !ROAD_GEOCODE_TYPES.has(type)) score -= 18;
  return score + Number(result.importance || 0);
}

function shortGeocodeLabel(result) {
  return String(result?.display_name || "")
    .split(",")
    .slice(0, 4)
    .join(",")
    .trim();
}

async function geocodeListingLocation(location, city, { sensitive = false } = {}) {
  const cleanLocation = String(location || "").trim();
  const cleanCity = String(city || "").trim();
  if (!cleanLocation || !cleanCity) {
    return { ok: false, message: "Add both a place or address and its city." };
  }
  if (looksLikeStreetAddress(cleanCity)) {
    return { ok: false, message: "Enter a city and state in the city field, and put the street address in the location field." };
  }

  let cityResults;
  let candidates;
  const combinedQuery = normalize(cleanLocation).includes(normalize(cleanCity))
    ? cleanLocation
    : `${cleanLocation}, ${cleanCity}`;
  try {
    cityResults = await fetchGeocodeResults(cleanCity, 3, { sensitive: false });
  } catch {
    return { ok: false, message: "We could not find that city right now. Enter it as city, state (for example, Austin, TX), or try again later." };
  }
  if (sensitive) {
    if (!cityResults.privateCitySupported) {
      return { ok: false, message: "We could not verify that city for a private meetup. Enter a recognized city and state, then try again." };
    }
    const cityMatch = cityResults.find((result) => ["city", "town", "village", "municipality"].includes(geocodeType(result))
      && Number.isFinite(Number(result.lat)) && Number.isFinite(Number(result.lon)));
    if (!cityMatch) return { ok: false, message: "We could not verify that city for a private meetup. Enter a city and state, then try again." };
    // The exact address is retained as private text; it never goes to a geocoder.
    return {
      ok: true, lat: Number(cityMatch.lat), lng: Number(cityMatch.lon), accuracy: "approximate",
      requiresConfirmation: false, label: `${cleanCity} area`,
      message: `Your public pin will show the ${cleanCity} area. Your exact address stays private; check it for accuracy.`
    };
  }
  try {
    candidates = await fetchGeocodeResults(combinedQuery, 5, { sensitive });
  } catch {
    return { ok: false, message: !sensitive && !looksLikeStreetAddress(cleanLocation)
      ? "Location search is temporarily unavailable for named places. Try the full street address, or try again later."
      : "Location search is temporarily unavailable. Please try again in a moment." };
  }
  const cityResult = cityResults.find((result) => BROAD_GEOCODE_TYPES.has(geocodeType(result))) || cityResults[0];
  const cityBounds = geocodeBounds(cityResult);
  const expectedState = geocodeStateCode(String(cleanCity).split(",")[1])
    || geocodeStateCode(cityResult?.address?.state_code)
    || geocodeStateCode(cityResult?.address?.state);
  const ranked = candidates
    .map((result) => ({ result, score: candidateScore(result, cleanLocation, cleanCity, cityBounds, expectedState) }))
    .filter((candidate) => Number.isFinite(candidate.score))
    .sort((a, b) => b.score - a.score);
  const best = ranked[0]?.result;

  if (!best) {
    return {
      ok: false,
      message: "We could not confidently place that pin in this city. Try a full address or a recognizable venue, park, or landmark."
    };
  }

  const type = geocodeType(best);
  const cityOnly = normalize(cleanLocation) === normalize(cleanCity)
    || normalize(cleanCity).startsWith(`${normalize(cleanLocation)},`);
  if (BROAD_GEOCODE_TYPES.has(type) && !cityOnly) {
    return {
      ok: false,
      message: "That match is too broad for a useful activity pin. Add a street address or a named local landmark."
    };
  }

  const roadLevelAddressMatch = looksLikeStreetAddress(cleanLocation) && ROAD_GEOCODE_TYPES.has(type);
  const approximate = BROAD_GEOCODE_TYPES.has(type) || (APPROXIMATE_GEOCODE_TYPES.has(type) && !roadLevelAddressMatch);
  return {
    ok: true,
    lat: Number(best.lat),
    lng: Number(best.lon),
    accuracy: approximate ? "approximate" : "exact",
    requiresConfirmation: approximate,
    label: shortGeocodeLabel(best) || cleanLocation,
    message: roadLevelAddressMatch
      ? `Address accepted. Pin placed near ${shortGeocodeLabel(best)}.`
      : approximate
      ? `Approximate pin: ${shortGeocodeLabel(best)}. Add a street address or named venue for greater precision.`
      : `Pin matched to ${shortGeocodeLabel(best)}.`
  };
}

async function geocodeLocation(location) {
  const result = await geocodeFreeformLocation(location);
  if (result) return result;
  toast("Could not update the map for that location yet.");
  return state.mapCenter;
}

async function applyFilters() {
  const requestId = ++latestLocationSearchRequest;
  const nextCenter = await geocodeLocation(state.location);
  // Leaflet ignores a new view while the desktop zoom animation is running.
  if (mapZoomInProgress && !compactMapQuery.matches) {
    await new Promise(resolve => map.once("zoomend", resolve));
  }
  if (requestId !== latestLocationSearchRequest) return;
  state.locationSource = state.location ? "manual" : "";
  state.locationStatus = state.location ? "ready" : "idle";
  prepareMapFocus(nextCenter);
  if (state.location) {
    store.set(LOCATION_STORAGE_KEY, {
      label: state.location,
      lat: nextCenter[0],
      lng: nextCenter[1]
    });
  } else {
    store.set(LOCATION_STORAGE_KEY, null);
  }
  render();
}

async function repairHostedCoordinates() {
  const storedHosted = store.get("vv_adventures", []);
  const hosted = Array.isArray(storedHosted) ? storedHosted : [];
  let changed = false;
  const repaired = [];
  for (const item of hosted) {
    const legacyCombinedLocation = isPlaceholderArea(item.area) && !item.locationQuery && item.city;
    if (!legacyCombinedLocation) {
      repaired.push(item);
      continue;
    }
    const center = await geocodeFreeformLocation(item.city);
    if (!center) {
      repaired.push(item);
      continue;
    }
    const moved = Math.abs(Number(item.lat) - center[0]) > 0.0005 || Math.abs(Number(item.lng) - center[1]) > 0.0005;
    repaired.push(moved ? { ...item, lat: center[0], lng: center[1] } : item);
    changed = changed || moved;
  }
  if (changed) {
    store.set("vv_adventures", repaired);
    prepareMapFocus();
    render();
  }
}

function toast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("is-visible");
  clearTimeout(window.vvToastTimer);
  window.vvToastTimer = setTimeout(() => els.toast.classList.remove("is-visible"), 2400);
}

function activityShareUrl(id) {
  const adventure = getAdventures().find((item) => item.id === id);
  const discoveryUrl = discoveryActivityUrl(adventure);
  if (discoveryUrl) return discoveryUrl;
  const isLocalPreview = window.location.protocol === "file:"
    || ["localhost", "127.0.0.1"].includes(window.location.hostname);
  const url = new URL(isLocalPreview ? PUBLIC_SITE_URL : window.location.href);
  url.pathname = "/";
  url.search = "";
  url.hash = "";
  url.searchParams.set(SHARED_ACTIVITY_PARAM, id);
  return url.toString();
}

function discoveryActivityUrl(adventure) {
  if (!DISCOVERY_ORIGIN || !state.backendEnabled || !adventure || adventure.isExample
      || !isUuid(adventure.id) || !isListingLive(adventure)) return "";
  return `${DISCOVERY_ORIGIN.replace(/\/+$/, "")}/activities/${encodeURIComponent(adventure.id)}`;
}

async function copyShareUrl(url) {
  try {
    await navigator.clipboard.writeText(url);
    return true;
  } catch {
    try {
      const input = document.createElement("textarea");
      input.value = url;
      input.setAttribute("readonly", "");
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.append(input);
      input.select();
      const copied = document.execCommand("copy");
      input.remove();
      return copied;
    } catch {
      return false;
    }
  }
}

async function copyActivityLink(id) {
  const adventure = getAdventures().find((item) => item.id === id);
  if (!adventure) {
    toast("That activity is not available right now.");
    return;
  }

  const url = activityShareUrl(adventure.id);
  if (await copyShareUrl(url)) {
    toast("Activity link copied.");
  } else {
    window.prompt("Copy this activity link:", url);
  }
}

async function shareActivity(id) {
  const adventure = getAdventures().find((item) => item.id === id);
  if (!adventure) {
    toast("That activity is not available right now.");
    return;
  }

  const url = activityShareUrl(adventure.id);
  if (typeof navigator.share === "function") {
    try {
      await navigator.share({
        title: adventure.title,
        text: `${adventure.title} · ${adventure.area}, ${adventure.city}`,
        url
      });
      return;
    } catch (error) {
      if (error?.name === "AbortError") return;
    }
  }

  if (await copyShareUrl(url)) {
    toast("Activity link copied.");
  } else {
    window.prompt("Copy this activity link:", url);
  }
}

async function openSharedActivityFromUrl({ notifyMissing = false } = {}) {
  const id = new URL(window.location.href).searchParams.get(SHARED_ACTIVITY_PARAM)?.trim();
  if (!id) return false;
  let adventure = getAdventures().find((item) => item.id === id);
  let lookupFailed = false;
  if (!adventure && state.backendEnabled && isUuid(id)) {
    try {
      adventure = await loadRemoteActivityById(id);
    } catch (error) {
      lookupFailed = true;
      console.warn("Could not load the shared activity.", error);
    }
  }
  if (!adventure) {
    if (notifyMissing) {
      toast(lookupFailed
        ? "That shared activity could not be loaded. Check your connection and try again."
        : "That shared activity is no longer available.");
    }
    return false;
  }
  state.view = "discover";
  render();
  openDetail(adventure.id);
  return true;
}

function setLocationFeedback(message = "", tone = "") {
  if (!els.locationFeedback) return;
  els.locationFeedback.textContent = message;
  els.locationFeedback.className = `location-feedback${tone ? ` is-${tone}` : ""}`;
}

function showAuth(mode = "signin") {
  state.authMode = mode;
  updateAuthMode();
  els.authMessage.textContent = "";
  els.authForm.reset();
  els.authModal.showModal();
}

function updateAuthMode() {
  const signup = state.authMode === "signup";
  els.authForm.classList.toggle("is-signup", signup);
  els.authForm.classList.toggle("is-signin", !signup);
  els.authTitle.textContent = signup ? "Create your Vibe Quest profile" : "Sign in to Vibe Quest";
  els.authModeLabel.textContent = signup ? "Save your vibe" : "Welcome back";
  els.authSubmit.textContent = signup ? "Create account" : "Sign in";
  els.authForm.elements.password.autocomplete = signup ? "new-password" : "current-password";
  document.querySelectorAll(".auth-tab").forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.authMode === state.authMode);
  });
}

async function handleAuthSubmit(event) {
  if (state.authBusy) return;
  state.authBusy = true;
  els.authSubmit.disabled = true;
  try {
    await handleAuthSubmitWork(event);
  } catch {
    els.authMessage.textContent = "Something went wrong while saving your profile. Please try again.";
  } finally {
    state.authBusy = false;
    els.authSubmit.disabled = false;
  }
}

async function handleRemoteAuthSubmit(data, email, password) {
  const name = String(data.get("name") || "").trim();
  const city = String(data.get("city") || "").trim();
  if (password.length < 8) {
    els.authMessage.textContent = "Use at least 8 characters.";
    return;
  }
  if (state.authMode === "signup" && !name) {
    els.authMessage.textContent = "Add your name so your profile feels human.";
    return;
  }

  const credentials = state.authMode === "signup"
    ? {
        email,
        password,
        options: {
          data: { name, city },
          ...(window.location.protocol === "http:" || window.location.protocol === "https:"
            ? { emailRedirectTo: accountRedirectUrl() }
            : {})
        }
      }
    : { email, password };
  const result = state.authMode === "signup"
    ? await window.vvSupabase.auth.signUp(credentials)
    : await window.vvSupabase.auth.signInWithPassword(credentials);

  if (result.error) {
    els.authMessage.textContent = result.error.message || "We could not complete that request.";
    return;
  }
  if (state.authMode === "signup" && !result.data.session) {
    els.authMessage.textContent = "Check your email to confirm your account, then come back to sign in.";
    return;
  }
  if (result.data.session) await syncRemoteSession(result.data.session);
  els.authModal.close();
  toast(state.authMode === "signup" ? "Your profile is ready." : `Welcome back, ${getCurrentUser()?.name?.split(" ")[0] || "explorer"}.`);
  render();
  if (state.pendingReportId) {
    const activityId = state.pendingReportId;
    state.pendingReportId = null;
    await openReport(activityId);
  }
}

async function handleAuthSubmitWork(event) {
  event.preventDefault();
  const data = new FormData(els.authForm);
  const email = normalize(data.get("email"));
  const password = String(data.get("password") || "");
  if (state.backendEnabled) {
    await handleRemoteAuthSubmit(data, email, password);
    return;
  }
  const users = getUsers();

  if (password.length < 8) {
    els.authMessage.textContent = "Use at least 8 characters.";
    return;
  }

  if (state.authMode === "signup") {
    if (users.some((user) => normalize(user.email) === email)) {
      els.authMessage.textContent = "That email already has an account.";
      return;
    }
    const name = String(data.get("name") || "").trim();
    if (!name) {
      els.authMessage.textContent = "Add your name so your profile feels human.";
      return;
    }
    const id = createId("user");
    const passwordSalt = createId("salt");
    const user = {
      id,
      name,
      email,
      passwordSalt,
      passwordHash: await hashPassword(password, passwordSalt),
      city: String(data.get("city") || "Galveston, TX").trim(),
      createdAt: new Date().toISOString()
    };
    if (!setUsers([...users, user])) {
      els.authMessage.textContent = "This browser cannot save the profile yet. Try clearing a little local space and try again.";
      return;
    }
    state.session = { userId: user.id, signedInAt: new Date().toISOString() };
    if (!store.set("vv_session", state.session)) {
      els.authMessage.textContent = "Your profile was created, but this browser could not keep you signed in.";
      state.session = null;
      return;
    }
    state.location = user.city;
    prepareMapFocus(knownCenterForLocation(user.city) || state.mapCenter);
    els.locationInput.value = user.city;
    els.authModal.close();
    toast("Profile created and saved on this device.");
    render();
    return;
  }

  const user = users.find((candidate) => normalize(candidate.email) === email);
  const secureHash = user ? await hashPassword(password, user.passwordSalt) : "";
  const legacyHash = user ? await legacyHashPassword(password) : "";
  if (!user || (user.passwordHash !== secureHash && user.passwordHash !== legacyHash)) {
    els.authMessage.textContent = "Email or password does not match.";
    return;
  }
  if (!user.passwordSalt || user.passwordHash === legacyHash) {
    const passwordSalt = createId("salt");
    const passwordHash = await hashPassword(password, passwordSalt);
    const upgradedUsers = users.map((candidate) => candidate.id === user.id
      ? { ...candidate, passwordSalt, passwordHash }
      : candidate);
    setUsers(upgradedUsers);
  }
  state.session = { userId: user.id, signedInAt: new Date().toISOString() };
  if (!store.set("vv_session", state.session)) {
    els.authMessage.textContent = "This browser could not keep you signed in. Try again after clearing a little local space.";
    state.session = null;
    return;
  }
  state.location = user.city || "";
  prepareMapFocus(knownCenterForLocation(state.location) || state.mapCenter);
  els.locationInput.value = state.location;
  els.authModal.close();
  toast(`Welcome back, ${user.name.split(" ")[0]}.`);
  render();
}

function requireUser(action) {
  if (getCurrentUser()) return true;
  showAuth("signup");
  toast(action || "Create a profile to keep this saved.");
  return false;
}

async function toggleSave(id) {
  if (!requireUser("Create a profile to save activities.")) return;
  const saved = new Set(getSavedIds());
  const user = getCurrentUser();
  const wasSaved = saved.has(id);
  if (state.backendEnabled && user && isUuid(id)) {
    const result = wasSaved
      ? await window.vvSupabase.from("saved_activities").delete().eq("user_id", user.id).eq("activity_id", id)
      : await window.vvSupabase.from("saved_activities").insert({ user_id: user.id, activity_id: id });
    if (result.error) {
      toast("We could not update your saved list yet.");
      return;
    }
  } else if (state.backendEnabled && user) {
    const demoSaves = store.get("vv_demo_saves", {});
    const saves = demoSaves && typeof demoSaves === "object" && !Array.isArray(demoSaves) ? demoSaves : {};
    const ids = new Set(Array.isArray(saves[user.id]) ? saves[user.id] : []);
    if (wasSaved) ids.delete(id); else ids.add(id);
    saves[user.id] = [...ids];
    store.set("vv_demo_saves", saves);
  } else {
    const nextSaved = new Set(saved);
    if (wasSaved) nextSaved.delete(id); else nextSaved.add(id);
    if (!setSavedIds([...nextSaved])) {
      toast("This browser could not save that yet. Try clearing a little local space.");
      return;
    }
  }
  if (wasSaved) {
    saved.delete(id);
    toast("Removed from saved.");
  } else {
    saved.add(id);
    toast("Saved to your profile.");
  }
  if (state.backendEnabled) state.remoteSavedIds = [...saved];
  if (state.backendEnabled) {
    if (wasSaved) {
      state.remoteSavedActivities = state.remoteSavedActivities.filter((item) => item.id !== id);
    } else {
      const activity = getStoredAdventure(id) || getAdventures().find((item) => item.id === id);
      if (activity && !state.remoteSavedActivities.some((item) => item.id === id)) {
        state.remoteSavedActivities = [activity, ...state.remoteSavedActivities];
      }
    }
  }
  render();
  if (els.detailModal.open) openDetail(id);
}

function openDetail(id) {
  const adventure = getStoredAdventure(id) || getAdventures().find((item) => item.id === id);
  if (!adventure) return;
  const user = getCurrentUser();
  const type = getListingType(adventure);
  const links = getAdventureLinks(adventure);
  const saved = getSavedIds().includes(adventure.id);
  const isOwner = Boolean(user && adventure.createdBy === user.id);
  const isLive = isListingLive(adventure);
  const canReport = state.backendEnabled && isUuid(adventure.id) && !isOwner && isLive;
  const schedule = getListingSchedule(adventure);
  const canPublish = isOwner && adventure.status !== "published" && adventure.status !== "rejected" && !(adventure.listingMode === "one-time" && schedule.bucket === "expired");
  const ownerActions = isOwner
    ? `
      <section class="owner-panel">
        <div>
          <span class="mini-label">Your post</span>
          <p>Status: <strong>${escapeHtml(activityStatusLabel(adventure))}</strong>. Keep the details current so the map stays useful.</p>
        </div>
        <div class="owner-actions">
          <button class="compact-button" type="button" data-action="edit-post" data-id="${adventure.id}">Edit post</button>
          ${isLive ? `<button class="compact-button" type="button" data-action="set-post-status" data-status="paused" data-id="${adventure.id}">Pause</button>` : ""}
          ${canPublish ? `<button class="compact-button" type="button" data-action="set-post-status" data-status="published" data-id="${adventure.id}">Publish</button>` : ""}
          ${isLive && adventure.listingMode === "one-time" ? `<button class="compact-button" type="button" data-action="set-post-status" data-status="cancelled" data-id="${adventure.id}">Cancel event</button>` : ""}
          ${adventure.status === "published" && ["recurring", "anytime"].includes(adventure.listingMode) ? `<button class="compact-button" type="button" data-action="confirm-post" data-id="${adventure.id}">Confirm active</button>` : ""}
          <button class="compact-button danger-button" type="button" data-action="delete-post" data-id="${adventure.id}">Delete post</button>
        </div>
      </section>
    `
    : "";
  els.detailContent.innerHTML = `
    <div class="detail-hero" style="${styleVars(adventure)}">${photoMarkup(adventure, "detail-photo")}${questBadgeMarkup(adventure)}</div>
    ${adventure.isExample ? `
      <div class="example-listing-note">
        <strong>Example listing</strong>
        <span>This sample shows what people can discover and share on Vibe Quest.</span>
        ${!state.showExamples ? "<span>Viewing this on the map turns examples back on.</span>" : ""}
      </div>
    ` : ""}
    <span class="detail-location-label">${escapeHtml(adventure.area)} · ${escapeHtml(adventure.city)}</span>
    ${!isLive ? `<span class="status-badge status-${escapeHtml(adventure.status || "published")}">${escapeHtml(activityStatusLabel(adventure))}</span>` : ""}
    <h2>${escapeHtml(adventure.title)}</h2>
    <p>${escapeHtml(adventure.description)}</p>
    <div class="detail-list">
      <button
        class="detail-map-link"
        type="button"
        data-action="show-on-map"
        data-id="${adventure.id}"
        aria-label="Show ${escapeHtml(adventure.title)} on the map"
      >
        <span>Where</span>
        <strong>${escapeHtml(adventure.area)}</strong>
        ${adventure.locationVisibility === "private"
          ? `<em class="location-accuracy">Private meetup · exact details are not public</em>`
          : adventure.locationAccuracy === "approximate" ? `<em class="location-accuracy">Approximate map area</em>` : ""}
      </button>
      <div><span>Price</span><strong>${escapeHtml(adventure.price)}</strong></div>
      <div><span>When</span><strong>${escapeHtml(timingLabel(adventure, true))}</strong></div>
      <div><span>Type</span><strong>${escapeHtml(type)}</strong></div>
    </div>
    <p><strong>Posted by:</strong> ${escapeHtml(adventure.host)}</p>
    ${ownerActions}
    <section class="links-panel">
      <div class="compact-heading">
        <span class="mini-label">Links</span>
        <h3>Where to go next</h3>
      </div>
      <div class="link-list">
        ${links.length ? links.map((link) => `
          <a class="listing-link-card" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">
            <span>${escapeHtml(link.label)}</span>
            <strong>${escapeHtml(linkHost(link.url))}</strong>
          </a>
        `).join("") : `<div class="empty-state">No links yet.</div>`}
      </div>
    </section>
    ${isLive ? `<div class="modal-actions">
      <button class="secondary-button" type="button" data-action="show-on-map" data-id="${adventure.id}">
        ${adventure.isExample && !state.showExamples ? "Show examples on map" : "Show on map"}
      </button>
      <button class="secondary-button" type="button" data-action="share-activity" data-id="${escapeHtml(adventure.id)}" aria-label="Share activity link">
        Share link
      </button>
      <button class="secondary-button" type="button" data-action="copy-activity-link" data-id="${escapeHtml(adventure.id)}" aria-label="Copy activity URL">
        Copy link
      </button>
      <button class="primary-button" data-action="toggle-save" data-id="${adventure.id}">
        ${saved ? "Remove from saved" : "Save activity"}
      </button>
    </div>` : ""}
    ${canReport ? `
      <div class="detail-trust-row">
        <span>Something look wrong?</span>
        <button class="text-button" type="button" data-action="open-report" data-id="${escapeHtml(adventure.id)}">Report listing</button>
      </div>
    ` : ""}
  `;
  if (!els.detailModal.open) els.detailModal.showModal();
}

async function openReport(id) {
  const adventure = getAdventures().find((item) => item.id === id);
  if (!state.backendEnabled || !adventure || !isUuid(adventure.id)) {
    toast("This listing cannot be reported from the prototype yet.");
    return;
  }
  const user = getCurrentUser();
  if (!user) {
    state.pendingReportId = adventure.id;
    showAuth("signin");
    toast("Sign in so we can securely receive your report.");
    return;
  }
  if (adventure.createdBy === user.id) {
    toast("You can edit or remove your own listing from your profile.");
    return;
  }

  const { data, error } = await window.vvSupabase
    .from("activity_reports")
    .select("id, status")
    .eq("activity_id", adventure.id)
    .eq("reporter_id", user.id)
    .in("status", ["open", "reviewing"])
    .maybeSingle();
  if (error) {
    toast("We could not open the report form yet. Please try again.");
    return;
  }
  if (data) {
    toast("Your report for this listing is already in the review queue.");
    return;
  }

  state.pendingReportId = adventure.id;
  els.reportForm.reset();
  els.reportForm.elements.activityId.value = adventure.id;
  els.reportActivityTitle.textContent = adventure.title;
  els.reportMessage.textContent = "";
  if (!els.reportModal.open) els.reportModal.showModal();
}

function closeReport() {
  state.pendingReportId = null;
  state.reportBusy = false;
  els.reportSubmit.disabled = false;
  els.reportForm.reset();
  els.reportMessage.textContent = "";
  if (els.reportModal.open) els.reportModal.close();
}

async function submitReport(event) {
  event.preventDefault();
  if (state.reportBusy) return;
  const user = getCurrentUser();
  const data = new FormData(els.reportForm);
  const activityId = String(data.get("activityId") || "");
  const reason = String(data.get("reason") || "");
  const details = String(data.get("details") || "").trim();
  const adventure = getAdventures().find((item) => item.id === activityId);

  if (!user || !state.backendEnabled) {
    closeReport();
    state.pendingReportId = activityId;
    showAuth("signin");
    toast("Sign in so we can securely receive your report.");
    return;
  }
  if (!adventure || !isUuid(activityId) || adventure.createdBy === user.id) {
    els.reportMessage.textContent = "This listing is not available for reporting.";
    return;
  }
  if (!reason) {
    els.reportMessage.textContent = "Choose the reason that fits best.";
    return;
  }

  state.reportBusy = true;
  els.reportSubmit.disabled = true;
  els.reportMessage.textContent = "Sending report...";
  const { error } = await window.vvSupabase.from("activity_reports").insert({
    activity_id: activityId,
    reporter_id: user.id,
    reason,
    details: details || null
  });
  state.reportBusy = false;
  els.reportSubmit.disabled = false;

  if (error) {
    els.reportMessage.textContent = error.code === "23505"
      ? "Your report for this listing is already in the review queue."
      : "We could not send that report yet. Please try again.";
    return;
  }

  closeReport();
  toast("Report sent. Thank you for helping keep the map useful.");
}

async function loadModerationReports() {
  const user = getCurrentUser();
  if (!state.backendEnabled || !user?.isAdmin) {
    state.moderationReports = [];
    return [];
  }
  const { data, error } = await window.vvSupabase
    .from("activity_reports")
    .select("id, activity_id, reporter_id, reason, details, status, created_at, reviewed_at, activity_title_snapshot, activity_owner_id_snapshot, activity_location_snapshot")
    .in("status", ["open", "reviewing"])
    .order("created_at", { ascending: true });
  if (error) throw error;
  state.moderationReports = data || [];
  return state.moderationReports;
}

async function moderateReport(reportId, action) {
  const user = getCurrentUser();
  if (!state.backendEnabled || !user?.isAdmin || state.moderationBusy) return;
  const report = state.moderationReports.find((item) => item.id === reportId);
  if (!report) {
    toast("That report is no longer in the queue.");
    return;
  }
  const actionMap = {
    reviewing: { status: "reviewing", audit: "reviewing", note: "Review started" },
    resolve: { status: "resolved", audit: "resolved", note: "Report resolved" },
    dismiss: { status: "dismissed", audit: "dismissed", note: "Report dismissed" },
    hide: { status: "resolved", audit: "listing_paused", note: "Listing paused during report review" }
  };
  const next = actionMap[action];
  if (!next) return;

  state.moderationBusy = true;
  renderModerationQueue();
  try {
    if (action === "hide" && report.activity_id) {
      const { error: activityError } = await window.vvSupabase
        .from("activities")
        .update({ status: "paused" })
        .eq("id", report.activity_id);
      if (activityError) throw activityError;
    }
    const reviewedAt = next.status === "reviewing" ? null : new Date().toISOString();
    const { error: reportError } = await window.vvSupabase
      .from("activity_reports")
      .update({
        status: next.status,
        reviewed_by: user.id,
        reviewed_at: reviewedAt,
        resolution_note: next.note
      })
      .eq("id", report.id);
    if (reportError) throw reportError;

    const { error: auditError } = await window.vvSupabase.from("moderation_actions").insert({
      report_id: report.id,
      activity_id: report.activity_id,
      moderator_id: user.id,
      action: next.audit,
      note: next.note
    });
    if (auditError) throw auditError;

    await Promise.all([loadModerationReports(), loadRemoteActivities(), loadRemoteOwnedActivities()]);
    toast(action === "hide" ? "Listing hidden and report resolved." : "Report updated.");
  } catch {
    toast("We could not update that report yet.");
  } finally {
    state.moderationBusy = false;
    render();
  }
}

async function openProfile() {
  const user = getCurrentUser();
  if (!user) {
    showAuth("signin");
    return;
  }
  els.profileForm.elements.name.value = user.name;
  els.profileForm.elements.city.value = user.city || "";
  renderProfileLists();
  els.profileModal.showModal();
  if (user.isAdmin) {
    const [moderationResult, editorialResult] = await Promise.allSettled([
      loadModerationReports(),
      loadEditorialPosts()
    ]);
    renderModerationQueue();
    renderEditorialAdmin();
    if (moderationResult.status === "rejected") {
      els.moderationSummary.textContent = "The moderation queue could not be loaded yet.";
    }
    if (editorialResult.status === "rejected") {
      els.editorialAdminSummary.textContent = "The Editorial Desk could not be loaded yet.";
    }
  }
}

async function saveProfile(event) {
  event.preventDefault();
  const user = getCurrentUser();
  if (!user) return;
  const name = els.profileForm.elements.name.value.trim();
  const city = els.profileForm.elements.city.value.trim();
  if (state.backendEnabled) {
    const { data, error } = await window.vvSupabase
      .from("profiles")
      .update({ display_name: name, city })
      .eq("id", user.id)
      .select("id, display_name, city, bio, avatar_path, created_at")
      .single();
    if (error) {
      toast("We could not update your profile yet.");
      return;
    }
    state.remoteUser = {
      ...user,
      name: data.display_name,
      city: data.city || "",
      bio: data.bio || "",
      avatarPath: data.avatar_path || "",
      createdAt: data.created_at
    };
    state.location = city;
    prepareMapFocus(knownCenterForLocation(state.location) || state.mapCenter);
    els.locationInput.value = state.location;
    els.profileModal.close();
    toast("Profile updated.");
    render();
    return;
  }
  const users = getUsers().map((candidate) => {
    if (candidate.id !== user.id) return candidate;
    return {
      ...candidate,
      name,
      city
    };
  });
  if (!setUsers(users)) {
    toast("This browser could not save your profile yet.");
    return;
  }
  state.location = els.profileForm.elements.city.value.trim();
  prepareMapFocus(knownCenterForLocation(state.location) || state.mapCenter);
  els.locationInput.value = state.location;
  els.profileModal.close();
  toast("Profile updated.");
  render();
}

async function signOut() {
  if (state.backendEnabled) {
    const { error } = await window.vvSupabase.auth.signOut();
    if (error) {
      toast("We could not sign you out yet.");
      return;
    }
    state.remoteUser = null;
    state.remoteSavedIds = [];
    state.remoteSavedActivities = [];
    state.remoteOwnedActivities = [];
    state.moderationReports = [];
    state.editorialPosts = [];
    if (els.fieldNoteModal?.open) await closeFieldNoteEditor({ reopenProfile: false });
    els.profileModal.close();
    toast("Signed out.");
    render();
    return;
  }
  resetHostForm();
  state.session = null;
  store.set("vv_session", null);
  els.profileModal.close();
  toast("Signed out.");
  render();
}

function accountRedirectUrl() {
  return ["http:", "https:"].includes(window.location.protocol)
    ? `${window.location.origin}/`
    : "https://www.vibe-quest.net/";
}

async function sendPasswordReset(email, messageTarget = els.authMessage) {
  const normalizedEmail = normalize(email);
  if (!state.backendEnabled) {
    messageTarget.textContent = "Password recovery is available on the live site.";
    return false;
  }
  if (!normalizedEmail) {
    messageTarget.textContent = "Enter your email address first.";
    return false;
  }
  messageTarget.textContent = "Sending a recovery link...";
  const { error } = await window.vvSupabase.auth.resetPasswordForEmail(normalizedEmail, {
    redirectTo: accountRedirectUrl()
  });
  messageTarget.textContent = error
    ? "We could not send that link yet. Wait a moment and try again."
    : "If that email has an account, a password reset link is on the way.";
  return !error;
}

async function requestPasswordResetFromAuth() {
  await sendPasswordReset(els.authForm.elements.email.value);
}

async function handlePasswordReset(event) {
  event.preventDefault();
  const data = new FormData(els.passwordResetForm);
  const password = String(data.get("password") || "");
  const confirmation = String(data.get("confirmPassword") || "");
  if (password.length < 8) {
    els.passwordResetMessage.textContent = "Use at least 8 characters.";
    return;
  }
  if (password !== confirmation) {
    els.passwordResetMessage.textContent = "Those passwords do not match.";
    return;
  }
  els.passwordResetMessage.textContent = "Updating your password...";
  const { error } = await window.vvSupabase.auth.updateUser({ password });
  if (error) {
    els.passwordResetMessage.textContent = "That recovery link may have expired. Request a new one and try again.";
    return;
  }
  els.passwordResetModal.close();
  window.history.replaceState({}, "", window.location.pathname);
  toast("Password updated. You are signed in.");
}

function requestAccountDelete() {
  els.accountDeleteForm.reset();
  els.accountDeleteMessage.textContent = "";
  if (!els.accountDeleteModal.open) els.accountDeleteModal.showModal();
}

function cancelAccountDelete() {
  state.accountBusy = false;
  els.accountDeleteMessage.textContent = "";
  if (els.accountDeleteModal.open) els.accountDeleteModal.close();
}

async function deleteCurrentAccount(event) {
  event.preventDefault();
  if (state.accountBusy) return;
  const user = getCurrentUser();
  const confirmation = String(new FormData(els.accountDeleteForm).get("confirmation") || "").trim();
  if (!user || !state.backendEnabled) {
    els.accountDeleteMessage.textContent = "Sign in before deleting your account.";
    return;
  }
  if (confirmation !== "DELETE") {
    els.accountDeleteMessage.textContent = "Type DELETE exactly to continue.";
    return;
  }
  state.accountBusy = true;
  els.accountDeleteMessage.textContent = "Deleting your account and uploads...";
  const { error } = await window.vvSupabase.functions.invoke("delete-account", { body: { confirmation } });
  if (error) {
    state.accountBusy = false;
    els.accountDeleteMessage.textContent = "We could not delete the account yet. Please try again or contact hello@vibe-quest.net.";
    return;
  }
  await window.vvSupabase.auth.signOut({ scope: "local" }).catch(() => {});
  state.remoteUser = null;
  state.remoteSavedIds = [];
  state.remoteSavedActivities = [];
  state.remoteOwnedActivities = [];
  state.moderationReports = [];
  state.accountBusy = false;
  els.accountDeleteModal.close();
  els.profileModal.close();
  toast("Your account has been deleted.");
  render();
}

function getStoredAdventure(id) {
  if (state.backendEnabled) {
    return state.remoteOwnedActivities.find((item) => item.id === id)
      || state.remoteSavedActivities.find((item) => item.id === id)
      || state.remoteActivities.find((item) => item.id === id)
      || null;
  }
  const storedAdventures = store.get("vv_adventures", []);
  return (Array.isArray(storedAdventures) ? storedAdventures : []).find((item) => item.id === id) || null;
}

function hostLinkValue(adventure, labels) {
  const links = getAdventureLinks(adventure);
  return links.find((link) => labels.includes(normalize(link.label)))?.url || "";
}

function hostSelectedVibes() {
  return [...els.hostForm.querySelectorAll('input[name="vibes"]:checked')].map((input) => input.value);
}

function questMarkOptionMarkup(key, selectedKey) {
  const mark = QUEST_MARK_BY_KEY.get(key);
  if (!mark) return "";
  const iconMetrics = questMarkSpriteMetrics(mark, QUEST_MARK_PICKER_SPRITE_HEIGHT, QUEST_MARK_PICKER_MAX_WIDTH, QUEST_MARK_PICKER_CROP_HEIGHT);
  const selected = key === selectedKey;
  return `
    <button
      class="quest-mark-option ${selected ? "is-selected" : ""}"
      type="button"
      data-action="select-quest-mark"
      data-quest-mark="${escapeHtml(mark.key)}"
      aria-label="Use ${escapeHtml(mark.label)} quest gem"
      aria-pressed="${selected}"
      title="${escapeHtml(mark.label)}"
    >
      <span class="quest-mark-sprite" style="--quest-mark-x:${iconMetrics.offsetX.toFixed(2)}px;--quest-mark-y:${iconMetrics.offsetY.toFixed(2)}px;--quest-mark-w:${iconMetrics.width.toFixed(2)}px;--quest-mark-bg-h:${iconMetrics.backgroundHeight.toFixed(2)}px" aria-hidden="true"></span>
    </button>
  `;
}

function renderQuestMarkPicker() {
  if (!els.questMarkInput || !els.questMarkSuggestions || !els.questMarkBank) return;
  const vibes = hostSelectedVibes();
  const type = els.hostForm.elements.type.value || "Pop-ups & Events";
  const suggestedKeys = suggestedQuestMarkKeys(vibes, type);
  const suggestedKey = suggestedKeys[0] || "puzzle";
  const savedKey = String(els.questMarkInput.value || "");
  const manualSelection = els.questMarkInput.dataset.manual === "true" && QUEST_MARK_BY_KEY.has(savedKey);
  const selectedKey = manualSelection ? savedKey : suggestedKey;
  const selectedMark = QUEST_MARK_BY_KEY.get(selectedKey) || QUEST_MARK_BY_KEY.get("puzzle");
  const iconMetrics = questMarkSpriteMetrics(selectedMark, QUEST_MARK_PICKER_SPRITE_HEIGHT, QUEST_MARK_PICKER_MAX_WIDTH, QUEST_MARK_PICKER_CROP_HEIGHT);

  els.questMarkInput.value = selectedMark.key;
  els.questMarkInput.dataset.manual = String(manualSelection);
  els.questMarkSuggestions.innerHTML = suggestedKeys.map((key) => questMarkOptionMarkup(key, selectedMark.key)).join("");
  els.questMarkBank.innerHTML = QUEST_MARKS.map((mark) => questMarkOptionMarkup(mark.key, selectedMark.key)).join("");
  els.questMarkPreviewIcon.style.setProperty("--quest-mark-x", `${iconMetrics.offsetX.toFixed(2)}px`);
  els.questMarkPreviewIcon.style.setProperty("--quest-mark-y", `${iconMetrics.offsetY.toFixed(2)}px`);
  els.questMarkPreviewIcon.style.setProperty("--quest-mark-w", `${iconMetrics.width.toFixed(2)}px`);
  els.questMarkPreviewIcon.style.setProperty("--quest-mark-bg-h", `${iconMetrics.backgroundHeight.toFixed(2)}px`);
  els.questMarkPreviewPin.style.setProperty("--pin-color", MARKER_STYLE[type] || MARKER_STYLE["Pop-ups & Events"]);
  els.questMarkPreviewLabel.textContent = selectedMark.label;
  els.questMarkSuggestedButton.hidden = !manualSelection;
  els.questMarkSuggestedButton.textContent = `Use suggested: ${QUEST_MARK_BY_KEY.get(suggestedKey)?.label || "Puzzle piece"}`;
  els.questMarkBrowserToggle.textContent = els.questMarkBank.hidden ? "Browse all marks" : "Close icon bank";
}

function updateHostFormMode() {
  const editing = Boolean(state.editingAdventureId);
  els.hostModeLabel.textContent = editing ? "Edit mode" : "Share mode";
  els.hostFormTitle.textContent = editing ? "Update your post." : "Post something worth showing up for.";
  els.hostFormCopy.textContent = editing
    ? "Make any changes below. Your listing, map pin, and profile will update together."
    : "Share a pop-up, meet-up, class, running group, special event, or one-off local find with people nearby.";
  els.hostSubmitButton.textContent = editing ? "Save changes" : (state.backendEnabled ? "Post activity" : "Post locally");
  els.cancelEditButton.hidden = !editing;
}

function updateScheduleFields() {
  const mode = els.hostForm.elements.listingMode.value || "one-time";
  els.hostForm.querySelectorAll("[data-schedule-panel]").forEach((panel) => {
    panel.hidden = panel.dataset.schedulePanel !== mode;
  });
  els.hostForm.elements.startDate.required = mode === "one-time";
  els.hostForm.elements.startTime.required = mode === "one-time";
  els.hostForm.elements.recurringDay.required = mode === "recurring";
  els.hostForm.elements.recurringTime.required = mode === "recurring";
}

function updateLocationPrivacyUi() {
  const isPrivate = els.hostForm.elements.locationVisibility?.value === "private";
  const help = document.querySelector("#locationHelp");
  if (!help) return;
  help.textContent = isPrivate
    ? "Your address is private to you and Vibe Quest admins. The public pin shows a general point within the city, which may be far away. Keep the address out of public descriptions, photos, and links."
    : "Use a named venue, park, landmark, or full address. Broader areas will be shown as approximate.";
}

let badgeSelectionVersion = 0;
let pendingStudioPhotoFile = null;
let hostPhotoPreviewUrl = "";
let hostPhotoSelectionVersion = 0;
let hostPhotoPreparation = null;

function showHostPhotoSelection(file) {
  const selectionVersion = ++hostPhotoSelectionVersion;
  hostPhotoPreparation = null;
  if (hostPhotoPreviewUrl) URL.revokeObjectURL(hostPhotoPreviewUrl);
  hostPhotoPreviewUrl = "";
  const container = document.querySelector("#questPhotoSelection");
  const image = document.querySelector("#questPhotoSelectionImage");
  const status = document.querySelector("#questPhotoStatus");
  if (status) status.textContent = "";
  if (!container || !image) return;
  if (!(file instanceof Blob) || !file.size) {
    image.removeAttribute("src");
    container.hidden = true;
    return;
  }

  if (isHeicFile(file)) {
    image.removeAttribute("src");
    container.hidden = true;
    if (status) status.textContent = "Preparing your photo…";
    const promise = optimizeImageFile(file)
      .then((dataUrl) => ({ dataUrl }), (error) => ({ error }))
      .then((result) => {
        if (selectionVersion !== hostPhotoSelectionVersion) return result;
        if (result.error) {
          if (status) status.textContent = photoErrorMessage(result.error);
        } else {
          image.src = result.dataUrl;
          container.hidden = false;
          if (status) status.textContent = "Photo ready.";
        }
        return result;
      });
    hostPhotoPreparation = { file, promise };
    return;
  }

  hostPhotoPreviewUrl = URL.createObjectURL(file);
  image.src = hostPhotoPreviewUrl;
  container.hidden = false;
}

function clearHostPhotoSelection() {
  pendingStudioPhotoFile = null;
  els.hostForm.elements.photoFile.value = "";
  showHostPhotoSelection(null);
}

function renderQuestBadgeSelection() {
  const preview = document.querySelector("#questBadgePreview");
  const remove = document.querySelector("#questBadgeRemove");
  if (!preview || !remove) return;
  const existing = state.editingAdventureId ? getStoredAdventure(state.editingAdventureId) : null;
  const src = state.pendingBadgeDataUrl || (!state.badgeRemoved ? safeImageSrc(existing?.badge) : "");
  preview.innerHTML = src ? `<img src="${escapeHtml(src)}" alt="Selected quest badge" />` : "<span>No badge selected</span>";
  remove.hidden = !src;
}

async function selectQuestBadge(input) {
  const selection = ++badgeSelectionVersion;
  state.badgeBusy = true;
  try {
    if (!(input instanceof Blob) || !input.size || !["image/png", "image/jpeg", "image/webp"].includes(input.type)) {
      throw new Error("Choose a PNG, JPG, or WebP badge.");
    }
    if (input.size > MAX_UPLOAD_BYTES) throw new Error(`Choose a badge under ${MAX_UPLOAD_MEGABYTES} MB.`);
    const objectUrl = URL.createObjectURL(input);
    let image;
    try { image = await loadImage(objectUrl); } finally { URL.revokeObjectURL(objectUrl); }
    const width = image.naturalWidth || image.width;
    const height = image.naturalHeight || image.height;
    if (!width || !height) throw new Error("We could not read that image.");
    const scale = Math.min(1, 512 / Math.max(width, height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("We could not prepare that badge.");
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    const blob = await canvasToBlob(canvas, "image/png");
    if (!blob || blob.type !== "image/png") throw new Error("We could not prepare that badge.");
    const dataUrl = await fileToDataUrl(blob);
    if (selection !== badgeSelectionVersion) return;
    state.pendingBadgeBlob = blob;
    state.pendingBadgeDataUrl = dataUrl;
    state.badgeRemoved = false;
    renderQuestBadgeSelection();
    return true;
  } catch (error) {
    if (selection === badgeSelectionVersion) toast(error.message || "We could not read that badge.");
    return false;
  } finally {
    if (selection === badgeSelectionVersion) state.badgeBusy = false;
  }
}

function resetHostForm() {
  clearHostPhotoSelection();
  badgeSelectionVersion++;
  state.pendingBadgeBlob = null;
  state.pendingBadgeDataUrl = "";
  state.badgeRemoved = false;
  state.badgeBusy = false;
  state.editingAdventureId = null;
  els.hostForm.reset();
  els.questMarkInput.dataset.manual = "false";
  els.questMarkBank.hidden = true;
  els.questMarkBrowserToggle.setAttribute("aria-expanded", "false");
  const todayInput = els.hostForm.elements.startDate;
  todayInput.min = formatInputDate(startOfToday());
  todayInput.value = formatInputDate(startOfToday());
  els.hostForm.elements.startTime.value = "18:00";
  els.hostForm.elements.recurringDay.value = String(startOfToday().getDay());
  els.hostForm.elements.recurringTime.value = "18:00";
  const browserTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const supportedTimeZone = [...els.hostForm.elements.timeZone.options].some((option) => option.value === browserTimeZone)
    ? browserTimeZone
    : "America/Chicago";
  els.hostForm.elements.timeZone.value = supportedTimeZone;
  updateScheduleFields();
  updateLocationPrivacyUi();
  renderQuestMarkPicker();
  renderQuestBadgeSelection();
  delete els.hostForm.dataset.approximateLocationKey;
  setLocationFeedback();
  updateHostFormMode();
}

function startNewPost() {
  resetHostForm();
  state.view = "host";
  render();
  window.scrollTo({ top: 0, behavior: "auto" });
}

function dataUrlToBlob(dataUrl) {
  const match = String(dataUrl || "").match(/^data:([^;]+);base64,(.+)$/);
  if (!match) throw new Error("invalid-image-data");
  const binary = atob(match[2]);
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  return new Blob([bytes], { type: match[1] });
}

async function uploadEditorialPhoto(postId, file) {
  const user = getCurrentUser();
  if (!user?.isAdmin) throw new Error("admin-required");
  const optimized = await optimizeImageFile(file);
  const blob = dataUrlToBlob(optimized);
  const extension = blob.type === "image/jpeg" ? "jpg" : "webp";
  const path = `${user.id}/out-there/${postId}/${createId("field-note")}.${extension}`;
  const { error } = await window.vvSupabase.storage
    .from(EDITORIAL_MEDIA_BUCKET)
    .upload(path, blob, {
      cacheControl: "31536000",
      contentType: blob.type,
      upsert: false
    });
  if (error) throw error;
  return path;
}

async function saveFieldNote(event) {
  event.preventDefault();
  const user = getCurrentUser();
  if (!state.backendEnabled || !user?.isAdmin || state.editorialBusy) return;

  const form = els.fieldNoteForm;
  const existing = activeEditorialPost();
  const title = form.elements.title.value.trim();
  const body = form.elements.body.value.trim();
  const status = form.elements.status.value;
  const keptMedia = (existing?.media || []).filter((media) => !state.removedEditorialMediaIds.includes(media.id));
  const totalPhotos = keptMedia.length + state.pendingEditorialFiles.length;

  if (status === "published" && !body) {
    els.fieldNoteMessage.textContent = "Add the story before publishing. Drafts can be saved without it.";
    form.elements.body.focus();
    return;
  }
  if (status === "published" && totalPhotos < 1) {
    els.fieldNoteMessage.textContent = "Add at least one slideshow photo before publishing.";
    form.elements.photos.focus();
    return;
  }

  const city = form.elements.city.value.trim();
  const address = form.elements.address.value.trim();
  if (status === "published" && (!city || !address)) {
    els.fieldNoteMessage.textContent = "Add a city and an address or named place before publishing.";
    (city ? form.elements.address : form.elements.city).focus();
    return;
  }
  if (address && !city) {
    els.fieldNoteMessage.textContent = "Add the city so Vibe Quest can place that address correctly.";
    form.elements.city.focus();
    return;
  }

  const placeInputs = [...document.querySelectorAll("#fieldNotePlaces .field-note-place")]
    .map((row) => ({
      row,
      name: row.querySelector("[data-place-name]").value.trim(),
      address: row.querySelector("[data-place-address]").value.trim(),
      city: row.querySelector("[data-place-city]").value.trim() || city,
      original: row.originalPlace || {}
    }))
    .filter((place) => place.name || place.address || place.row.querySelector("[data-place-city]").value.trim());
  for (const place of placeInputs) {
    if (!place.name || !place.address || !place.city) {
      els.fieldNoteMessage.textContent = "Add a name, address or named place, and city for each map pin, or remove the empty place.";
      (place.row.querySelector(!place.name ? "[data-place-name]" : !place.address ? "[data-place-address]" : "[data-place-city]")).focus();
      return;
    }
  }
  const resetLocationSubmit = () => {
    els.fieldNoteSubmit.disabled = false;
    els.fieldNoteSubmit.textContent = existing ? "Save changes" : "Create field note";
  };
  els.fieldNoteSubmit.disabled = true;
  els.fieldNoteSubmit.textContent = "Finding locations...";

  let latitude = Number.isFinite(existing?.latitude) ? existing.latitude : null;
  let longitude = Number.isFinite(existing?.longitude) ? existing.longitude : null;
  const addressChanged = normalize(address) !== normalize(existing?.address || "")
    || normalize(city) !== normalize(existing?.city || "");
  if (!address) {
    latitude = null;
    longitude = null;
  } else if (addressChanged || !isValidFieldNotePoint(latitude, longitude)) {
    els.fieldNoteSubmit.disabled = true;
    els.fieldNoteSubmit.textContent = "Finding location...";
    els.fieldNoteMessage.textContent = "Matching the address to the map...";
    const location = await geocodeListingLocation(address, city);
    if (!location.ok || !isValidFieldNotePoint(location.lat, location.lng)) {
      resetLocationSubmit();
      els.fieldNoteMessage.textContent = !location.ok && location.message ? location.message : "We couldn't place that address on the map. Please check it and try again.";
      form.elements.address.focus();
      return;
    }
    latitude = location.lat;
    longitude = location.lng;
  }

  const mapPlaces = [];
  for (let index = 0; index < placeInputs.length; index += 1) {
    const place = placeInputs[index];
    let placeLatitude = place.original.latitude;
    let placeLongitude = place.original.longitude;
    const locationChanged = normalize(place.address) !== normalize(place.original.address || "")
      || normalize(place.city) !== normalize(place.original.city || "");
    if (locationChanged || !isValidFieldNotePoint(placeLatitude, placeLongitude)) {
      els.fieldNoteMessage.textContent = `Finding ${place.name} (${index + 1} of ${placeInputs.length})...`;
      const location = await geocodeListingLocation(place.address, place.city);
      if (!location.ok || !isValidFieldNotePoint(location.lat, location.lng)) {
        resetLocationSubmit();
        els.fieldNoteMessage.textContent = `${place.name}: ${!location.ok && location.message ? location.message : "We couldn't place that address on the map. Please check it and try again."}`;
        place.row.querySelector("[data-place-address]").focus();
        return;
      }
      placeLatitude = location.lat;
      placeLongitude = location.lng;
    }
    mapPlaces.push({ name: place.name, address: place.address, city: place.city, latitude: placeLatitude, longitude: placeLongitude });
  }

  const now = new Date().toISOString();
  const payload = {
    title,
    dek: form.elements.dek.value.trim() || null,
    body: body || null,
    city: city || null,
    address: address || null,
    map_label: form.elements.mapLabel.value.trim() || address || city || null,
    map_note: form.elements.mapNote.value.trim() || null,
    map_places: mapPlaces,
    latitude,
    longitude
  };
  const finalState = {
    status,
    featured: status === "published" && form.elements.featured.checked,
    published_at: status === "published" ? (existing?.published_at || now) : existing?.published_at || null
  };

  state.editorialBusy = true;
  els.fieldNoteSubmit.disabled = true;
  els.fieldNoteSubmit.textContent = "Saving...";
  els.fieldNoteMessage.textContent = "Saving the field note and preparing its photographs...";
  renderEditorialAdmin();
  const uploadedPaths = [];

  try {
    let savedPost;
    if (existing) {
      const { data, error } = await window.vvSupabase
        .from("out_there_posts")
        .update(payload)
        .eq("id", existing.id)
        .select("id, field_note_number")
        .single();
      if (error) throw error;
      savedPost = data;
    } else {
      const { data, error } = await window.vvSupabase
        .from("out_there_posts")
        .insert({ ...payload, author_id: user.id, status: "draft", featured: false, published_at: null })
        .select("id, field_note_number")
        .single();
      if (error) throw error;
      savedPost = data;
      state.editingFieldNoteId = savedPost.id;
    }

    const nextSortOrder = keptMedia.reduce((highest, media) => Math.max(highest, Number(media.sort_order) || 0), -1) + 1;
    for (let index = 0; index < state.pendingEditorialFiles.length; index += 1) {
      const path = await uploadEditorialPhoto(savedPost.id, state.pendingEditorialFiles[index].file);
      uploadedPaths.push(path);
    }

    if (uploadedPaths.length) {
      const { error: mediaError } = await window.vvSupabase.from("out_there_media").insert(
        uploadedPaths.map((path, index) => ({
          post_id: savedPost.id,
          storage_path: path,
          alt_text: `${title} — photograph ${keptMedia.length + index + 1}`,
          sort_order: nextSortOrder + index
        }))
      );
      if (mediaError) throw mediaError;
    }

    const removedMedia = (existing?.media || []).filter((media) => state.removedEditorialMediaIds.includes(media.id));
    if (removedMedia.length) {
      const { error: removeRowsError } = await window.vvSupabase
        .from("out_there_media")
        .delete()
        .in("id", removedMedia.map((media) => media.id));
      if (removeRowsError) throw removeRowsError;
      const storagePaths = removedMedia
        .map((media) => media.storage_path)
        .filter((path) => !isStaticEditorialPhoto(path));
      if (storagePaths.length) {
        await window.vvSupabase.storage
          .from(EDITORIAL_MEDIA_BUCKET)
          .remove(storagePaths);
      }
    }

    const coverPath = keptMedia[0]?.storage_path || uploadedPaths[0] || null;
    if (finalState.featured) {
      const { error: featureError } = await window.vvSupabase
        .from("out_there_posts")
        .update({ featured: false })
        .neq("id", savedPost.id)
        .eq("featured", true);
      if (featureError) throw featureError;
    }

    const { error: finalizeError } = await window.vvSupabase
      .from("out_there_posts")
      .update({ ...finalState, cover_photo_path: coverPath })
      .eq("id", savedPost.id);
    if (finalizeError) throw finalizeError;

    await Promise.all([loadEditorialPosts(), loadPublishedFieldNotes()]);
    toast(existing ? "Field note updated." : "Field note created.");
    await closeFieldNoteEditor({ reopenProfile: true });
  } catch (error) {
    if (uploadedPaths.length) {
      await window.vvSupabase.from("out_there_media").delete().in("storage_path", uploadedPaths);
      await window.vvSupabase.storage.from(EDITORIAL_MEDIA_BUCKET).remove(uploadedPaths);
    }
    if (!existing && state.editingFieldNoteId) {
      await loadEditorialPosts().catch(() => {});
    }
    const message = error?.message === "image-too-large-after-optimization"
      ? "One photo could not be reduced enough. Try a smaller image or export it as JPEG."
      : "The Field Note is still a private draft. Check the details and try saving again.";
    els.fieldNoteMessage.textContent = message;
  } finally {
    state.editorialBusy = false;
    els.fieldNoteSubmit.disabled = false;
    els.fieldNoteSubmit.textContent = activeEditorialPost() ? "Save changes" : "Create field note";
    renderEditorialAdmin();
  }
}

async function deleteFieldNote(postId) {
  const user = getCurrentUser();
  const post = state.editorialPosts.find((item) => item.id === postId);
  if (!state.backendEnabled || !user?.isAdmin || !post || state.editorialBusy) return;
  if (!window.confirm(`Delete “${post.title}”? This removes the story and its uploaded photos permanently.`)) return;

  state.editorialBusy = true;
  renderEditorialAdmin();
  try {
    const mediaPaths = (post.media || [])
      .map((media) => media.storage_path)
      .filter((path) => !isStaticEditorialPhoto(path));
    const { error } = await window.vvSupabase.from("out_there_posts").delete().eq("id", post.id);
    if (error) throw error;
    if (mediaPaths.length) {
      await window.vvSupabase.storage.from(EDITORIAL_MEDIA_BUCKET).remove(mediaPaths);
    }
    await Promise.all([loadEditorialPosts(), loadPublishedFieldNotes()]);
    toast("Field note deleted.");
  } catch {
    toast("That field note could not be deleted yet.");
  } finally {
    state.editorialBusy = false;
    renderEditorialAdmin();
  }
}

function handleEditorialPhotoSelection(event) {
  const files = [...(event.target.files || [])];
  if (!files.length) return;
  const post = activeEditorialPost();
  const existingCount = (post?.media || []).filter((media) => !state.removedEditorialMediaIds.includes(media.id)).length;
  const room = Math.max(0, FIELD_NOTE_MEDIA_LIMIT - existingCount - state.pendingEditorialFiles.length);
  files.slice(0, room).forEach((file) => {
    state.pendingEditorialFiles.push({ file, previewUrl: URL.createObjectURL(file) });
  });
  if (files.length > room) toast(`A Field Note can hold up to ${FIELD_NOTE_MEDIA_LIMIT} photos.`);
  event.target.value = "";
  renderFieldNoteMediaList();
}

async function uploadRemoteActivityPhoto(activityId, dataUrl) {
  if (!dataUrl) return "";
  const blob = dataUrlToBlob(dataUrl);
  const path = `${getCurrentUser().id}/${activityId}/${Date.now()}.${blob.type === "image/jpeg" ? "jpg" : "webp"}`;
  const { error } = await window.vvSupabase.storage
    .from("activity-media")
    .upload(path, blob, { cacheControl: "31536000", contentType: blob.type, upsert: false });
  if (error) throw error;
  return path;
}

async function uploadRemoteQuestBadge(activityId, blob) {
  const path = `${getCurrentUser().id}/${activityId}/badge-${crypto.randomUUID()}.png`;
  const { error } = await window.vvSupabase.storage.from("activity-media")
    .upload(path, blob, { cacheControl: "31536000", contentType: "image/png", upsert: false });
  if (error) throw error;
  return path;
}

// Storage can return success with no deleted objects when RLS hides them.
// Keep their listing and media records unless every requested removal is confirmed.
async function removeActivityPhotos(paths) {
  if (!paths.length) return;
  const { data, error } = await window.vvSupabase.storage.from("activity-media").remove(paths);
  if (error) throw error;
  if (!Array.isArray(data) || data.length !== paths.length) {
    throw new Error("activity-photo-removal-unconfirmed");
  }
}

async function saveRemoteActivity(adventure, existing, photoDataUrl, badgeBlob, removeBadge) {
  const user = getCurrentUser();
  if (!user) throw new Error("auth-required");
  let photoPath = existing?.photoPath || "";
  let badgePath = existing?.badgePath || "";
  let createdDraft = false;
  let badgeCommitAttempted = false;
  const record = {
    id: adventure.id,
    owner_id: user.id,
    title: adventure.title,
    description: adventure.description,
    location_name: adventure.area,
    location_query: adventure.locationQuery,
    city: adventure.city,
    latitude: adventure.lat,
    longitude: adventure.lng,
    location_accuracy: adventure.locationAccuracy,
    location_visibility: adventure.locationVisibility || "public",
    type: adventure.type,
    vibes: adventure.vibes,
    icon_key: adventure.iconKey || null,
    price_label: adventure.price || "Free",
    listing_mode: adventure.listingMode,
    start_date: adventure.startDate || null,
    start_time: adventure.startTime || null,
    recurring_day: Number.isInteger(adventure.recurringDay) ? adventure.recurringDay : null,
    recurring_time: adventure.recurringTime || null,
    time_zone: adventure.timeZone || "America/Chicago",
    last_confirmed_at: existing?.lastConfirmedAt || new Date().toISOString(),
    // An unpublished draft grants the owner permission to upload before it
    // appears publicly. Publish only once all associated content is ready.
    status: existing?.status || "draft",
    cover_photo_path: photoPath || null,
    badge_storage_path: badgePath || null
  };
  try {
    const attachPhoto = async () => {
      if (!photoDataUrl) return;
      photoPath = await uploadRemoteActivityPhoto(adventure.id, photoDataUrl);
      const { error: mediaError } = await window.vvSupabase.from("activity_media").insert({
        activity_id: adventure.id,
        uploaded_by: user.id,
        storage_path: photoPath,
        alt_text: `${adventure.title} at ${adventure.area}`,
        moderation_status: "approved"
      });
      if (mediaError) throw mediaError;
    };
    const attachBadge = async () => {
      if (badgeBlob) badgePath = await uploadRemoteQuestBadge(adventure.id, badgeBlob);
      else if (removeBadge) badgePath = "";
    };
    // For an edit, ensure the new photo is available before changing any
    // listing fields or links. New listings first need an owned draft row.
    if (existing) {
      await attachPhoto();
      await attachBadge();
    }
    const activityResult = existing
      ? await window.vvSupabase.from("activities").update(record).eq("id", existing.id).eq("owner_id", user.id).select("*").single()
      : await window.vvSupabase.from("activities").insert(record).select("*").single();
    if (activityResult.error) throw activityResult.error;
    createdDraft = !existing;
    if (createdDraft) {
      await attachPhoto();
      await attachBadge();
    }

    if (adventure.locationVisibility === "private" && adventure.privateLocation) {
      const { error: privateLocationError } = await window.vvSupabase
        .from("activity_private_locations")
        .upsert({
          activity_id: adventure.id,
          owner_id: user.id,
          location_name: adventure.privateLocation.locationName,
          location_query: adventure.privateLocation.locationQuery,
          latitude: adventure.privateLocation.lat,
          longitude: adventure.privateLocation.lng
        }, { onConflict: "activity_id" });
      if (privateLocationError) throw privateLocationError;
    } else {
      const { error: deletePrivateLocationError } = await window.vvSupabase
        .from("activity_private_locations")
        .delete()
        .eq("activity_id", adventure.id)
        .eq("owner_id", user.id);
      if (deletePrivateLocationError) throw deletePrivateLocationError;
    }

    const { error: deleteLinksError } = await window.vvSupabase
      .from("activity_links")
      .delete()
      .eq("activity_id", adventure.id);
    if (deleteLinksError) throw deleteLinksError;
    if (adventure.links.length) {
      const { error: linkError } = await window.vvSupabase.from("activity_links").insert(
        adventure.links.map((link, index) => ({
          activity_id: adventure.id,
          label: link.label,
          url: link.url,
          sort_order: index
        }))
      );
      if (linkError) throw linkError;
    }
    if (createdDraft || photoDataUrl || badgeBlob || removeBadge) {
      badgeCommitAttempted = Boolean(badgeBlob);
      const { error: publishError } = await window.vvSupabase.from("activities")
        .update({ cover_photo_path: photoPath || null, badge_storage_path: badgePath || null, ...(createdDraft ? { status: "published" } : {}) })
        .eq("id", adventure.id).eq("owner_id", user.id).select("id").single();
      if (publishError) throw publishError;
    }
  } catch (error) {
    // A network failure can hide a successful commit. Never delete an upload
    // that the listing may already reference, or delete a published draft.
    if (badgeCommitAttempted && badgePath) {
      let preserveUpload = true;
      try {
        const { data, error: readError } = await window.vvSupabase.from("activities")
          .select("badge_storage_path").eq("id", adventure.id).eq("owner_id", user.id).maybeSingle();
        if (!readError && data) preserveUpload = data.badge_storage_path === badgePath;
      } catch { /* A failed read leaves the outcome uncertain. */ }
      if (preserveUpload) {
        await Promise.all([loadRemoteActivities(), loadRemoteOwnedActivities()]).catch(() => {});
        throw new Error("activity-save-unconfirmed", { cause: error });
      }
    }
    let cleanupFailed = false;
    if (photoPath && photoPath !== existing?.photoPath) {
      try {
        await removeActivityPhotos([photoPath]);
        const { error: mediaError } = await window.vvSupabase.from("activity_media").delete()
          .eq("activity_id", adventure.id).eq("storage_path", photoPath);
        if (mediaError) throw mediaError;
        photoPath = "";
      } catch (cleanupError) {
        cleanupFailed = true;
        console.warn("Could not clean up an unfinished activity photo.", cleanupError);
      }
    }
    if (badgeBlob && badgePath && badgePath !== existing?.badgePath) {
      try {
        await removeActivityPhotos([badgePath]);
        badgePath = "";
      } catch (cleanupError) {
        cleanupFailed = true;
        console.warn("Could not clean up an unfinished quest badge.", cleanupError);
      }
    }
    // Keep the draft if its file could not be removed: the storage policy
    // requires the listing to exist for the owner to clean up its media.
    if (createdDraft && !cleanupFailed) {
      try {
        const { error: draftError } = await window.vvSupabase.from("activities").delete()
          .eq("id", adventure.id).eq("owner_id", user.id);
        if (draftError) throw draftError;
      } catch (cleanupError) {
        cleanupFailed = true;
        console.warn("Could not clean up an unfinished activity draft.", cleanupError);
      }
    }
    if (cleanupFailed && createdDraft) {
      // Preserve the file path even when media registration failed, so a
      // later attempt to delete the draft can still locate the upload.
      if (photoPath || badgePath) {
        const { error: rememberPhotoError } = await window.vvSupabase.from("activities")
          .update({ cover_photo_path: photoPath || null, badge_storage_path: badgePath || null }).eq("id", adventure.id).eq("owner_id", user.id);
        if (rememberPhotoError) console.warn("Could not record the unfinished photo path.", rememberPhotoError);
      }
      await loadRemoteOwnedActivities().catch(() => {});
      throw new Error("activity-draft-cleanup-failed", { cause: error });
    }
    throw error;
  }
  if (photoDataUrl && existing?.photoPath && existing.photoPath !== photoPath) {
    // Retain the media record if storage deletion fails so it can be retried.
    try {
      await removeActivityPhotos([existing.photoPath]);
      const { error: oldMediaError } = await window.vvSupabase.from("activity_media").delete()
        .eq("activity_id", adventure.id).eq("storage_path", existing.photoPath);
      if (oldMediaError) console.warn("Could not remove the replaced activity media record.", oldMediaError);
    } catch (oldPhotoError) {
      console.warn("Could not remove the replaced activity photo.", oldPhotoError);
    }
  }
  if ((badgeBlob || removeBadge) && existing?.badgePath && existing.badgePath !== badgePath) {
    try { await removeActivityPhotos([existing.badgePath]); }
    catch (error) { console.warn("Could not remove the replaced quest badge.", error); }
  }
  await Promise.all([loadRemoteActivities(), loadRemoteOwnedActivities()]);
}

async function setPostStatus(id, status) {
  const allowed = new Set(["published", "paused", "cancelled", "archived"]);
  const user = getCurrentUser();
  const adventure = getStoredAdventure(id);
  if (!allowed.has(status) || !user || !adventure || adventure.createdBy !== user.id) {
    toast("That post cannot be updated from this account.");
    return;
  }
  if (status === "published" && adventure.listingMode === "one-time" && getListingSchedule(adventure).bucket === "expired") {
    toast("Edit the date before publishing this expired event again.");
    return;
  }
  if (state.backendEnabled) {
    const updates = {
      status,
      ...(status === "published" && ["recurring", "anytime"].includes(adventure.listingMode)
        ? { last_confirmed_at: new Date().toISOString() }
        : {})
    };
    const { error } = await window.vvSupabase
      .from("activities")
      .update(updates)
      .eq("id", id)
      .eq("owner_id", user.id);
    if (error) {
      toast("We could not update that post yet.");
      return;
    }
    await Promise.all([loadRemoteActivities(), loadRemoteOwnedActivities()]);
  } else {
    const stored = store.get("vv_adventures", []);
    const next = (Array.isArray(stored) ? stored : []).map((item) => item.id === id
      ? { ...item, status, updatedAt: new Date().toISOString() }
      : item);
    store.set("vv_adventures", next);
  }
  toast({ published: "Post is live.", paused: "Post paused.", cancelled: "Event marked cancelled.", archived: "Post archived." }[status]);
  render();
  if (els.detailModal.open) openDetail(id);
}

async function confirmPost(id) {
  const user = getCurrentUser();
  const adventure = getStoredAdventure(id);
  if (!user || !adventure || adventure.createdBy !== user.id || !["recurring", "anytime"].includes(adventure.listingMode)) return;
  const confirmedAt = new Date().toISOString();
  if (state.backendEnabled) {
    const { error } = await window.vvSupabase
      .from("activities")
      .update({ last_confirmed_at: confirmedAt })
      .eq("id", id)
      .eq("owner_id", user.id);
    if (error) {
      toast("We could not confirm that listing yet.");
      return;
    }
    await Promise.all([loadRemoteActivities(), loadRemoteOwnedActivities()]);
  } else {
    const stored = store.get("vv_adventures", []);
    store.set("vv_adventures", (Array.isArray(stored) ? stored : []).map((item) => item.id === id
      ? { ...item, lastConfirmedAt: confirmedAt }
      : item));
  }
  toast("Confirmed. This listing stays discoverable for another 90 days.");
  render();
  if (els.detailModal.open) openDetail(id);
}

async function editPost(id) {
  const user = getCurrentUser();
  const adventure = getStoredAdventure(id);
  if (!user || !adventure || adventure.createdBy !== user.id) {
    toast("Only the person who posted this activity can edit it.");
    return;
  }

  let privateLocation = null;
  if (state.backendEnabled && adventure.locationVisibility === "private") {
    const { data, error } = await window.vvSupabase
      .from("activity_private_locations")
      .select("location_name, location_query, latitude, longitude")
      .eq("activity_id", adventure.id)
      .maybeSingle();
    if (error || !data) {
      toast("The protected address could not be loaded. Please try again before editing.");
      return;
    }
    privateLocation = data;
  }

  clearHostPhotoSelection();
  state.editingAdventureId = id;
  badgeSelectionVersion++;
  state.pendingBadgeBlob = null;
  state.pendingBadgeDataUrl = "";
  state.badgeRemoved = false;
  state.badgeBusy = false;
  const form = els.hostForm.elements;
  form.title.value = adventure.title || "";
  const legacyCombinedLocation = isPlaceholderArea(adventure.area) && !adventure.locationQuery;
  form.location.value = privateLocation?.location_name
    || adventure.locationQuery
    || (legacyCombinedLocation ? adventure.city : adventure.area)
    || "";
  form.city.value = legacyCombinedLocation ? (user.city || adventure.city || "") : (adventure.city || "");
  form.locationVisibility.value = adventure.locationVisibility || "public";
  form.type.value = getListingType(adventure);
  const schedule = getListingSchedule(adventure);
  form.listingMode.value = schedule.listingMode;
  form.startDate.value = adventure.startDate || (schedule.listingMode === "one-time" && schedule.occurrence ? formatInputDate(schedule.occurrence) : "");
  form.startTime.value = adventure.startTime || schedule.time || "";
  form.recurringDay.value = String(adventure.recurringDay ?? schedule.weekday ?? startOfToday().getDay());
  form.recurringTime.value = adventure.recurringTime || schedule.time || "";
  form.timeZone.value = adventure.timeZone || "America/Chicago";
  form.description.value = adventure.description || "";
  form.price.value = adventure.price || "";
  form.websiteUrl.value = hostLinkValue(adventure, ["website or social", "website", "instagram", "facebook"]);
  form.signupUrl.value = hostLinkValue(adventure, ["sign up", "signup", "register", "reserve", "tickets", "book ride"]);
  const selectedVibes = new Set(getListingVibes(adventure));
  els.hostForm.querySelectorAll('input[name="vibes"]').forEach((input) => {
    input.checked = selectedVibes.has(input.value);
  });
  const storedQuestMark = String(adventure.iconKey || "");
  form.iconKey.value = QUEST_MARK_BY_KEY.has(storedQuestMark) ? storedQuestMark : "";
  form.iconKey.dataset.manual = String(QUEST_MARK_BY_KEY.has(storedQuestMark));
  updateScheduleFields();
  updateLocationPrivacyUi();
  renderQuestMarkPicker();
  renderQuestBadgeSelection();

  updateHostFormMode();
  els.detailModal.close();
  els.profileModal.close();
  state.view = "host";
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
  toast("Editing your post.");
}

function requestDeletePost(id) {
  const user = getCurrentUser();
  const adventure = getStoredAdventure(id);
  if (!user || !adventure || adventure.createdBy !== user.id) {
    toast("Only the person who posted this activity can delete it.");
    return;
  }
  state.pendingDeleteId = id;
  els.deletePostTitle.textContent = adventure.title;
  els.deleteModal.showModal();
}

function cancelDeletePost() {
  state.pendingDeleteId = null;
  els.deleteModal.close();
}

async function removeRemoteActivity(adventure) {
  const user = getCurrentUser();
  if (!user) throw new Error("auth-required");
  const mediaPaths = new Set([adventure.photoPath, adventure.badgePath].filter(Boolean));
  // A replaced or failed badge upload may have survived an earlier storage
  // outage without a database pointer. Find all badges for this listing while
  // its ownership policy still permits listing and deleting its objects.
  const prefix = `${user.id}/${adventure.id}`;
  const pageSize = 100;
  for (let offset = 0; ; offset += pageSize) {
    const { data: files, error: listError } = await window.vvSupabase.storage
      .from("activity-media").list(prefix, { limit: pageSize, offset, sortBy: { column: "name", order: "asc" } });
    if (listError || !Array.isArray(files)) throw listError || new Error("activity-badge-list-unavailable");
    files.forEach((file) => {
      if (/^badge-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.png$/.test(file.name || "")) {
        mediaPaths.add(`${prefix}/${file.name}`);
      }
    });
    if (files.length < pageSize) break;
  }
  const { data: mediaRows, error: mediaLookupError } = await window.vvSupabase
    .from("activity_media")
    .select("storage_path")
    .eq("activity_id", adventure.id);
  if (mediaLookupError) throw mediaLookupError;
  (mediaRows || []).forEach((media) => {
    if (media.storage_path) mediaPaths.add(media.storage_path);
  });
  // Storage permissions are tied to the activity, so remove files while its
  // row still exists. Keep the post if storage fails so deletion is retryable.
  if (mediaPaths.size) {
    await removeActivityPhotos([...mediaPaths]);
  }
  const { error } = await window.vvSupabase
    .from("activities")
    .delete()
    .eq("id", adventure.id)
    .eq("owner_id", user.id);
  if (error) throw error;
  await Promise.all([loadRemoteActivities(), loadRemoteOwnedActivities(), loadRemoteSavedIds()]);
}

async function confirmDeletePost() {
  const id = state.pendingDeleteId;
  const user = getCurrentUser();
  const adventure = getStoredAdventure(id);
  if (!id || !user || !adventure || adventure.createdBy !== user.id) {
    cancelDeletePost();
    toast("That post is no longer available.");
    return;
  }
  if (state.backendEnabled) {
    try {
      await removeRemoteActivity(adventure);
    } catch {
      cancelDeletePost();
      toast("We could not delete that post yet.");
      return;
    }
    if (state.editingAdventureId === id) resetHostForm();
    state.pendingDeleteId = null;
    els.deleteModal.close();
    els.detailModal.close();
    toast("Post deleted.");
    render();
    return;
  }
  const storedAdventures = store.get("vv_adventures", []);
  const remaining = (Array.isArray(storedAdventures) ? storedAdventures : []).filter((item) => item.id !== id);
  if (!store.set("vv_adventures", remaining)) {
    cancelDeletePost();
    toast("This browser could not delete the post yet.");
    return;
  }

  const storedSaves = store.get("vv_saves", {});
  const saves = storedSaves && typeof storedSaves === "object" && !Array.isArray(storedSaves) ? storedSaves : {};
  Object.keys(saves).forEach((userId) => {
    saves[userId] = (Array.isArray(saves[userId]) ? saves[userId] : []).filter((savedId) => savedId !== id);
  });
  store.set("vv_saves", saves);

  if (state.editingAdventureId === id) resetHostForm();
  state.pendingDeleteId = null;
  els.deleteModal.close();
  els.detailModal.close();
  toast("Post deleted.");
  render();
}

async function publishAdventure(event) {
  event.preventDefault();
  if (!requireUser("Create a profile before sharing an activity.")) return;
  if (state.badgeBusy) {
    toast("Your badge is still being prepared. Try posting again in a moment.");
    return;
  }
  const user = getCurrentUser();
  const data = new FormData(els.hostForm);
  const selectedPhoto = pendingStudioPhotoFile || els.hostForm.elements.photoFile.files?.[0];
  const selectedPhotoPreparation = hostPhotoPreparation;
  const photoSelectionVersionAtSubmit = hostPhotoSelectionVersion;
  const submittedLinkInputs = hostLinkInputs(null, els.hostForm);
  const type = String(data.get("type") || data.get("category") || "Pop-ups & Events");
  const listingMode = LISTING_MODES.includes(String(data.get("listingMode")))
    ? String(data.get("listingMode"))
    : "one-time";
  const locationVisibility = data.get("locationVisibility") === "private" ? "private" : "public";
  const timeZone = String(data.get("timeZone") || "America/Chicago");
  const vibes = [...new Set(data.getAll("vibes").map(String))].slice(0, 3);
  const submittedIconKey = String(data.get("iconKey") || "");
  const iconKey = QUEST_MARK_BY_KEY.has(submittedIconKey)
    ? submittedIconKey
    : defaultQuestMarkKey(vibes, type);
  const title = String(data.get("title") || "").trim();
  const location = String(data.get("location") || "").trim();
  const city = String(data.get("city") || "").trim();
  const description = String(data.get("description") || "").trim();
  const price = String(data.get("price") || "").trim();
  const invalidLink = submittedLinkInputs.find((item) => String(item.value || "").trim() && !safeExternalUrl(item.value));
  if (title.length < 3 || title.length > 120) {
    toast("Give the activity a title between 3 and 120 characters.");
    return;
  }
  if (description.length < 10 || description.length > 900) {
    toast("Add a short description between 10 and 900 characters.");
    return;
  }
  if (invalidLink) {
    toast(`${invalidLink.label} needs a valid web address, such as https://example.com.`);
    return;
  }

  els.hostSubmitButton.disabled = true;
  try {
    setLocationFeedback("Checking this location against the map...", "checking");
    const geocode = await geocodeListingLocation(location, city, { sensitive: locationVisibility === "private" });
    if (!geocode.ok) {
      updateHostFormMode();
      setLocationFeedback(geocode.message, "error");
      toast("Please check the activity location.");
      return;
    }
    setLocationFeedback(geocode.message, geocode.accuracy === "approximate" ? "approximate" : "success");
    const approximateLocationKey = normalize(`${location}|${city}|${geocode.lat}|${geocode.lng}`);
    if (geocode.requiresConfirmation && els.hostForm.dataset.approximateLocationKey !== approximateLocationKey) {
      els.hostForm.dataset.approximateLocationKey = approximateLocationKey;
      setLocationFeedback(`${geocode.message} Check the match, then click again to use this approximate pin.`, "approximate");
      els.hostSubmitButton.textContent = state.editingAdventureId ? "Save with approximate pin" : "Post with approximate pin";
      return;
    }
    delete els.hostForm.dataset.approximateLocationKey;
    const exactCenter = [geocode.lat, geocode.lng];
    const existing = state.editingAdventureId ? getStoredAdventure(state.editingAdventureId) : null;
    const activityId = existing?.id || createId("hosted");
    const center = locationVisibility === "private"
      ? approximatePrivateCoordinates(geocode.lat, geocode.lng, activityId)
      : exactCenter;
    let uploadedPhoto = "";
    if (selectedPhoto instanceof File && selectedPhoto.size) {
      if (selectedPhotoPreparation?.file === selectedPhoto) {
        const prepared = await selectedPhotoPreparation.promise;
        if (prepared.error) throw prepared.error;
        uploadedPhoto = prepared.dataUrl;
      } else {
        uploadedPhoto = await optimizeImageFile(selectedPhoto);
      }
    }
    if (photoSelectionVersionAtSubmit !== hostPhotoSelectionVersion) {
      const message = "Your photo changed while we were preparing the post. Please review it and post again.";
      setLocationFeedback(message, "error");
      toast(message);
      return;
    }
    const links = normalizeHostLinks(submittedLinkInputs);
    if (state.editingAdventureId && (!existing || existing.createdBy !== user.id)) {
      resetHostForm();
      toast("That post is no longer available to edit.");
      return;
    }
    const adventure = {
      ...(existing || {}),
      id: activityId,
      title,
      city,
      area: locationVisibility === "private" ? `${city} area` : location,
      locationQuery: locationVisibility === "private" ? city : location,
      locationAccuracy: locationVisibility === "private" ? "approximate" : geocode.accuracy,
      locationVisibility,
      geocodeLabel: locationVisibility === "private" ? `${city} area` : geocode.label,
      category: type,
      type,
      listingMode,
      timeZone,
      lastConfirmedAt: existing?.lastConfirmedAt || new Date().toISOString(),
      startDate: listingMode === "one-time" ? String(data.get("startDate") || "") : "",
      startTime: listingMode === "one-time" ? String(data.get("startTime") || "") : "",
      recurringDay: listingMode === "recurring" ? Number(data.get("recurringDay")) : undefined,
      recurringTime: listingMode === "recurring" ? String(data.get("recurringTime") || "") : "",
      vibes,
      iconKey,
      goodFor: undefined,
      price,
      seats: 12,
      distance: 1.5,
      lat: center[0],
      lng: center[1],
      privateLocation: locationVisibility === "private" ? {
        locationName: location,
        locationQuery: `${location}, ${city}`,
        lat: null,
        lng: null
      } : null,
      photo: uploadedPhoto || existing?.photo || "",
      badge: state.pendingBadgeDataUrl || (state.badgeRemoved ? "" : existing?.badge || ""),
      links,
      linkUrl: links[0]?.url || "",
      host: user.name,
      description,
      x: existing?.x || 28 + Math.round(Math.random() * 44),
      y: existing?.y || 24 + Math.round(Math.random() * 48),
      createdBy: user.id,
      createdAt: existing?.createdAt || new Date().toISOString(),
      updatedAt: existing ? new Date().toISOString() : undefined
    };
    if (state.backendEnabled) {
      try {
        await saveRemoteActivity(adventure, existing, uploadedPhoto, state.pendingBadgeBlob, state.badgeRemoved);
      } catch (error) {
        if (existing) {
          await Promise.all([loadRemoteActivities(), loadRemoteOwnedActivities()]).catch(() => {});
        }
        const message = error?.message === "activity-save-unconfirmed"
          ? "We could not confirm whether your post was saved. Check My Posts before trying again."
          : error?.message === "activity-draft-cleanup-failed"
          ? "Your post was not published. An unfinished draft remains under My Posts; please delete it before trying again."
          : existing
            ? "We could not finish saving. Some changes may have been saved; check your post before trying again."
            : "We could not save this activity to the shared map yet. Please try again.";
        setLocationFeedback(message, "error");
        toast(message);
        return;
      }
      const wasEditing = Boolean(existing);
      resetHostForm();
      state.view = "discover";
      state.location = city;
      prepareMapFocus(center);
      state.activeTypes = [type];
      state.activeVibes = [];
      const publishedBucket = getListingSchedule(adventure).bucket;
      state.activeTiming = publishedBucket === "anytime" ? "all" : publishedBucket === "expired" ? "coming-up" : publishedBucket;
      els.locationInput.value = city;
      toast(wasEditing ? "Your post has been updated." : "Your activity is live.");
      render();
      return;
    }
    const storedAdventures = store.get("vv_adventures", []);
    const adventures = Array.isArray(storedAdventures) ? storedAdventures : [];
    const saved = store.set(
      "vv_adventures",
      existing
        ? adventures.map((item) => item.id === existing.id ? adventure : item)
        : [adventure, ...adventures]
    );
    if (!saved) {
      setLocationFeedback("This browser is out of local space. Try a smaller photo or clear old prototype data.", "error");
      toast("Your activity could not be saved in this browser.");
      return;
    }
    const wasEditing = Boolean(existing);
    resetHostForm();
    state.view = "discover";
    state.location = city;
    prepareMapFocus(center);
    state.activeTypes = [type];
    state.activeVibes = [];
    const publishedBucket = getListingSchedule(adventure).bucket;
    state.activeTiming = publishedBucket === "anytime" ? "all" : publishedBucket === "expired" ? "coming-up" : publishedBucket;
    els.locationInput.value = city;
    toast(wasEditing ? "Your post has been updated." : "Your activity is live.");
    render();
  } catch (error) {
    const message = photoErrorMessage(error);
    setLocationFeedback(message, "error");
    toast(message);
  } finally {
    els.hostSubmitButton.disabled = false;
  }
}

function setView(view, workshopPath = "/workshop") {
  setMobileNavOpen(false);
  state.view = view;
  if (view === "share") {
    state.workshopPath = workshopPath;
    renderViews();
    document.getElementById("workshopTitle").focus({ preventScroll: true });
  } else {
    render();
  }
  window.scrollTo({ top: 0, behavior: "auto" });
}

function setMobileNavOpen(open) {
  workshopNavigation.close();
  if (!els.mobileNavToggle || !els.mobileNavPanel) return;
  const nextOpen = Boolean(open);
  els.mobileNavPanel.hidden = !nextOpen;
  els.mobileNavToggle.setAttribute("aria-expanded", String(nextOpen));
  els.mobileNavToggle.setAttribute("aria-label", nextOpen ? "Close navigation" : "Open navigation");
  els.mobileNavToggle.title = nextOpen ? "Close navigation" : "Open navigation";
  els.topbar?.classList.toggle("is-mobile-nav-open", nextOpen);
}

document.addEventListener("click", async (event) => {
  const target = event.target.closest("[data-action], [data-view], [data-workshop-mode], [data-timing-filter], [data-type-filter], [data-vibe-filter], [data-auth-mode]");
  if (!target) return;

  if (target.hasAttribute("data-workshop-toggle")) return;
  if (target.matches("a[data-workshop-mode], a[data-view='share']")) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setView("share", target.pathname);
    return;
  }

  if (target.dataset.view) {
    setMobileNavOpen(false);
    if (target.dataset.view === "host") {
      startNewPost();
    } else {
      setView(target.dataset.view);
    }
    return;
  }

  if ("typeFilter" in target.dataset) {
    state.activeTypes = target.dataset.typeFilter === "All"
      ? []
      : toggleFilterValue(state.activeTypes, target.dataset.typeFilter);
    render();
    return;
  }

  if ("timingFilter" in target.dataset) {
    state.activeTiming = target.dataset.timingFilter;
    render();
    return;
  }

  if ("vibeFilter" in target.dataset) {
    state.activeVibes = target.dataset.vibeFilter === "All"
      ? []
      : toggleFilterValue(state.activeVibes, target.dataset.vibeFilter);
    render();
    return;
  }

  if (target.dataset.authMode) {
    state.authMode = target.dataset.authMode;
    updateAuthMode();
    return;
  }

  const action = target.dataset.action;
  if (action === "toggle-filter") {
    target.setAttribute("aria-expanded", String(target.getAttribute("aria-expanded") !== "true"));
    return;
  }
  if (action === "copy-workshop-link") {
    const url = workshopNavigation.shareUrl();
    if (await copyShareUrl(url)) toast("Workshop tool link copied.");
    else window.prompt("Copy this tool link", url);
    return;
  }
  if (action === "open-badge-studio" || action === "open-photo-studio") {
    if (!window.vvIconStudio?.open) {
      toast("The Workshop is still loading. Try again in a moment.");
      return;
    }
    setView("share", "/workshop/gemcrafters");
    window.vvIconStudio.open(action === "open-photo-studio" ? "photo" : "badge");
    return;
  }
  if (action === "remove-quest-badge") {
    badgeSelectionVersion++;
    state.pendingBadgeBlob = null;
    state.pendingBadgeDataUrl = "";
    state.badgeRemoved = true;
    state.badgeBusy = false;
    const input = document.querySelector("#questBadgeFile");
    if (input) input.value = "";
    renderQuestBadgeSelection();
    return;
  }
  if (action === "select-quest-mark") {
    const key = target.dataset.questMark;
    if (QUEST_MARK_BY_KEY.has(key)) {
      els.questMarkInput.value = key;
      els.questMarkInput.dataset.manual = "true";
      renderQuestMarkPicker();
    }
    return;
  }
  if (action === "use-suggested-mark") {
    els.questMarkInput.dataset.manual = "false";
    renderQuestMarkPicker();
    return;
  }
  if (action === "toggle-quest-mark-bank") {
    const nextOpen = els.questMarkBank.hidden;
    els.questMarkBank.hidden = !nextOpen;
    els.questMarkBrowserToggle.setAttribute("aria-expanded", String(nextOpen));
    renderQuestMarkPicker();
    return;
  }
  if (action === "toggle-mobile-nav") {
    setMobileNavOpen(els.mobileNavPanel?.hidden);
    return;
  }
  if (action === "home") setView("discover");
  if (action === "focus-search") els.locationInput.focus();
  if (action === "roll-the-dice") {
    rollTheDice();
    return;
  }
  if (action === "use-location") {
    state.locationIntentVersion += 1;
    await useBrowserLocation({ force: true });
  }
  if (action === "apply-filters") await applyFilters();
  if (action === "explore-out-there-city") {
    const city = target.dataset.city || "";
    const latitude = Number(target.dataset.lat);
    const longitude = Number(target.dataset.lng);
    if (!city && (!Number.isFinite(latitude) || !Number.isFinite(longitude))) {
      toast("This Field Note does not have a map location yet.");
      return;
    }
    state.location = city;
    state.locationSource = "manual";
    state.locationStatus = "ready";
    prepareMapFocus(
      Number.isFinite(latitude) && Number.isFinite(longitude)
        ? [latitude, longitude]
        : knownCenterForLocation(city) || state.mapCenter
    );
    state.activeTypes = [];
    state.activeVibes = [];
    state.activeTiming = "all";
    els.locationInput.value = state.location;
    store.set(LOCATION_STORAGE_KEY, {
      label: state.location,
      lat: state.mapCenter[0],
      lng: state.mapCenter[1]
    });
    setView("discover");
  }
  if (action === "use-profile") {
    const user = getCurrentUser();
    if (!user) {
      showAuth("signup");
    } else {
      state.location = user.city;
      state.locationSource = "profile";
      state.locationStatus = "ready";
      prepareMapFocus(knownCenterForLocation(user.city) || state.mapCenter);
      els.locationInput.value = user.city;
      render();
    }
  }
  if (action === "open-profile") {
    setMobileNavOpen(false);
    await openProfile();
  }
  if (action === "open-editorial-desk") {
    await openProfile();
    els.editorialAdminPanel?.scrollIntoView({ block: "start", behavior: "smooth" });
  }
  if (action === "open-signup") showAuth("signup");
  if (action === "request-password-reset") await requestPasswordResetFromAuth();
  if (action === "close-password-reset") els.passwordResetModal.close();
  if (action === "send-account-reset") {
    const user = getCurrentUser();
    if (user && await sendPasswordReset(user.email, els.profileEmailStatus)) {
      toast("Password reset email sent.");
    }
  }
  if (action === "request-account-delete") requestAccountDelete();
  if (action === "cancel-account-delete") cancelAccountDelete();
  if (action === "close-auth") {
    state.pendingReportId = null;
    els.authModal.close();
  }
  if (action === "close-profile") els.profileModal.close();
  if (action === "new-field-note") openFieldNoteEditor();
  if (action === "edit-field-note") openFieldNoteEditor(target.dataset.id);
  if (action === "delete-field-note") await deleteFieldNote(target.dataset.id);
  if (action === "close-field-note") await closeFieldNoteEditor({ reopenProfile: true });
  if (action === "remove-field-note-media") removeFieldNoteMediaSelection(target);
  if (action === "toggle-save") await toggleSave(target.dataset.id);
  if (action === "open-detail") {
    if (target instanceof HTMLAnchorElement) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
    }
    openDetail(target.dataset.id);
  }
  if (action === "close-detail") els.detailModal.close();
  if (action === "show-on-map") showAdventureOnMap(target.dataset.id);
  if (action === "share-activity") await shareActivity(target.dataset.id);
  if (action === "copy-activity-link") await copyActivityLink(target.dataset.id);
  if (action === "open-report") await openReport(target.dataset.id);
  if (action === "close-report") closeReport();
  if (action === "toggle-map-interaction") updateMapInteractionMode(!mobileMapInteractionEnabled);
  if (action === "out-there-prev") updateOutThereSlideshow(state.outThereSlideIndex - 1);
  if (action === "out-there-next") updateOutThereSlideshow(state.outThereSlideIndex + 1);
  if (action === "out-there-slide") updateOutThereSlideshow(target.dataset.slideIndex);
  if (action === "open-field-note") {
    const post = state.publishedFieldNotes.find((item) => item.id === target.dataset.id);
    if (!post) return;
    state.activeFieldNoteId = post.id;
    renderOutThereFeature();
    renderOutThereFieldNoteLibrary();
    document.querySelector(".out-there-feature")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  if (action === "edit-post") await editPost(target.dataset.id);
  if (action === "set-post-status") await setPostStatus(target.dataset.id, target.dataset.status);
  if (action === "confirm-post") await confirmPost(target.dataset.id);
  if (action === "moderate-report") await moderateReport(target.dataset.reportId, target.dataset.reportAction);
  if (action === "delete-post") requestDeletePost(target.dataset.id);
  if (action === "cancel-delete") cancelDeletePost();
  if (action === "confirm-delete") await confirmDeletePost();
  if (action === "cancel-edit") {
    resetHostForm();
    state.view = "discover";
    render();
  }
  if (action === "sign-out") await signOut();
});

document.addEventListener("click", (event) => {
  if (els.mobileNavPanel?.hidden) return;
  if (event.target.closest?.(".mobile-nav-panel, .mobile-nav-toggle")) return;
  setMobileNavOpen(false);
});

els.showExamples.addEventListener("change", () => {
  setShowExamples(els.showExamples.checked);
  renderAdventures();
});

els.locationInput.addEventListener("input", (event) => {
  state.locationIntentVersion += 1;
  state.location = event.target.value;
  state.locationSource = state.location ? "manual" : "";
  state.locationStatus = state.location ? "idle" : "idle";
  clearTimeout(window.vvLocationFilterTimer);
});

els.locationInput.addEventListener("keydown", async (event) => {
  if (event.key !== "Enter") return;
  event.preventDefault();
  await applyFilters();
});

document.addEventListener("keydown", (event) => {
  if (!event.defaultPrevented && event.key === "Escape" && !els.mobileNavPanel?.hidden) {
    setMobileNavOpen(false);
    els.mobileNavToggle?.focus();
    return;
  }
});

document.addEventListener("error", (event) => {
  if (!(event.target instanceof HTMLImageElement)) return;
  event.target.classList.add("is-broken");
}, true);

window.addEventListener("offline", () => {
  toast("You are offline. The map may pause until your connection returns.");
});

window.addEventListener("online", () => {
  toast("Back online. Refreshing nearby listings...");
  if (state.backendEnabled) {
    const bounds = visibleMapBounds();
    loadRemoteActivities({ bounds: bounds ? expandMapBounds(bounds) : null })
      .then(() => render())
      .catch(() => toast("Connected, but listings still need a moment."));
  }
});

els.authForm.addEventListener("submit", handleAuthSubmit);
els.passwordResetForm.addEventListener("submit", handlePasswordReset);
els.accountDeleteForm.addEventListener("submit", deleteCurrentAccount);
els.reportForm.addEventListener("submit", submitReport);
els.profileForm.addEventListener("submit", saveProfile);
els.fieldNoteForm.addEventListener("submit", saveFieldNote);
document.querySelector("#fieldNoteAddPlace")?.addEventListener("click", () => {
  if (document.querySelector("#fieldNotePlaces")?.children.length >= 20) {
    els.fieldNoteMessage.textContent = "You can add up to 20 more places.";
    return;
  }
  addFieldNotePlace();
  document.querySelector("#fieldNotePlaces .field-note-place:last-child [data-place-name]")?.focus();
});
document.querySelector("#fieldNotePlaces")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove-place]");
  if (button) button.closest(".field-note-place")?.remove();
});
els.fieldNoteForm.elements.photos.addEventListener("change", handleEditorialPhotoSelection);
els.fieldNoteModal.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeFieldNoteEditor({ reopenProfile: true });
});
els.hostForm.addEventListener("submit", publishAdventure);
document.querySelector("#questBadgeFile")?.addEventListener("change", async (event) => {
  const input = event.currentTarget;
  const file = input.files?.[0];
  if (file) await selectQuestBadge(file);
  input.value = "";
});
window.addEventListener("vibe-icon-selected", async (event) => {
  if (event.detail?.destination === "photo") {
    const blob = event.detail?.blob;
    if (!(blob instanceof Blob) || !blob.size || blob.type !== "image/png" || blob.size > MAX_UPLOAD_BYTES) {
      toast("We could not prepare that photo. Please try again.");
      return;
    }
    pendingStudioPhotoFile = new File([blob], "vibe-quest-photo.png", { type: "image/png" });
    els.hostForm.elements.photoFile.value = "";
    showHostPhotoSelection(pendingStudioPhotoFile);
    setView("host");
    document.querySelector("#questPhotoSelection")?.scrollIntoView({ behavior: "smooth", block: "center" });
    toast("Main photo added to your quest. Finish the post when you're ready.");
    return;
  }
  if (await selectQuestBadge(event.detail?.blob)) {
    setView("host");
    document.querySelector("#questBadgePreview")?.scrollIntoView({ behavior: "smooth", block: "center" });
    toast("Badge added to your quest. Finish the post when you're ready.");
  }
});
document.querySelector("#questPhotoClear")?.addEventListener("click", clearHostPhotoSelection);
els.hostForm.addEventListener("change", (event) => {
  const input = event.target;
  if (input instanceof HTMLInputElement && input.name === "photoFile") {
    pendingStudioPhotoFile = null;
    showHostPhotoSelection(input.files?.[0] || null);
    return;
  }
  if (input instanceof HTMLInputElement && input.name === "listingMode") {
    updateScheduleFields();
    return;
  }
  if (input instanceof HTMLInputElement && input.name === "locationVisibility") {
    updateLocationPrivacyUi();
    return;
  }
  if (input instanceof HTMLSelectElement && input.name === "type") {
    renderQuestMarkPicker();
    return;
  }
  if (!(input instanceof HTMLInputElement) || input.name !== "vibes") return;
  const selected = els.hostForm.querySelectorAll('input[name="vibes"]:checked');
  if (input.checked && selected.length > 3) {
    input.checked = false;
    toast("Choose up to three vibes.");
  }
  renderQuestMarkPicker();
});
els.hostForm.querySelectorAll('input[name="location"], input[name="city"]').forEach((input) => {
  input.addEventListener("input", () => {
    delete els.hostForm.dataset.approximateLocationKey;
    setLocationFeedback();
    updateHostFormMode();
  });
});

let headerScrollFrame = 0;
let headerCompactTrigger = 80;
function updateHeaderScrollState() {
  headerScrollFrame = 0;
  if (!els.topbar) return;
  const isCompact = els.topbar.classList.contains("is-scrolled");
  if (!isCompact) {
    headerCompactTrigger = Math.max(80, Math.round(els.topbar.offsetHeight - 48));
  }
  const shouldCompact = isCompact
    ? window.scrollY > 8
    : window.scrollY > headerCompactTrigger;
  if (shouldCompact !== isCompact) {
    els.topbar.classList.toggle("is-scrolled", shouldCompact);
  }
}
window.addEventListener("scroll", () => {
  if (headerScrollFrame) return;
  headerScrollFrame = window.requestAnimationFrame(updateHeaderScrollState);
}, { passive: true });
window.addEventListener("resize", updateHeaderScrollState, { passive: true });
updateHeaderScrollState();
const handleCompactMapChange = () => updateMapInteractionMode(false);
if (compactMapQuery.addEventListener) compactMapQuery.addEventListener("change", handleCompactMapChange);
else compactMapQuery.addListener?.(handleCompactMapChange);
const mobileHeaderQuery = window.matchMedia("(max-width: 900px)");
const handleMobileHeaderChange = () => setMobileNavOpen(false);
if (mobileHeaderQuery.addEventListener) mobileHeaderQuery.addEventListener("change", handleMobileHeaderChange);
else mobileHeaderQuery.addListener?.(handleMobileHeaderChange);
els.realMap?.addEventListener("wheel", handleMapPinchZoom, { passive: false });
captureOutThereFallback();
resetHostForm();
// Update these chips in place on subsequent renders so keyboard focus stays put.
els.typeFilters.innerHTML = typeFilterMarkup();
els.vibeFilters.innerHTML = vibeFilterMarkup();
render();

if (state.backendEnabled) {
  state.session = null;
  bootstrapSupabase().then(async () => {
    updateHostFormMode();
    const openedSharedActivity = await openSharedActivityFromUrl({ notifyMissing: true });
    if (!openedSharedActivity && !getCurrentUser()) await initializeLocation();
  });
} else {
  openSharedActivityFromUrl({ notifyMissing: true }).then((openedSharedActivity) => {
    if (!openedSharedActivity) initializeLocation().catch(() => {});
  });
  repairHostedCoordinates().catch(() => {});
}
