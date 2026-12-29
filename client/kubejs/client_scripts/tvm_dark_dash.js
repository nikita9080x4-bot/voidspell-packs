// Тёмный рывок: клавиша F7 (startup_scripts/tvm_dark_dash_startup.js) отправляет запрос на сервер.
// Сервер сам проверяет, надет ли амулет и прошла ли перезарядка.
ClientEvents.tick(e => {
  let k = global.tvmDashKey
  if (!k) return
  while (k.consumeClick()) {
    if (Client.screen == null && Client.player != null) {
      try { Client.player.sendData('tvm_dark_dash', { t: 1 }) } catch (err) { console.warn('[TVM] dash send: ' + err) }
    }
  }
})
