const input = document.querySelector('.compare input')
if (input) input.oninput = () => input.parentElement.style.setProperty('--reveal', input.value + '%')
const menu = document.getElementById('language')
if (menu) menu.onchange = () => location.assign(menu.value)
if (location.hash === '#en' && document.documentElement.lang === 'ru') {
  location.replace(location.pathname.endsWith('privacy.html') ? 'en/privacy.html' : 'en/')
}
