from fields import *
use_repo("tw-hilal")
KEYS = {"hilal-hero": "2bf5e09a-feaa-5059-a034-e776de9424ad", "hilal-ticker": "f4b8d233-a261-5bb6-8fbc-4c4e32a7e935", "hilal-countdown": "eca9e4fb-bc14-5446-9066-8b04faf9f09f",
        "hilal-greeting": "42c2519b-ce7e-5937-9994-de4422c505fa", "hilal-offers": "d9cbc082-2480-5873-8010-35b710c884b0"}
ENGINE = lambda: [RADIO("override", "🌙 المناسبة", [("auto", "تلقائي حسب التقويم (الحالية أو القادمة)")] + OCCS), NUM("lead_days", "🧠 ابدأ «قرّبت المناسبة» قبلها بـ (أيام)", 14, 0, 45)]
PAL = lambda: [SW("custom_palette", "🎨 ألوان مخصصة بدل ألوان المناسبة التلقائية", False), COLOR("color1", "اللون الأساسي", "#1d1640"), COLOR("color2", "اللون الذهبي", "#e7c27a"), COLOR("color3", "لون النص", "#f6efe0")]
AUTO = "(اتركه فارغاً لنص المناسبة التلقائي)"
hero = dict(title="هلال · بانر المناسبة", icon="sicon-moon", name="hilal-hero", fields=ENGINE() + [
    T("eyebrow", f"السطر العلوي {AUTO}", "", mx=50, ph="✦ رمضان كريم"), T("title", f"العنوان {AUTO}", "", mx=90, ph="كل احتياجات الشهر في مكان واحد"), TA("subtitle", f"الوصف {AUTO}", "", mx=220, ph="جهّز سفرتك وهداياك قبل الزحمة"),
    IMG("image", "صورة البانر", media("hero-luxury.jpg")), RADIO("frame", "إطار الصورة", [("arch", "قوس شرقي"), ("round", "دائري"), ("none", "بدون إطار")]),
    T("button", "نص الزر", "تسوّق عروض المناسبة", mx=30), URL("link", "رابط الزر"), T("button2", "زر ثانٍ (اختياري)", "شاهد الهدايا", mx=30), URL("link2", "رابط الزر الثاني"),
    SW("chip_days", "شارة «باقي X يوم» قبل المناسبة", True), SW("chip_date", "التاريخ الهجري والميلادي", True), SW("decor", "زينة المناسبة المتحركة (فوانيس، نجوم، أعلام…)", True),
    SW("show_products", "منتجات عائمة من عروض متجرك", True)] + SRC("offers", 2, 3)[:2] + [NUM("height", "الارتفاع (px)", 520, 320, 820), NUM("headline_size", "حجم العنوان (px)", 64, 30, 100)] + PAL() + DESIGN(anim="zoom"))
ticker = dict(title="هلال · شريط الإعلانات", icon="sicon-megaphone", name="hilal-ticker", fields=ENGINE() + [
    SW("auto_line", "🧠 أضف تهنئة المناسبة الحالية تلقائياً", True),
    COLL("messages", "الرسائل", [ICON("icon", "الأيقونة", "sparkle"), T("text", "الرسالة", "رسالة جديدة", mx=120), T("coupon", "كود (اختياري)", ml=False, mx=30), URL("link", "رابط (اختياري)")],
         [{"icon": ICONV("truck"), "text": "مثال: اكتب هنا عرض الشحن في متجرك"}, {"icon": ICONV("gift"), "text": "مثال: اكتب هنا ميزة متجرك"}, {"icon": ICONV("lock"), "text": "دفع آمن بمدى وApple Pay وتقسيط"}], mx=12, item="رسالة"),
    RADIO("motion", "طريقة العرض", [("marquee", "نص متحرك مستمر"), ("rotate", "رسالة تلو الأخرى"), ("static", "ثابت")]), NUM("speed", "مدة الدورة (ثانية)", 30, 6, 90), NUM("rotate_every", "مدة كل رسالة في وضع التبديل (ثانية)", 4, 2, 15),
    RADIO("position", "المكان", [("static", "داخل الصفحة"), ("sticky", "ثابت أعلى الشاشة")]), SW("closable", "زر إغلاق", True), NUM("remember_days", "لا يظهر بعد الإغلاق لمدة (أيام)", 1, 0, 30)] + PAL() + DESIGN())
countdown = dict(title="هلال · عدّاد العروض", icon="sicon-time", name="hilal-countdown", fields=ENGINE() + [
    RADIO("mode", "العدّ إلى", [("occasion", "🧠 نهاية المناسبة الحالية أو بداية القادمة (تلقائي)"), ("custom", "تاريخ ووقت تحدده"), ("midnight", "نهاية اليوم (عرض يومي)")]),
    T("end", "تاريخ انتهاء العرض (للوضع المخصص) بصيغة 2026-12-31 23:59", "2026-12-31 23:59", ml=False, mx=16, ph="2026-12-31 23:59"),
    T("eyebrow", "السطر العلوي", "⏳ العرض لفترة محدودة", mx=50), T("title", f"العنوان {AUTO}", "", mx=80, ph="عروض العيد تنتهي خلال"), TA("subtitle", "الوصف", "خصومات حقيقية على منتجات مختارة، تنتهي مع العدّاد", mx=200),
    T("coupon", "كود الخصم (اختياري)", ml=False, mx=30, ph="EID15"), T("button", "نص الزر", "تسوّق العروض", mx=30), URL("link", "رابط الزر"),
    RADIO("style", "شكل العدّاد", [("boxes", "مربعات فاخرة"), ("flip", "بطاقات قلابة"), ("ring", "دوائر تقدّم")]), SW("show_seconds", "إظهار الثواني", True),
    SW("show_products", "عرض منتجات العروض تحت العدّاد", True)] + SRC("offers", 4, 8)[:3] + [
    RADIO("after", "بعد انتهاء العدّاد", [("message", "اعرض رسالة"), ("hide", "أخفِ العنصر")]), T("ended_text", "رسالة الانتهاء", "انتهى العرض، تابعنا لعروض جاية قريب ✨", mx=100)] + PAL() + DESIGN(theme="midnight", align="center"))
greeting = dict(title="هلال · بطاقة تهنئة تفاعلية", icon="sicon-mail", name="hilal-greeting", fields=ENGINE() + [
    T("title", f"عنوان البطاقة {AUTO}", "", mx=60, ph="عيدكم مبارك"), TA("message", "رسالة التهنئة", "كل عام وأنتم بخير، وعساكم من عوّاده. هذي هدية صغيرة منّا لكم 💛", mx=300),
    SW("personal", "خانة «اكتب اسم من تهديه» لتخصيص البطاقة", True), T("name_placeholder", "نص خانة الاسم", "اكتب اسم الشخص اللي تبي تهنّيه", mx=60),
    T("from_label", "التوقيع", "فريق المتجر", mx=40), T("coupon", "كود الهدية (يظهر عند فتح الهدية)", ml=False, mx=30, ph="GIFT10"), T("gift_label", "نص زر الهدية", "افتح هديتك 🎁", mx=30), T("gift_text", "وصف الهدية", "خصم خاص لك ولمن تحب", mx=80),
    SW("share", "زر مشاركة البطاقة على واتساب", True), SW("copy_link", "زر نسخ الرابط", True), RADIO("paper", "ورق البطاقة", [("ivory", "عاجي"), ("rose", "وردي ناعم"), ("mint", "نعناعي"), ("sky", "سماوي")]),
    SW("stamp", "طابع المناسبة على البطاقة", True)] + DESIGN(theme="light", align="center"))
offers = dict(title="هلال · عروض المناسبة", icon="sicon-discount-coupon", name="hilal-offers", fields=ENGINE() + [
    T("eyebrow", f"السطر العلوي {AUTO}", "", mx=40, ph="عروض رمضان"), T("title", "العنوان", "مختارات المناسبة بأسعار تفرحك", mx=90), TA("subtitle", "الوصف", "خصومات حقيقية من متجرنا، مرتبة من الأكبر توفيراً", mx=220),
    T("ribbon", "شريط على البطاقات", "مختار للمناسبة", mx=30)] + SRC("offers", 8, 24) + [
    SW("tabs", "تبويبات: الكل / الأكبر خصماً / أقل سعراً", True), SW("show_saving", "إظهار التوفير بالريال", True), SW("quick_add", "زر إضافة سريعة", True),
    RADIO("layout", "العرض", [("grid", "شبكة"), ("rail", "شريط أفقي بالسحب")]), NUM("cols", "أعمدة الكمبيوتر", 4, 2, 6), NUM("mcols", "أعمدة الجوال", 2, 1, 3),
    T("button", "زر أسفل القسم", "كل العروض", mx=30), URL("link", "رابط الزر")] + PAL() + DESIGN())
build("tw-hilal", {"ar": "هلال — عناصر المواسم والمناسبات", "en": "Hilal — Seasons & Occasions Components"},
      {"ar": "5 عناصر مختلفة تحوّل متجرك لأجواء المناسبة تلقائياً من تقويم أم القرى (رمضان، العيدين، اليوم الوطني، يوم التأسيس، الجمعة البيضاء…): بانر احتفالي بزينة متحركة ومنتجات عائمة، شريط إعلانات متحرك بأيقونات وأكواد، عدّاد عروض لنهاية المناسبة أو لتاريخك، بطاقة تهنئة تفاعلية يكتب فيها العميل اسم من يهديه ويفتح هديته ويشاركها، وعروض المناسبة بخصومات متجرك الحقيقية.",
       "en": "5 distinct components that switch your store to the current occasion automatically from the Umm al-Qura calendar: a festive banner with animated decor and floating products, an announcement ticker with icons and codes, an offer countdown, an interactive greeting card shoppers personalise, open and share, and occasion offers built from your real discounts."},
      [hero, ticker, countdown, greeting, offers], repo="tw-hilal", keys=KEYS, tpl="c655f2f9-857c-527c-9249-23b695738ce6")
