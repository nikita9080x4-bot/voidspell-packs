ItemEvents.tooltip(e => {
  e.add('kubejs:harmony_core', Text.of('Техника и магия в одном камне. Символ союза путей для общих построек.').gray())
})
// «Горизонты»: компоненты путей и перекрёстный крафт
ItemEvents.tooltip(e => {
  e.add('kubejs:void_token', [Text.of('Награда за события и контракты.').gray(), Text.of('8 жетонов + золотой слиток = Ларец Реликвий.').darkGray()])
  e.add('kubejs:chrono_capacitor', [Text.of('Компонент Техников (Create + Mekanism + IE).').gold(), Text.of('Нужен для перекрёстного крафта вместе с Эфирным катализатором.').gray()])
  e.add('kubejs:aether_catalyst', [Text.of('Компонент Магов (Ars + Botania + Iron\'s + Blood Magic + Эфир).').lightPurple(), Text.of('Нужен для перекрёстного крафта вместе с Хроно-конденсатором.').gray()])
  e.add('kubejs:star_engine', [Text.of('Улучшает ракету Ad Astra на уровень выше').aqua(), Text.of('(ракета + двигатель + обшивка и бак следующего уровня).').gray()])
  e.add('kubejs:harmony_charm', [Text.of('Носи в слоте Curios или во второй руке:').green(), Text.of('удача, спешка и сопротивление I.').gray()])
  e.add('kubejs:unity_elixir', Text.of('5 минут: сила, спешка, сопротивление; 1 минута регенерации.').gray())
  e.add('kubejs:anomaly_catalyst', [Text.of('ПКМ в Верхнем мире — пробудить Аномалию Природы рядом.').lightPurple(), Text.of('Зовите друзей: награда каждому участнику!').gray()])
  e.add('kubejs:capsule_beacon', [Text.of('ПКМ в Верхнем мире — вызвать Падающую Капсулу').gold(), Text.of('в 150–400 блоках от тебя.').gray()])
  e.add('kubejs:capsule_compass', Text.of('Держи в руке: стрелка и расстояние до Капсулы или Аномалии.').aqua())
  e.add('kubejs:boss_lure', Text.of('ПКМ — объявить Охоту на Босса для всего сервера.').red())
  e.add('kubejs:deep_lantern', Text.of('В руке: ночное зрение и защита от Тьмы (Древние города, Иная сторона).').aqua())
  e.add('kubejs:relic_cache', Text.of('ПКМ — случайный артефакт.').yellow())
})

// ===== Тиры прогрессии: «Требуется Тир N — /tier» (таблица в startup_scripts/tvm_tiers_data.js) =====
const TVT_BI = Java.loadClass('net.minecraft.world.item.BlockItem')
ItemEvents.tooltip(e => {
  e.addAdvanced('*', (item, advanced, text) => {
    let need = global.tvtItemTier(item)
    if (need <= 1) return
    if (item.item instanceof TVT_BI) return
    let ok = false
    try { ok = Client.player != null && (Client.player.isCreative() || Client.player.stages.has('tvt_tier_' + need)) } catch (err) {}
    if (ok) text.add(Text.of('✔ Тир ' + global.TVT.names[need] + ' — открыт').darkGreen())
    else text.add(Text.of('✖ Требуется Тир ' + global.TVT.names[need] + ' — /tier').red())
  })
})

// Подпольные порошки и физическое казино
ItemEvents.tooltip(e => {
  e.add('kubejs:raw_reagent', [
    Text.of('Полуфабрикат Техников для синтеза (Create).').gold(),
    Text.of('Очисти в миксере с подогревом или в печи.').gray()
  ])
  e.add('kubejs:pure_concentrate', [
    Text.of('Очищенная основа для белого порошка.').gold(),
    Text.of('Измельчи в дробилке или спрессуй на Create.').gray()
  ])
  e.add('kubejs:synth_powder', [
    Text.of('ПКМ — мощный прилив: Скорость II, Спешка II, Сила I (80 с).').aqua(),
    Text.of('После прилива наступает отходняк; вызывает зависимость.').red(),
    Text.of('9 шт. ⇄ 1 Брикет для складов и сделок.').darkGray()
  ])
  e.add('kubejs:blue_crystal', [
    Text.of('Элитный синтез Техников — чистота 99,1%.').aqua().bold(),
    Text.of('ПКМ — Скорость III, Спешка III, Сила II, Поглощение (100 с).').yellow(),
    Text.of('Тяжёлый отходняк и сильная зависимость.').red()
  ])
  e.add('kubejs:synth_brick', [
    Text.of('Плотная упаковка из 9 порций белого порошка.').gold(),
    Text.of('Разбирается обратно на верстаке для торговли и хранения.').gray()
  ])
  e.add('kubejs:forbidden_brew', [
    Text.of('Алхимическая основа Магов.').lightPurple(),
    Text.of('Соедини с аметистом и светопылью для Эфирной пыльцы.').gray()
  ])
  e.add('kubejs:ether_pollen', [
    Text.of('ПКМ — магический прилив: Реген II, Прыгучесть III, Плавное падение (75 с).').lightPurple(),
    Text.of('После эффекта наступает отходняк; вызывает зависимость.').red(),
    Text.of('9 шт. ⇄ 1 Мешочек для сделок.').darkGray()
  ])
  e.add('kubejs:astral_crystal', [
    Text.of('Элитная алхимия Магов.').lightPurple().bold(),
    Text.of('ПКМ — Реген II, Прыгучесть III, Сопротивление, Поглощение II (100 с).').aqua(),
    Text.of('После прилива наступает астральный отходняк.').red()
  ])
  e.add('kubejs:pollen_pouch', [
    Text.of('Упаковка из 9 порций эфирной пыльцы.').lightPurple(),
    Text.of('Разбирается обратно на верстаке.').gray()
  ])
  e.add('kubejs:clear_antidote', [
    Text.of('ПКМ — мгновенно снимает отходняк и полностью сбрасывает зависимость.').green()
  ])
  e.add('kubejs:slot_machine', [
    Text.of('Физический автомат казино.').gold(),
    Text.of('ПКМ с монетой Lightman\'s Currency — крутить барабаны (до ×20).').gray()
  ])
  e.add('kubejs:roulette_table', [
    Text.of('Физический стол рулетки.').gold(),
    Text.of('ПКМ рядом со столом — Красное ×2, Чёрное ×2 или Зеро ×14.').gray()
  ])
  e.add('kubejs:duel_table', [
    Text.of('Игорный стол ставок 1 на 1 на костях.').gold(),
    Text.of('Два игрока жмут ПКМ с одинаковой монетой — победитель забирает банк.').gray()
  ])
  e.add('kubejs:roulette_revolver', [
    Text.of('РП-предмет для таверны и казино.').gold(),
    Text.of('ПКМ — 5/6 шанс холостого щелчка, 1/6 шанс смертельного выстрела.').red()
  ])

  // === Наряды для Cosmetic Armor ===
  e.add('kubejs:outfit_suit_helmet', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Строгий костюм для владельцев казино, ателье и бизнеса.').gray()
  ])
  e.add('kubejs:outfit_suit_chestplate', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Строгий костюм для владельцев казино, ателье и бизнеса.').gray()
  ])
  e.add('kubejs:outfit_suit_leggings', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Строгий костюм для владельцев казино, ателье и бизнеса.').gray()
  ])
  e.add('kubejs:outfit_suit_boots', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Строгий костюм для владельцев казино, ателье и бизнеса.').gray()
  ])
  e.add('kubejs:outfit_streetwear_helmet', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Уличный стиль с тёмно-фиолетовым худи и неоновой полосой.').gray()
  ])
  e.add('kubejs:outfit_streetwear_chestplate', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Уличный стиль с тёмно-фиолетовым худи и неоновой полосой.').gray()
  ])
  e.add('kubejs:outfit_streetwear_leggings', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Уличный стиль с тёмно-фиолетовым худи и неоновой полосой.').gray()
  ])
  e.add('kubejs:outfit_streetwear_boots', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Уличный стиль с тёмно-фиолетовым худи и неоновой полосой.').gray()
  ])
  e.add('kubejs:outfit_chef_helmet', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Фирменная форма для ларька с шаурмой и уличной кухни.').gray()
  ])
  e.add('kubejs:outfit_chef_chestplate', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Фирменная форма для ларька с шаурмой и уличной кухни.').gray()
  ])
  e.add('kubejs:outfit_chef_leggings', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Фирменная форма для ларька с шаурмой и уличной кухни.').gray()
  ])
  e.add('kubejs:outfit_chef_boots', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Фирменная форма для ларька с шаурмой и уличной кухни.').gray()
  ])
  e.add('kubejs:outfit_barista_helmet', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Уютный образ для владельцев кофеен и бабл-ти лавок.').gray()
  ])
  e.add('kubejs:outfit_barista_chestplate', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Уютный образ для владельцев кофеен и бабл-ти лавок.').gray()
  ])
  e.add('kubejs:outfit_barista_leggings', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Уютный образ для владельцев кофеен и бабл-ти лавок.').gray()
  ])
  e.add('kubejs:outfit_barista_boots', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Уютный образ для владельцев кофеен и бабл-ти лавок.').gray()
  ])
  e.add('kubejs:outfit_cyber_tech_helmet', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Технологичный костюм с голубыми неоновыми линиями.').gray()
  ])
  e.add('kubejs:outfit_cyber_tech_chestplate', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Технологичный костюм с голубыми неоновыми линиями.').gray()
  ])
  e.add('kubejs:outfit_cyber_tech_leggings', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Технологичный костюм с голубыми неоновыми линиями.').gray()
  ])
  e.add('kubejs:outfit_cyber_tech_boots', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Технологичный костюм с голубыми неоновыми линиями.').gray()
  ])
  e.add('kubejs:outfit_void_mage_helmet', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Фиолетово-золотое одеяние для торжеств и магических лавок.').gray()
  ])
  e.add('kubejs:outfit_void_mage_chestplate', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Фиолетово-золотое одеяние для торжеств и магических лавок.').gray()
  ])
  e.add('kubejs:outfit_void_mage_leggings', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Фиолетово-золотое одеяние для торжеств и магических лавок.').gray()
  ])
  e.add('kubejs:outfit_void_mage_boots', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Фиолетово-золотое одеяние для торжеств и магических лавок.').gray()
  ])
  e.add('kubejs:outfit_academy_helmet', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Тёмно-синий блейзер с золотым гербом и строгий стиль.').gray()
  ])
  e.add('kubejs:outfit_academy_chestplate', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Тёмно-синий блейзер с золотым гербом и строгий стиль.').gray()
  ])
  e.add('kubejs:outfit_academy_leggings', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Тёмно-синий блейзер с золотым гербом и строгий стиль.').gray()
  ])
  e.add('kubejs:outfit_academy_boots', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Тёмно-синий блейзер с золотым гербом и строгий стиль.').gray()
  ])
  e.add('kubejs:outfit_ninja_helmet', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Скрытный чёрный наряд с алым поясом для ночных прогулок.').gray()
  ])
  e.add('kubejs:outfit_ninja_chestplate', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Скрытный чёрный наряд с алым поясом для ночных прогулок.').gray()
  ])
  e.add('kubejs:outfit_ninja_leggings', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Скрытный чёрный наряд с алым поясом для ночных прогулок.').gray()
  ])
  e.add('kubejs:outfit_ninja_boots', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Скрытный чёрный наряд с алым поясом для ночных прогулок.').gray()
  ])
  e.add('kubejs:outfit_pirate_helmet', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Бордово-золотой камзол капитана для таверн и приключений.').gray()
  ])
  e.add('kubejs:outfit_pirate_chestplate', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Бордово-золотой камзол капитана для таверн и приключений.').gray()
  ])
  e.add('kubejs:outfit_pirate_leggings', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Бордово-золотой камзол капитана для таверн и приключений.').gray()
  ])
  e.add('kubejs:outfit_pirate_boots', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Бордово-золотой камзол капитана для таверн и приключений.').gray()
  ])
  e.add('kubejs:outfit_pajama_helmet', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Мягкая домашняя пижама для отдыха на базе с друзьями.').gray()
  ])
  e.add('kubejs:outfit_pajama_chestplate', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Мягкая домашняя пижама для отдыха на базе с друзьями.').gray()
  ])
  e.add('kubejs:outfit_pajama_leggings', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Мягкая домашняя пижама для отдыха на базе с друзьями.').gray()
  ])
  e.add('kubejs:outfit_pajama_boots', [
    Text.of('Косметический наряд (носится поверх брони в слотах Cosmetic Armor).').gold(),
    Text.of('Мягкая домашняя пижама для отдыха на базе с друзьями.').gray()
  ])

  // === Фастфуд, энергетики и кофейня ===
  e.add('kubejs:shawarma_classic', [
    Text.of('Уличный фастфуд.').gold(),
    Text.of('Даёт сытость и Скорость I на 90 с.').green()
  ])
  e.add('kubejs:shawarma_spicy', [
    Text.of('Огненная шаурма для шахт и Незера.').gold(),
    Text.of('Сила I и Огнестойкость на 120 с.').green()
  ])
  e.add('kubejs:shawarma_royal', [
    Text.of('Премиальная шаурма с полным фаршем.').gold(),
    Text.of('Высокая сытость, Регенерация I и Спешка I на 150 с.').green()
  ])
  e.add('kubejs:street_burger', [
    Text.of('Сочный уличный бургер.').gold(),
    Text.of('Высокая сытость и Сопротивление I на 90 с.').green()
  ])
  e.add('kubejs:energy_classic', [
    Text.of('Бодрящий напиток для забегов и стройки.').aqua(),
    Text.of('Скорость II и Спешка II на 120 с.').green()
  ])
  e.add('kubejs:energy_berry', [
    Text.of('Ягодный энергетик.').lightPurple(),
    Text.of('Скорость II, Спешка II и Прыгучесть I на 120 с.').green()
  ])
  e.add('kubejs:energy_techno', [
    Text.of('Фирменный энергетик Техников.').aqua(),
    Text.of('Скорость II, Спешка II и Ночное зрение на 120 с.').green()
  ])
  e.add('kubejs:energy_mana', [
    Text.of('Фирменный энергетик Магов.').lightPurple(),
    Text.of('Скорость II, Спешка II и Регенерация I на 120 с.').green()
  ])
  e.add('kubejs:coffee_espresso', [
    Text.of('Крепкий эспрессо для быстрого копания.').gold(),
    Text.of('Спешка II на 120 с.').green()
  ])
  e.add('kubejs:coffee_latte', [
    Text.of('Нежный латте из уютной кофейни.').gold(),
    Text.of('Удача I и Регенерация I на 150 с.').green()
  ])
  e.add('kubejs:tea_matcha', [
    Text.of('Ароматный матча-латте.').green(),
    Text.of('Ночное зрение и Плавное падение на 180 с.').aqua()
  ])
  e.add('kubejs:drink_bubble_tea', [
    Text.of('Трендовый бабл-ти с тапиокой.').lightPurple(),
    Text.of('Скорость I, Прыгучесть II и Удача I на 150 с.').green()
  ])

  // === Лавка стиля (Pehkui + Ауры) ===
  e.add('kubejs:elixir_mini', [
    Text.of('Добровольное зелье роста (действует только на вас).').lightPurple(),
    Text.of('ПКМ — уменьшает рост до 55% на 3 минуты.').aqua()
  ])
  e.add('kubejs:elixir_giant', [
    Text.of('Добровольное зелье роста (действует только на вас).').lightPurple(),
    Text.of('ПКМ — увеличивает рост до 160% на 3 минуты.').aqua()
  ])
  e.add('kubejs:elixir_normal', [
    Text.of('ПКМ — мгновенно возвращает обычный рост (100%).').green()
  ])
  e.add('kubejs:aura_stars', [
    Text.of('Косметическая аура частиц вокруг персонажа.').gold(),
    Text.of('ПКМ — звёздное сияние на 10 мин. Отключить: /aura off').gray()
  ])
  e.add('kubejs:aura_sparks', [
    Text.of('Косметическая аура частиц вокруг персонажа.').aqua(),
    Text.of('ПКМ — электрические искры на 10 мин. Отключить: /aura off').gray()
  ])
  e.add('kubejs:aura_petals', [
    Text.of('Косметическая аура частиц вокруг персонажа.').lightPurple(),
    Text.of('ПКМ — лепестки сакуры на 10 мин. Отключить: /aura off').gray()
  ])
  e.add('kubejs:aura_notes', [
    Text.of('Косметическая аура частиц вокруг персонажа.').green(),
    Text.of('ПКМ — музыкальные ноты на 10 мин. Отключить: /aura off').gray()
  ])

  // === Коллекционные карточки и комбо-коробки ===
  e.add('kubejs:card_pack_basic', [
    Text.of('Запечатанный бустер VoidSpell.').gold(),
    Text.of('ПКМ — открыть и получить 1 из 18 коллекционных карточек.').gray()
  ])
  e.add('kubejs:card_pack_holo', [
    Text.of('Голографический бустер (повышенный шанс редких и легендарных!).').lightPurple().bold(),
    Text.of('ПКМ — открыть и получить 1 из 18 карточек VoidSpell.').gray()
  ])
  e.add('kubejs:card_common', [Text.of('Коллекционная карточка VoidSpell. Можно повесить в рамку!').gray()])
  e.add('kubejs:card_rare', [Text.of('Редкая коллекционная карточка VoidSpell. Можно повесить в рамку!').aqua()])
  e.add('kubejs:card_epic', [Text.of('Эпическая коллекционная карточка VoidSpell. Можно повесить в рамку!').lightPurple()])
  e.add('kubejs:card_legendary', [Text.of('Легендарная коллекционная карточка VoidSpell! Украсит любую коллекцию.').gold()])
  e.add('kubejs:combo_street', [
    Text.of('Фирменная коробка доставки (переименуйте на наковальне под свой бренд!).').gold(),
    Text.of('ПКМ — распаковать: Шаурма классическая + Энергетик «Классик».').gray()
  ])
  e.add('kubejs:combo_cafe', [
    Text.of('Фирменная коробка кофейни (переименуйте на наковальне под свой бренд!).').gold(),
    Text.of('ПКМ — распаковать: Латте + Уличный бургер.').gray()
  ])
  e.add('kubejs:combo_gift', [
    Text.of('Подарочный бокс с праздничным конфетти!').lightPurple(),
    Text.of('ПКМ — распаковать: Бустер карточек + Бабл-ти + печенье.').gray()
  ])


  // === Система редкости и расширение магии ===
  e.add('kubejs:tech_reforge_module', [
    Text.of('Создаётся Техниками; использовать может любой игрок.').gold(),
    Text.of('Держите оружие/броню/инструмент в левой руке и нажмите ПКМ — перекуёт редкость (Обычный..Легендарный).').gray()
  ])
  e.add('kubejs:arcane_awakening_crystal', [
    Text.of('Создаётся Магами; использовать может любой игрок.').lightPurple(),
    Text.of('Держите Эпический или Легендарный предмет в левой руке и нажмите ПКМ — попытка пробудить до Легендарного/Мифического!').gray()
  ])
  e.add('kubejs:school_focus', [
    Text.of('Фокус вашей подшколы магии (/magic school).').lightPurple(),
    Text.of('ПКМ — активировать способность выбранной подшколы.').gray()
  ])
  e.add('kubejs:blood_oath_scroll', [
    Text.of('Свиток магического союза между двумя игроками.').red(),
    Text.of('Используйте /contract propose <игрок> для заключения клятвы и /contract tp для телепорта к напарнику.').gray()
  ])
  e.add('kubejs:ritual_storm_seal', [
    Text.of('Мировой ритуал Магов (ПКМ).').aqua(),
    Text.of('Призывает сильную грозу и бурю над миром.').gray()
  ])
  e.add('kubejs:ritual_ether_night', [
    Text.of('Мировой ритуал Магов (ПКМ).').lightPurple(),
    Text.of('Окутывает район эфиром на 3 минуты: ночное зрение, ускорение и усиление магов рядом.').gray()
  ])
  e.add('kubejs:ritual_harvest_blessing', [
    Text.of('Мировой ритуал Магов (ПКМ).').green(),
    Text.of('Ускоряет рост посевов и саженцев в радиусе 24 блоков.').gray()
  ])
  e.add('kubejs:ritual_mist_veil', [
    Text.of('Мировой ритуал Магов (ПКМ).').gray(),
    Text.of('Накрывает область туманом: скрытность союзникам и замедление враждебных мобов.').gray()
  ])

  // === Динамическая строка редкости для любых предметов с NBT tvm_rarity ===
  const TVM_RARITY_LABELS = {
    common:    { name: 'Обычный',     color: 'gray',        bonus: null },
    uncommon:  { name: 'Необычный',   color: 'green',       bonus: '+5% к характеристикам и прочности' },
    rare:      { name: 'Редкий',      color: 'aqua',        bonus: '+10% к характеристикам и прочности' },
    epic:      { name: 'Эпический',   color: 'lightPurple', bonus: '+16% к характеристикам и прочности' },
    legendary: { name: 'Легендарный', color: 'gold',        bonus: '+22% к характеристикам и прочности' },
    mythic:    { name: 'Мифический',  color: 'aqua',        bonus: '+30% к характеристикам и прочности' }
  }
  e.addAdvanced(/.*/, (item, advanced, text) => {
    if (!item || !item.nbt || !item.nbt.contains('tvm_rarity')) return
    let tier = String(item.nbt.getString('tvm_rarity'))
    let info = TVM_RARITY_LABELS[tier]
    if (!info) return
    let badge = tier === 'mythic'
      ? Text.of('✦ Редкость: Мифический ✦').aqua().bold()
      : Text.of('◆ Редкость: ' + info.name)[info.color]()
    if (tier === 'legendary') badge = badge.bold()
    text.add(1, badge)
    if (info.bonus) {
      text.add(2, Text.of('  ' + info.bonus).darkGray())
    }
  })
})

// Печать Тихого Мага
ItemEvents.tooltip(e => {
  e.add('kubejs:archmage_silent_seal', [
    Text.gray('Слот: Талисман (Curios)'),
    Text.darkPurple('Мана: +300 (Iron\'s Spells и Ars Nouveau)'),
    Text.darkPurple('Реген маны: +25% (Iron\'s) / +6 (Ars)'),
    Text.darkPurple('Сила заклинаний: +20%, откат: −15%'),
    Text.darkPurple('Защита от магии: +20%'),
    Text.blue('+4 сердца, +4 брони, +2 прочности брони'),
    Text.blue('+25% сопротивления отбрасыванию'),
    Text.blue('−30% урона от огня, яда и иссушения'),
    Text.blue('Тихий реген вне боя: 0.5 сердца / 3 сек'),
    Text.green('+10% скорости, +2 удачи, +1.5 блока дальности'),
    Text.gold('Не выпадает при смерти'),
    Text.darkGray('Тёмный рывок [F7]: рывок вперёд на 6 блоков'),
    Text.darkGray('Во время рывка вы неуязвимы и проходите сквозь существ')
  ])
})


// Амулет Тёмного Рывка
ItemEvents.tooltip(e => {
  e.add('kubejs:dark_dash_amulet', [
    Text.gray('Слот: Талисман (Curios)'),
    Text.darkPurple('Тёмный рывок [F7]: рывок вперёд на 6 блоков'),
    Text.darkPurple('Во время рывка вы неуязвимы и проходите сквозь существ'),
    Text.gray('Перезарядка: 2 сек')
  ])
})

// Самописные амулеты
ItemEvents.tooltip(e => {
  const slot = Text.gray('Слоты: Талисман, Ожерелье или Пояс (Curios)')
  e.add('kubejs:rewind_amulet', [
    slot,
    Text.aqua('Откат [F8]: возвращает туда, где вы были 2 сек назад'),
    Text.gray('Перезарядка: 20 сек')
  ])
  e.add('kubejs:silence_amulet', [
    slot,
    Text.aqua('Бесшумные шаги: вас не слышно и не чувствуют вибрации'),
    Text.aqua('Мобы замечают вас с вдвое меньшего расстояния')
  ])
  e.add('kubejs:miner_amulet', [
    slot,
    Text.gold('Эхо [F8]: на 6 сек отмечает руды и андезит в радиусе 8 блоков'),
    Text.gold('Все отметки выглядят одинаково'),
    Text.gray('Перезарядка: 30 сек')
  ])
  e.add('kubejs:heat_amulet', [
    slot,
    Text.red('Защищает от огня и лавы, пока есть заряд (30 сек защиты)'),
    Text.gray('Заряд восстанавливается вне огня за 90 сек')
  ])
  e.add('kubejs:armor_regen_amulet', [
    slot,
    Text.green('Вне боя медленно чинит надетую броню')
  ])
  e.add('kubejs:second_breath_amulet', [
    slot,
    Text.lightPurple('Спасает от смертельного удара, оставляя 2 сердца'),
    Text.gray('Перезарядка: 10 мин')
  ])
  e.add('kubejs:overload_amulet', [
    slot,
    Text.blue('Перегрузка [F8]: 8 сек огнестрел стреляет и перезаряжается быстрее'),
    Text.gray('Перезарядка: 45 сек после окончания')
  ])
})
