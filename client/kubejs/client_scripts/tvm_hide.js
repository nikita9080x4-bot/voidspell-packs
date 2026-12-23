// Прячем запрещённые предметы из JEI
JEIEvents.hideItems(e => {
  global.TVM_BANNED.forEach(id => e.hide(id))
})
