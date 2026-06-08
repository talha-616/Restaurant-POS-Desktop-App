const MENU_VERSION = "oman-menu-2026-04-v3";

const menuCatalog = [
  {
    categoryEn: "Fresh Juices",
    categoryAr: "عصائر طازجة",
    items: [
      { code: "01", en: "Avocado", ar: "افوكادو", prices: [0.7, 0.9, 1.2] },
      { code: "02", en: "Mango", ar: "مانجو", prices: [0.7, 0.9, 1.2] },
      { code: "03", en: "Strawberry", ar: "فراولة", prices: [0.7, 0.9, 1.2] },
      { code: "04", en: "Pomegranate", ar: "رمان", prices: [0.7, 0.9, 1.2] },
      { code: "05", en: "Orange", ar: "برتقال", prices: [0.6, 0.8, 1.0] },
      { code: "06", en: "Watermelon", ar: "بطيخ", prices: [0.6, 0.8, 1.0] },
      { code: "07", en: "Pineapple", ar: "اناناس", prices: [0.6, 0.8, 1.0] },
      { code: "08", en: "Apple Milk Shake", ar: "تفاح حليب شيك", prices: [0.6, 0.8, 1.0] },
      { code: "09", en: "Carrot", ar: "جزر", prices: [0.8, 1.0] },
      { code: "10", en: "Cocktail", ar: "كوكتيل", prices: [0.7, 0.9, 1.1] },
      { code: "11", en: "Sweet Melon", ar: "شمام", prices: [0.6, 0.8, 1.0] },
      { code: "12", en: "Kiwi", ar: "كيوي", prices: [0.7, 0.9, 1.1] },
      { code: "13", en: "Pappaya", ar: "بابايا", prices: [0.7, 0.9, 1.1] },
      { code: "14", en: "Chickoo", ar: "شيكو", prices: [0.7, 0.9, 1.1] },
      { code: "15", en: "Banana", ar: "موز", prices: [0.4, 0.5, 0.6] },
      { code: "16", en: "Lemon Mint", ar: "ليمون نعناع", prices: [0.4, 0.5, 0.6] }
    ]
  },
  {
    categoryEn: "Diet & Special Juices",
    categoryAr: "عصائر دايت وخاصة",
    items: [
      { code: "17", en: "Weight Loss (Diet)", ar: "خسارة الوزن", prices: [1.0, 1.2] },
      { code: "18", en: "Spiderman (Diet)", ar: "سبايدرمان", prices: [1.0, 1.2] },
      { code: "19", en: "Shaqaf", ar: "شقف", prices: [1.2, 1.5] },
      { code: "20", en: "Fursan Sp", ar: "فرسان خاص", prices: [1.0, 1.2] },
      { code: "21", en: "Banana Chocolate", ar: "موز شوكولاته", prices: [0.8, 1.0] },
      { code: "22", en: "Avocado Sp", ar: "افوكادو خاص", prices: [1.0, 1.2] },
      { code: "32", en: "Falooda", ar: "فالودة", prices: [1.2, 1.5] },
      { code: "33", en: "Mix Ice Cream", ar: "ايس كريم مشكل", prices: [0.3, 0.5] },
      { code: "34", en: "Thabakath", ar: "طبقات", prices: [1.2] },
      { code: "35", en: "Cold Coffee", ar: "قهوة باردة", prices: [1.0] },
      { code: "36", en: "Mango Banana Shaqaf", ar: "مانجو موز شقف", prices: [1.2] },
      { code: "37", en: "Awar Qalb", ar: "عوار قلب", prices: [1.0] },
      { code: "38", en: "Lexus", ar: "لكسز", prices: [1.0, 1.2] },
      { code: "39", en: "Cocktail Kuwaity", ar: "كوكتيل كويتي", prices: [1.0] },
      { code: "40", en: "Body Builder", ar: "بودي بلدر", prices: [1.0] },
      { code: "41", en: "Galaxy", ar: "جالكسي", prices: [1.2] },
      { code: "42", en: "Abood", ar: "عبود", prices: [1.0] }
    ]
  },
  {
    categoryEn: "Tender Coconut",
    categoryAr: "مشلي",
    items: [
      { code: "23", en: "Tender Coconut", ar: "مشلي", prices: [1.0] },
      { code: "24", en: "Tender Shake", ar: "مشلي شيك", prices: [1.2, 1.5] },
      { code: "25", en: "Tender Mango Shake", ar: "مشلي مانجو شيك", prices: [1.2, 1.5] },
      { code: "26", en: "Tender Avocado Shake", ar: "مشلي أفوكادو شيك", prices: [1.2, 1.5] },
      { code: "27", en: "Tender Badam Shake", ar: "مشلي لوز شيك", prices: [1.2, 1.5] },
      {
        code: "28",
        en: "Tender Pomegranate Shake",
        ar: "مشلي رمان شيك",
        prices: [1.2, 1.5]
      },
      { code: "29", en: "Tender Sweet Melon", ar: "مشلي شمام", prices: [1.2, 1.5] },
      { code: "30", en: "Tender Apple Shake", ar: "مشلي تفاح شيك", prices: [1.2, 1.5] },
      { code: "31", en: "Tender Dates Shake", ar: "مشلي تمر شيك", prices: [1.2, 1.5] }
    ]
  },
  {
    categoryEn: "Burger Sandwich",
    categoryAr: "سندويتش برجر",
    items: [
      { code: "69", en: "Mega Zinker", ar: "زنجر العملاق", prices: [1.2] },
      { code: "70", en: "Khaleej Double Burger", ar: "برجر خليج دبل", prices: [1.0] },
      {
        code: "71",
        en: "Double Burger (Chi./ Beef)",
        ar: "برجر دبل (دجاج/لحم)",
        prices: [1.0]
      },
      { code: "72", en: "Italian Double Zinker", ar: "زنجر دبل ايطالي", prices: [1.2] },
      { code: "73", en: "Dragon Fillet", ar: "فيلية دراغن", prices: [0.8] },
      { code: "74", en: "Nuggets Burger", ar: "برجر قطع دجاج", prices: [0.7] },
      { code: "75", en: "Italian Burger", ar: "برجر ايطالي", prices: [1.0] },
      { code: "76", en: "Zinker Spicy Burger", ar: "برجر زنجر حار", prices: [0.8] },
      { code: "77", en: "Chi./Beef Burger", ar: "برجر دجاج/لحم", prices: [0.4, 0.6] },
      { code: "78", en: "Chi./Beef Jumbo Burger", ar: "برجر دجاج/لحم جامبو", prices: [0.7] }
    ]
  },
  {
    categoryEn: "Fresh Burger",
    categoryAr: "برجر طازج",
    items: [
      { code: "79", en: "Mathafi Burger", ar: "برجر مطافي", prices: [0.8] },
      { code: "80", en: "Khaleej Burger", ar: "برجر خليج", prices: [0.7] },
      { code: "81", en: "Fursan Burger", ar: "برجر فرسان", prices: [0.8] },
      { code: "82", en: "Zinker Burger", ar: "برجر زنجر", prices: [0.8] },
      { code: "83", en: "Fillet Burger", ar: "برجر فيلية", prices: [0.7] },
      { code: "84", en: "Shish Tawook Burger", ar: "برجر شيش طاووق", prices: [0.7] },
      { code: "85", en: "Hotdog Burger", ar: "برجر نقانق", prices: [0.6] },
      { code: "86", en: "Jumbo Prawns Burger", ar: "برجر جمبو روبيان", prices: [0.7] },
      { code: "87", en: "Vegetable Burger", ar: "برجر خضار", prices: [0.6] },
      {
        code: "88",
        en: "Grilled Chi./Beef Double Burger",
        ar: "برجر مشاوي دبل دجاج/لحم",
        prices: [1.6]
      },
      {
        code: "89",
        en: "Grilled Chi./Beef Burger",
        ar: "برجر مشاوي دجاج/لحم",
        prices: [1.2]
      }
    ]
  },
  {
    categoryEn: "Combo Sandwich",
    categoryAr: "كومبو سندويتش",
    items: [
      { code: "90", en: "Mathafi Combo", ar: "كومبو مطافي", prices: [1.0] },
      { code: "91", en: "Italian BMT Combo", ar: "كومبو بي ام تي ايطالي", prices: [1.2] },
      { code: "92", en: "Zinker Prawns Combo", ar: "كومبو زنجر روبيان", prices: [1.2] },
      { code: "93", en: "Chi. Lemon Combo", ar: "كومبو دجاج ليمون", prices: [0.9] },
      { code: "94", en: "Chi. Tikka Combo", ar: "كومبو دجاج تكه", prices: [0.9] },
      { code: "95", en: "Kebab Combo Beef/Chi.", ar: "كومبو كباب دجاج/لحم", prices: [0.9] },
      { code: "96", en: "Jumbo Prawns Combo", ar: "كومبو روبيان جمبو", prices: [0.9] },
      { code: "97", en: "65/70 Combo", ar: "كومبو ٦٥/٧٠", prices: [0.9] },
      { code: "98", en: "Zinker Sp. Combo", ar: "كومبو زنجر خاص", prices: [0.9] },
      { code: "99", en: "Nuggets Combo", ar: "كومبو قطع دجاج", prices: [0.9] },
      { code: "100", en: "Fillet Combo", ar: "كومبو فيلية", prices: [0.9] },
      { code: "101", en: "Hotdog Combo", ar: "كومبو نقانق", prices: [0.7] }
    ]
  },
  {
    categoryEn: "Club Sandwich",
    categoryAr: "كلوب سندويتش",
    items: [
      { code: "102", en: "Family Fateera", ar: "فطيرة العائلة", prices: [2.2] },
      { code: "103", en: "Family Club", ar: "كلوب العائلة", prices: [4.0] },
      { code: "104", en: "Chicken Club", ar: "كلوب دجاج", prices: [0.9] },
      { code: "105", en: "Fathu Club", ar: "كلوب فتو", prices: [1.2] },
      { code: "106", en: "Shezu Club", ar: "كلوب شيزو", prices: [2.2] },
      { code: "108", en: "65/70 Club", ar: "كلوب ٧٠/٦٥", prices: [1.0] },
      { code: "109", en: "Mathafi Club", ar: "كلوب مطافي", prices: [1.2] },
      { code: "110", en: "Italian Club", ar: "كلوب ايطالي", prices: [1.2] },
      { code: "111", en: "Hotdog Club", ar: "كلوب نقانق", prices: [0.9] },
      { code: "112", en: "Prawns Club", ar: "كلوب روبيان", prices: [0.9] },
      { code: "113", en: "Kebab Club", ar: "كلوب كباب", prices: [1.2] },
      { code: "114", en: "Meat Club", ar: "كلوب لحم", prices: [1.0] },
      { code: "115", en: "Zinker Club", ar: "كلوب زنجر", prices: [0.7] },
      { code: "116", en: "Mix Club", ar: "كلوب مشكل", prices: [1.0] },
      { code: "117", en: "Egg Club", ar: "كلوب بيض", prices: [1.0] },
      { code: "118", en: "Vegetable Club", ar: "كلوب خضار", prices: [0.9] }
    ]
  },
  {
    categoryEn: "Wrap Sandwich",
    categoryAr: "راب سندويتش",
    items: [
      { code: "119", en: "Zinker Wrap", ar: "راب زنجر", prices: [1.0] },
      { code: "120", en: "Tikka Wrap", ar: "راب تكه", prices: [1.0] },
      { code: "121", en: "Nuggets Wrap", ar: "راب قطع دجاج", prices: [1.0] },
      { code: "122", en: "Egg Wrap", ar: "راب بيض", prices: [0.7] },
      { code: "123", en: "Mathafi Wrap", ar: "راب مطافي", prices: [1.1] },
      { code: "124", en: "Italian Tiwster", ar: "تويستر ايطالي", prices: [1.2] },
      { code: "125", en: "Kebab Wrap", ar: "راب كباب", prices: [1.0] },
      { code: "126", en: "65/70 Wrap", ar: "راب ٧٠/٦٥", prices: [1.0] },
      { code: "127", en: "Hotdog Wrap", ar: "راب نقانق", prices: [0.8] }
    ]
  },
  {
    categoryEn: "Poratta Sandwich",
    categoryAr: "براتا سندويتش",
    items: [
      { code: "128", en: "Italian Poratta", ar: "براتا ايطالي", prices: [1.0] },
      { code: "129", en: "Mathafi Poratta", ar: "براتا مطافي", prices: [1.0] },
      { code: "130", en: "Zinker Poratta", ar: "براتا زنجر", prices: [0.9] },
      { code: "131", en: "Tikka Poratta", ar: "براتا تكه", prices: [0.9] },
      { code: "132", en: "65 Poratta", ar: "براتا ٦٥", prices: [0.9] },
      { code: "133", en: "Egg Poratta", ar: "براتا بيض", prices: [0.6] },
      { code: "134", en: "Hotdog Poratta", ar: "براتا نقانق", prices: [0.6] }
    ]
  },
  {
    categoryEn: "Sarookh Special",
    categoryAr: "صاروخ خاص",
    items: [
      { code: "135", en: "Zinker Sarookh", ar: "صاروخ زنجر", prices: [0.8] },
      { code: "136", en: "65/70 Sarookh", ar: "صاروخ ٧٠/٦٥", prices: [0.8] },
      { code: "137", en: "Tikka Sarookh", ar: "صاروخ تكه", prices: [0.8] },
      { code: "138", en: "Kebab Sarookh", ar: "صاروخ كباب", prices: [0.8] },
      { code: "139", en: "Falafel Sarookh", ar: "صاروخ فلافل", prices: [0.6] },
      { code: "140", en: "Hotdog Sarookh", ar: "صاروخ نقانق", prices: [0.6] }
    ]
  },
  {
    categoryEn: "Sandwiches Table",
    categoryAr: "سندويتشات",
    items: [
      { code: "141", en: "Chicken 10", ar: "الدجاج ١٠", prices: [0.35] },
      { code: "142", en: "Chicken Yoghurt", ar: "دجاج مع روب", prices: [0.35] },
      { code: "143", en: "Meat Mashwi", ar: "لحم مشوي", prices: [0.35] },
      { code: "144", en: "Egg Fatheera w. Cheese", ar: "فطيرة بيض جبنه", prices: [0.35] },
      { code: "145", en: "Hotdog Chips Oman", ar: "نقانق بطاطس عمان", prices: [0.35] },
      { code: "146", en: "Fatheera Chips Oman", ar: "فطيرة بطاطس عمان", prices: [0.2] },
      { code: "147", en: "Falafel Fatheera", ar: "فلافل فطيرة", prices: [0.35] },
      { code: "148", en: "Fatheera Meat", ar: "فطيرة لحم", prices: [0.35] },
      { code: "149", en: "Fatheera Burger", ar: "فطيرة برجر", prices: [0.4] },
      { code: "150", en: "Mix Fatheera", ar: "فطيرة مشكل", prices: [0.35] },
      { code: "151", en: "Sandwich Chicken", ar: "ساندوتش دجاج", prices: [0.35] },
      { code: "152", en: "Sandwich Meat", ar: "ساندوتش لحم", prices: [0.35] },
      { code: "153", en: "Sandwich Egg", ar: "ساندوتش بيض", prices: [0.25] },
      { code: "154", en: "Sandwich Hotdog", ar: "ساندوتش نقانق", prices: [0.25] },
      { code: "155", en: "Mix Sandwich", ar: "ساندوتش مشكل", prices: [0.35] },
      { code: "156", en: "Falafel Sandwich", ar: "ساندوتش فلافل", prices: [0.3] }
    ]
  },
  {
    categoryEn: "Plate Special",
    categoryAr: "صحن خاص",
    items: [
      { code: "157", en: "Ala Kaifak", ar: "على كيفك", prices: [1.0] },
      { code: "158", en: "Shish Tawook Arabic", ar: "شيش طاووق عربي", prices: [0.9] },
      { code: "159", en: "Arabic Zinker", ar: "زنجر عربي", prices: [1.0] },
      { code: "160", en: "Kebab Arabic", ar: "كباب عربي", prices: [1.0] },
      { code: "161", en: "Jumbo Prawns Plate", ar: "صحن جمبو روبيان", prices: [1.5] },
      { code: "162", en: "Fillet Plate", ar: "صحن فيلية", prices: [1.3] },
      { code: "163", en: "Nuggets Plate", ar: "صحن قطع دجاج", prices: [1.4] },
      { code: "164", en: "Snack Fantasia", ar: "سناك فانتازيا", prices: [1.2] },
      { code: "165", en: "Potato Plate", ar: "صحن بطاطا", prices: [0.5, 1.0] },
      { code: "166", en: "Potato Wedges", ar: "بطاطا ودجيس", prices: [0.8, 1.2] }
    ]
  },
  {
    categoryEn: "Beverages",
    categoryAr: "مشروبات",
    items: [
      { code: "167", en: "Small Water", ar: "ماء صغير", prices: [0.1] },
      { code: "168", en: "Big Water", ar: "ماء كبير", prices: [0.2] },
      { code: "169", en: "Kinza Cola", ar: "كينزا كولا", prices: [0.2] },
      { code: "170", en: "Kinza Sprite", ar: "كينزا سبرايت", prices: [0.2] },
      { code: "171", en: "Alsi Cola", ar: "ألسي كولا", prices: [0.2] },
      { code: "172", en: "Steeme", ar: "ستيم", prices: [0.2] },
      { code: "173", en: "Karak Tea Small", ar: "شاي كرك صغير", prices: [0.1] },
      { code: "174", en: "Karak Tea Big", ar: "شاي كرك كبير", prices: [0.2] }
    ]
  }
];

const categoryOrder = new Map(
  menuCatalog.map((category, index) => [`${category.categoryEn} / ${category.categoryAr}`, index])
);

function variantLabels(count) {
  if (count === 2) {
    return [
      { en: "Regular", ar: "عادي" },
      { en: "Large", ar: "كبير" }
    ];
  }

  if (count === 3) {
    return [
      { en: "Small", ar: "صغير" },
      { en: "Medium", ar: "وسط" },
      { en: "Large", ar: "كبير" }
    ];
  }

  return [{ en: "", ar: "" }];
}

function buildSeedItems() {
  const rows = [];

  for (const category of menuCatalog) {
    const categoryLabel = `${category.categoryEn} / ${category.categoryAr}`;

    for (const item of category.items) {
      const labels = variantLabels(item.prices.length).map((label, index) => ({
        en: label.en,
        ar: label.ar,
        price: Number(item.prices[index])
      }));

      rows.push({
        code: item.code,
        name: `${item.en} / ${item.ar}`,
        category: categoryLabel,
        price: Number(item.prices[0]),
        priceOptions: labels
      });
    }
  }

  return rows;
}

function sortItems(items) {
  return [...items].sort((a, b) => {
    const orderA = categoryOrder.has(a.category) ? categoryOrder.get(a.category) : 999;
    const orderB = categoryOrder.has(b.category) ? categoryOrder.get(b.category) : 999;

    if (orderA !== orderB) {
      return orderA - orderB;
    }

    const codeA = Number.parseInt(String(a.code || "0"), 10);
    const codeB = Number.parseInt(String(b.code || "0"), 10);

    if (codeA !== codeB) {
      return codeA - codeB;
    }

    return String(a.name || "").localeCompare(String(b.name || ""));
  });
}

module.exports = {
  MENU_VERSION,
  buildSeedItems,
  sortItems
};
