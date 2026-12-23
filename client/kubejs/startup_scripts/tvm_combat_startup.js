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
