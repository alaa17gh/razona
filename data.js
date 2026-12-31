// كل نصوص الموقع والأسعار هنا. All copy, prices and settings live here.

// رقم واتساب بالصيغة الدولية من دون + مثل 9647701234567
// فارغ = يفتح واتساب ويترك للزائر اختيار المستلم (وضع العرض)
export const WHATSAPP = '';
export const SHOWN_PHONE = '0770 000 0000';

export const PLAN = { minDown: 10, maxDown: 60, down: 25, minYears: 1, maxYears: 10, years: 5 };

export const UNITS = [
  { id: 'a2', price: 180, area: 120, beds: 2, baths: 1, ar: 'شقة بغرفتي نوم', en: 'Two-bedroom apartment',
    noteAr: 'تناسب عائلة صغيرة، ومطبخها منفصل عن غرفة المعيشة.', noteEn: 'For a small family, with the kitchen closed off from the living room.',
    floors: [{ w: 12, h: 10, rooms: [
      ['living', 0, 0, 7, 5.2], ['kitchen', 7, 0, 5, 3.2], ['wc', 7, 3.2, 3, 2], ['store', 10, 3.2, 2, 2],
      ['hall', 0, 5.2, 12, 1.4], ['master', 0, 6.6, 4.8, 3.4], ['bath', 4.8, 6.6, 2.4, 3.4], ['bed', 7.2, 6.6, 4.8, 3.4]] }] },
  { id: 'a3', price: 248, area: 160, beds: 3, baths: 2, ar: 'شقة بثلاث غرف نوم', en: 'Three-bedroom apartment',
    noteAr: 'غرفة طعام بين المعيشة والمطبخ، ونافذة مقوّسة بارتفاع الطابق.', noteEn: 'A dining room between living and kitchen, and a floor-height arched window.',
    floors: [{ w: 16, h: 10, rooms: [
      ['living', 0, 0, 7, 5], ['dining', 7, 0, 4, 5], ['kitchen', 11, 0, 5, 5], ['hall', 0, 5, 13, 1.5], ['wc', 13, 5, 3, 1.5],
      ['master', 0, 6.5, 5, 3.5], ['bath', 5, 6.5, 2.5, 3.5], ['bed', 7.5, 6.5, 4.25, 3.5], ['bed', 11.75, 6.5, 4.25, 3.5]] }] },
  { id: 'a4', price: 336, area: 210, beds: 4, baths: 3, ar: 'شقة بأربع غرف نوم', en: 'Four-bedroom apartment',
    noteAr: 'غرفة استقبال مستقلة للضيوف قرب المدخل.', noteEn: 'A separate guest reception close to the front door.',
    floors: [{ w: 17.5, h: 12, rooms: [
      ['guest', 0, 0, 5, 5], ['living', 5, 0, 7.5, 5], ['kitchen', 12.5, 0, 5, 5], ['hall', 0, 5, 11.5, 2], ['wc', 11.5, 5, 3, 2], ['store', 14.5, 5, 3, 2],
      ['master', 0, 7, 5, 5], ['bath', 5, 7, 2.5, 5], ['bed', 7.5, 7, 3.4, 5], ['bed', 10.9, 7, 3.4, 5], ['bed', 14.3, 7, 3.2, 5]] }] },
  { id: 'v', price: 690, area: 300, beds: 4, baths: 4, ar: 'فيلا من طابقين', en: 'Two-storey villa',
    noteAr: 'حديقة ومرأب خاصان، وشرفة واسعة في الطابق الأول.', noteEn: 'Private garden and garage, with a terrace upstairs.',
    floors: [
      { w: 15, h: 10, rooms: [['guest', 0, 0, 5, 4.6], ['living', 5, 0, 6, 4.6], ['kitchen', 11, 0, 4, 4.6], ['hall', 0, 4.6, 8, 1.8], ['stairs', 8, 4.6, 4, 1.8], ['wc', 12, 4.6, 3, 1.8],
        ['dining', 0, 6.4, 5, 3.6], ['family', 5, 6.4, 6, 3.6], ['garage', 11, 6.4, 4, 3.6]] },
      { w: 15, h: 10, rooms: [['master', 0, 0, 6, 4.6], ['bath', 6, 0, 3, 4.6], ['bed', 9, 0, 6, 4.6], ['hall', 0, 4.6, 8, 1.8], ['stairs', 8, 4.6, 4, 1.8], ['bath', 12, 4.6, 3, 1.8],
        ['bed', 0, 6.4, 5, 3.6], ['terrace', 5, 6.4, 5, 3.6], ['bed', 10, 6.4, 5, 3.6]] }] },
];

export const ROOMS = {
  living: ['المعيشة', 'Living'], kitchen: ['المطبخ', 'Kitchen'], wc: ['دورة مياه', 'WC'], store: ['مخزن', 'Store'], hall: ['ممر', 'Hall'],
  master: ['النوم الرئيسي', 'Master'], bath: ['حمام', 'Bath'], bed: ['غرفة نوم', 'Bedroom'], dining: ['الطعام', 'Dining'], guest: ['الاستقبال', 'Guests'],
  stairs: ['الدرج', 'Stairs'], family: ['العائلة', 'Family'], garage: ['مرأب', 'Garage'], terrace: ['شرفة', 'Terrace'],
};

export const EXTERIOR = [
  ['hero', 'الواجهة الرئيسية والبركة الطويلة', 'The main front and the long pool'],
  ['aerial', 'المجمع على منعطف دجلة', 'The complex on the bend of the Tigris'],
  ['villas', 'شارع الفيلات', 'The villa street'],
  ['arches', 'رازونات الواجهة بحواف من البلاط القاشاني', 'Facade niches edged in turquoise tile'],
  ['river', 'الممشى النهري عند الغروب', 'The riverside walk at sunset'],
];

export const INTERIOR = [
  ['living', 'غرفة المعيشة', 'Living room', 'نافذة مقوّسة كاملة تطلّ على النهر.', 'A full arched window over the river.'],
  ['kitchen', 'المطبخ والطعام', 'Kitchen and dining', 'مائدة لثمانية أشخاص، ومشبّك خشبي يخفّف أشعة الشمس.', 'A table for eight, and a timber screen that breaks the sun.'],
  ['bedroom', 'غرفة النوم الرئيسية', 'Master bedroom', 'جدار من الشناشيل خلف السرير، وباب يفتح على الشرفة.', 'A shanasheel wall behind the bed and a door to the balcony.'],
  ['lobby', 'مدخل البرج', 'Tower lobby', 'استقبال وحراسة على مدار الساعة.', 'Reception and security around the clock.'],
];

// x,y نسبة مئوية من صورة المخطط. Percent position on plan.webp
export const PLACES = [
  { id: 'towers', x: 50, y: 21, img: 'hero', ar: 'البرجان', en: 'The two towers', dAr: '30 طابقاً في كل برج، و360 شقة من غرفتي نوم إلى أربع، وجسر يصل بينهما.', dEn: '30 floors each, 360 apartments from two to four bedrooms, joined by a bridge.', unit: 'a3' },
  { id: 'villas', x: 16.5, y: 53, img: 'villas', ar: 'الفيلات', en: 'The villas', dAr: '64 فيلا لكل منها حديقة ومرأب، على شوارع داخلية هادئة.', dEn: '64 villas, each with a garden and garage, on quiet inner streets.', unit: 'v' },
  { id: 'pool', x: 76.5, y: 67, img: 'pool', ar: 'النادي والمسبح', en: 'Club and pool', dAr: 'مسبح للعائلات وآخر للأطفال، وقاعة رياضية للسكان.', dEn: 'A family pool, a children’s pool and a gym for residents.' },
  { id: 'school', x: 22, y: 20, img: 'school', ar: 'المدرسة', en: 'The school', dAr: 'روضة ومدرسة ابتدائية بساحة مظللة وملعب، يصل إليها الطفل سيراً على الأقدام.', dEn: 'Kindergarten and primary with a shaded yard and pitch, within a child’s walk.' },
  { id: 'mosque', x: 20, y: 84, img: 'mosque', ar: 'الجامع', en: 'The mosque', dAr: 'قبة من القاشاني وحديقة، على بُعد دقائق من كل بيت.', dEn: 'A turquoise dome and a garden, minutes from every home.' },
  { id: 'park', x: 70, y: 20, img: 'park', ar: 'المتنزه', en: 'The park', dAr: 'نخيل ومسارات للمشي وساحة ألعاب بين البيوت.', dEn: 'Palms, walking paths and a playground between the homes.' },
  { id: 'river', x: 85, y: 43, img: 'river', ar: 'الممشى النهري', en: 'Riverside walk', dAr: 'ممشى على ضفة دجلة، مفتوح للسكان ليلاً ونهاراً.', dEn: 'A walk along the Tigris, open to residents day and night.' },
];

export const SERVICES = [
  ['كهرباء مستمرة من مولدات مركزية', 'Constant power from central generators'],
  ['بوابة واحدة وحراسة على مدار الساعة', 'One gate, guarded 24 hours'],
  ['محطة لتنقية المياه', 'On-site water treatment'],
  ['موقفان للسيارات لكل وحدة', 'Two parking spaces per home'],
  ['أسواق وصيدلية', 'Shops and a pharmacy'],
  ['إنترنت بالألياف الضوئية', 'Fibre internet'],
];

export const T = {
  ar: {
    title: 'رازونة | مجمع سكني على دجلة', name: 'رازونة',
    skipLink: 'انتقل إلى المحتوى', menu: 'القائمة',
    nAbout: 'المشروع', nExt: 'من الخارج', nMap: 'الخريطة', nUnits: 'الوحدات', nInt: 'من الداخل', nBook: 'احجز زيارة', lang: 'English',
    start: 'شاهد رازونة تُبنى', mute: 'كتم الصوت', unmute: 'تشغيل الصوت', skip: 'تخطي الفيلم', replay: 'أعد الفيلم',
    heroP: 'برجان و64 فيلا على ضفة دجلة في بغداد، بواجهات من أقواس الحجر وخشب الشناشيل.', heroC: 'اختر بيتك',
    aH: 'بيتٌ يبدأ من قوس في الجدار',
    aP1: 'الرازونة تجويف مقوّس في جدار البيت البغدادي القديم، يوضع فيه الفانوس والكتب وصور العائلة.',
    aP2: 'أخذنا الشكل نفسه وكبّرناه: كل شرفة في البرجين رازونة بارتفاع طابقين، تظلّل الزجاج صيفاً وتترك متّسعاً للنباتات.',
    s1: 'شقة', s2: 'فيلا', s3: 'طابقاً في كل برج', s4: 'من المساحة حدائق',
    eH: 'المجمع من الخارج', prev: 'السابق', next: 'التالي', pause: 'أوقف تبديل الصور', resume: 'شغّل تبديل الصور',
    mH: 'اضغط على المكان الذي تريد معرفته', seeUnit: 'اعرض الوحدة',
    uH: 'اختر الوحدة', area: 'المساحة', beds: 'غرف النوم', baths: 'الحمامات', price: 'السعر', m2: 'م²', mil: 'مليون دينار', ground: 'الأرضي', first: 'الأول', calcThis: 'احسب قسط هذه الوحدة', planAlt: 'مخطط', sizeH: 'مساحات الغرف', room: 'الغرفة', dims: 'الأبعاد', mt: 'م', total: 'المجموع',
    cH: 'كم يبلغ القسط الشهري؟', cUnit: 'الوحدة', cDown: 'الدفعة الأولى', cYears: 'مدة التقسيط', year: ['سنة', 'سنتان', 'سنوات', 'سنة'], monthly: 'القسط الشهري', iqd: 'دينار', downAmt: 'الدفعة الأولى', rest: 'المبلغ المتبقي', months: 'عدد الأقساط', cNote: 'الحساب من دون فوائد، والأسعار تجريبية.', cBook: 'احجز زيارة لهذه الوحدة',
    iH: 'المجمع من الداخل', svH: 'خدمات المجمع',
    bH: 'تفضّل بزيارة المكان', bP: 'اكتب اسمك واليوم المناسب لك، وسنفتح لك واتساب برسالة جاهزة.', fName: 'الاسم', fPhone: 'رقم الهاتف', fUnit: 'الوحدة', fDate: 'يوم الزيارة', fNote: 'ملاحظة (اختياري)', send: 'افتح واتساب',
    eName: 'اكتب اسمك.', ePhone: 'اكتب رقماً عراقياً مثل 07701234567.', eDate: 'اختر تاريخ اليوم أو يوماً بعده.', sent: 'فُتح واتساب وفيه رسالتك. اضغط زر الإرسال هناك.',
    waHi: 'مرحباً، أودّ حجز زيارة إلى مجمع رازونة',
    foot: 'مجمع سكني على ضفة دجلة، بغداد.', demo: 'رازونة مشروع خيالي للعرض. الصور والفيلم مولّدة بالذكاء الاصطناعي، والأسعار والأرقام للتوضيح فقط.', follow: 'تابعنا',
  },
  en: {
    title: 'RAZONA | Homes on the Tigris', name: 'RAZONA',
    skipLink: 'Skip to content', menu: 'Menu',
    nAbout: 'The project', nExt: 'Outside', nMap: 'Map', nUnits: 'Homes', nInt: 'Inside', nBook: 'Book a visit', lang: 'العربية',
    start: 'Watch Razona being built', mute: 'Mute', unmute: 'Sound on', skip: 'Skip film', replay: 'Replay film',
    heroP: 'Two towers and 64 villas on the Tigris in Baghdad, faced with stone arches and shanasheel timber.', heroC: 'Choose your home',
    aH: 'A home that starts with an arch in the wall',
    aP1: 'A razona is the arched niche in the wall of an old Baghdadi house, where the lantern, the books and the family photos go.',
    aP2: 'We took that shape and made it bigger. Every balcony in the towers is a two-storey razona that shades the glass in summer and leaves room for plants.',
    s1: 'apartments', s2: 'villas', s3: 'floors in each tower', s4: 'of the land is garden',
    eH: 'The complex from outside', prev: 'Previous', next: 'Next', pause: 'Stop changing pictures', resume: 'Start changing pictures',
    mH: 'Tap the place you want to know about', seeUnit: 'See this home',
    uH: 'Choose a home', area: 'Area', beds: 'Bedrooms', baths: 'Bathrooms', price: 'Price', m2: 'm²', mil: 'million IQD', ground: 'Ground', first: 'First', calcThis: 'Work out the instalment', planAlt: 'Floor plan', sizeH: 'Room sizes', room: 'Room', dims: 'Dimensions', mt: 'm', total: 'Total',
    cH: 'What would you pay each month?', cUnit: 'Home', cDown: 'Down payment', cYears: 'Pay over', year: ['year', 'years', 'years', 'years'], monthly: 'Monthly instalment', iqd: 'IQD', downAmt: 'Down payment', rest: 'Remaining', months: 'Instalments', cNote: 'Interest-free calculation with sample prices.', cBook: 'Book a visit for this home',
    iH: 'The complex from inside', svH: 'Services on site',
    bH: 'Come and see it', bP: 'Tell us your name and a day that suits you. We open WhatsApp with the message ready.', fName: 'Name', fPhone: 'Phone number', fUnit: 'Home', fDate: 'Day of visit', fNote: 'Note (optional)', send: 'Open WhatsApp',
    eName: 'Enter your name.', ePhone: 'Enter an Iraqi number such as 07701234567.', eDate: 'Pick today or a later day.', sent: 'WhatsApp is open with your message. Press send there.',
    waHi: 'Hello, I would like to book a visit to Razona',
    foot: 'Homes on the Tigris, Baghdad.', demo: 'Razona is a fictional showcase project. Images and film are AI-generated; prices and figures are samples only.', follow: 'Follow us',
  },
};
