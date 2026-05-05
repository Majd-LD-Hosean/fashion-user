import type { CategoryData } from "@/types/category";
import type { ProductData } from "@/types/product";
import { DEMO_PRODUCT_CATALOGS } from "@/data/demo-product-catalogs";

const px = (id: number, w: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${w}&fit=crop`;

const denim = [4210863, 1082529, 1346186, 4210863, 1082529, 1346186];
const shirts = [7166567, 937481, 3785079, 7166567, 937481, 3785079];

function P(
  id: string,
  i: number,
  imgs: number[],
  nameEn: string,
  nameAr: string,
  nameTr: string,
  descriptionEn: string,
  descriptionAr: string,
  descriptionTr: string,
  price: number,
): ProductData {
  return {
    id,
    imageUrl: px(imgs[i % imgs.length], 900),
    nameEn,
    nameAr,
    nameTr,
    descriptionEn,
    descriptionAr,
    descriptionTr,
    price,
  };
}

const JEANS_CATALOGS: CategoryData[] = [
  {
    id: "demo-jeans-slim",
    nameAr: "جينز ضيق",
    nameEn: "Slim & tapered denim",
    nameTr: "Dar paça denim",
    imageUrl: px(4210863, 1600),
    products: [
      P("dj-1", 0, denim, "Indigo rinse slim", "جينز نيلي ضيق", "İndigo slim", "Clean rinse with stretch for daily wear.", "غسيل نظيف مع مرونة للارتداء اليومي.", "Günlük için esnek temiz rinse.", 189),
      P("dj-2", 1, denim, "Black tapered fit", "جينز أسود مستدق", "Siyah tapered", "Jet black denim with soft hand.", "دينيم أسود ناعم الملمس.", "Yumuşak hisli jet siyah denim.", 199),
      P("dj-3", 2, denim, "Light wash straight", "جينز فاتح مستقيم", "Açık yıkama straight", "Vintage-inspired light wash.", "غسل فاتح بأسلوب فينتاج.", "Vintage esintili açık yıkama.", 179),
      P("dj-4", 3, denim, "Raw selvedge", "دينيم سيلفيدج خام", "Ham selvedge", "Unwashed rope-dye edge for purists.", "حافة حبلية غير مغسولة.", "Ustalar için yıkanmamış rope-dye.", 249),
      P("dj-5", 4, denim, "Stretch commuter", "جينز مرن للتنقل", "Esnek şehir", "Comfort stretch for long days.", "مرونة مريحة لأيام طويلة.", "Uzun günler için konfor esnekliği.", 169),
      P("dj-6", 5, denim, "Relaxed crop", "قصة مريحة قصيرة", "Bol crop", "Easy crop length for warm seasons.", "طول قصير مريح للفصول الدافئة.", "Sıcak sezonlar için rahat crop boy.", 159),
    ],
  },
];

const SHIRTS_CATALOGS: CategoryData[] = [
  {
    id: "demo-shirts-dress",
    nameAr: "قمصان رسمية",
    nameEn: "Dress & formal shirts",
    nameTr: "Gömlek ve resmi",
    imageUrl: px(7166567, 1600),
    products: [
      P("sh-1", 0, shirts, "White poplin classic", "قميص بوبلين أبيض", "Beyaz poplin klasik", "Crisp collar and mother-of-pearl buttons.", "ياقة حادة وأزرار لؤلؤ.", "Keskin yaka ve sedef düğme.", 89),
      P("sh-2", 1, shirts, "Blue micro-stripe", "قميص أزرق مخطط دقيق", "Mavi mikro çizgili", "Boardroom-ready cotton blend.", "مزيج قطني جاهز للاجتماعات.", "Toplantıya hazır pamuk karışımı.", 95),
      P("sh-3", 2, shirts, "French cuff twill", "قميص تويل أكمام فرنسية", "Fransız manşetli dimi", "Twin cuffs for evening events.", "أكمام مزدوجة لفعاليات المساء.", "Akşam etkinlikleri için çift manşet.", 110),
      P("sh-4", 3, shirts, "Oxford button-down", "أوكسفورد بأزرار", "Oxford düğmeli", "Soft roll collar casual Fridays.", "ياقة ناعمة للجمعة غير الرسمي.", "Casual cuma için yumuşak yaka.", 79),
      P("sh-5", 4, shirts, "Linen summer shirt", "قميص كتان صيفي", "Keten yaz gömleği", "Breathable open weave.", "نسيج مفتوح قابل للتنفس.", "Nefes alan açık dokuma.", 85),
      P("sh-6", 5, shirts, "Evening black shirt", "قميص أسود سهرة", "Siyah akşam gömleği", "Matte black for layered looks.", "أسود مطفي للطبقات.", "Katmanlı görünüm için mat siyah.", 99),
    ],
  },
];

const OUTERWEAR_CATALOGS: CategoryData[] = [
  {
    id: "demo-outerwear",
    nameAr: "الملابس الخارجية",
    nameEn: "Outerwear",
    nameTr: "Dış giyim",
    imageUrl: px(1043474, 1600),
    products: [
      P("ow-1", 0, [1043474, 532220, 1301907], "Wool car coat", "معطف صوفي قصير", "Yün car coat", "Mid-thigh length for commutes.", "طول فخذ وسط للتنقل.", "İşe gidiş için orta uyluk boyu.", 429),
      P("ow-2", 1, [1043474, 532220, 1301907], "Technical parka", "باركا تقنية", "Teknik parka", "Water-resistant shell with quilt lining.", "غلاف مقاوم للماء مع بطانة مبطنة.", "Kapitoneli astarlı su itici kabuk.", 459),
      P("ow-3", 2, [1043474, 532220, 1301907], "Cashmere overcoat", "معطف كشمير", "Kaşmir palto", "Full-length luxury face.", "وجه فاخر بطول كامل.", "Tam boy lüks yüzey.", 899),
      P("ow-4", 3, [1043474, 532220, 1301907], "Quilted liner jacket", "جاكيت مبطن", "Kapitoneli astar", "Layer under topcoats.", "طبقة تحت المعاطف.", "Palto altına katman.", 249),
      P("ow-5", 4, [1043474, 532220, 1301907], "Leather bomber", "جاكيت جلدي", "Deri bomber", "Trim fit for evening wear.", "قص ضيق للسهرة.", "Akşam için dar kesim.", 520),
      P("ow-6", 5, [1043474, 532220, 1301907], "Field jacket cotton", "جاكيت قطني ميداني", "Saha ceketi pamuk", "Utility pockets and storm flap.", "جيوب عملية ولفة عاصفة.", "Fırtına kapaklı utilite cepler.", 289),
    ],
  },
];

export const PRODUCT_DEPARTMENT_VALUES = [
  "suits",
  "jeans",
  "shirts",
  "outerwear",
] as const;

export type ProductDepartmentValue = (typeof PRODUCT_DEPARTMENT_VALUES)[number];

export const CATALOGS_BY_DEPARTMENT: Record<
  ProductDepartmentValue,
  CategoryData[]
> = {
  suits: DEMO_PRODUCT_CATALOGS,
  jeans: JEANS_CATALOGS,
  shirts: SHIRTS_CATALOGS,
  outerwear: OUTERWEAR_CATALOGS,
};

export function departmentTabsForLang(lang: "ar" | "en" | "tr") {
  const map: Record<ProductDepartmentValue, { en: string; ar: string; tr: string }> = {
    suits: { en: "Suits", ar: "البدل", tr: "Takım elbise" },
    jeans: { en: "Jeans", ar: "الجينز", tr: "Kot" },
    shirts: { en: "Shirts", ar: "القمصان", tr: "Gömlek" },
    outerwear: { en: "Outerwear", ar: "الملابس الخارجية", tr: "Dış giyim" },
  };
  return PRODUCT_DEPARTMENT_VALUES.map((value) => ({
    value,
    title:
      lang === "ar"
        ? map[value].ar
        : lang === "tr"
          ? map[value].tr
          : map[value].en,
  }));
}
