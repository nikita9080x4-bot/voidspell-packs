// priority: 0
// Тёмный рывок — регистрация клавиши F7 (переназначаемая) и неуязвимость во время рывка.
if (Platform.isClientEnvironment()) {
  try {
    global.tvmDashKey = new (Java.loadClass('net.minecraft.client.KeyMapping'))('key.tvm.dark_dash', 296, 'key.categories.tvm')
    ForgeModEvents.onEvent('net.minecraftforge.client.event.RegisterKeyMappingsEvent', e => e.register(global.tvmDashKey))
  } catch (err) { console.warn('[TVM] dash key: ' + err) }
}

// Во время рывка игрок неуязвим (global.TVM_DASH_INV из server_scripts/tvm_dark_dash.js)
ForgeEvents.onEvent('net.minecraftforge.event.entity.living.LivingAttackEvent', e => {
  try {
    const ent = e.getEntity()
    if (!ent || !ent.isPlayer() || ent.level.isClientSide()) return
    const until = global.TVM_DASH_INV && global.TVM_DASH_INV[String(ent.uuid)]
    if (until && ent.server.tickCount <= until) e.setCanceled(true)
  } catch (err) {}
})
