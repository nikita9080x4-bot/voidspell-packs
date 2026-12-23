// Клавиша [I] — «Летопись Капсулы» (книга-справочник Patchouli). Регистрируется только на клиенте.
if (Platform.isClientEnvironment()) {
  try {
    global.tvmGuideKey = new (Java.loadClass('net.minecraft.client.KeyMapping'))('key.tvm.guide', 73, 'key.categories.tvm')
    ForgeModEvents.onEvent('net.minecraftforge.client.event.RegisterKeyMappingsEvent', e => e.register(global.tvmGuideKey))
  } catch (err) { console.warn('[TVM] guide key: ' + err) }
}
