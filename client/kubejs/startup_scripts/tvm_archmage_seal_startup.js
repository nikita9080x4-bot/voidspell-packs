// priority: 0
// Печать Тихого Мага — Forge-события (ForgeEvents работает только в startup_scripts).
const $SealCuriosApi = Java.loadClass('top.theillusivec4.curios.api.CuriosApi')
const $SealDropRule = Java.loadClass('top.theillusivec4.curios.api.type.capability.ICurio$DropRule')
const SEAL_ITEM_ID = 'kubejs:archmage_silent_seal'
const SEAL_SOFT = ['inFire', 'onFire', 'lava', 'hotFloor', 'wither']

function tvmSealStackIs(stack) {
  try { return String(stack.getItem().arch$registryName ? stack.getItem().arch$registryName() : stack.id) === SEAL_ITEM_ID || String(stack.id) === SEAL_ITEM_ID } catch (err) { return false }
}

// Не выпадает при смерти
ForgeEvents.onEvent('top.theillusivec4.curios.api.event.DropRulesEvent', e => {
  e.addOverride(stack => tvmSealStackIs(stack), $SealDropRule.ALWAYS_KEEP)
})

// −30% урона от огня, яда и иссушения; отметка времени последнего урона для тихого регена
ForgeEvents.onEvent('net.minecraftforge.event.entity.living.LivingHurtEvent', e => {
  try {
    const ent = e.getEntity()
    if (!ent || !ent.isPlayer() || ent.level.isClientSide()) return
    global.TVM_SEAL_HURT = global.TVM_SEAL_HURT || {}
    global.TVM_SEAL_HURT[String(ent.uuid)] = ent.server.tickCount
    const msg = String(e.getSource().getMsgId())
    let soft = SEAL_SOFT.indexOf(msg) >= 0
    if (!soft && msg === 'magic' && ent.hasEffect('minecraft:poison')) soft = true
    if (!soft) return
    const opt = $SealCuriosApi.getCuriosInventory(ent).resolve()
    if (opt.isPresent() && opt.get().findFirstCurio(s => tvmSealStackIs(s)).isPresent()) e.setAmount(e.getAmount() * 0.7)
  } catch (err) {}
})
