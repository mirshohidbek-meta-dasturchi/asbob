/* UstaMarket — til tizimi (UZ / RU / EN). Tanlov localStorage'da saqlanadi. */
(function () {
  'use strict';
  window.UM = window.UM || {};

  var I18N = {
    uz: {
      'nav.home': 'Bosh sahifa', 'nav.products': 'Mahsulotlar', 'nav.categories': 'Kategoriyalar', 'nav.about': 'Biz haqimizda', 'nav.contact': 'Aloqa',
      'nav.search': 'Qidiruv', 'nav.cart': 'Savatcha', 'nav.register': 'Ro‘yxatdan o‘tish', 'nav.theme': 'Tun/Kun rejimi', 'nav.lang': 'Til', 'nav.menu': 'Menyu', 'nav.logout': 'Chiqish',
      'hero.badge': 'Professional asbob-uskunalar do‘koni',
      'hero.title': 'Har qanday ish uchun ishonchli asboblar!',
      'hero.text': 'UstaMarket — sifatli, zamonaviy va ishonchli asbob-uskunalar bir joyda.',
      'hero.cta1': 'Xarid qilish', 'hero.cta2': 'Mahsulotlarni ko‘rish',
      'hero.s1': 'ta mahsulot', 'hero.s2': 'ta kategoriya', 'hero.s3': 'ta til',
      'popular.title': 'Mashhur mahsulotlar', 'popular.sub': 'Eng ko‘p qiziqish uyg‘otgan asboblar',
      'new.title': 'Yangi mahsulotlar', 'new.sub': 'Katalogimizga yaqinda qo‘shilgan asboblar',
      'cats.title': 'Kategoriyalar', 'cats.sub': 'Kerakli asbobni tez toping', 'cats.count': 'ta mahsulot',
      'catalog.title': 'Barcha mahsulotlar', 'catalog.sub': 'Qidiring, saralang va savatchaga qo‘shing',
      'catalog.search': 'Mahsulot nomi yoki kodi bo‘yicha qidirish...', 'catalog.allcats': 'Barcha kategoriyalar',
      'sort.default': 'Saralash: odatiy', 'sort.asc': 'Arzonidan qimmatiga', 'sort.desc': 'Qimmatidan arzoniga', 'sort.new': 'Yangi mahsulotlar', 'sort.fav': 'Sevimli mahsulotlar',
      'catalog.found': 'Topildi:', 'catalog.items': 'ta mahsulot', 'catalog.empty': 'Hech narsa topilmadi', 'catalog.emptyfav': 'Sevimli mahsulotlar hali yo‘q. Yurakcha belgisini bosing.', 'catalog.reset': 'Filtrlarni tozalash', 'catalog.more': 'Yana ko‘rsatish',
      'p.add': 'Savatchaga qo‘shish', 'p.details': 'Batafsil ko‘rish', 'p.fav': 'Sevimlilarga qo‘shish', 'p.unfav': 'Sevimlilardan olib tashlash', 'p.inc': 'Sonni oshirish', 'p.dec': 'Sonni kamaytirish',
      'p.code': 'Kod', 'p.category': 'Kategoriya', 'p.availability': 'Mavjudligi', 'p.in': 'Mavjud', 'p.low': 'Oz qolgan', 'p.out': 'Qolmagan', 'p.new': 'Yangi', 'p.popular': 'Mashhur', 'p.sample': 'Narx namunaviy. Aniq narxni operator bilan tasdiqlang.', 'p.close': 'Yopish', 'p.price': 'Narxi', 'p.qty': 'Soni', 'p.outbtn': 'Hozircha mavjud emas',
      'cur': 'so‘m',
      'about.title': 'Biz haqimizda',
      'about.t1': 'UstaMarket — ustalar, quruvchilar va uy ta’mirlovchilar uchun asbob-uskunalar internet do‘koni.',
      'about.t2': 'Bolg‘a va arralardan tortib bolgarka, kalitlar to‘plami va g‘ilofli akkumulyatorli asboblargacha — kerakli narsani bir joydan tanlang va buyurtmani bir necha bosishda yuboring.',
      'why.title': 'Nima uchun UstaMarket?',
      'why.1t': 'Keng assortiment', 'why.1d': 'Qo‘l asboblaridan elektr uskunalargacha 11 ta kategoriya.',
      'why.2t': 'Qulay buyurtma', 'why.2d': 'Savatcha va buyurtma formasi — bir necha daqiqada.',
      'why.3t': 'Tezkor aloqa', 'why.3d': 'Buyurtmangiz do‘kon egasiga Telegram orqali darhol yetib boradi.',
      'why.4t': 'Uch tilda xizmat', 'why.4d': 'Sayt o‘zbek, rus va ingliz tillarida ishlaydi.',
      'rev.title': 'Mijozlar fikrlari', 'rev.note': 'Namunaviy matnlar — haqiqiy mijozlar fikrlari bilan almashtiring.',
      'rev.1': 'Kerakli asbobni tez topdim, buyurtma berish ham oson ekan.', 'rev.1n': 'Jasur, quruvchi',
      'rev.2': 'Katalog tushunarli, rasmlar aniq. Kalitlar to‘plamini oson tanladim.', 'rev.2n': 'Dilnoza, uy ta’mirlovchi',
      'rev.3': 'Sayt telefonda ham qulay ishlaydi, savatcha chiroyli.', 'rev.3n': 'Sardor, usta',
      'contact.title': 'Aloqa', 'contact.sub': 'Savollaringiz bormi? Biz bilan bog‘laning.', 'contact.phone': 'Telefon', 'contact.telegram': 'Telegram', 'contact.address': 'Manzil', 'contact.addrval': 'Toshkent, O‘zbekiston', 'contact.call': 'Qo‘ng‘iroq qilish', 'contact.write': 'Telegramda yozish',
      'footer.desc': 'Har qanday ish uchun ishonchli asboblar.', 'footer.links': 'Sahifalar', 'footer.contact': 'Aloqa', 'footer.social': 'Ijtimoiy tarmoqlar', 'footer.rights': 'Barcha huquqlar himoyalangan.',
      'search.placeholder': 'Mahsulot qidirish...', 'search.close': 'Qidiruvni yopish',
      'cart.title': 'Savatcha', 'cart.empty': 'Savatchangiz bo‘sh', 'cart.emptyhint': 'Katalogdan mahsulot tanlang.', 'cart.total': 'Umumiy narx', 'cart.checkout': 'Buyurtma berish', 'cart.remove': 'O‘chirish', 'cart.clear': 'Savatchani tozalash', 'cart.each': 'dona', 'cart.items': 'ta mahsulot', 'cart.continue': 'Xaridni davom ettirish',
      'co.title': 'Buyurtma berish', 'co.name': 'Ism va familiya', 'co.phone': 'Telefon raqam', 'co.address': 'Yetkazib berish manzili', 'co.comment': 'Qo‘shimcha izoh', 'co.items': 'Buyurtma mahsulotlari', 'co.submit': 'Buyurtmani yuborish', 'co.sending': 'Yuborilmoqda...', 'co.optional': 'ixtiyoriy',
      'co.ph.name': 'Masalan: Ali Valiyev', 'co.ph.phone': '+998 90 123 45 67', 'co.ph.address': 'Shahar, ko‘cha, uy', 'co.ph.comment': 'Yetkazib berish vaqti va boshqa istaklar',
      'co.err.name': 'Ism va familiyani kiriting (kamida 2 belgi).', 'co.err.phone': 'Telefon raqamini to‘g‘ri kiriting.', 'co.err.address': 'Manzilni to‘liq kiriting (kamida 5 belgi).', 'co.err.cart': 'Savatcha bo‘sh.',
      'co.err.server': 'Buyurtmani yuborib bo‘lmadi. Birozdan so‘ng qayta urinib ko‘ring.', 'co.err.network': 'Tarmoq xatosi. Internet aloqasini tekshiring va qayta urinib ko‘ring.', 'co.err.notfound': 'Buyurtma xizmati topilmadi. Sayt Vercel’ga joylangandan keyin ishlaydi.', 'co.err.config': 'Buyurtma xizmati hali sozlanmagan. Iltimos, do‘kon bilan telefon orqali bog‘laning.', 'co.err.price': 'Narxlar yangilangan. Sahifani yangilab, qayta urinib ko‘ring.', 'co.err.limit': 'Juda ko‘p urinish. Bir daqiqadan so‘ng qayta urinib ko‘ring.', 'co.err.stock': 'Savatchadagi mahsulot hozir mavjud emas.',
      'ok.title': 'Buyurtmangiz qabul qilindi!', 'ok.text': 'Rahmat! Buyurtmangiz do‘konga yuborildi. Tez orada siz bilan bog‘lanamiz.', 'ok.id': 'Buyurtma raqami', 'ok.close': 'Yaxshi',
      'reg.title': 'Ro‘yxatdan o‘tish', 'reg.name': 'Ism', 'reg.contact': 'Telefon yoki email', 'reg.pass': 'Parol', 'reg.pass2': 'Parolni tasdiqlash', 'reg.submit': 'Ro‘yxatdan o‘tish',
      'reg.demo': 'DEMO REJIM: bu haqiqiy akkaunt tizimi emas. Ma’lumotlar serverga yuborilmaydi, parol saqlanmaydi — faqat ism va aloqa ma’lumoti shu brauzerda saqlanadi.',
      'reg.err.name': 'Ismni kiriting (kamida 2 belgi).', 'reg.err.contact': 'To‘g‘ri telefon raqami yoki email kiriting.', 'reg.err.pass': 'Parol kamida 6 belgidan iborat bo‘lsin.', 'reg.err.match': 'Parollar bir xil emas.',
      'reg.ok': 'Demo rejimda ro‘yxatdan o‘tdingiz', 'reg.hello': 'Salom',
      'toast.added': 'Savatchaga qo‘shildi', 'toast.removed': 'Savatchadan o‘chirildi', 'toast.fav': 'Sevimlilarga qo‘shildi', 'toast.unfav': 'Sevimlilardan olib tashlandi', 'toast.max': 'Eng ko‘pi bilan 99 ta', 'toast.cleared': 'Savatcha tozalandi', 'toast.logout': 'Demo profildan chiqdingiz'
    },
    ru: {
      'nav.home': 'Главная', 'nav.products': 'Товары', 'nav.categories': 'Категории', 'nav.about': 'О нас', 'nav.contact': 'Контакты',
      'nav.search': 'Поиск', 'nav.cart': 'Корзина', 'nav.register': 'Регистрация', 'nav.theme': 'Тёмная/светлая тема', 'nav.lang': 'Язык', 'nav.menu': 'Меню', 'nav.logout': 'Выйти',
      'hero.badge': 'Магазин профессионального инструмента',
      'hero.title': 'Надёжные инструменты для любой работы!',
      'hero.text': 'UstaMarket — качественные, современные и надёжные инструменты в одном месте.',
      'hero.cta1': 'Купить', 'hero.cta2': 'Смотреть товары',
      'hero.s1': 'товаров', 'hero.s2': 'категорий', 'hero.s3': 'языка',
      'popular.title': 'Популярные товары', 'popular.sub': 'Инструменты, которые выбирают чаще всего',
      'new.title': 'Новинки', 'new.sub': 'Недавно добавленные в каталог инструменты',
      'cats.title': 'Категории', 'cats.sub': 'Быстро найдите нужный инструмент', 'cats.count': 'товаров',
      'catalog.title': 'Все товары', 'catalog.sub': 'Ищите, сортируйте и добавляйте в корзину',
      'catalog.search': 'Поиск по названию или коду товара...', 'catalog.allcats': 'Все категории',
      'sort.default': 'Сортировка: по умолчанию', 'sort.asc': 'Сначала дешёвые', 'sort.desc': 'Сначала дорогие', 'sort.new': 'Новинки', 'sort.fav': 'Избранное',
      'catalog.found': 'Найдено:', 'catalog.items': 'товаров', 'catalog.empty': 'Ничего не найдено', 'catalog.emptyfav': 'В избранном пока пусто. Нажмите на сердечко.', 'catalog.reset': 'Сбросить фильтры', 'catalog.more': 'Показать ещё',
      'p.add': 'В корзину', 'p.details': 'Подробнее', 'p.fav': 'В избранное', 'p.unfav': 'Убрать из избранного', 'p.inc': 'Увеличить количество', 'p.dec': 'Уменьшить количество',
      'p.code': 'Код', 'p.category': 'Категория', 'p.availability': 'Наличие', 'p.in': 'В наличии', 'p.low': 'Осталось мало', 'p.out': 'Нет в наличии', 'p.new': 'Новинка', 'p.popular': 'Хит', 'p.sample': 'Цена примерная. Точную цену уточняйте у оператора.', 'p.close': 'Закрыть', 'p.price': 'Цена', 'p.qty': 'Кол-во', 'p.outbtn': 'Пока нет в наличии',
      'cur': 'сум',
      'about.title': 'О нас',
      'about.t1': 'UstaMarket — интернет-магазин инструментов для мастеров, строителей и домашних умельцев.',
      'about.t2': 'От молотков и пил до болгарок, наборов ключей и аккумуляторных инструментов в кейсах — выберите нужное в одном месте и оформите заказ в несколько кликов.',
      'why.title': 'Почему UstaMarket?',
      'why.1t': 'Большой ассортимент', 'why.1d': '11 категорий: от ручного до электроинструмента.',
      'why.2t': 'Удобный заказ', 'why.2d': 'Корзина и форма заказа — за пару минут.',
      'why.3t': 'Быстрая связь', 'why.3d': 'Ваш заказ сразу приходит владельцу магазина в Telegram.',
      'why.4t': 'Три языка', 'why.4d': 'Сайт работает на узбекском, русском и английском.',
      'rev.title': 'Отзывы клиентов', 'rev.note': 'Примерные тексты — замените их настоящими отзывами клиентов.',
      'rev.1': 'Быстро нашёл нужный инструмент, заказать тоже оказалось просто.', 'rev.1n': 'Жасур, строитель',
      'rev.2': 'Каталог понятный, фото чёткие. Набор ключей выбрал легко.', 'rev.2n': 'Дильноза, домашний мастер',
      'rev.3': 'Сайт удобно работает и на телефоне, корзина аккуратная.', 'rev.3n': 'Сардор, мастер',
      'contact.title': 'Контакты', 'contact.sub': 'Есть вопросы? Свяжитесь с нами.', 'contact.phone': 'Телефон', 'contact.telegram': 'Telegram', 'contact.address': 'Адрес', 'contact.addrval': 'Ташкент, Узбекистан', 'contact.call': 'Позвонить', 'contact.write': 'Написать в Telegram',
      'footer.desc': 'Надёжные инструменты для любой работы.', 'footer.links': 'Разделы', 'footer.contact': 'Контакты', 'footer.social': 'Соцсети', 'footer.rights': 'Все права защищены.',
      'search.placeholder': 'Поиск товара...', 'search.close': 'Закрыть поиск',
      'cart.title': 'Корзина', 'cart.empty': 'Ваша корзина пуста', 'cart.emptyhint': 'Выберите товары в каталоге.', 'cart.total': 'Итого', 'cart.checkout': 'Оформить заказ', 'cart.remove': 'Удалить', 'cart.clear': 'Очистить корзину', 'cart.each': 'шт.', 'cart.items': 'товаров', 'cart.continue': 'Продолжить покупки',
      'co.title': 'Оформление заказа', 'co.name': 'Имя и фамилия', 'co.phone': 'Номер телефона', 'co.address': 'Адрес доставки', 'co.comment': 'Комментарий', 'co.items': 'Товары в заказе', 'co.submit': 'Отправить заказ', 'co.sending': 'Отправка...', 'co.optional': 'необязательно',
      'co.ph.name': 'Например: Али Валиев', 'co.ph.phone': '+998 90 123 45 67', 'co.ph.address': 'Город, улица, дом', 'co.ph.comment': 'Время доставки и другие пожелания',
      'co.err.name': 'Введите имя и фамилию (минимум 2 символа).', 'co.err.phone': 'Введите корректный номер телефона.', 'co.err.address': 'Укажите адрес полностью (минимум 5 символов).', 'co.err.cart': 'Корзина пуста.',
      'co.err.server': 'Не удалось отправить заказ. Попробуйте ещё раз немного позже.', 'co.err.network': 'Ошибка сети. Проверьте подключение к интернету и повторите.', 'co.err.notfound': 'Сервис заказов не найден. Он заработает после размещения сайта на Vercel.', 'co.err.config': 'Сервис заказов ещё не настроен. Пожалуйста, свяжитесь с магазином по телефону.', 'co.err.price': 'Цены обновились. Обновите страницу и повторите.', 'co.err.limit': 'Слишком много попыток. Повторите через минуту.', 'co.err.stock': 'Товар из корзины сейчас недоступен.',
      'ok.title': 'Ваш заказ принят!', 'ok.text': 'Спасибо! Заказ отправлен в магазин. Мы скоро свяжемся с вами.', 'ok.id': 'Номер заказа', 'ok.close': 'Отлично',
      'reg.title': 'Регистрация', 'reg.name': 'Имя', 'reg.contact': 'Телефон или email', 'reg.pass': 'Пароль', 'reg.pass2': 'Подтвердите пароль', 'reg.submit': 'Зарегистрироваться',
      'reg.demo': 'ДЕМО-РЕЖИМ: это не настоящая система аккаунтов. Данные не отправляются на сервер, пароль не сохраняется — в этом браузере хранятся только имя и контакт.',
      'reg.err.name': 'Введите имя (минимум 2 символа).', 'reg.err.contact': 'Введите корректный телефон или email.', 'reg.err.pass': 'Пароль должен содержать минимум 6 символов.', 'reg.err.match': 'Пароли не совпадают.',
      'reg.ok': 'Вы зарегистрировались в демо-режиме', 'reg.hello': 'Здравствуйте',
      'toast.added': 'Добавлено в корзину', 'toast.removed': 'Удалено из корзины', 'toast.fav': 'Добавлено в избранное', 'toast.unfav': 'Убрано из избранного', 'toast.max': 'Не более 99 шт.', 'toast.cleared': 'Корзина очищена', 'toast.logout': 'Вы вышли из демо-профиля'
    },
    en: {
      'nav.home': 'Home', 'nav.products': 'Products', 'nav.categories': 'Categories', 'nav.about': 'About us', 'nav.contact': 'Contact',
      'nav.search': 'Search', 'nav.cart': 'Cart', 'nav.register': 'Sign up', 'nav.theme': 'Dark/Light mode', 'nav.lang': 'Language', 'nav.menu': 'Menu', 'nav.logout': 'Log out',
      'hero.badge': 'Professional tools store',
      'hero.title': 'Reliable tools for every job!',
      'hero.text': 'UstaMarket — quality, modern and dependable tools in one place.',
      'hero.cta1': 'Shop now', 'hero.cta2': 'Browse products',
      'hero.s1': 'products', 'hero.s2': 'categories', 'hero.s3': 'languages',
      'popular.title': 'Popular products', 'popular.sub': 'The tools people look at most',
      'new.title': 'New arrivals', 'new.sub': 'Recently added to our catalogue',
      'cats.title': 'Categories', 'cats.sub': 'Find the right tool fast', 'cats.count': 'products',
      'catalog.title': 'All products', 'catalog.sub': 'Search, sort and add to your cart',
      'catalog.search': 'Search by product name or code...', 'catalog.allcats': 'All categories',
      'sort.default': 'Sort: default', 'sort.asc': 'Price: low to high', 'sort.desc': 'Price: high to low', 'sort.new': 'New arrivals', 'sort.fav': 'Favourites',
      'catalog.found': 'Found:', 'catalog.items': 'products', 'catalog.empty': 'Nothing found', 'catalog.emptyfav': 'No favourites yet. Tap the heart icon.', 'catalog.reset': 'Clear filters', 'catalog.more': 'Show more',
      'p.add': 'Add to cart', 'p.details': 'View details', 'p.fav': 'Add to favourites', 'p.unfav': 'Remove from favourites', 'p.inc': 'Increase quantity', 'p.dec': 'Decrease quantity',
      'p.code': 'Code', 'p.category': 'Category', 'p.availability': 'Availability', 'p.in': 'In stock', 'p.low': 'Low stock', 'p.out': 'Out of stock', 'p.new': 'New', 'p.popular': 'Popular', 'p.sample': 'Sample price. Please confirm the exact price with an operator.', 'p.close': 'Close', 'p.price': 'Price', 'p.qty': 'Qty', 'p.outbtn': 'Currently unavailable',
      'cur': 'UZS',
      'about.title': 'About us',
      'about.t1': 'UstaMarket is an online store of tools for craftsmen, builders and home renovators.',
      'about.t2': 'From hammers and saws to angle grinders, wrench sets and cased cordless kits — pick what you need in one place and place your order in a few clicks.',
      'why.title': 'Why UstaMarket?',
      'why.1t': 'Wide range', 'why.1d': '11 categories from hand tools to power equipment.',
      'why.2t': 'Easy ordering', 'why.2d': 'Cart and order form — done in minutes.',
      'why.3t': 'Fast contact', 'why.3d': 'Your order reaches the store owner on Telegram right away.',
      'why.4t': 'Three languages', 'why.4d': 'The site works in Uzbek, Russian and English.',
      'rev.title': 'Customer reviews', 'rev.note': 'Sample texts — replace them with real customer reviews.',
      'rev.1': 'Found the tool I needed quickly, and ordering was easy.', 'rev.1n': 'Jasur, builder',
      'rev.2': 'The catalogue is clear and the photos are sharp. Picking a wrench set was easy.', 'rev.2n': 'Dilnoza, home renovator',
      'rev.3': 'The site works great on my phone and the cart looks neat.', 'rev.3n': 'Sardor, craftsman',
      'contact.title': 'Contact', 'contact.sub': 'Have questions? Get in touch.', 'contact.phone': 'Phone', 'contact.telegram': 'Telegram', 'contact.address': 'Address', 'contact.addrval': 'Tashkent, Uzbekistan', 'contact.call': 'Call us', 'contact.write': 'Message on Telegram',
      'footer.desc': 'Reliable tools for every job.', 'footer.links': 'Pages', 'footer.contact': 'Contact', 'footer.social': 'Social media', 'footer.rights': 'All rights reserved.',
      'search.placeholder': 'Search products...', 'search.close': 'Close search',
      'cart.title': 'Cart', 'cart.empty': 'Your cart is empty', 'cart.emptyhint': 'Pick some products from the catalogue.', 'cart.total': 'Total', 'cart.checkout': 'Place order', 'cart.remove': 'Remove', 'cart.clear': 'Clear cart', 'cart.each': 'pcs', 'cart.items': 'items', 'cart.continue': 'Continue shopping',
      'co.title': 'Place your order', 'co.name': 'Full name', 'co.phone': 'Phone number', 'co.address': 'Delivery address', 'co.comment': 'Additional comment', 'co.items': 'Order items', 'co.submit': 'Send order', 'co.sending': 'Sending...', 'co.optional': 'optional',
      'co.ph.name': 'e.g. Ali Valiyev', 'co.ph.phone': '+998 90 123 45 67', 'co.ph.address': 'City, street, house', 'co.ph.comment': 'Delivery time and other wishes',
      'co.err.name': 'Enter your full name (at least 2 characters).', 'co.err.phone': 'Enter a valid phone number.', 'co.err.address': 'Enter the full address (at least 5 characters).', 'co.err.cart': 'Your cart is empty.',
      'co.err.server': 'The order could not be sent. Please try again in a moment.', 'co.err.network': 'Network error. Check your connection and try again.', 'co.err.notfound': 'Order service not found. It works once the site is deployed on Vercel.', 'co.err.config': 'The order service is not configured yet. Please contact the store by phone.', 'co.err.price': 'Prices have been updated. Refresh the page and try again.', 'co.err.limit': 'Too many attempts. Try again in a minute.', 'co.err.stock': 'An item in your cart is currently unavailable.',
      'ok.title': 'Your order has been received!', 'ok.text': 'Thank you! Your order was sent to the store. We will contact you soon.', 'ok.id': 'Order number', 'ok.close': 'Great',
      'reg.title': 'Sign up', 'reg.name': 'Name', 'reg.contact': 'Phone or email', 'reg.pass': 'Password', 'reg.pass2': 'Confirm password', 'reg.submit': 'Sign up',
      'reg.demo': 'DEMO MODE: this is not a real account system. Nothing is sent to a server and the password is not stored — only your name and contact stay in this browser.',
      'reg.err.name': 'Enter your name (at least 2 characters).', 'reg.err.contact': 'Enter a valid phone number or email.', 'reg.err.pass': 'Password must be at least 6 characters.', 'reg.err.match': 'Passwords do not match.',
      'reg.ok': 'You signed up in demo mode', 'reg.hello': 'Hello',
      'toast.added': 'Added to cart', 'toast.removed': 'Removed from cart', 'toast.fav': 'Added to favourites', 'toast.unfav': 'Removed from favourites', 'toast.max': 'Maximum 99 pcs', 'toast.cleared': 'Cart cleared', 'toast.logout': 'Logged out of the demo profile'
    }
  };

  var LANGS = ['uz', 'ru', 'en'];
  var FLAGS = { uz: '🇺🇿', ru: '🇷🇺', en: '🇬🇧' };
  var LABELS = { uz: 'O‘zbek', ru: 'Русский', en: 'English' };
  var lang = 'uz';
  try { var saved = localStorage.getItem('um_lang'); if (LANGS.indexOf(saved) > -1) lang = saved; } catch (e) {}

  UM.LANGS = LANGS; UM.FLAGS = FLAGS; UM.LABELS = LABELS;
  UM.getLang = function () { return lang; };
  UM.t = function (key) { var d = I18N[lang]; return (d && d[key] !== undefined) ? d[key] : (I18N.uz[key] !== undefined ? I18N.uz[key] : key); };
  UM.pick = function (obj) { return obj ? (obj[lang] || obj.uz || '') : ''; };
  UM.money = function (n) {
    var s = String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
    return s + '\u00A0' + UM.t('cur');
  };

  UM.applyTranslations = function (root) {
    root = root || document;
    root.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = UM.t(el.getAttribute('data-i18n')); });
    root.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) { el.setAttribute('placeholder', UM.t(el.getAttribute('data-i18n-placeholder'))); });
    root.querySelectorAll('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', UM.t(el.getAttribute('data-i18n-aria'))); el.setAttribute('title', UM.t(el.getAttribute('data-i18n-aria'))); });
    document.documentElement.lang = lang;
    document.title = 'UstaMarket — ' + UM.t('hero.title');
  };

  UM.setLang = function (l) {
    if (LANGS.indexOf(l) < 0) return;
    lang = l;
    try { localStorage.setItem('um_lang', l); } catch (e) {}
    UM.applyTranslations();
    document.dispatchEvent(new CustomEvent('um:langchange', { detail: { lang: l } }));
  };
})();
