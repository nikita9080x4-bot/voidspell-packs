// Клавиши сборки:
//   I — «Летопись Капсулы» (справочник Patchouli, клавиша регистрируется в startup_scripts/tvm_guide_key.js)
//   P — книга квестов FTB Quests (переназначается один раз; «Социальное взаимодействие» с P снимается)
const TVMK_PATCHOULI = Java.loadClass('vazkii.patchouli.api.PatchouliAPI')
const TVMK_RL = Java.loadClass('net.minecraft.resources.ResourceLocation')
// entry — необязательный раздел Летописи, например 'stage2/create'
global.tvmOpenGuide = entry => {
  try {
    let book = new TVMK_RL('patchouli', 'letopis')
    if (entry) TVMK_PATCHOULI.get().openBookEntry(book, new TVMK_RL('patchouli', String(entry)), 0)
    else TVMK_PATCHOULI.get().openBookGUI(book)
  } catch (err) { console.warn('[TVM] guide: ' + err) }
}
ClientEvents.tick(e => {
  let k = global.tvmGuideKey
  if (!k) return
  while (k.consumeClick()) {
    if (Client.screen == null && Client.player != null) global.tvmOpenGuide(null)
  }
})
ClientEvents.loggedIn(e => {
  try {
    let opts = Client.options
    let flag = 'kubejs/config/tvm_keys_v2.txt'
    let done = false
    try { done = JsonIO.read(flag) != null } catch (err) {}
    if (done) return
    let IC = Java.loadClass('com.mojang.blaze3d.platform.InputConstants')
    let KM = Java.loadClass('net.minecraft.client.KeyMapping')
    let keyI = IC.getKey('key.keyboard.i'), keyP = IC.getKey('key.keyboard.p')
    opts.keyMappings.forEach(k => {
      let name = String(k.getName())
      if (name == 'key.ftbquests.quests' && (k.isUnbound() || String(k.saveString()) == 'key.keyboard.i')) k.setKey(keyP)
      if (name == 'key.socialInteractions' && String(k.saveString()) == 'key.keyboard.p') k.setKey(IC.UNKNOWN)
      if (name == 'key.tvm.guide' && k.isUnbound()) k.setKey(keyI)
    })
    KM.resetMapping()
    opts.save()
    JsonIO.write(flag, { done: true })
  } catch (err) { console.warn('[TVM] keybind setup failed: ' + err) }
})
