import { createContext, useContext, useEffect, useState } from "react";

const LanguageContext = createContext(null);

/**
 * قاموس التدويل — يغطي رحلة المشتري الأساسية (عربي RTL + إنجليزي LTR)
 */
const dict = {
  ar: {
    discover: "اكتشف", search: "بحث", categories: "الفئات", cart: "السلة", wishlist: "المفضلة", orders: "طلباتي",
    addToCart: "أضف للسلة", buyNow: "اشترِ الآن", checkout: "إتمام الشراء", continueShopping: "مواصلة التسوق",
    total: "الإجمالي", shipping: "الشحن", subtotal: "المنتجات", price: "السعر", free: "مجاني",
    emptyCart: "سلتك فارغة", emptyCartHint: "لسه ماضفتش أي منتج — اكتشف أجمل قطع التراث المصري!",
    startShopping: "ابدأ التسوق", bestSellers: "الأكثر مبيعًا", all: "الكل",
    authenticity: "شهادة أصالة", escrow: "ضمان مالي", trackOrder: "تتبّع", reorder: "إعادة الطلب",
    review: "أضف تقييمًا", currency: "ج.م", browseByType: "تصفّح حسب النوع", selection: "مختارات أصالة هب",
    quantity: "الكمية", remove: "حذف", orderSummary: "ملخص الطلب", proceedCheckout: "إتمام الشراء",
    reviewsTitle: "تقييمات المشترين", productStory: "قصة القطعة", noResults: "لا توجد نتائج",
    filters: "الفلاتر", craftType: "نوع الحرفة", governorate: "المحافظة", artisanRating: "تقييم الحرفي",
    newest: "الأحدث", priceLow: "الأرخص أولاً", priceHigh: "الأغلى أولاً", topRated: "الأعلى تقييمًا",
    limited: "قطعة فريدة", listen: "اسمع", voiceMode: "وضع صوتي",
  },
  en: {
    discover: "Discover", search: "Search", categories: "Categories", cart: "Cart", wishlist: "Wishlist", orders: "My Orders",
    addToCart: "Add to Cart", buyNow: "Buy Now", checkout: "Checkout", continueShopping: "Continue Shopping",
    total: "Total", shipping: "Shipping", subtotal: "Items", price: "Price", free: "Free",
    emptyCart: "Your cart is empty", emptyCartHint: "Nothing added yet — discover the finest Egyptian heritage pieces!",
    startShopping: "Start Shopping", bestSellers: "Best Sellers", all: "All",
    authenticity: "Authenticity", escrow: "Escrow Protected", trackOrder: "Track", reorder: "Reorder",
    review: "Add Review", currency: "EGP", browseByType: "Browse by Type", selection: "Asala Hub Picks",
    quantity: "Quantity", remove: "Remove", orderSummary: "Order Summary", proceedCheckout: "Proceed to Checkout",
    reviewsTitle: "Customer Reviews", productStory: "The Story", noResults: "No results found",
    filters: "Filters", craftType: "Craft Type", governorate: "Governorate", artisanRating: "Artisan Rating",
    newest: "Newest", priceLow: "Price: Low to High", priceHigh: "Price: High to Low", topRated: "Top Rated",
    limited: "Limited Edition", listen: "Listen", voiceMode: "Voice Mode",
  },
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => localStorage.getItem("asala_lang") || "ar");
  useEffect(() => {
    localStorage.setItem("asala_lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  const t = (key) => (dict[lang] && dict[lang][key]) || dict.ar[key] || key;
  const toggleLang = () => setLang((l) => (l === "ar" ? "en" : "ar"));
  const isRTL = lang === "ar";
  return <LanguageContext.Provider value={{ lang, setLang, toggleLang, t, isRTL }}>{children}</LanguageContext.Provider>;
};

export const useLang = () => useContext(LanguageContext);
