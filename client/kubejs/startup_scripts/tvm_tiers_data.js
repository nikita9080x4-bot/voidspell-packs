// priority: 90
// ======================================================================
//  VoidSpell — ТИРЫ ПРОГРЕССИИ: таблица предметов (общая для server_scripts и client_scripts)
//  Тир I — всё, чего здесь нет. Классификация ТОЛЬКО по идентификатору предмета:
//  станции, машины, сундуки, верстаки, ресурсы, еда и блоки сюда не попадают (см. global.tvtGated).
// ======================================================================
global.TVT = {
  names: ['', 'I', 'II', 'III', 'IV'],
  titles: ['', 'Старт', 'Освоение', 'Мастерство', 'Эндгейм'],
  // Гибридный порог: квесты FTB (выполнено в главах этапов) ИЛИ очки навыков Pufferfish (всего получено)
  // stages — эпохи квестов (s1..s6; s8 «Горизонты» не считается), need — сколько квестов, points — сколько очков навыков
  need: {
    2: { stages: ['s1', 's2', 's3'], quests: 12, points: 5, epochs: 'I–III' },
    3: { stages: ['s4', 's5'], quests: 8, points: 12, epochs: 'IV–V', calling: true },
    4: { stages: ['s6'], quests: 6, points: 20, epochs: 'VI' }
  },
  // глава FTB Quests (filename) -> эпоха (как в tools/quests.py STAGES)
  chapters: {
    intro: 's1', first_days: 's1', common_trade: 's1', common_world: 's1',
    tech_create: 's2', mage_ars: 's2', mage_botania: 's2',
    tech_ie: 's3', tech_sky: 's3', tech_create_energy: 's3', mage_irons: 's3', mage_occult: 's3', mage_malum: 's3', mage_hex: 's3', mage_eidolon: 's3', common_explore: 's3', common_amulets: 's3',
    tech_mek: 's4', tech_ae2: 's4', tech_pneumatic: 's4', mage_blood: 's4', mage_ars_elemental: 's4',
    tech_calling: 's5', mage_calling: 's5',
    tech_arms: 's6', mage_dragons: 's6', mage_endgame: 's6', guide_bestiary: 's6'
  },
  unlocks: {
    2: 'средняя броня и оружие (незерит, сталь Immersive Engineering, Манастиль и Элементиум, Эфир и Сумеречный лес), пистолеты и старые винтовки TaCZ, базовые джетпаки, штурвал Eureka, книги и жезлы среднего уровня, Artifacts',
    3: 'автоматы, дробовики и винтовки TaCZ, джетпаки Mekanism и Iron Jetpacks, ракеты Ad Astra I–II и скафандры, Терраcталь, Архимаг, легендарные книги, артефакты Hex, Живая броня, оружие боссов, пневмоброня',
    4: 'пулемёт M249, снайперские AWP и MK14, МекаКостюм, Мека-инструмент, Атомный разборщик, оружие и броня Cataclysm и Bosses of Mass Destruction, ракеты Ad Astra III–IV, Звёздный двигатель'
  }
}

// Таблица: [тир, RegExp по полному id]. Первое совпадение побеждает.
global.TVT_RULES = [
  // ---------- Тир IV: эндгейм ----------
  [4, /^mekanism:(mekasuit_(helmet|bodyarmor|pants|boots)|meka_tool|atomic_disassembler)$/],
  [4, /^kubejs:star_engine$/],
  [4, /^ad_astra:tier_[34]_rocket$/],
  [4, /^bosses_of_mass_destruction:earthdive_spear$/],
  [4, /^cataclysm:(cursium_(helmet|chestplate|leggings|boots)|ignitium_(helmet|chestplate|leggings|boots|elytra_chestplate)|monstrous_helm|infernal_forge|void_forge|the_incinerator|the_annihilator|the_immolator|void_assault_shoulder_weapon|wither_assault_shoulder_weapon|laser_gatling|soul_render|meat_shredder|gauntlet_of_(bulwark|guard|maelstrom)|astrape|ceraunus|tidal_claws|cursed_bow|bulwark_of_the_flame|azure_sea_shield)$/],
  [4, /^ars_nouveau:creative_spell_book$/],
  [4, /^traveloptics:(abyssal_hide_armor_(hat|robe|leggings|boots)|tectonic_crest_armor_(helmet|chestplate|leggings|boots)|cursed_wraithguard_(crown|chestplate|spectral_wrapping|boots)|forlorn_harbinger_(hood|robe|leggings|boots)|riptide_sovereign_(hat|fincloak|leggings|boots)|mechanized_exoskeleton_(helmet|chestplate|leggings|boots)|codex_of_the_crushing_depths|archive_of_abyssal_secrets|chronicles_of_the_firelord|the_accused_codex|tome_of_abyssal_flora|staff_of_the_storm_empress|wand_of_final_light|titanlord_scepter(_retro|_tectonic)?|(abyssal_tidecaller|cursed_wraithblade|gauntlet_of_extinction|mechanized_wraithblade|trident_of_the_eternal_maelstrom|voidstrike_reaper)(_level_(one|two|three))?)$/],
  [4, /^hazennstuff:(pyrium_(helmet|chestplate|leggings|boots)|pyrium_battlemage_(helmet|chestplate|leggings|boots)|legionnaire_(ruler|commander)_(helmet|chestplate|leggings|boots)|atlas_(helmet|chestplate|leggings|boots)|fireblossom_battlemage_(helmet|crown|chestplate|leggings|boots)|true_nights_edge|divine_greatsword|divine_scepter|enderconic_scepter|fireblossom_rapier|legionnaire_warlock_axe|war_flaming_lance|grimoire_staff|white_lily_staff)$/],
  // ---------- Тир III: мастерство ----------
  [3, /^mekanism:(jetpack|jetpack_armored|free_runners|free_runners_armored|electric_bow|hdpe_elytra)$/],
  [3, /^ad_astra:(tier_[12]_rocket|space_(helmet|suit|pants|boots)|netherite_space_(helmet|suit|pants|boots)|jet_suit(_helmet|_pants|_boots)?)$/],
  [3, /^botania:(terrasteel_(helmet|chestplate|leggings|boots)|terra_(sword|axe|pick)|star_sword|thunder_sword)$/],
  [3, /^ars_nouveau:(archmage_spell_book|battlemage_(hood|robes|leggings|boots))$/],
  [3, /^ars_elemental:(air|aqua|earth|fire)_(hat|robes|leggings|boots)$/],
  [3, /^irons_spellbooks:(netherite_spell_book|dragonskin_spell_book|necronomicon_spell_book|legendary_spell_book|staff_of_the_nines|archevoker_(helmet|chestplate|leggings|boots)|shadowwalker_(helmet|chestplate|leggings|boots)|netherite_mage_(helmet|chestplate|leggings|boots)|infernal_sorcerer_chestplate|paladin_chestplate|keeper_flamberge|legionnaire_flamberge|magehunter|misery|hellrazor|spellbreaker|decrepit_scythe|twilight_gale|frosted_helve|cinderous_soulcaller)$/],
  [3, /^hexcasting:(artifact|cypher|ancient_cypher|trinket)$/],
  [3, /^botania:(thor|odin|loki)_ring$/],
  [3, /^pneumaticcraft:minigun$/],
  [3, /^bosses_of_mass_destruction:(gauntlet_blackstone|void_thorn)$/],
  [3, /^bloodmagic:living(helmet|plate|leggings|boots)$/],
  [3, /^pneumaticcraft:pneumatic_(helmet|chestplate|leggings|boots)$/],
  [3, /^cataclysm:(black_steel_(sword|axe|pickaxe|shovel|hoe|targe)|khopesh|athame|bone_reptile_(helmet|chestplate)|bloom_stone_pauldrons|sturdy_boots|coral_spear|coral_bardiche|ancient_spear|chitin_claw|wrath_of_the_desert|sticky_gloves)$/],
  [3, /^mowziesmobs:(wrought_axe|wrought_helmet|sol_visage|geomancer_(beads|belt|robe|sandals)|umvuthana_mask_.*|earthrend_gauntlet|sculptor_staff|naga_fang_dagger|spear)$/],
  [3, /^deeperdarker:((resonarium|warden)_(helmet|chestplate|leggings|boots|sword|axe|pickaxe|shovel|hoe)|soul_elytra|sonorous_staff)$/],
  [3, /^aquamirae:(abyssal_(boots|brigantine|heaume|leggings|tiara)|terrible_(boots|chestplate|helmet|leggings|sword)|three_bolt_(boots|helmet|leggings|suit)|coral_lance|dagger_of_greed|divider|fin_cutter|poisoned_blade|remnants_saber|sweet_lance|whisper_of_the_abyss|anglers_fang)$/],
  [3, /^twilightforest:(fiery_(helmet|chestplate|leggings|boots|sword|pickaxe)|naga_(chestplate|leggings)|phantom_(helmet|chestplate)|mazebreaker_pickaxe|giant_(sword|pickaxe)|glass_sword|ice_sword)$/],
  [3, /^create_jetpack:netherite_jetpack$/],
  [3, /^eidolon:bonelord_(helm|chestplate|greaves)$/],
  [3, /^malum:(malignant_stronghold_(helmet|chestplate|leggings|boots)|tyrving|staff_of_the_auric_flame|weight_of_worlds)$/],
  [3, /^traveloptics:(primordial_crest_armor_(helmet|chestplate|leggings|boots)|deepling_mage_armor_(helmet|robe|leggings|boots)|kyrexi_claws)$/],
  [3, /^hazennstuff:((blazeborne|cryogenic_ruler|thunder_prowler|creaking_sorcerer|ender_dragon|flesh_mass|seraph|alchemist_supreme|infestation|mithril_battlemage)_(helmet|chestplate|leggings|boots)|ancient_warriors_axe|blade_of_grass|frostburn_dagger|nights_edge|obsidian_claymore|thorn_chakram)$/],
  [3, /^kubejs:harmony_charm$/],
  // ---------- Тир II: освоение ----------
  [2, /^minecraft:(netherite_(helmet|chestplate|leggings|boots|sword|axe|pickaxe|shovel|hoe)|elytra)$/],
  [2, /^create:netherite_(backtank|diving_helmet|diving_boots)$/],
  [2, /^create_jetpack:jetpack$/],
  [2, /^immersiveengineering:(armor_(steel|faraday)_(helmet|chestplate|leggings|boots)|(sword|axe|pickaxe|shovel|hoe)_steel)$/],
  [2, /^botania:(manasteel|elementium|manaweave)_(helmet|chestplate|leggings|boots|sword|axe|pick|pickaxe|shovel|hoe)$/],
  [2, /^botania:(ender_dagger|mana_gun|crystal_bow)$/],
  [2, /^ad_astra:zip_gun$/],
  [2, /^ars_nouveau:(apprentice_spell_book|arcanist_(hood|robes|leggings|boots)|enchanters_sword|enchanters_shield|spell_bow|spell_crossbow|dominion_wand)$/],
  [2, /^ars_elemental:.*_caster_tome$/],
  [2, /^irons_spellbooks:(gold_spell_book|diamond_spell_book|evoker_spell_book|ice_spell_book|blaze_spell_book|druidic_spell_book|cursed_doll_spell_book|pyrium_staff|artificer_cane|amethyst_rapier|claymore|autoloader_crossbow|(pyromancer|cryomancer|electromancer|priest|cultist|plagued)_(helmet|chestplate|leggings|boots)|tarnished_helmet)$/],
  [2, /^bloodmagic:soul(sword|axe|pickaxe|shovel|scythe)$/],
  [2, /^twilightforest:((ironwood|steeleaf|knightmetal)_(helmet|chestplate|leggings|boots|sword|axe|pickaxe|shovel|hoe)|arctic_(helmet|chestplate|leggings|boots)|yeti_(helmet|chestplate|leggings|boots)|(ender|ice|seeker|triple)_bow|(gold|diamond)_minotaur_axe|knightmetal_shield)$/],
  [2, /^aether:(gravitite|neptune|phoenix|obsidian)_(helmet|chestplate|leggings|boots)$/],
  [2, /^aether:(valkyrie_(helmet|chestplate|leggings|boots|axe|pickaxe|shovel|hoe|lance)|gravitite_(sword|axe|pickaxe|shovel|hoe)|sentry_boots|phoenix_bow|flaming_sword|lightning_sword|holy_sword|vampire_blade|pig_slayer|hammer_of_kingbdogz)$/],
  [2, /^artifacts:(?!eternal_steak$|everlasting_beef$|mimic_spawn_egg$).+$/],
  [2, /^eidolon:(warlock_(hat|cloak|boots)|deathbringer_scythe|reaper_scythe|sapping_sword|cleaving_axe|soulfire_wand|bonechill_wand|summoning_staff)$/],
  [2, /^malum:(soul_stained_steel_(sword|axe|pickaxe|shovel|hoe|knife|scythe|helmet|chestplate|leggings|boots)|soul_hunter_(boots|cloak|leggings|robe)|mnemonic_hex_staff)$/],
  [2, /^mowziesmobs:blowgun$/]
]
// TaCZ: оружие — один предмет tacz:modern_kinetic_gun, тип в NBT GunId
// Огнестрел TaCZ: II — пистолеты/старые стволы, IV — пулемёт, AWP, MK14, остальное — III (см. tools/gun_nerf.py)
global.TVT_GUN_T2 = ['m1911', 'glock_17', 'db_short', 'm1866', 'springfield1873']
global.TVT_GUN_T4 = ['mk14', 'm249', 'ai_awp']
// Транспорт (для посадки/штурвала)
global.TVT_VEHICLES = { 'ad_astra:tier_1_rocket': 3, 'ad_astra:tier_2_rocket': 3, 'ad_astra:tier_3_rocket': 4, 'ad_astra:tier_4_rocket': 4 }
global.TVT_HELM = /^vs_eureka:[a-z_]+_ship_helm$/

const TVT_CACHE = {}
// Тир предмета по id (кеш) — 1, если предмет не ограничен
global.tvtIdTier = id => {
  let c = TVT_CACHE[id]
  if (c !== undefined) return c
  let t = 1
  for (let i = 0; i < global.TVT_RULES.length; i++) {
    if (global.TVT_RULES[i][1].test(id)) { t = global.TVT_RULES[i][0]; break }
  }
  TVT_CACHE[id] = t
  return t
}
// Тир стека: учитывает NBT оружия TaCZ и джетпаков Iron Jetpacks
global.tvtItemTier = st => {
  try {
    if (st == null || st.isEmpty()) return 1
    let id = String(st.id)
    if (id == 'tacz:modern_kinetic_gun') {
      let g = st.nbt == null ? '' : String(st.nbt.getString('GunId')).replace('tacz:', '')
      return global.TVT_GUN_T2.indexOf(g) >= 0 ? 2 : global.TVT_GUN_T4.indexOf(g) >= 0 ? 4 : 3
    }
    if (id == 'ironjetpacks:jetpack') {
      let j = st.nbt == null ? '' : String(st.nbt.getString('Id'))
      return /(steel|electrum|gold|invar)/.test(j) ? 3 : /(diamond|platinum|emerald|creative|ultimate)/.test(j) ? 4 : 2
    }
    return global.tvtIdTier(id)
  } catch (err) { return 1 }
}
