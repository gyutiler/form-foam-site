function showGuide() {
  const guide = document.querySelector('#how-to')
  if (guide && location.hash === '#how-to') guide.open = true
}
window.addEventListener('hashchange', showGuide)
document.querySelector('nav a[href="./#how-to"]')?.addEventListener('click', () => {
  const guide = document.querySelector('#how-to')
  if (guide) guide.open = true
})
showGuide()
