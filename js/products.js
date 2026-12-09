/* UstaMarket — mahsulotlar katalogi.
 * Narxlar va mavjudlik NAMUNAVIY qiymatlar. O‘zgartirgach: npm run sync-catalog
 */
window.UM = window.UM || {};
UM.CATEGORIES = [
 {
  "id": "hammers",
  "icon": "🔨",
  "name": {
   "uz": "Bolg‘alar",
   "ru": "Молотки",
   "en": "Hammers"
  }
 },
 {
  "id": "axes",
  "icon": "🪓",
  "name": {
   "uz": "Bolta va kesuvchi asboblar",
   "ru": "Топоры и режущий инструмент",
   "en": "Axes & Cutting Tools"
  }
 },
 {
  "id": "petrol",
  "icon": "⛓️",
  "name": {
   "uz": "Benzinli arralar",
   "ru": "Бензопилы",
   "en": "Petrol Chainsaws"
  }
 },
 {
  "id": "electric",
  "icon": "⚡",
  "name": {
   "uz": "Elektr arralar",
   "ru": "Электропилы",
   "en": "Electric Saws"
  }
 },
 {
  "id": "handsaws",
  "icon": "🪚",
  "name": {
   "uz": "Qo‘l arralari",
   "ru": "Ручные пилы",
   "en": "Hand Saws"
  }
 },
 {
  "id": "grinders",
  "icon": "🛠️",
  "name": {
   "uz": "Elektr bolgarkalar",
   "ru": "Электрические болгарки (УШМ)",
   "en": "Electric Angle Grinders"
  }
 },
 {
  "id": "sanders",
  "icon": "⚙️",
  "name": {
   "uz": "Silliqlash uskunalari",
   "ru": "Шлифовальное оборудование",
   "en": "Grinding & Sanding Tools"
  }
 },
 {
  "id": "mastersets",
  "icon": "🧰",
  "name": {
   "uz": "Usta asboblari to‘plamlari",
   "ru": "Наборы инструментов мастера",
   "en": "Master Tool Sets"
  }
 },
 {
  "id": "wrenchsets",
  "icon": "🔧",
  "name": {
   "uz": "Kalitlar to‘plami",
   "ru": "Наборы ключей",
   "en": "Wrench & Socket Sets"
  }
 },
 {
  "id": "casedsets",
  "icon": "💼",
  "name": {
   "uz": "G‘ilofli asboblar to‘plami",
   "ru": "Наборы инструмента в кейсе",
   "en": "Cased Tool Sets"
  }
 },
 {
  "id": "other",
  "icon": "🔩",
  "name": {
   "uz": "Boshqa ustachilik jihozlari",
   "ru": "Прочие инструменты",
   "en": "Other Workshop Tools"
  }
 }
];
UM.PRODUCTS = [
{"id": 1, "code": "UM-HM-001", "cat": "hammers", "price": 45000, "image": "assets/images/hammers-01.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Mini tirnoqchi bolg‘a 8 oz", "ru": "Мини-молоток-гвоздодёр 8 oz", "en": "Mini Claw Hammer 8 oz"}, "desc": {"uz": "Qisqa, ixcham model, rezinali qulay tutqich", "ru": "Короткая компактная модель с удобной резиновой рукояткой", "en": "Short, compact model with a comfortable rubber grip"}},
{"id": 2, "code": "UM-HM-002", "cat": "hammers", "price": 65000, "image": "assets/images/hammers-02.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Slesar bolg‘asi, fiberglass dasta", "ru": "Слесарный молоток, фибергласс", "en": "Fitter's Hammer, Fiberglass Handle"}, "desc": {"uz": "Slesarlik va ta’mirlash ishlari uchun, qizil-qora dasta", "ru": "Для слесарных и ремонтных работ, красно-чёрная ручка", "en": "For metalwork and repairs, red-black handle"}},
{"id": 3, "code": "UM-HM-003", "cat": "hammers", "price": 72000, "image": "assets/images/hammers-03.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Tirnoqchi bolg‘a, qizil dasta", "ru": "Молоток-гвоздодёр, красная ручка", "en": "Claw Hammer, Red Handle"}, "desc": {"uz": "Mix sug‘urish uchun tirnoqli, bardoshli dasta", "ru": "С гвоздодёром и прочной рукояткой", "en": "Claw for pulling nails, durable handle"}},
{"id": 4, "code": "UM-HM-004", "cat": "hammers", "price": 98000, "image": "assets/images/hammers-04.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Tirnoqchi bolg‘a, uzun dasta", "ru": "Молоток-гвоздодёр, длинная ручка", "en": "Claw Hammer, Long Handle"}, "desc": {"uz": "Uzun fiberglass dasta, qurilish ishlari uchun", "ru": "Длинная фибергласовая ручка для строительных работ", "en": "Long fiberglass handle for construction work"}},
{"id": 5, "code": "UM-HM-005", "cat": "hammers", "price": 55000, "image": "assets/images/hammers-05.jpg", "stock": "low", "isNew": false, "popular": false, "name": {"uz": "Tirnoqchi bolg‘a, yengil model", "ru": "Молоток-гвоздодёр, лёгкая модель", "en": "Claw Hammer, Light Model"}, "desc": {"uz": "Kundalik uy ishlari uchun yengil bolg‘a", "ru": "Лёгкий молоток для повседневных домашних работ", "en": "Lightweight hammer for everyday household jobs"}},
{"id": 6, "code": "UM-HM-006", "cat": "hammers", "price": 135000, "image": "assets/images/hammers-06.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Yaxlit po‘lat tirnoqchi bolg‘a", "ru": "Цельнометаллический молоток-гвоздодёр", "en": "All-Steel Claw Hammer"}, "desc": {"uz": "Yaxlit po‘latdan, sirpanmaydigan qora-sariq tutqich", "ru": "Цельная сталь, нескользящая чёрно-жёлтая рукоятка", "en": "One-piece steel body, non-slip black-yellow grip"}},
{"id": 7, "code": "UM-HM-007", "cat": "hammers", "price": 85000, "image": "assets/images/hammers-07.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Qurilish bolg‘asi, apelsin dasta", "ru": "Строительный молоток, оранжевая ручка", "en": "Construction Hammer, Orange Handle"}, "desc": {"uz": "Qurilish va tom ishlari uchun, qulay dasta", "ru": "Для строительных и кровельных работ, удобная ручка", "en": "For construction and roofing work, comfortable handle"}},
{"id": 8, "code": "UM-HM-008", "cat": "hammers", "price": 78000, "image": "assets/images/hammers-08.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Tirnoqchi bolg‘a, qizil fiberglass", "ru": "Молоток-гвоздодёр, красный фибергласс", "en": "Claw Hammer, Red Fiberglass"}, "desc": {"uz": "Zarbani yumshatadigan fiberglass dasta", "ru": "Фибергласовая ручка, смягчающая удар", "en": "Fiberglass handle that softens impact"}},
{"id": 9, "code": "UM-HM-009", "cat": "hammers", "price": 52000, "image": "assets/images/hammers-09.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Qisqa tirnoqchi bolg‘a", "ru": "Короткий молоток-гвоздодёр", "en": "Short Claw Hammer"}, "desc": {"uz": "Tor joylarda ishlash uchun qisqartirilgan model", "ru": "Укороченная модель для работы в тесных местах", "en": "Shortened model for tight spaces"}},
{"id": 10, "code": "UM-HM-010", "cat": "hammers", "price": 68000, "image": "assets/images/hammers-10.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Tirnoqchi bolg‘a, klassik shakl", "ru": "Молоток-гвоздодёр, классическая форма", "en": "Claw Hammer, Classic Shape"}, "desc": {"uz": "Klassik egilgan tirnoq, qizil-qora dasta", "ru": "Классический изогнутый гвоздодёр, красно-чёрная ручка", "en": "Classic curved claw, red-black handle"}},
{"id": 11, "code": "UM-HM-011", "cat": "hammers", "price": 89000, "image": "assets/images/hammers-11.jpg", "stock": "in", "isNew": false, "popular": true, "name": {"uz": "Tirnoqchi bolg‘a, firuza dasta", "ru": "Молоток-гвоздодёр, бирюзовая ручка", "en": "Claw Hammer, Teal Handle"}, "desc": {"uz": "Ergonomik firuza rangli dasta", "ru": "Эргономичная бирюзовая рукоятка", "en": "Ergonomic teal handle"}},
{"id": 12, "code": "UM-HM-012", "cat": "hammers", "price": 95000, "image": "assets/images/hammers-12.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Kuvalda, yog‘och dastali", "ru": "Кувалда с деревянной ручкой", "en": "Sledgehammer, Wooden Handle"}, "desc": {"uz": "Og‘ir ishlar uchun massiv po‘lat bosh", "ru": "Массивная стальная боёк для тяжёлых работ", "en": "Solid steel head for heavy-duty work"}},
{"id": 13, "code": "UM-AX-001", "cat": "axes", "price": 85000, "image": "assets/images/axes-01.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Tesha, yog‘och dastali", "ru": "Тесло с деревянной ручкой", "en": "Adze, Wooden Handle"}, "desc": {"uz": "Yog‘ochni yo‘nish va tekislash uchun", "ru": "Для тески и выравнивания древесины", "en": "For shaping and smoothing wood"}},
{"id": 14, "code": "UM-AX-002", "cat": "axes", "price": 92000, "image": "assets/images/axes-02.jpg", "stock": "out", "isNew": false, "popular": false, "name": {"uz": "Tesha, och rangli dasta", "ru": "Тесло, светлая ручка", "en": "Adze, Light Handle"}, "desc": {"uz": "Keng tig‘li, qulay dastali tesha", "ru": "Тесло с широким лезвием и удобной ручкой", "en": "Wide-blade adze with a comfortable handle"}},
{"id": 15, "code": "UM-AX-003", "cat": "axes", "price": 118000, "image": "assets/images/axes-03.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Bolta, yog‘och dastali", "ru": "Топор с деревянной ручкой", "en": "Axe, Wooden Handle"}, "desc": {"uz": "Klassik bolta, o‘tin va yog‘och tayyorlash uchun", "ru": "Классический топор для колки и заготовки дров", "en": "Classic axe for splitting and preparing firewood"}},
{"id": 16, "code": "UM-AX-004", "cat": "axes", "price": 48000, "image": "assets/images/axes-04.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Qo‘l ketmoni (motiga)", "ru": "Ручная мотыга", "en": "Hand Hoe"}, "desc": {"uz": "Bog‘ va tomorqa ishlari uchun kichik ketmon", "ru": "Небольшая мотыга для садовых работ", "en": "Small hoe for garden and yard work"}},
{"id": 17, "code": "UM-AX-005", "cat": "axes", "price": 52000, "image": "assets/images/axes-05.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Qo‘l ketmoni, ko‘k boshli", "ru": "Ручная мотыга, синий наконечник", "en": "Hand Hoe, Blue Head"}, "desc": {"uz": "Yengil qo‘l ketmoni, uzun yog‘och dasta", "ru": "Лёгкая ручная мотыга с длинной деревянной ручкой", "en": "Light hand hoe with a long wooden handle"}},
{"id": 18, "code": "UM-AX-006", "cat": "axes", "price": 125000, "image": "assets/images/axes-06.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Kichik bolta, fiberglass dasta", "ru": "Малый топор, фибергласовая ручка", "en": "Small Axe, Fiberglass Handle"}, "desc": {"uz": "Yengil, tez ishlatiladigan bolta", "ru": "Лёгкий и удобный топор", "en": "Light, easy-to-handle axe"}},
{"id": 19, "code": "UM-PS-001", "cat": "petrol", "price": 1450000, "image": "assets/images/petrol-01.jpg", "stock": "in", "isNew": false, "popular": true, "name": {"uz": "Benzinli arra, qizil", "ru": "Бензопила, красная", "en": "Petrol Chainsaw, Red"}, "desc": {"uz": "Uzun shinali, yirik ishlar uchun benzinli arra", "ru": "Бензопила с длинной шиной для крупных работ", "en": "Long-bar petrol chainsaw for larger jobs"}},
{"id": 20, "code": "UM-PS-002", "cat": "petrol", "price": 1350000, "image": "assets/images/petrol-02.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Benzinli arra, sariq", "ru": "Бензопила, жёлтая", "en": "Petrol Chainsaw, Yellow"}, "desc": {"uz": "Bog‘ va hovli ishlari uchun benzinli arra", "ru": "Бензопила для садовых и дворовых работ", "en": "Petrol chainsaw for garden and yard work"}},
{"id": 21, "code": "UM-PS-003", "cat": "petrol", "price": 980000, "image": "assets/images/petrol-03.jpg", "stock": "in", "isNew": true, "popular": false, "name": {"uz": "Qisqa shinali benzinli arra, qizil", "ru": "Бензопила с короткой шиной, красная", "en": "Short-Bar Petrol Chainsaw, Red"}, "desc": {"uz": "Yengil, butoq kesish uchun qulay", "ru": "Лёгкая, удобна для обрезки веток", "en": "Light, handy for pruning branches"}},
{"id": 22, "code": "UM-PS-004", "cat": "petrol", "price": 1650000, "image": "assets/images/petrol-04.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Benzinli arra, yashil-qora", "ru": "Бензопила, зелёно-чёрная", "en": "Petrol Chainsaw, Green-Black"}, "desc": {"uz": "Uzun shina va kuchli dvigatelli model", "ru": "Модель с длинной шиной и мощным двигателем", "en": "Long bar and powerful engine model"}},
{"id": 23, "code": "UM-PS-005", "cat": "petrol", "price": 1550000, "image": "assets/images/petrol-05.jpg", "stock": "out", "isNew": false, "popular": false, "name": {"uz": "Benzinli arra, to‘q sariq", "ru": "Бензопила, оранжевая", "en": "Petrol Chainsaw, Orange"}, "desc": {"uz": "Ishonchli, ko‘rinishi yorqin benzinli arra", "ru": "Надёжная бензопила яркого цвета", "en": "Reliable petrol chainsaw in a bright colour"}},
{"id": 24, "code": "UM-PS-006", "cat": "petrol", "price": 890000, "image": "assets/images/petrol-06.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Yengil benzinli arra, qora-qizil", "ru": "Лёгкая бензопила, чёрно-красная", "en": "Light Petrol Chainsaw, Black-Red"}, "desc": {"uz": "Qisqa shinali, bir qo‘lda boshqarish oson", "ru": "Короткая шина, удобное управление", "en": "Short bar for easy handling"}},
{"id": 25, "code": "UM-PS-007", "cat": "petrol", "price": 920000, "image": "assets/images/petrol-07.jpg", "stock": "in", "isNew": true, "popular": false, "name": {"uz": "Qisqa shinali benzinli arra, sariq-yashil", "ru": "Бензопила с короткой шиной, жёлто-зелёная", "en": "Short-Bar Petrol Chainsaw, Yellow-Green"}, "desc": {"uz": "Ixcham o‘lchamli, daraxt parvarishi uchun", "ru": "Компактные размеры для ухода за деревьями", "en": "Compact size for tree care"}},
{"id": 26, "code": "UM-ES-001", "cat": "electric", "price": 780000, "image": "assets/images/electric-01.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Elektr zanjirli arra, qora-qizil", "ru": "Электропила цепная, чёрно-красная", "en": "Electric Chainsaw, Black-Red"}, "desc": {"uz": "Tarmoqdan ishlaydigan, uy va hovli uchun", "ru": "Сетевая электропила для дома и двора", "en": "Mains-powered saw for home and yard"}},
{"id": 27, "code": "UM-ES-002", "cat": "electric", "price": 720000, "image": "assets/images/electric-02.jpg", "stock": "in", "isNew": false, "popular": true, "name": {"uz": "Elektr zanjirli arra, sariq", "ru": "Электропила цепная, жёлтая", "en": "Electric Chainsaw, Yellow"}, "desc": {"uz": "Ovozi past, ishga tushirish oson", "ru": "Тише бензиновых, лёгкий запуск", "en": "Quieter than petrol, easy start"}},
{"id": 28, "code": "UM-ES-003", "cat": "electric", "price": 690000, "image": "assets/images/electric-03.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Elektr zanjirli arra, sariq-qora", "ru": "Электропила цепная, жёлто-чёрная", "en": "Electric Chainsaw, Yellow-Black"}, "desc": {"uz": "Uzun shinali, qulay tutqichli", "ru": "Длинная шина, удобная рукоятка", "en": "Long bar with a comfortable handle"}},
{"id": 29, "code": "UM-ES-004", "cat": "electric", "price": 640000, "image": "assets/images/electric-04.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Ixcham elektr zanjirli arra", "ru": "Компактная цепная электропила", "en": "Compact Electric Chainsaw"}, "desc": {"uz": "Kichik o‘lchamli, yengil elektr arra", "ru": "Небольшая лёгкая электропила", "en": "Small, lightweight electric saw"}},
{"id": 30, "code": "UM-ES-005", "cat": "electric", "price": 760000, "image": "assets/images/electric-05.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Elektr zanjirli arra, to‘q sariq", "ru": "Электропила цепная, оранжевая", "en": "Electric Chainsaw, Orange"}, "desc": {"uz": "Daraxt va yog‘och kesish uchun", "ru": "Для распила деревьев и древесины", "en": "For cutting trees and timber"}},
{"id": 31, "code": "UM-ES-006", "cat": "electric", "price": 560000, "image": "assets/images/electric-06.jpg", "stock": "in", "isNew": true, "popular": false, "name": {"uz": "Akkumulyatorli mini zanjirli arra 24V", "ru": "Аккумуляторная мини-пила 24V", "en": "Cordless Mini Chainsaw 24V"}, "desc": {"uz": "Simsiz, bir qo‘lda ishlatiladigan mini arra", "ru": "Беспроводная мини-пила для работы одной рукой", "en": "Cordless one-hand mini saw"}},
{"id": 32, "code": "UM-ES-007", "cat": "electric", "price": 840000, "image": "assets/images/electric-07.jpg", "stock": "low", "isNew": false, "popular": false, "name": {"uz": "Elektr zanjirli arra, qora-qizil, uzun shina", "ru": "Электропила, чёрно-красная, длинная шина", "en": "Electric Chainsaw, Black-Red, Long Bar"}, "desc": {"uz": "Quvvatli va uzun shinali elektr arra", "ru": "Мощная электропила с длинной шиной", "en": "Powerful electric saw with a long bar"}},
{"id": 33, "code": "UM-HS-001", "cat": "handsaws", "price": 75000, "image": "assets/images/handsaws-01.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Bog‘ arrasi, egri tig‘li, sariq tutqich", "ru": "Садовая пила, изогнутое полотно, жёлтая ручка", "en": "Pruning Saw, Curved Blade, Yellow Handle"}, "desc": {"uz": "Daraxt butoqlarini kesish uchun", "ru": "Для обрезки веток деревьев", "en": "For cutting tree branches"}},
{"id": 34, "code": "UM-HS-002", "cat": "handsaws", "price": 68000, "image": "assets/images/handsaws-02.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Bog‘ arrasi, egri tig‘li, qizil tutqich", "ru": "Садовая пила, изогнутое полотно, красная ручка", "en": "Pruning Saw, Curved Blade, Red Handle"}, "desc": {"uz": "Sirpanmaydigan tutqichli bog‘ arrasi", "ru": "Садовая пила с нескользящей рукояткой", "en": "Garden saw with a non-slip grip"}},
{"id": 35, "code": "UM-HS-003", "cat": "handsaws", "price": 42000, "image": "assets/images/handsaws-03.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Yog‘och arrasi, ko‘k tutqich", "ru": "Ножовка по дереву, синяя ручка", "en": "Wood Saw, Blue Handle"}, "desc": {"uz": "Mayda tishli, yog‘och kesish uchun", "ru": "Мелкий зуб, для распила древесины", "en": "Fine teeth for cutting wood"}},
{"id": 36, "code": "UM-HS-004", "cat": "handsaws", "price": 58000, "image": "assets/images/handsaws-04.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Yog‘och arrasi, firuza tutqich", "ru": "Ножовка по дереву, бирюзовая ручка", "en": "Wood Saw, Teal Handle"}, "desc": {"uz": "Ergonomik tutqichli yog‘och arrasi", "ru": "Ножовка с эргономичной рукояткой", "en": "Wood saw with an ergonomic handle"}},
{"id": 37, "code": "UM-HS-005", "cat": "handsaws", "price": 165000, "image": "assets/images/handsaws-05.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Ikki dastali arra", "ru": "Двуручная пила", "en": "Two-Handle Saw"}, "desc": {"uz": "Ikki qo‘lda ishlatiladigan yirik arra", "ru": "Крупная пила для работы двумя руками", "en": "Large saw operated with both hands"}},
{"id": 38, "code": "UM-HS-006", "cat": "handsaws", "price": 45000, "image": "assets/images/handsaws-06.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Yog‘och arrasi, yog‘och-plastik tutqich", "ru": "Ножовка по дереву, дерево-пластик", "en": "Wood Saw, Wood-Plastic Handle"}, "desc": {"uz": "Klassik ko‘rinishdagi qo‘l arrasi", "ru": "Классическая ручная ножовка", "en": "Classic-style hand saw"}},
{"id": 39, "code": "UM-HS-007", "cat": "handsaws", "price": 95000, "image": "assets/images/handsaws-07.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Yirik tishli arra, qurilish bloklari uchun", "ru": "Крупнозубая пила для строительных блоков", "en": "Coarse-Tooth Saw for Building Blocks"}, "desc": {"uz": "Gazobeton kabi yumshoq bloklarni kesish uchun yirik tishli arra", "ru": "Крупный зуб для резки мягких блоков, например газобетона", "en": "Coarse teeth for cutting soft blocks such as aerated concrete"}},
{"id": 40, "code": "UM-HS-008", "cat": "handsaws", "price": 62000, "image": "assets/images/handsaws-08.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Bog‘ arrasi, tor tig‘li", "ru": "Садовая пила, узкое полотно", "en": "Pruning Saw, Narrow Blade"}, "desc": {"uz": "Tor joylardagi shoxlar uchun", "ru": "Для веток в труднодоступных местах", "en": "For branches in tight spots"}},
{"id": 41, "code": "UM-HS-009", "cat": "handsaws", "price": 38000, "image": "assets/images/handsaws-09.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Yog‘och arrasi, qizil tutqich", "ru": "Ножовка по дереву, красная ручка", "en": "Wood Saw, Red Handle"}, "desc": {"uz": "Kundalik duradgorlik ishlari uchun", "ru": "Для повседневных столярных работ", "en": "For everyday carpentry"}},
{"id": 42, "code": "UM-HS-010", "cat": "handsaws", "price": 35000, "image": "assets/images/handsaws-10.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Kichik bog‘ arrasi", "ru": "Малая садовая пила", "en": "Small Pruning Saw"}, "desc": {"uz": "Ixcham, tor tig‘li qo‘l arrasi", "ru": "Компактная ручная пила с узким полотном", "en": "Compact hand saw with a narrow blade"}},
{"id": 43, "code": "UM-AG-001", "cat": "grinders", "price": 540000, "image": "assets/images/grinders-01.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Bolgarka (burchakli silliqlash mashinasi), kulrang", "ru": "Болгарка (УШМ), серая", "en": "Angle Grinder, Grey"}, "desc": {"uz": "Kesish va silliqlash ishlari uchun", "ru": "Для резки и шлифовки", "en": "For cutting and grinding"}},
{"id": 44, "code": "UM-AG-002", "cat": "grinders", "price": 1350000, "image": "assets/images/grinders-02.jpg", "stock": "in", "isNew": false, "popular": true, "name": {"uz": "Katta bolgarka, ko‘k-kulrang", "ru": "Большая болгарка, сине-серая", "en": "Large Angle Grinder, Blue-Grey"}, "desc": {"uz": "Katta diskli, professional ishlar uchun", "ru": "Большой диск, для профессиональных работ", "en": "Large disc for professional work"}},
{"id": 45, "code": "UM-AG-003", "cat": "grinders", "price": 780000, "image": "assets/images/grinders-03.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Bolgarka, firuza-qora", "ru": "Болгарка, бирюзово-чёрная", "en": "Angle Grinder, Teal-Black"}, "desc": {"uz": "Yon tutqichli, qulay bolgarka", "ru": "Болгарка с боковой рукояткой", "en": "Angle grinder with a side handle"}},
{"id": 46, "code": "UM-AG-004", "cat": "grinders", "price": 990000, "image": "assets/images/grinders-04.jpg", "stock": "out", "isNew": false, "popular": false, "name": {"uz": "Katta diskli bolgarka, ko‘k", "ru": "Болгарка с большим диском, синяя", "en": "Large-Disc Angle Grinder, Blue"}, "desc": {"uz": "Metall va tosh kesish uchun", "ru": "Для резки металла и камня", "en": "For cutting metal and stone"}},
{"id": 47, "code": "UM-AG-005", "cat": "grinders", "price": 1150000, "image": "assets/images/grinders-05.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Bolgarka, to‘q ko‘k-qizil", "ru": "Болгарка, тёмно-синяя с красным", "en": "Angle Grinder, Navy-Red"}, "desc": {"uz": "Kuchli, katta diskli model", "ru": "Мощная модель с большим диском", "en": "Powerful large-disc model"}},
{"id": 48, "code": "UM-AG-006", "cat": "grinders", "price": 1290000, "image": "assets/images/grinders-06.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Katta bolgarka, ko‘k", "ru": "Большая болгарка, синяя", "en": "Large Angle Grinder, Blue"}, "desc": {"uz": "Himoya qopqoqli, katta bolgarka", "ru": "Большая болгарка с защитным кожухом", "en": "Large grinder with a protective guard"}},
{"id": 49, "code": "UM-AG-007", "cat": "grinders", "price": 1050000, "image": "assets/images/grinders-07.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Bolgarka, firuza, uzun tutqich", "ru": "Болгарка, бирюзовая, длинная ручка", "en": "Angle Grinder, Teal, Long Handle"}, "desc": {"uz": "Uzun tutqichli, katta diskli bolgarka", "ru": "Болгарка с длинной ручкой и большим диском", "en": "Large-disc grinder with a long handle"}},
{"id": 50, "code": "UM-AG-008", "cat": "grinders", "price": 620000, "image": "assets/images/grinders-08.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Bolgarka, kulrang-qizil", "ru": "Болгарка, серо-красная", "en": "Angle Grinder, Grey-Red"}, "desc": {"uz": "Kundalik qurilish ishlari uchun", "ru": "Для повседневных строительных работ", "en": "For everyday construction work"}},
{"id": 51, "code": "UM-GS-001", "cat": "sanders", "price": 680000, "image": "assets/images/sanders-01.jpg", "stock": "in", "isNew": false, "popular": true, "name": {"uz": "Ixcham burchakli silliqlash mashinasi, firuza", "ru": "Компактная угловая шлифмашина, бирюзовая", "en": "Compact Angle Grinder, Teal"}, "desc": {"uz": "Kichik diskli, boshqarish oson", "ru": "Малый диск, лёгкое управление", "en": "Small disc, easy to control"}},
{"id": 52, "code": "UM-GS-002", "cat": "sanders", "price": 720000, "image": "assets/images/sanders-02.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Burchakli silliqlash mashinasi, ko‘k-qora", "ru": "Угловая шлифмашина, сине-чёрная", "en": "Angle Grinder, Blue-Black"}, "desc": {"uz": "Silliqlash diski bilan, aniq ishlar uchun", "ru": "С шлифовальным диском, для точных работ", "en": "With a grinding disc for precise work"}},
{"id": 53, "code": "UM-GS-003", "cat": "sanders", "price": 320000, "image": "assets/images/sanders-03.jpg", "stock": "in", "isNew": true, "popular": false, "name": {"uz": "Burchakli silliqlash mashinasi, sariq-kulrang", "ru": "Угловая шлифмашина, жёлто-серая", "en": "Angle Grinder, Yellow-Grey"}, "desc": {"uz": "Uy ustasi uchun ixcham silliqlash mashinasi", "ru": "Компактная шлифмашина для домашнего мастера", "en": "Compact grinder for home DIY"}},
{"id": 54, "code": "UM-MS-001", "cat": "mastersets", "price": 1850000, "image": "assets/images/mastersets-01.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Universal usta to‘plami, qizil g‘ilof", "ru": "Универсальный набор мастера, красный кейс", "en": "Universal Master Set, Red Case"}, "desc": {"uz": "Quvur kalitlari, otvyortkalar, plasskalar va satx", "ru": "Трубные ключи, отвёртки, плоскогубцы и уровень", "en": "Pipe wrenches, screwdrivers, pliers and a level"}},
{"id": 55, "code": "UM-MS-002", "cat": "mastersets", "price": 1450000, "image": "assets/images/mastersets-02.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Universal asboblar to‘plami, plastik chemodan", "ru": "Универсальный набор инструментов в кейсе", "en": "Universal Tool Set, Plastic Case"}, "desc": {"uz": "Kalitlar, tutqichlar, plasskalar va ruletka", "ru": "Ключи, головки, плоскогубцы и рулетка", "en": "Wrenches, sockets, pliers and a tape measure"}},
{"id": 56, "code": "UM-WS-001", "cat": "wrenchsets", "price": 780000, "image": "assets/images/wrenchsets-01.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Kalitlar va boshlar to‘plami, chemodanda", "ru": "Набор ключей и головок в кейсе", "en": "Wrench and Socket Set in Case"}, "desc": {"uz": "Kombinatsiyalangan kalitlar va tortma boshlar", "ru": "Комбинированные ключи и торцевые головки", "en": "Combination wrenches and socket heads"}},
{"id": 57, "code": "UM-WS-002", "cat": "wrenchsets", "price": 820000, "image": "assets/images/wrenchsets-02.jpg", "stock": "in", "isNew": false, "popular": true, "name": {"uz": "Boshlar to‘plami, ko‘k chemodan", "ru": "Набор головок, синий кейс", "en": "Socket Set, Blue Case"}, "desc": {"uz": "Treshotka va ko‘p sonli bosh kalitlar", "ru": "Трещотка и множество торцевых головок", "en": "Ratchet with many socket heads"}},
{"id": 58, "code": "UM-WS-003", "cat": "wrenchsets", "price": 240000, "image": "assets/images/wrenchsets-03.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Yulduzchasimon boshlar to‘plami", "ru": "Набор звёздчатых головок", "en": "Star Socket Set"}, "desc": {"uz": "E4 dan E24 gacha, zanglamaydigan material", "ru": "От E4 до E24, нержавеющий материал", "en": "E4 to E24, rust-resistant material"}},
{"id": 59, "code": "UM-WS-004", "cat": "wrenchsets", "price": 1150000, "image": "assets/images/wrenchsets-04.jpg", "stock": "in", "isNew": true, "popular": true, "name": {"uz": "Mexanik asboblar to‘plami, 108 dona", "ru": "Набор механических инструментов, 108 предметов", "en": "Mechanic's Tool Set, 108 Pieces"}, "desc": {"uz": "1/2 va 1/4 drayver tizimlari", "ru": "Приводы 1/2 и 1/4", "en": "1/2 and 1/4 drive systems"}},
{"id": 60, "code": "UM-WS-005", "cat": "wrenchsets", "price": 1320000, "image": "assets/images/wrenchsets-05.jpg", "stock": "in", "isNew": true, "popular": false, "name": {"uz": "Mexanik asboblar to‘plami, 121 dona", "ru": "Набор механических инструментов, 121 предмет", "en": "Mechanic's Tool Set, 121 Pieces"}, "desc": {"uz": "1/2, 3/8 va 1/4 drayver tizimlari", "ru": "Приводы 1/2, 3/8 и 1/4", "en": "1/2, 3/8 and 1/4 drive systems"}},
{"id": 61, "code": "UM-WS-006", "cat": "wrenchsets", "price": 1950000, "image": "assets/images/wrenchsets-06.jpg", "stock": "in", "isNew": true, "popular": false, "name": {"uz": "Kalitlar to‘plami, 187 dona, alyuminiy chemodan", "ru": "Набор ключей, 187 предметов, алюминиевый кейс", "en": "Wrench Set, 187 Pieces, Aluminium Case"}, "desc": {"uz": "Ko‘chma alyuminiy chemodanda ko‘p turdagi asboblar", "ru": "Много инструментов в переносном алюминиевом кейсе", "en": "Wide range of tools in a portable aluminium case"}},
{"id": 62, "code": "UM-WS-007", "cat": "wrenchsets", "price": 260000, "image": "assets/images/wrenchsets-07.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Treshotkali kalitlar to‘plami", "ru": "Набор трещоточных ключей", "en": "Ratcheting Wrench Set"}, "desc": {"uz": "Burilib turuvchi treshotkali kombinatsiyalangan kalitlar", "ru": "Комбинированные трещоточные ключи", "en": "Ratcheting combination wrenches"}},
{"id": 63, "code": "UM-WS-008", "cat": "wrenchsets", "price": 180000, "image": "assets/images/wrenchsets-08.jpg", "stock": "in", "isNew": true, "popular": false, "name": {"uz": "Kombinatsiyalangan kalitlar to‘plami", "ru": "Набор комбинированных ключей", "en": "Combination Wrench Set"}, "desc": {"uz": "Rozhkali va nakidnoy kalitlar to‘plami", "ru": "Набор рожково-накидных ключей", "en": "Open-end and box-end wrench set"}},
{"id": 64, "code": "UM-CS-001", "cat": "casedsets", "price": 1150000, "image": "assets/images/casedsets-01.jpg", "stock": "in", "isNew": false, "popular": true, "name": {"uz": "Akkumulyatorli drel to‘plami, qora g‘ilof", "ru": "Аккумуляторная дрель в кейсе, чёрный", "en": "Cordless Drill Kit, Black Case"}, "desc": {"uz": "Ikkita akkumulyator, zaryadlovchi va uchliklar", "ru": "Два аккумулятора, зарядное устройство и биты", "en": "Two batteries, charger and bits"}},
{"id": 65, "code": "UM-CS-002", "cat": "casedsets", "price": 1050000, "image": "assets/images/casedsets-02.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Akkumulyatorli drel to‘plami, qizil tugmali g‘ilof", "ru": "Аккумуляторная дрель в кейсе, красные защёлки", "en": "Cordless Drill Kit, Red-Latch Case"}, "desc": {"uz": "Ikki akkumulyator va ko‘p sonli uchliklar", "ru": "Два аккумулятора и набор бит", "en": "Two batteries and a bit set"}},
{"id": 66, "code": "UM-CS-003", "cat": "casedsets", "price": 1250000, "image": "assets/images/casedsets-03.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Akkumulyatorli drel to‘plami, firuza g‘ilof", "ru": "Аккумуляторная дрель в кейсе, бирюзовый", "en": "Cordless Drill Kit, Teal Case"}, "desc": {"uz": "Ikkita akkumulyatorli ixcham to‘plam", "ru": "Компактный набор с двумя аккумуляторами", "en": "Compact kit with two batteries"}},
{"id": 67, "code": "UM-CS-004", "cat": "casedsets", "price": 1180000, "image": "assets/images/casedsets-04.jpg", "stock": "in", "isNew": true, "popular": false, "name": {"uz": "Drel to‘plami, firuza g‘ilof, ko‘p uchlikli", "ru": "Набор с дрелью, бирюзовый кейс, много бит", "en": "Drill Kit, Teal Case, Many Bits"}, "desc": {"uz": "Burg‘ilar va uchliklar bilan to‘liq to‘plam", "ru": "Полный набор со свёрлами и битами", "en": "Complete kit with drill bits and driver bits"}},
{"id": 68, "code": "UM-CS-005", "cat": "casedsets", "price": 1390000, "image": "assets/images/casedsets-05.jpg", "stock": "low", "isNew": true, "popular": false, "name": {"uz": "Drel to‘plami, qora g‘ilof, qo‘shimcha moslamalar", "ru": "Набор с дрелью, чёрный кейс, насадки", "en": "Drill Kit, Black Case, Accessories"}, "desc": {"uz": "Egiluvchan val va qo‘shimcha moslamalar bilan", "ru": "С гибким валом и дополнительными насадками", "en": "With flexible shaft and extra attachments"}},
{"id": 69, "code": "UM-OT-001", "cat": "other", "price": 210000, "image": "assets/images/other-01.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Bolalar uchun o‘yinchoq asboblar to‘plami", "ru": "Детский игрушечный набор инструментов", "en": "Kids' Toy Tool Set"}, "desc": {"uz": "O‘yinchoq asboblar (haqiqiy ish uchun emas)", "ru": "Игрушечные инструменты (не для реальной работы)", "en": "Toy tools (not for real work)"}},
{"id": 70, "code": "UM-OT-002", "cat": "other", "price": 150000, "image": "assets/images/other-02.jpg", "stock": "in", "isNew": false, "popular": false, "name": {"uz": "Qo‘shimcha adapterlar va burag‘ichlar to‘plami", "ru": "Набор адаптеров и отвёрток", "en": "Adapters and Screwdriver Set"}, "desc": {"uz": "T-simon tutqich, adapterlar va olti qirrali kalitlar", "ru": "Т-образная рукоятка, адаптеры и шестигранные ключи", "en": "T-handle, adapters and hex keys"}}
];
