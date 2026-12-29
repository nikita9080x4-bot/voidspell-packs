// priority: 100
// Общий список запрещённых предметов (используется в server_scripts и client_scripts)
global.TVM_BANNED = [
  // МекаКостюм и джетпаки Mekanism разрешены (поздний тир техников), мека-инструмент — нет
  'mekanism:meka_tool',
  'mekanism:teleporter', 'mekanism:portable_teleporter',
  'botania:flight_tiara',
  'ars_nouveau:stable_warp_scroll',
  'bloodmagic:teleposer',
  'origins:orb_of_origin'
]

// Ядро Гармонии - общий предмет «техника + магия» для совместных построек
StartupEvents.registry('item', e => {
  e.create('harmony_core').displayName('Ядро Гармонии').rarity('epic').glow(true).maxStackSize(16)
})


// ===== Путь жизни: запрет заклинаний чужого пути (работает и для каст-клавиш) =====
function tvmIsMage(ent) {
  try { return ent != null && ent.getTags().contains('tvm_mage') } catch (err) { return false }
}
function tvmBlockSpell(e) {
  let ent = e.getEntity()
  if (ent == null || !ent.isPlayer() || ent.isFake()) return
  if (!tvmIsMage(ent)) {
    e.setCanceled(true)
    try { ent.displayClientMessage(Text.red('✦ Эта сила чужда твоему пути ✦'), true) } catch (err) {}
  }
}
ForgeEvents.onEvent('io.redspace.ironsspellbooks.api.events.SpellPreCastEvent', e => tvmBlockSpell(e))
ForgeEvents.onEvent('com.hollingsworth.arsnouveau.api.event.SpellCastEvent', e => tvmBlockSpell(e))

// ===== «Горизонты»: жетоны событий, компоненты путей и предметы перекрёстного крафта =====
// Компоненты: Хроно-конденсатор делают Техники, Эфирный катализатор — Маги. Предметы ниже требуют ОБА.
StartupEvents.registry('item', e => {
  e.create('void_token').displayName('Жетон Пустоты').rarity('rare').maxStackSize(64)
  e.create('chrono_capacitor').displayName('Хроно-конденсатор').rarity('rare').maxStackSize(16)
  e.create('aether_catalyst').displayName('Эфирный катализатор').rarity('rare').maxStackSize(16)
  e.create('star_engine').displayName('Звёздный двигатель').rarity('epic').glow(true).maxStackSize(4)
  e.create('harmony_charm').displayName('Оберег Гармонии').rarity('epic').glow(true).maxStackSize(1)
    .tag('curios:charm').tag('curios:necklace').tag('curios:belt')
  e.create('unity_elixir').displayName('Эликсир Единства').rarity('rare').maxStackSize(16)
    .food(f => f.hunger(2).saturation(0.6).alwaysEdible()
      .effect('minecraft:strength', 6000, 0, 1).effect('minecraft:regeneration', 1200, 0, 1)
      .effect('minecraft:haste', 6000, 0, 1).effect('minecraft:resistance', 6000, 0, 1))
  e.create('anomaly_catalyst').displayName('Катализатор Аномалии').rarity('epic').glow(true).maxStackSize(4)
  e.create('capsule_beacon').displayName('Маяк Капсулы').rarity('epic').maxStackSize(4)
  e.create('capsule_compass').displayName('Компас Капсулы').rarity('rare').maxStackSize(1)
  e.create('boss_lure').displayName('Приманка Чудовищ').rarity('epic').maxStackSize(4)
  e.create('deep_lantern').displayName('Фонарь Глубин').rarity('rare').maxStackSize(1)
  e.create('relic_cache').displayName('Ларец Реликвий').rarity('rare').maxStackSize(16)
})

// Навыки Pufferfish (теги tvm_mine_*, tvm_fall) и титулы в имени/TAB (функции задаёт server_scripts/tvm_titles.js)
ForgeEvents.onEvent('net.minecraftforge.event.entity.player.PlayerEvent$BreakSpeed', e => {
  try {
    let p = e.getEntity(), t = p.getTags(), k = 1
    if (t.contains('tvm_mine_1')) k += 0.10
    if (t.contains('tvm_mine_2')) k += 0.10
    if (t.contains('tvm_mine_3')) k += 0.15
    if (k > 1) e.setNewSpeed(e.getNewSpeed() * k)
  } catch (err) {}
})
ForgeEvents.onEvent('net.minecraftforge.event.entity.player.PlayerEvent$NameFormat', e => {
  try { if (global.tvxNameFormat) { let r = global.tvxNameFormat(e.getEntity(), e.getUsername()); if (r != null) e.setDisplayname(r) } } catch (err) {}
})
ForgeEvents.onEvent('net.minecraftforge.event.entity.player.PlayerEvent$TabListNameFormat', e => {
  try { if (global.tvxTabFormat) { let r = global.tvxTabFormat(e.getEntity()); if (r != null) e.setDisplayName(r) } } catch (err) {}
})
ForgeEvents.onEvent('net.minecraftforge.event.entity.player.ItemFishedEvent', e => {
  try { if (global.tvxOnFished) global.tvxOnFished(e.getEntity(), e.getDrops().size()) } catch (err) {}
})
ForgeEvents.onEvent('net.minecraftforge.event.entity.living.LivingHurtEvent', e => {
  try {
    let ent = e.getEntity()
    if (ent.isPlayer() && ent.getTags().contains('tvm_fall') && String(e.getSource().getMsgId()) == 'fall') e.setAmount(e.getAmount() * 0.6)
  } catch (err) {}
})

// ===== Подпольные порошки (Техники + Маги) и физическое казино =====
StartupEvents.registry('item', e => {
  // Техники (синтез на Create)
  e.create('raw_reagent').displayName('Сырой реагент').rarity('uncommon').maxStackSize(64)
  e.create('pure_concentrate').displayName('Очищенный концентрат').rarity('uncommon').maxStackSize(64)
  e.create('synth_powder').displayName('Белый синтетический порошок').rarity('rare').maxStackSize(64)
  e.create('blue_crystal').displayName('Синий кристалл (99,1%)').rarity('epic').glow(true).maxStackSize(32)
  e.create('synth_brick').displayName('Брикет белого порошка').rarity('rare').maxStackSize(16)
  // Маги (алхимия)
  e.create('forbidden_brew').displayName('Запретный отвар').rarity('uncommon').maxStackSize(16)
  e.create('ether_pollen').displayName('Эфирная пыльца').rarity('rare').maxStackSize(64)
  e.create('astral_crystal').displayName('Астральный кристалл').rarity('epic').glow(true).maxStackSize(32)
  e.create('pollen_pouch').displayName('Мешочек эфирной пыльцы').rarity('rare').maxStackSize(16)
  // Общее
  e.create('clear_antidote').displayName('Антидот').rarity('uncommon').maxStackSize(16)
  // Казино (РП-предмет)
  e.create('roulette_revolver').displayName('Револьвер «Русская рулетка»').rarity('epic').maxStackSize(1)
})

StartupEvents.registry('block', e => {
  e.create('slot_machine')
    .displayName('Игровой автомат «Однорукий бандит»')
    .soundType('metal')
    .hardness(3.5)
    .resistance(6)
    .lightLevel(0.4)
    .tagBlock('minecraft:mineable/pickaxe')
  e.create('roulette_table')
    .displayName('Стол рулетки')
    .soundType('wood')
    .hardness(2.5)
    .resistance(4)
    .lightLevel(0.2)
    .tagBlock('minecraft:mineable/axe')
  e.create('duel_table')
    .displayName('Игорный стол ставок (1 на 1)')
    .soundType('wood')
    .hardness(2.5)
    .resistance(4)
    .lightLevel(0.2)
    .tagBlock('minecraft:mineable/axe')
})

// ===== Наряды поверх брони (Cosmetic Armor) и РП-бизнесы игроков =====
ItemEvents.armorTierRegistry(e => {
  const outfitTiers = [
    'outfit_suit', 'outfit_streetwear', 'outfit_chef', 'outfit_barista', 'outfit_cyber_tech',
    'outfit_void_mage', 'outfit_academy', 'outfit_ninja', 'outfit_pirate', 'outfit_pajama'
  ]
  outfitTiers.forEach(id => {
    e.add('kubejs:' + id, tier => {
      tier.durabilityMultiplier = 38
      tier.slotProtections = [1, 1, 1, 1]
      tier.enchantmentValue = 15
      tier.equipSound = 'minecraft:item.armor.equip_leather'
      tier.repairIngredient = '#minecraft:wool'
      tier.toughness = 0.0
      tier.knockbackResistance = 0.0
    })
  })
})

StartupEvents.registry('item', e => {
  // 10 нарядов (40 предметов брони для Cosmetic Armor)
  e.create('outfit_suit_helmet', 'helmet').tier('kubejs:outfit_suit').displayName('Шляпа делового костюма')
  e.create('outfit_suit_chestplate', 'chestplate').tier('kubejs:outfit_suit').displayName('Деловой пиджак с золотым галстуком')
  e.create('outfit_suit_leggings', 'leggings').tier('kubejs:outfit_suit').displayName('Деловые брюки')
  e.create('outfit_suit_boots', 'boots').tier('kubejs:outfit_suit').displayName('Деловые туфли')
  e.create('outfit_streetwear_helmet', 'helmet').tier('kubejs:outfit_streetwear').displayName('Стритвир-кепка')
  e.create('outfit_streetwear_chestplate', 'chestplate').tier('kubejs:outfit_streetwear').displayName('Стритвир-худи с неоном')
  e.create('outfit_streetwear_leggings', 'leggings').tier('kubejs:outfit_streetwear').displayName('Стритвир-джоггеры')
  e.create('outfit_streetwear_boots', 'boots').tier('kubejs:outfit_streetwear').displayName('Стритвир-кроссовки')
  e.create('outfit_chef_helmet', 'helmet').tier('kubejs:outfit_chef').displayName('Поварской колпак')
  e.create('outfit_chef_chestplate', 'chestplate').tier('kubejs:outfit_chef').displayName('Китель шаурмиста с фартуком')
  e.create('outfit_chef_leggings', 'leggings').tier('kubejs:outfit_chef').displayName('Штаны повара')
  e.create('outfit_chef_boots', 'boots').tier('kubejs:outfit_chef').displayName('Ботинки повара')
  e.create('outfit_barista_helmet', 'helmet').tier('kubejs:outfit_barista').displayName('Берет бариста')
  e.create('outfit_barista_chestplate', 'chestplate').tier('kubejs:outfit_barista').displayName('Кофейный фартук бариста')
  e.create('outfit_barista_leggings', 'leggings').tier('kubejs:outfit_barista').displayName('Джинсы бариста')
  e.create('outfit_barista_boots', 'boots').tier('kubejs:outfit_barista').displayName('Кеды бариста')
  e.create('outfit_cyber_tech_helmet', 'helmet').tier('kubejs:outfit_cyber_tech').displayName('Кибер-визор Техника')
  e.create('outfit_cyber_tech_chestplate', 'chestplate').tier('kubejs:outfit_cyber_tech').displayName('Кибер-куртка Техника')
  e.create('outfit_cyber_tech_leggings', 'leggings').tier('kubejs:outfit_cyber_tech').displayName('Техно-штаны')
  e.create('outfit_cyber_tech_boots', 'boots').tier('kubejs:outfit_cyber_tech').displayName('Кибер-сапоги Техника')
  e.create('outfit_void_mage_helmet', 'helmet').tier('kubejs:outfit_void_mage').displayName('Парадная диадема Мага')
  e.create('outfit_void_mage_chestplate', 'chestplate').tier('kubejs:outfit_void_mage').displayName('Парадная мантия Мага')
  e.create('outfit_void_mage_leggings', 'leggings').tier('kubejs:outfit_void_mage').displayName('Подол мантии Мага')
  e.create('outfit_void_mage_boots', 'boots').tier('kubejs:outfit_void_mage').displayName('Парадные сапоги Мага')
  e.create('outfit_academy_helmet', 'helmet').tier('kubejs:outfit_academy').displayName('Академический ободок')
  e.create('outfit_academy_chestplate', 'chestplate').tier('kubejs:outfit_academy').displayName('Академический блейзер')
  e.create('outfit_academy_leggings', 'leggings').tier('kubejs:outfit_academy').displayName('Академические брюки')
  e.create('outfit_academy_boots', 'boots').tier('kubejs:outfit_academy').displayName('Академические лоферы')
  e.create('outfit_ninja_helmet', 'helmet').tier('kubejs:outfit_ninja').displayName('Маска ниндзя')
  e.create('outfit_ninja_chestplate', 'chestplate').tier('kubejs:outfit_ninja').displayName('Кимоно ниндзя с красным поясом')
  e.create('outfit_ninja_leggings', 'leggings').tier('kubejs:outfit_ninja').displayName('Обмотки ниндзя')
  e.create('outfit_ninja_boots', 'boots').tier('kubejs:outfit_ninja').displayName('Таби ниндзя')
  e.create('outfit_pirate_helmet', 'helmet').tier('kubejs:outfit_pirate').displayName('Пиратская треуголка')
  e.create('outfit_pirate_chestplate', 'chestplate').tier('kubejs:outfit_pirate').displayName('Пиратский камзол')
  e.create('outfit_pirate_leggings', 'leggings').tier('kubejs:outfit_pirate').displayName('Пиратские бриджи')
  e.create('outfit_pirate_boots', 'boots').tier('kubejs:outfit_pirate').displayName('Пиратские ботфорты')
  e.create('outfit_pajama_helmet', 'helmet').tier('kubejs:outfit_pajama').displayName('Ночной колпак')
  e.create('outfit_pajama_chestplate', 'chestplate').tier('kubejs:outfit_pajama').displayName('Полосатая лавандовая пижама')
  e.create('outfit_pajama_leggings', 'leggings').tier('kubejs:outfit_pajama').displayName('Пижамные штаны')
  e.create('outfit_pajama_boots', 'boots').tier('kubejs:outfit_pajama').displayName('Уютные тапочки')

  // А. Уличный фастфуд
  e.create('shawarma_classic').displayName('Шаурма классическая').maxStackSize(16).food(f => {
    f.hunger(8).saturation(0.75).effect('minecraft:speed', 90 * 20, 0, 1)
  })
  e.create('shawarma_spicy').displayName('Острая шаурма').rarity('uncommon').maxStackSize(16).food(f => {
    f.hunger(9).saturation(0.8).effect('minecraft:strength', 120 * 20, 0, 1).effect('minecraft:fire_resistance', 120 * 20, 0, 1)
  })
  e.create('shawarma_royal').displayName('Королевская шаурма').rarity('rare').maxStackSize(16).food(f => {
    f.hunger(12).saturation(0.95).effect('minecraft:regeneration', 150 * 20, 0, 1).effect('minecraft:haste', 150 * 20, 0, 1)
  })
  e.create('street_burger').displayName('Уличный бургер').maxStackSize(16).food(f => {
    f.hunger(10).saturation(0.85).effect('minecraft:resistance', 90 * 20, 0, 1)
  })

  // А. Энергетики (4 вкуса)
  e.create('energy_classic').displayName('Энергетик «Классик»').useAnimation('drink').maxStackSize(16).food(f => {
    f.hunger(2).saturation(0.3).alwaysEdible().fastToEat()
      .effect('minecraft:speed', 120 * 20, 1, 1)
      .effect('minecraft:haste', 120 * 20, 1, 1)
  })
  e.create('energy_berry').displayName('Энергетик «Ягодный»').rarity('uncommon').useAnimation('drink').maxStackSize(16).food(f => {
    f.hunger(2).saturation(0.3).alwaysEdible().fastToEat()
      .effect('minecraft:speed', 120 * 20, 1, 1)
      .effect('minecraft:haste', 120 * 20, 1, 1)
      .effect('minecraft:jump_boost', 120 * 20, 0, 1)
  })
  e.create('energy_techno').displayName('Энергетик «Техно-Вольт»').rarity('uncommon').useAnimation('drink').maxStackSize(16).food(f => {
    f.hunger(2).saturation(0.3).alwaysEdible().fastToEat()
      .effect('minecraft:speed', 120 * 20, 1, 1)
      .effect('minecraft:haste', 120 * 20, 1, 1)
      .effect('minecraft:night_vision', 120 * 20, 0, 1)
  })
  e.create('energy_mana').displayName('Энергетик «Мана-Берн»').rarity('uncommon').useAnimation('drink').maxStackSize(16).food(f => {
    f.hunger(2).saturation(0.3).alwaysEdible().fastToEat()
      .effect('minecraft:speed', 120 * 20, 1, 1)
      .effect('minecraft:haste', 120 * 20, 1, 1)
      .effect('minecraft:regeneration', 120 * 20, 0, 1)
  })

  // Б. Кофейня и Бабл-ти
  e.create('coffee_espresso').displayName('Эспрессо').useAnimation('drink').maxStackSize(16).food(f => {
    f.hunger(2).saturation(0.3).alwaysEdible().fastToEat()
      .effect('minecraft:haste', 120 * 20, 1, 1)
  })
  e.create('coffee_latte').displayName('Латте').rarity('uncommon').useAnimation('drink').maxStackSize(16).food(f => {
    f.hunger(4).saturation(0.5).alwaysEdible().fastToEat()
      .effect('minecraft:luck', 150 * 20, 0, 1)
      .effect('minecraft:regeneration', 150 * 20, 0, 1)
  })
  e.create('tea_matcha').displayName('Матча-латте').rarity('uncommon').useAnimation('drink').maxStackSize(16).food(f => {
    f.hunger(3).saturation(0.45).alwaysEdible().fastToEat()
      .effect('minecraft:night_vision', 180 * 20, 0, 1)
      .effect('minecraft:slow_falling', 180 * 20, 0, 1)
  })
  e.create('drink_bubble_tea').displayName('Бабл-ти').rarity('rare').useAnimation('drink').maxStackSize(16).food(f => {
    f.hunger(5).saturation(0.6).alwaysEdible().fastToEat()
      .effect('minecraft:speed', 150 * 20, 0, 1)
      .effect('minecraft:jump_boost', 150 * 20, 1, 1)
      .effect('minecraft:luck', 150 * 20, 0, 1)
  })

  // В. Лавка стиля — зелья роста (Pehkui) и флаконы ауры
  e.create('elixir_mini').displayName('Эликсир мини-роста').rarity('rare').maxStackSize(16)
  e.create('elixir_giant').displayName('Эликсир гиганта').rarity('rare').maxStackSize(16)
  e.create('elixir_normal').displayName('Эликсир возврата роста').rarity('uncommon').maxStackSize(16)
  e.create('aura_stars').displayName('Флакон ауры «Звёзды»').rarity('rare').glow(true).maxStackSize(16)
  e.create('aura_sparks').displayName('Флакон ауры «Искры»').rarity('rare').glow(true).maxStackSize(16)
  e.create('aura_petals').displayName('Флакон ауры «Лепестки»').rarity('rare').glow(true).maxStackSize(16)
  e.create('aura_notes').displayName('Флакон ауры «Ноты»').rarity('rare').glow(true).maxStackSize(16)

  // Г. Коллекционные карточки-бустеры
  e.create('card_pack_basic').displayName('Бустер карточек VoidSpell').rarity('uncommon').maxStackSize(16)
  e.create('card_pack_holo').displayName('Голографический бустер').rarity('epic').glow(true).maxStackSize(16)
  e.create('card_common').displayName('Карточка VoidSpell (Обычная)').rarity('common').maxStackSize(16)
  e.create('card_rare').displayName('Карточка VoidSpell (Редкая)').rarity('uncommon').maxStackSize(16)
  e.create('card_epic').displayName('Карточка VoidSpell (Эпическая)').rarity('rare').glow(true).maxStackSize(16)
  e.create('card_legendary').displayName('Карточка VoidSpell (Легендарная)').rarity('epic').glow(true).maxStackSize(16)

  // Д. Фирменные комбо-коробки доставки
  e.create('combo_street').displayName('Комбо-коробка «Уличный перекус»').rarity('uncommon').maxStackSize(16)
  e.create('combo_cafe').displayName('Комбо-коробка «Кофейня»').rarity('uncommon').maxStackSize(16)
  e.create('combo_gift').displayName('Подарочный бокс VoidSpell').rarity('rare').maxStackSize(16)

  // Е. Система редкости и расширения магии (Перековка, Пробуждение, Подшколы, Контракты, Мировые ритуалы)
  e.create('tech_reforge_module').displayName('Модуль перековки').rarity('rare').maxStackSize(16)
  e.create('arcane_awakening_crystal').displayName('Кристалл пробуждения').rarity('epic').glow(true).maxStackSize(16)
  e.create('school_focus').displayName('Фокус школы магии').rarity('rare').glow(true).maxStackSize(1)
  e.create('blood_oath_scroll').displayName('Свиток магического контракта').rarity('rare').glow(true).maxStackSize(8)
  e.create('ritual_storm_seal').displayName('Печать бури').rarity('rare').glow(true).maxStackSize(8)
  e.create('ritual_ether_night').displayName('Печать эфирной ночи').rarity('epic').glow(true).maxStackSize(8)
  e.create('ritual_harvest_blessing').displayName('Печать благословения урожая').rarity('uncommon').glow(true).maxStackSize(8)
  e.create('ritual_mist_veil').displayName('Печать туманной завесы').rarity('rare').glow(true).maxStackSize(8)
})

// Печать Тихого Мага — уникальный артефакт (без крафта, только /give)
StartupEvents.registry('item', e => {
  e.create('archmage_silent_seal').displayName('Печать Тихого Мага').rarity('epic').maxStackSize(1).fireResistant(true)
  e.create('dark_dash_amulet').displayName('Амулет Тёмного Рывка').rarity('rare').maxStackSize(1)
  e.create('rewind_amulet').displayName('Амулет Отката').rarity('rare').maxStackSize(1)
  e.create('silence_amulet').displayName('Амулет Тишины').rarity('rare').maxStackSize(1)
  e.create('miner_amulet').displayName('Амулет Рудокопа').rarity('rare').maxStackSize(1)
  e.create('heat_amulet').displayName('Амулет Жара').rarity('rare').maxStackSize(1)
  e.create('armor_regen_amulet').displayName('Амулет Регенерации Брони').rarity('rare').maxStackSize(1)
  e.create('second_breath_amulet').displayName('Амулет Второго Дыхания').rarity('rare').maxStackSize(1)
  e.create('overload_amulet').displayName('Амулет Перегрузки').rarity('rare').maxStackSize(1)
})
