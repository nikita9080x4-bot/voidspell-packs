// Призвания: Артиллерист +15% урона из огнестрела TACZ (тег tvm_sub_artillerist)
function tvmCombatPath(ent) {
  try {
    let t = ent.getTags()
    if (t.contains('tvm_tech')) return 'tech'
    if (t.contains('tvm_mage')) return 'mage'
  } catch (err) {}
  return null
}
function tvmCombatServer(e) {
  try { return String(e.getLogicalSide()) == 'SERVER' } catch (err) { return true }
}
function tvmCombatGunBlock(e, ent) {
  if (ent == null || !ent.isPlayer() || ent.isFake()) return
  if (!tvmCombatServer(e)) return
  if (tvmCombatPath(ent) != 'tech') {
    try { e.setCanceled(true) } catch (err) {}
    try { ent.displayClientMessage(Text.red('✦ Эта сила чужда твоему пути ✦'), true) } catch (err) {}
  }
}
ForgeEvents.onEvent('com.tacz.guns.api.event.common.GunShootEvent', e => tvmCombatGunBlock(e, e.getShooter()))
ForgeEvents.onEvent('com.tacz.guns.api.event.common.GunReloadEvent', e => tvmCombatGunBlock(e, e.getEntity()))
ForgeEvents.onEvent('com.tacz.guns.api.event.common.EntityHurtByGunEvent$Pre', e => {
  let a = e.getAttacker()
  if (a == null || !a.isPlayer() || a.isFake()) return
  if (tvmCombatPath(a) != 'tech') { e.setCanceled(true); return }
  // страховка тир-гейта: урон не проходит, если ствол выше тира стрелка
  if (global.tvtCheckCaster && !global.tvtCheckCaster(a)) { e.setCanceled(true); return }
  try { if (a.getTags().contains('tvm_sub_artillerist')) e.setBaseAmount(e.getBaseAmount() * 1.15) } catch (err) {}
})

// Баланс PvP (29.12.2026): сеты Hazen 'n Stuff дают +120–150% силы заклинаний без конфига.
// В PvP (игрок -> игрок) магический урон снижается на 6% за каждый элемент брони hazennstuff (до −24% за полный сет).
ForgeEvents.onEvent('net.minecraftforge.event.entity.living.LivingHurtEvent', e => {
  try {
    let target = e.getEntity()
    if (target == null || !target.isPlayer() || target.isFake() || target.level.isClientSide()) return
    let src = e.getSource()
    if (src == null) return
    let att = src.getEntity()
    if (att == null || !att.isPlayer() || att.isFake() || att == target) return
    let msg = String(src.getMsgId() || '').toLowerCase()
    if (msg == 'player' || msg == 'mob' || msg == 'arrow' || msg == 'trident' || msg == 'fall' || msg.indexOf('bullet') >= 0) return
    let count = 0
    let armor = att.getArmorSlots()
    for (let st of armor) {
      if (st != null && !st.isEmpty()) {
        let id = String(st.getItem().arch$registryName ? st.getItem().arch$registryName() : st.id)
        if (id.indexOf('hazennstuff:') == 0) count++
      }
    }
    if (count > 0) {
      let mult = Math.max(0.76, 1.0 - 0.06 * count)
      e.setAmount(e.getAmount() * mult)
    }
  } catch (err) {}
})
