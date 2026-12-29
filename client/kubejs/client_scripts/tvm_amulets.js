// Самописные амулеты: общая клавиша F8 (startup_scripts/tvm_amulets_startup.js) отправляет запрос на сервер.
// Сервер сам проверяет, какие амулеты надеты, и перезарядку.
ClientEvents.tick(e => {
  let k = global.tvmAmuletKey
  if (!k) return
  while (k.consumeClick()) {
    if (Client.screen == null && Client.player != null) {
      try { Client.player.sendData('tvm_amulet_ability', { t: 1 }) } catch (err) { console.warn('[TVM] amulet send: ' + err) }
    }
  }
})

// Амулет Перегрузки: клиент сам считает кулдаун стрельбы TaCZ, поэтому ускоряем его таймеры и здесь.
let tvmOvUntil = 0
NetworkEvents.dataReceived('tvm_overload', e => {
  try {
    if (Number(e.data.on) == 1) tvmOvUntil = Date.now() + 1500
    else tvmOvUntil = 0
  } catch (err) {}
})
const $TvmOvOp = Java.loadClass('com.tacz.guns.api.entity.IGunOperator')
ClientEvents.tick(e => {
  if (!tvmOvUntil || Date.now() > tvmOvUntil || Client.player == null) return
  try {
    let dh = $TvmOvOp.fromLivingEntity(Client.player.minecraftPlayer || Client.player).getDataHolder()
    ;['shootTimestamp', 'reloadTimestamp', 'boltTimestamp'].forEach(f => {
      let v = Number(dh[f])
      if (v > 0) dh[f] = v - 35
    })
  } catch (err) {}
})
