// KaarigarKavach — domain dataset.
//
// Sources:
//  - District / ODOP product / GI tag status: official UP ODOP portal
//    (odop.up.gov.in) cross-checked with the public kidharmilega.in
//    state index, 2026 edition.
//  - Regional buckets follow the Hack Uttar Pradesh 2026 site framing.
//  - Artisan counts are representative estimates for demo purposes and
//    are clearly labelled as such in the UI. They are not census figures.
//
// All Devanagari spellings follow the source indices.

import type {
  Artisan,
  CraftCategory,
  District,
  Product,
  Region,
  RegionId,
} from "./types";

export const REGIONS: Region[] = [
  {
    id: "awadh",
    name: "Awadh HQ",
    label: "Capital Hub",
    hub: "Lucknow Region",
    blurb:
      "The seat of Awadhi court craft, chikankari and zardozi, stretching from the Gomti riverfront into the agricultural belt.",
  },
  {
    id: "ncr-west",
    name: "NCR West",
    label: "Tech Corridor",
    hub: "Noida & Ghaziabad",
    blurb:
      "The western manufacturing rim bordering Delhi: brass, locks, sports goods, ceramics and engineering output.",
  },
  {
    id: "purvanchal",
    name: "Purvanchal",
    label: "Heritage & Art",
    hub: "Varanasi & Gorakhpur",
    blurb:
      "The Ganges heartland of silk, stone, terracotta and carpet weaving, carrying unbroken craft lineages.",
  },
  {
    id: "doab-central",
    name: "Doab Central",
    label: "Industrial Hub",
    hub: "Kanpur Industrial",
    blurb:
      "The Doab manufacturing belt: leather, perfumery, textiles and metalwork between the Ganga and Yamuna.",
  },
  {
    id: "braj",
    name: "Braj Region",
    label: "Craft Corridor",
    hub: "Agra & Mathura",
    blurb:
      "The Braj heritage corridor of marble, glass, locks and devotional craft around Agra and Mathura.",
  },
  {
    id: "bundelkhand",
    name: "Bundelkhand",
    label: "Defense & Energy",
    hub: "Prayagraj & Jhansi",
    blurb:
      "The southern uplands of stone craft, paper art, moonj fibre and agrarian produce.",
  },
];

type DistrictSeed = [
  name: string,
  nameDeva: string,
  region: RegionId,
  odop: string,
  category: CraftCategory,
  giTagged: boolean,
  giYear: string | null,
  artisans: number,
];

// All 75 Uttar Pradesh districts with their ODOP product.
// GI tag status and tag year reflect the UP ODOP rollout.
const DISTRICT_SEEDS: DistrictSeed[] = [
  ["Agra", "\u0906\u0917\u0930\u093e", "braj", "Leather Products & Footwear", "Leather", true, "2023-24", 54000],
  ["Aligarh", "\u0905\u0932\u0940\u0917\u0922\u093c", "braj", "Locks & Hardware", "Metalware", true, "2022-23", 88000],
  ["Ambedkar Nagar", "\u0905\u0902\u092c\u0947\u0921\u0915\u0930 \u0928\u0917\u0930", "awadh", "Textile Products", "Textile & Embroidery", false, null, 11000],
  ["Amethi", "\u0905\u092e\u0947\u0920\u0940", "awadh", "Moonj Products", "Other Handicraft", true, "2023-24", 6200],
  ["Amroha", "\u0905\u092e\u0930\u094b\u0939\u093e", "ncr-west", "Musical Instruments (Dholak)", "Musical Instruments", true, "2023-24", 7400],
  ["Auraiya", "\u0914\u0930\u0948\u092f\u093e", "doab-central", "Dairy Processing (Desi Ghee)", "Food Processing", false, null, 9000],
  ["Ayodhya", "\u0905\u092f\u094b\u0927\u094d\u092f\u093e", "awadh", "Jaggery Products", "Food Processing", false, null, 12000],
  ["Azamgarh", "\u0906\u091c\u092e\u0917\u0922\u093c", "purvanchal", "Black Pottery", "Pottery & Ceramics", true, "2015-16", 8200],
  ["Baghpat", "\u092c\u093e\u0917\u092a\u0924", "ncr-west", "Home Decor Products", "Other Handicraft", true, "2023-24", 5800],
  ["Bahraich", "\u092c\u0939\u0930\u093e\u0907\u091a", "purvanchal", "Wheat Stalk Handicrafts", "Other Handicraft", false, null, 4100],
  ["Ballia", "\u092c\u0932\u093f\u092f\u093e", "purvanchal", "Bindi (Tikuli)", "Other Handicraft", false, null, 6700],
  ["Balrampur", "\u092c\u0932\u0930\u093e\u092e\u092a\u0941\u0930", "purvanchal", "Food Processing (Pulses)", "Food Processing", false, null, 5300],
  ["Banda", "\u092c\u093e\u0901\u0926\u093e", "bundelkhand", "Shazar Stone Craft", "Stone & Marble", true, "2022-23", 3800],
  ["Barabanki", "\u092c\u0930\u093e\u092c\u0902\u0915\u0940", "awadh", "Handloom Products", "Handloom & Carpets", true, "2023-24", 14000],
  ["Bareilly", "\u092c\u0930\u0947\u0932\u0940", "doab-central", "Zari Zardozi", "Textile & Embroidery", true, "2024-25", 26000],
  ["Basti", "\u092c\u0938\u094d\u0924\u0940", "purvanchal", "Wooden Crafts", "Wood Craft", false, null, 7100],
  ["Bhadohi", "\u092d\u0926\u094b\u0939\u0940", "purvanchal", "Handmade Carpets", "Handloom & Carpets", true, "2010-11", 65000],
  ["Bijnor", "\u092c\u093f\u091c\u0928\u094c\u0930", "ncr-west", "Wooden Crafts", "Wood Craft", true, "2022-23", 9300],
  ["Budaun", "\u092c\u0941\u0926\u093e\u092f\u0942\u0901", "doab-central", "Zari Zardozi", "Textile & Embroidery", false, null, 8800],
  ["Bulandshahr", "\u092c\u0941\u0932\u0902\u0926\u0936\u0939\u0930", "ncr-west", "Ceramic Products", "Pottery & Ceramics", true, "2014-15", 12000],
  ["Chandauli", "\u091a\u0902\u0926\u094c\u0932\u0940", "purvanchal", "Zari Zardozi", "Textile & Embroidery", false, null, 7600],
  ["Chitrakoot", "\u091a\u093f\u0924\u094d\u0930\u0915\u0942\u091f", "bundelkhand", "Wooden Toys & Wood Art", "Wood Craft", true, "2023-24", 4900],
  ["Deoria", "\u0926\u0947\u0935\u0930\u093f\u092f\u093e", "purvanchal", "Decorative Products", "Other Handicraft", false, null, 5600],
  ["Etah", "\u090f\u091f\u093e", "braj", "Ghungroo Bells & Brass", "Metalware", true, "2023-24", 6400],
  ["Etawah", "\u0907\u091f\u093e\u0935\u093e", "doab-central", "Textile & Garment Embroidery", "Textile & Embroidery", false, null, 9700],
  ["Farrukhabad", "\u092b\u0930\u094d\u0930\u0941\u0916\u093e\u092c\u093e\u0926", "doab-central", "Farrukhabad Prints", "Textile & Embroidery", true, "2012-13", 13000],
  ["Fatehpur", "\u092b\u0924\u0947\u0939\u092a\u0941\u0930", "doab-central", "Bedsheets & Iron Fabrication", "Textile & Embroidery", false, null, 8100],
  ["Firozabad", "\u092b\u093f\u0930\u094b\u091c\u093e\u092c\u093e\u0926", "braj", "Firozabad Glass", "Glassware", true, "2013-14", 70000],
  ["Gautam Buddh Nagar", "\u0917\u094c\u0924\u092e \u092c\u0941\u0926\u094d\u0927 \u0928\u0917\u0930", "ncr-west", "Readymade Garments", "Textile & Embroidery", false, null, 18000],
  ["Ghaziabad", "\u0917\u093e\u093c\u093f\u092f\u093e\u092c\u093e\u0926", "ncr-west", "Engineering Products", "Metalware", false, null, 22000],
  ["Ghazipur", "\u0917\u093e\u093c\u0940\u092a\u0941\u0930", "purvanchal", "Jute Wall Hangings", "Other Handicraft", true, "2017-18", 6900],
  ["Gonda", "\u0917\u094b\u0902\u0921\u093e", "purvanchal", "Food Processing (Pulses)", "Food Processing", false, null, 7800],
  ["Gorakhpur", "\u0917\u094b\u0930\u0916\u092a\u0941\u0930", "purvanchal", "Gorakhpur Terracotta", "Pottery & Ceramics", true, "2019-20", 11500],
  ["Hamirpur", "\u0939\u092e\u0940\u0930\u092a\u0941\u0930", "bundelkhand", "Footwear & Metal Products", "Leather", false, null, 4400],
  ["Hapur", "\u0939\u093e\u092a\u0941\u0921\u093c", "ncr-west", "Home Decor Products", "Other Handicraft", false, null, 5200],
  ["Hardoi", "\u0939\u0930\u0926\u094b\u0908", "awadh", "Handloom Products", "Handloom & Carpets", false, null, 9100],
  ["Hathras", "\u0939\u093e\u0925\u0930\u0938", "braj", "Heeng (Asafoetida) Processing", "Food Processing", true, "2022-23", 5700],
  ["Jalaun", "\u091c\u093e\u0932\u094c\u0928", "bundelkhand", "Handmade Paper Art", "Other Handicraft", true, "2023-24", 3900],
  ["Jaunpur", "\u091c\u094c\u0928\u092a\u0941\u0930", "purvanchal", "Woollen Durrie (Dari)", "Handloom & Carpets", false, null, 8400],
  ["Jhansi", "\u091d\u093e\u0901\u0938\u0940", "bundelkhand", "Soft Toys & Textile", "Other Handicraft", false, null, 7200],
  ["Kannauj", "\u0915\u0928\u094d\u0928\u094c\u091c", "doab-central", "Kannauj Perfume (Ittar)", "Perfume & Incense", true, "2013-14", 17000],
  ["Kanpur Dehat", "\u0915\u093e\u0928\u092a\u0941\u0930 \u0926\u0947\u0939\u093e\u0924", "doab-central", "Aluminium & Plastic Products", "Metalware", false, null, 8600],
  ["Kanpur Nagar", "\u0915\u093e\u0928\u092a\u0941\u0930 \u0928\u0917\u0930", "doab-central", "Leather Products", "Leather", false, null, 58000],
  ["Kasganj", "\u0915\u093e\u0938\u0917\u0902\u091c", "braj", "Zari Zardozi", "Textile & Embroidery", false, null, 5100],
  ["Kaushambi", "\u0915\u094c\u0936\u093e\u0902\u092c\u0940", "bundelkhand", "Food Processing (Banana)", "Food Processing", false, null, 4600],
  ["Kushinagar", "\u0915\u0941\u0936\u0940\u0928\u0917\u0930", "purvanchal", "Banana Fibre Products", "Other Handicraft", false, null, 6100],
  ["Lakhimpur Kheri", "\u0932\u0916\u0940\u092e\u092a\u0941\u0930 \u0916\u0940\u0930\u0940", "awadh", "Tribal Craft", "Other Handicraft", false, null, 7300],
  ["Lalitpur", "\u0932\u0932\u093f\u0924\u092a\u0941\u0930", "bundelkhand", "Zari-Silk Sarees", "Textile & Embroidery", false, null, 4800],
  ["Lucknow", "\u0932\u0916\u0928\u094c", "awadh", "Lucknow Chikankari & Zardozi", "Textile & Embroidery", true, "2008-09", 125000],
  ["Maharajganj", "\u092e\u0939\u093e\u0930\u093e\u091c\u0917\u0902\u091c", "purvanchal", "Furniture", "Wood Craft", false, null, 5900],
  ["Mahoba", "\u092e\u0939\u094b\u092c\u093e", "bundelkhand", "Gaura Stone Craft", "Stone & Marble", true, "2023-24", 3500],
  ["Mainpuri", "\u092e\u0948\u0928\u092a\u0941\u0930\u0940", "braj", "Tarkashi Art", "Metalware", true, "2023-24", 4200],
  ["Mathura", "\u092e\u0925\u0941\u0930\u093e", "braj", "Sanitary Fittings & Devotional Craft", "Other Handicraft", false, null, 9800],
  ["Mau", "\u092e\u094c", "purvanchal", "Powerloom Textile", "Textile & Embroidery", false, null, 13000],
  ["Meerut", "\u092e\u0947\u0930\u0920", "ncr-west", "Sports Goods", "Other Handicraft", false, null, 31000],
  ["Mirzapur", "\u092e\u093f\u0930\u094d\u091c\u093c\u093e\u092a\u0941\u0930", "purvanchal", "Handmade Carpets", "Handloom & Carpets", true, "2014-15", 38000],
  ["Moradabad", "\u092e\u0941\u0930\u093e\u0926\u093e\u092c\u093e\u0926", "ncr-west", "Moradabad Brass Metalware", "Metalware", true, "2013-14", 82000],
  ["Muzaffarnagar", "\u092e\u0941\u091c\u093c\u092b\u094d\u092b\u0930\u0928\u0917\u0930", "ncr-west", "Jaggery Products", "Food Processing", true, "2022-23", 8700],
  ["Pilibhit", "\u092a\u0940\u0932\u0940\u092d\u0940\u0924", "doab-central", "Flutes & Wooden Products", "Wood Craft", true, "2023-24", 4100],
  ["Pratapgarh", "\u092a\u094d\u0930\u0924\u093e\u092a\u0917\u0922\u093c", "awadh", "Amla Products", "Food Processing", true, "2022-23", 6300],
  ["Prayagraj", "\u092a\u094d\u0930\u092f\u093e\u0917\u0930\u093e\u091c", "bundelkhand", "Moonj Products", "Other Handicraft", true, "2023-24", 7900],
  ["Raebareli", "\u0930\u093e\u092f\u092c\u0930\u0947\u0932\u0940", "awadh", "Wood Work", "Wood Craft", false, null, 9500],
  ["Rampur", "\u0930\u093e\u092e\u092a\u0941\u0930", "ncr-west", "Applique & Patchwork (Zari)", "Textile & Embroidery", true, "2023-24", 6700],
  ["Saharanpur", "\u0938\u0939\u093e\u0930\u0928\u092a\u0941\u0930", "ncr-west", "Saharanpur Wood Carving", "Wood Craft", true, "2013-14", 45000],
  ["Sambhal", "\u0938\u0902\u092d\u0932", "ncr-west", "Horn & Bone Products", "Other Handicraft", true, "2023-24", 4800],
  ["Sant Kabir Nagar", "\u0938\u0902\u0924 \u0915\u092c\u0940\u0930 \u0928\u0917\u0930", "purvanchal", "Brass Utensils", "Metalware", true, "2022-23", 5500],
  ["Shahjahanpur", "\u0936\u093e\u0939\u091c\u0939\u093e\u0901\u092a\u0941\u0930", "doab-central", "Zari Zardozi", "Textile & Embroidery", false, null, 7400],
  ["Shamli", "\u0936\u093e\u092e\u0932\u0940", "ncr-west", "Rim & Axle, Iron Fabrication", "Metalware", false, null, 4900],
  ["Shravasti", "\u0936\u094d\u0930\u093e\u0935\u0938\u094d\u0924\u0940", "purvanchal", "Tribal Craft & Furniture", "Other Handicraft", false, null, 3700],
  ["Siddharthnagar", "\u0938\u093f\u0926\u094d\u0927\u093e\u0930\u094d\u0925\u0928\u0917\u0930", "purvanchal", "Kala Namak Rice", "Food Processing", true, "2013-14", 5200],
  ["Sitapur", "\u0938\u0940\u0924\u093e\u092a\u0941\u0930", "awadh", "Carpets (Durrie)", "Handloom & Carpets", false, null, 9900],
  ["Sonbhadra", "\u0938\u094b\u0928\u092d\u0926\u094d\u0930", "purvanchal", "Handmade Carpets", "Handloom & Carpets", true, "2010-11", 5600],
  ["Sultanpur", "\u0938\u0941\u0932\u094d\u0924\u093e\u0928\u092a\u0941\u0930", "awadh", "Moonj Products", "Other Handicraft", true, "2023-24", 5400],
  ["Unnao", "\u0909\u0928\u094d\u0928\u093e\u0935", "awadh", "Zari Zardozi", "Textile & Embroidery", false, null, 10200],
  ["Varanasi", "\u0935\u093e\u0930\u093e\u0923\u0938\u0940", "purvanchal", "Banarasi Silk & Zari Sarees", "Textile & Embroidery", true, "2009-10", 48000],
];

function slug(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const DISTRICTS: District[] = DISTRICT_SEEDS.map(
  ([name, nameDeva, region, odop, category, giTagged, giYear, artisans]) => ({
    id: slug(name),
    name,
    nameDeva,
    region,
    odop,
    category,
    giTagged,
    giYear: giYear ?? undefined,
    artisans,
  }),
);

export const TOTAL_ARTISANS = DISTRICTS.reduce((s, d) => s + d.artisans, 0);
export const GI_TAGGED_COUNT = DISTRICTS.filter((d) => d.giTagged).length;

// ---- Representative sample artisans for the headline crafts. ----
export const ARTISANS: Artisan[] = [
  {
    id: "art-varanasi-mohd-yusuf",
    name: "Mohammad Yusuf",
    districtId: "varanasi",
    craft: "Banarasi Silk Weaving",
    yearsExperience: 38,
    verified: true,
    bio: "Third-generation weaver from Lallapura, Varanasi. Handlooms real zari Banarasi sarees on a pit loom, the way his grandfather did.",
  },
  {
    id: "art-lucknow-shabana-begum",
    name: "Shabana Begum",
    districtId: "lucknow",
    craft: "Lucknow Chikankari",
    yearsExperience: 24,
    verified: true,
    bio: "Chikankari embroiderer from Chowk, Lucknow. Specialises in the 36 traditional stitches, including the rare murri and phanda knot work.",
  },
  {
    id: "art-moradabad-imran-qureshi",
    name: "Imran Qureshi",
    districtId: "moradabad",
    craft: "Brass Metalware",
    yearsExperience: 31,
    verified: true,
    bio: "Brass artisan from Moradabad's Peetal Nagri. Hand-engraves nakashi and tarkashi on to oxidised brass using hammer and chisel.",
  },
  {
    id: "art-firozabad-rakesh-kumar",
    name: "Rakesh Kumar",
    districtId: "firozabad",
    craft: "Glass Bangle Making",
    yearsExperience: 19,
    verified: true,
    bio: "Firozabad glassworker from the suhag nagari. Furnace-crafts sindoori and milni bangles by hand at 1100 degrees Celsius.",
  },
  {
    id: "art-aligarh-saleem-ahmad",
    name: "Saleem Ahmad",
    districtId: "aligarh",
    craft: "Lock & Hardware",
    yearsExperience: 27,
    verified: true,
    bio: "Locksmith from Dodhpur, Aligarh. Hand-assembles tumbler and padlock mechanisms; the brass Daspur style runs in the family.",
  },
  {
    id: "art-bhadohi-ramashankar",
    name: "Ramashankar",
    districtId: "bhadohi",
    craft: "Hand-knotted Carpets",
    yearsExperience: 33,
    verified: true,
    bio: "Carpet weaver from Bhadohi. Ties Persian and Indo-Isfahan knots at 200 knots per square inch on a vertical loom.",
  },
  {
    id: "art-kannauj-vikas-malhotra",
    name: "Vikas Malhotra",
    districtId: "kannauj",
    craft: "Deg-Bhapka Perfumery",
    yearsExperience: 22,
    verified: true,
    bio: "Ittar distiller from Kannauj. Runs the traditional deg-bhapka hydro-distillation with sandalwood and ruh-rose bases.",
  },
  {
    id: "art-saharanpur-mohd-aslam",
    name: "Mohammad Aslam",
    districtId: "saharanpur",
    craft: "Saharanpur Wood Carving",
    yearsExperience: 29,
    verified: true,
    bio: "Wood carver from Saharanpur. Hand-carves jaali and relief work on sheesham and mango wood using chisels and a wooden mallet.",
  },
  {
    id: "art-agra-ramesh-sharma",
    name: "Ramesh Sharma",
    districtId: "agra",
    craft: "Leather & Marble Inlay",
    yearsExperience: 26,
    verified: true,
    bio: "Agra artisan working both mojari leather footwear and pietra dura marble inlay, the craft of the Taj workshops.",
  },
  {
    id: "art-azamgarh-sunita-devi",
    name: "Sunita Devi",
    districtId: "azamgarh",
    craft: "Nizamabad Black Pottery",
    yearsExperience: 18,
    verified: true,
    bio: "Potter from Nizamabad, Azamgarh. The distinctive black comes from rice husk firing; silver zari patterns are etched by hand.",
  },
  {
    id: "art-mirzapur-geeta-devi",
    name: "Geeta Devi",
    districtId: "mirzapur",
    craft: "Mirzapur Carpet Weaving",
    yearsExperience: 21,
    verified: true,
    bio: "Carpet weaver from Mirzapur. Works the geometric Vohra and khatam patterns on a horizontal village loom.",
  },
  {
    id: "art-bulandshahr-kamlesh",
    name: "Kamlesh Verma",
    districtId: "bulandshahr",
    craft: "Khurja Blue Pottery",
    yearsExperience: 16,
    verified: true,
    bio: "Khurja ceramicist from Bulandshahr. Hand-paints the cobalt-and-turquoise Persian-influenced Khurja glaze on stoneware.",
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "prod-banarasi-rangmahal",
    name: "Rangmahal Banarasi Silk Saree",
    districtId: "varanasi",
    artisanId: "art-varanasi-mohd-yusuf",
    priceINR: 24500,
    story:
      "Pure katan silk warp with real tested-zari brocade. The jaal of shikargarh motifs is woven by hand across 18 days on a pit loom in Lallapura.",
    certificateId: "KK-1A2B3C0D-7E9F",
  },
  {
    id: "prod-chikankari-daisy",
    name: "Daisy Bloom Chikankari Kurti",
    districtId: "lucknow",
    artisanId: "art-lucknow-shabana-begum",
    priceINR: 3800,
    story:
      "White chikankari on mull muslin, worked with murri and phanda knots. The full jaal took 22 days of hand embroidery in Chowk.",
    certificateId: "KK-5F6E7D8C-1A2B",
  },
  {
    id: "prod-moradabad-surahi",
    name: "Nakashi Engraved Brass Surahi",
    districtId: "moradabad",
    artisanId: "art-moradabad-imran-qureshi",
    priceINR: 6200,
    story:
      "Hand-engraved nakashi on oxidised brass. The Mughal vine motif was chiselled by hand over nine days in Peetal Nagri.",
    certificateId: "KK-9A0B1C2D-3E4F",
  },
  {
    id: "prod-firozabad-bangles",
    name: "Suhag Sindoori Bangle Set",
    districtId: "firozabad",
    artisanId: "art-firozabad-rakesh-kumar",
    priceINR: 1400,
    story:
      "Furnace-blown glass bangles in the bridal sindoori red, hand-shaped at 1100 degrees Celsius. A wedding-season staple of the suhag nagari.",
    certificateId: "KK-7C8D9E0F-1A2B",
  },
  {
    id: "prod-bhadohi-carpet",
    name: "Indo-Isfahan Hand-knotted Rug",
    districtId: "bhadohi",
    artisanId: "art-bhadohi-ramashankar",
    priceINR: 32000,
    story:
      "200 knots per square inch, hand-tied on a vertical loom over four months. Wool on cotton warp, vegetable-dyed in the Indo-Isfahan tradition.",
    certificateId: "KK-3E4F5A6B-7C8D",
  },
  {
    id: "prod-kannauj-rosittar",
    name: "Ruh Rose Ittar (Deg-Bhapka)",
    districtId: "kannauj",
    artisanId: "art-kannauj-vikas-malhotra",
    priceINR: 4800,
    story:
      "Hydro-distilled ruh-rose captured in a sandalwood oil base, using the traditional deg-bhapka over six hours of slow fire.",
    certificateId: "KK-1F2E3D4C-5B6A",
  },
  {
    id: "prod-saharanpur-jali",
    name: "Jaali Carved Sheesham Box",
    districtId: "saharanpur",
    artisanId: "art-saharanpur-mohd-aslam",
    priceINR: 5200,
    story:
      "Hand-carved jaali lattice on sheesham wood, with a fitted brass clasp. The lattice is cut entirely with chisel and mallet.",
    certificateId: "KK-0A1B2C3D-4E5F",
  },
  {
    id: "prod-agra-mojari",
    name: "Zardozi Embroidered Mojari",
    districtId: "agra",
    artisanId: "art-agra-ramesh-sharma",
    priceINR: 4600,
    story:
      "Hand-stitched leather mojari with zardozi embroidery on the toe, in the Agra Taj-workshop tradition.",
    certificateId: "KK-6B7C8D9E-0F1A",
  },
  {
    id: "prod-azamgarh-pot",
    name: "Silver-Etched Black Pottery Vase",
    districtId: "azamgarh",
    artisanId: "art-azamgarh-sunita-devi",
    priceINR: 2900,
    story:
      "Nizamabad black pottery, fired with rice husk for the deep charcoal, then etched with silver zari patterns by hand.",
    certificateId: "KK-4D5E6F7A-8B9C",
  },
  {
    id: "prod-khurja-bowl",
    name: "Khurja Blue Stoneware Bowl",
    districtId: "bulandshahr",
    artisanId: "art-bulandshahr-kamlesh",
    priceINR: 950,
    story:
      "Hand-painted Khurja stoneware in cobalt and turquoise glaze, fired in the traditional kilns of the ceramics city.",
    certificateId: "KK-2C3D4E5F-6A7B",
  },
];

// ---- Craft authenticity knowledge base ----
// Each category carries the telltale signs a human expert uses to separate
// genuine hand-made work from counterfeits. This drives both the LLM prompt
// and the offline mock fallback when no API key is configured.

export type CraftGuide = {
  category: CraftCategory;
  oneLiner: string;
  genuine: string[];
  counterfeit: string[];
};

export const CRAFT_GUIDES: CraftGuide[] = [
  {
    category: "Textile & Embroidery",
    oneLiner:
      "Hand weaving and hand embroidery leave honest, slightly irregular evidence on the reverse; machines do not.",
    genuine: [
      "Reverse side shows continuous motif threads, not a printed mirror image.",
      "Real zari has metal tested on the burn or tarnish test; it dulls over decades, never stays mirror-shiny.",
      "Slight, irregular density in the weave or in the stitch spacing.",
      "Selvedge is integrated, not glued or fused.",
      "A handloom sari carries the weaver's mark and a GI slip when tagged.",
    ],
    counterfeit: [
      "Motifs sit on the surface only; the reverse is flat or shows a printed mirror.",
      "Zari is plastic or foil-wrapped polyester; stays mirror-shiny and melts on the burn test.",
      "Mechanically perfect, uniform stitch or weave density.",
      "Glued, fused or overlocked selvedge.",
      "No GI slip, no traceable weaver, a vague 'Banarasi' label.",
    ],
  },
  {
    category: "Metalware",
    oneLiner:
      "Hand-engraved metal bears tool rhythm; cast or plated copies are flat, shiny and weightless.",
    genuine: [
      "Hand-engraving shows fine, slightly varying chisel lines and undercut edges.",
      "Brass and bronze carry the honest weight and ring of the alloy.",
      "Tinning and oxidation build up in the recesses, not uniformly.",
      "The base metal shows through any wear; plating rarely does.",
    ],
    counterfeit: [
      "Surface decoration looks stamped or laser-etched, perfectly uniform.",
      "Item is light for its size; ring is dull, suggesting a thin cast or filled body.",
      "Coating is uniform and overly shiny, hiding the base metal.",
      "Plating flakes at the edges, revealing a different metal underneath.",
    ],
  },
  {
    category: "Wood Craft",
    oneLiner:
      "Hand carving lives in the depth and irregularity of the cut; CNC work is dead flat and perfect.",
    genuine: [
      "Carving has varying depth and rounded, chiselled undersides.",
      "Wood grain runs honestly with the form; joints are real, not pinned with filler.",
      "A faint tool-mark texture remains in the recesses.",
      "Polish is hand-rubbed and uneven; the wood still breathes.",
    ],
    counterfeit: [
      "Carving is uniform in depth with sharp, machined corners.",
      "Grain is ignored or painted on; joints hide gaps with filler.",
      "Surface is glassy and textureless, the signature of CNC routing.",
      "Spray varnish coat, uniform and plastic in feel.",
    ],
  },
  {
    category: "Stone & Marble",
    oneLiner:
      "True pietra dura and stone craft show hand-set inlay and natural variation; resin fakes are flat and uniform.",
    genuine: [
      "Inlay pieces show natural stone variation and faint hand-fit gaps.",
      "The base stone has the cool, dense feel and weight of marble or soapstone.",
      "Polishing is uneven across curves, as a hand would leave it.",
    ],
    counterfeit: [
      "Inlay is resin-printed or painted, perfectly flush and uniform in colour.",
      "Base is light, warm or plasticky; lacks the density of real stone.",
      "A uniform machine polish, even into deep recesses.",
    ],
  },
  {
    category: "Pottery & Ceramics",
    oneLiner:
      "Handmade pottery carries finger rhythm and honest kiln variation; slip-cast copies are uniform and light.",
    genuine: [
      "Walls show the rhythm of hand-throwing or coiling, slight thickness variation.",
      "Glaze pools and breaks honestly at the edges and foot.",
      "Kiln marks and colour variation are present, not defects.",
    ],
    counterfeit: [
      "Perfectly uniform walls, the signature of slip-casting.",
      "Glaze is mechanically even with no pooling or break.",
      "No kiln variation; colour is flat and industrial.",
    ],
  },
  {
    category: "Leather",
    oneLiner:
      "Hand-stitched leather has pull and irregularity; glued and machine-finished copies are stiff and uniform.",
    genuine: [
      "Stitch holes are punched and the thread has honest tension and variation.",
      "Leather shows natural grain, fullness and a hand-rubbed finish.",
      "Edges are skived and burnished, not just sealed.",
    ],
    counterfeit: [
      "Stitching is machine-perfect, or no stitching at all, only glue.",
      "Leather is corrected, thin or bonded, with a uniform printed grain.",
      "Edges are sealed with a plastic-like paint, not burnished.",
    ],
  },
  {
    category: "Glassware",
    oneLiner:
      "Hand-blown glass carries breath marks and variation; pressed or moulded glass is uniform and seamless.",
    genuine: [
      "Walls vary slightly in thickness; a faint pontil or breath mark remains.",
      "Colour is gathered and swirled, not perfectly uniform.",
      "The base shows a hand-finished, slightly off-centre scar.",
    ],
    counterfeit: [
      "Perfectly uniform walls and colour with no variation.",
      "Mould seams run cleanly down the sides.",
      "Base is flat and machine-finished with no scar.",
    ],
  },
  {
    category: "Handloom & Carpets",
    oneLiner:
      "Hand-knotted carpets show real knots on the reverse and slight irregularity; powerloom copies are flat and uniform.",
    genuine: [
      "The reverse shows individual knots, slightly irregular in tension.",
      "Fringes are the actual warp threads continuing from the rug, not sewn on.",
      "Colours carry the honest variation of vegetable or hand-dyeing.",
    ],
    counterfeit: [
      "Reverse shows a flat, uniform weave with no visible knots.",
      "Fringes are sewn or glued on separately.",
      "Colours are flat, harsh and industrial, with no dye variation.",
    ],
  },
  {
    category: "Perfume & Incense",
    oneLiner:
      "Natural ittars age and deepen on the skin; synthetic copies are sharp, linear and short-lived.",
    genuine: [
      "Natural ittar develops in stages on the skin and deepens over hours.",
      "Carried in a sandalwood or genuine oil base, not alcohol or fixative.",
      "The scent mellows and rounds with body heat.",
    ],
    counterfeit: [
      "Scent is sharp, linear and identical from first to last hour.",
      "Carried in alcohol or a synthetic fixative base.",
      "Smell flattens, turns metallic or disappears quickly.",
    ],
  },
  {
    category: "Food Processing",
    oneLiner:
      "Genuine regional produce carries origin, batch and variety markers; re-packed commodity is anonymous.",
    genuine: [
      "Clear variety and origin (Kala Namak rice, Allahabad Surkha guava), batch and harvest year.",
      "Texture, aroma and grain are consistent with the regional variety.",
      "A GI or cooperative stamp when the product is tagged.",
    ],
    counterfeit: [
      "Generic commodity with a vague regional label, no batch or origin.",
      "Texture, aroma or grain do not match the claimed variety.",
      "No GI slip, no cooperative stamp, only a re-pack house label.",
    ],
  },
  {
    category: "Musical Instruments",
    oneLiner:
      "Hand-built instruments have carved bodies and honest acoustics; factory copies are assembled and tinny.",
    genuine: [
      "Body is carved from a single hollowed block, with hand-fitted skin.",
      "Tuning is honest and resonant across the range.",
      "Tool marks and slight asymmetry from the maker's hand.",
    ],
    counterfeit: [
      "Body is assembled from joined or moulded parts.",
      "Tone is thin, with dead spots in the range.",
      "No tool marks; a uniform factory finish.",
    ],
  },
  {
    category: "Other Handicraft",
    oneLiner:
      "Hand craft carries maker variation and honest materials; mass copies are uniform and synthetic.",
    genuine: [
      "Materials are natural and honestly joined, with the maker's variation.",
      "Pattern and finish show hand rhythm and slight irregularity.",
      "A maker or cooperative mark when present.",
    ],
    counterfeit: [
      "Materials are synthetic, glued or moulded.",
      "Pattern is mechanically perfect with no variation.",
      "No maker mark; only a generic printed label.",
    ],
  },
];

// ---- Lookup helpers ----
export function getDistrict(id: string): District | undefined {
  return DISTRICTS.find((d) => d.id === id);
}

export function getDistrictsByRegion(region: RegionId): District[] {
  return DISTRICTS.filter((d) => d.region === region);
}

export function getArtisan(id: string): Artisan | undefined {
  return ARTISANS.find((a) => a.id === id);
}

export function getArtisansByDistrict(districtId: string): Artisan[] {
  return ARTISANS.filter((a) => a.districtId === districtId);
}

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getProductsByDistrict(districtId: string): Product[] {
  return PRODUCTS.filter((p) => p.districtId === districtId);
}

export function getCraftGuide(category: CraftCategory): CraftGuide | undefined {
  return CRAFT_GUIDES.find((g) => g.category === category);
}

// Representative aggregated metrics for the government impact dashboard.
// In production these would come from verified scan events; here they are
// a deterministic illustrative slice so the dashboard is never empty.
export function districtMetrics(districtId: string): {
  productsVerified: number;
  counterfeitBlocked: number;
  incomeUpliftPct: number;
} {
  const d = getDistrict(districtId);
  if (!d) return { productsVerified: 0, counterfeitBlocked: 0, incomeUpliftPct: 0 };
  // Deterministic pseudo-spread based on artisan count and GI status.
  const base = Math.max(40, Math.round(d.artisans / 100));
  const giBoost = d.giTagged ? 1.6 : 1.0;
  const productsVerified = Math.round(base * giBoost);
  const counterfeitBlocked = Math.round(productsVerified * 0.32);
  const incomeUpliftPct = Math.round((d.giTagged ? 24 : 13) + (base % 9));
  return { productsVerified, counterfeitBlocked, incomeUpliftPct };
}
