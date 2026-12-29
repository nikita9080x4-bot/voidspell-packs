// priority: 0
// Самописные амулеты — клавиша F8 (переназначаемая) и Forge-события: тишина, жар, второе дыхание, отметка боя.
if (Platform.isClientEnvironment()) {
  try {
    global.tvmAmuletKey = new (Java.loadClass('net.minecraft.client.KeyMapping'))('key.tvm.amulet_ability', 297, 'key.categories.tvm')
    ForgeModEvents.onEvent('net.minecraftforge.client.event.RegisterKeyMappingsEvent', e => e.register(global.tvmAmuletKey))
  } catch (err) { console.warn('[TVM] amulet key: ' + err) }
}

const $AMSCurios = Java.loadClass('top.theillusivec4.curios.api.CuriosApi')
const AMS_SEAL = 'kubejs:archmage_silent_seal'
const AMS_SILENCE = 'kubejs:silence_amulet'
const AMS_HEAT = 'kubejs:heat_amulet'
const AMS_BREATH = 'kubejs:second_breath_amulet'
const AMS_HEAT_MAX = 600
const AMS_BREATH_CD = 12000
const AMS_FIRE = ['inFire', 'onFire', 'lava', 'hotFloor']

function amsWorn(ent, ids) {
  try {
    let found = false
    $AMSCurios.getCuriosInventory(ent).ifPresent(h => {
      let inv = h.getEquippedCurios()
      for (let i = 0; i < inv.getSlots(); i++) if (ids.indexOf(String(inv.getStackInSlot(i).id)) >= 0) found = true
    })
    return found
  } catch (err) { return false }
}
function amsSilent(ent) {
  try { return !!ent && ent.isPlayer() && amsWorn(ent, [AMS_SILENCE, AMS_SEAL]) } catch (err) { return false }
}
function amsMap(n) { global[n] = global[n] || {}; return global[n] }

// Шаги владельца тишины не слышны
function amsStepSound(e, ent) {
  try {
    const snd = e.getSound()
    if (!snd) return
    const path = String(snd.get().getLocation().getPath())
    if (path.indexOf('.step') < 0 && path.indexOf('swim') < 0) return
    if (amsSilent(ent)) e.setCanceled(true)
  } catch (err) {}
}
ForgeEvents.onEvent('net.minecraftforge.event.PlayLevelSoundEvent$AtEntity', e => amsStepSound(e, e.getEntity()))
ForgeEvents.onEvent('net.minecraftforge.event.PlayLevelSoundEvent$AtPosition', e => {
  try {
    const snd = e.getSound()
    if (!snd) return
    const path = String(snd.get().getLocation().getPath())
    if (path.indexOf('.step') < 0) return
    const pos = e.getPosition()
    const lvl = e.getLevel()
    let hit = false
    lvl.players.forEach(p => {
      if (!hit && Math.abs(p.x - pos.x()) < 1.0 && Math.abs(p.z - pos.z()) < 1.0 && Math.abs(p.y - pos.y()) < 1.5 && amsSilent(p)) hit = true
    })
    if (hit) e.setCanceled(true)
  } catch (err) {}
})

// Вибрации (скалк) от владельца тишины
ForgeEvents.onEvent('net.minecraftforge.event.VanillaGameEvent', e => {
  try {
    const c = e.getCause()
    if (!c || !c.isPlayer() || e.getLevel().isClientSide()) return
    const n = String(e.getVanillaEvent().getName ? e.getVanillaEvent().getName() : e.getVanillaEvent())
    if (n.indexOf('step') < 0 && n.indexOf('hit_ground') < 0 && n.indexOf('swim') < 0 && n.indexOf('splash') < 0) return
    if (amsSilent(c)) e.setCanceled(true)
  } catch (err) {}
})

// Мобы замечают владельца тишины с половины обычной дистанции
ForgeEvents.onEvent('net.minecraftforge.event.entity.living.LivingChangeTargetEvent', e => {
  try {
    const t = e.getNewTarget()
    if (!t || !t.isPlayer() || t.level.isClientSide()) return
    if (!amsSilent(t)) return
    const m = e.getEntity()
    const fr = m.getAttributeValue('minecraft:generic.follow_range') || 16
    if (m.distanceToEntity(t) > Math.max(4, fr * 0.5)) e.setCanceled(true)
  } catch (err) {}
})

// Жар: гасит урон от огня и лавы, пока есть заряд. Отметка времени урона (бой) для регенерации брони.
ForgeEvents.onEvent('net.minecraftforge.event.entity.living.LivingAttackEvent', e => {
  try {
    const ent = e.getEntity()
    if (!ent || !ent.isPlayer() || ent.level.isClientSide()) return
    amsMap('TVM_AM_HURT')[String(ent.uuid)] = ent.server.tickCount
    const msg = String(e.getSource().getMsgId())
    if (AMS_FIRE.indexOf(msg) < 0) return
    if (!amsWorn(ent, [AMS_HEAT])) return
    const heat = amsMap('TVM_AM_HEAT')
    const uuid = String(ent.uuid)
    if (heat[uuid] == null) heat[uuid] = AMS_HEAT_MAX
    if (heat[uuid] <= 0) return
    heat[uuid] = Math.max(0, heat[uuid] - 10)
    e.setCanceled(true)
    try { ent.setRemainingFireTicks(0) } catch (err) {}
    if (heat[uuid] <= 0) ent.displayClientMessage(Text.red('Амулет Жара разряжен'), true)
  } catch (err) {}
})
ForgeEvents.onEvent('net.minecraftforge.event.entity.living.LivingHurtEvent', e => {
  try {
    const ent = e.getEntity()
    if (!ent || !ent.isPlayer() || ent.level.isClientSide()) return
    amsMap('TVM_AM_HURT')[String(ent.uuid)] = ent.server.tickCount
  } catch (err) {}
})

// Второе дыхание
ForgeEvents.onEvent('net.minecraftforge.event.entity.living.LivingDeathEvent', e => {
  try {
    const ent = e.getEntity()
    if (!ent || !ent.isPlayer() || ent.level.isClientSide()) return
    if (String(e.getSource().getMsgId()) == 'genericKill' || String(e.getSource().getMsgId()) == 'outOfWorld') return
    if (!amsWorn(ent, [AMS_BREATH])) return
    const ready = Number(ent.persistentData.getLong('tvm_breath_ready') || 0)
    const gt = Number(ent.level.gameTime)
    if (ready > 0 && gt < ready) return
    ent.persistentData.putLong('tvm_breath_ready', gt + AMS_BREATH_CD)
    e.setCanceled(true)
    ent.setHealth(4.0)
    ent.removeAllEffects()
    ent.potionEffects.add('minecraft:regeneration', 100, 1)
    ent.potionEffects.add('minecraft:fire_resistance', 200, 0)
    ent.potionEffects.add('minecraft:absorption', 100, 1)
    ent.displayClientMessage(Text.gold('Второе дыхание спасло вас!'), true)
    const dim = String(ent.level.dimension)
    ent.server.runCommandSilent(`execute in ${dim} run playsound minecraft:item.totem.use player @a ${ent.x.toFixed(2)} ${ent.y.toFixed(2)} ${ent.z.toFixed(2)} 0.8 1.2`)
  } catch (err) {}
})
