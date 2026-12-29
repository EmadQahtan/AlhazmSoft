
if (['alhazmsoft.com', 'www.alhazmsoft.com'].includes(location.hostname)
    && location.origin !== 'https://alhazmsoft.com') {
  location.replace('https://alhazmsoft.com' + location.pathname)
}
const demo = location.origin === 'https://alhazmsoft.com'
  ? 'https://demo.alhazmsoft.com/'
  : location.hostname === '127.0.0.1' ? 'http://127.0.0.1:9000/' : null
if (demo && window.top === window.self) {
  const frame = document.createElement('iframe')
  frame.title = 'تسجيل الدخول إلى الحزم سوفت'
  const origin = new URL(demo).origin
  const slug = /^\/testsystem\/([a-z0-9_-]{1,120})(?:\.html)?\/?$/.exec(location.pathname)?.[1]
  const screen = slug && slug !== 'index' ? slug : ''
  function reflect(path) {
    const next = '/testsystem' + (path === '/' ? '' : path)
    if (location.pathname !== next || location.hash || location.search) history.replaceState(null, '', next)
    document.querySelector('#retry')?.setAttribute('href', next)
  }
  reflect('/' + screen)
  window.addEventListener('message', event => {
    if (event.origin !== origin || event.source !== frame.contentWindow || event.data?.type !== 'trial:screen') return
    const path = event.data.path
    if (typeof path === 'string' && /^\/[a-z0-9_-]{0,120}$/.test(path)) reflect(path)
  })
  const refreshing = !screen && demo === 'https://demo.alhazmsoft.com/' &&
    performance.getEntriesByType('navigation')[0]?.type === 'reload'
  if (refreshing) {

    const resume = event => {
      if (event.origin !== origin || event.source !== frame.contentWindow || event.data !== 'trial:ready') return
      window.removeEventListener('message', resume)
      frame.contentWindow.postMessage('trial:reload', origin)
    }
    window.addEventListener('message', resume)
  }
  frame.src = refreshing ? demo + 'trial-refresh' : demo + (screen ? '#screenPath=' + screen : '')
  const probe = new Image()
  const fail = () => {
    document.querySelector('#status').textContent = 'تعذّر الاتصال بالنظام حاليًا. حاول مرة أخرى بعد قليل.'
    document.querySelector('#retry').hidden = false
  }
  const timeout = setTimeout(fail, 15000)
  probe.onload = () => {
    clearTimeout(timeout)
    document.querySelector('main').replaceWith(frame)
  }
  probe.onerror = () => { clearTimeout(timeout); fail() }
  probe.src = demo + 'alhazm-bilingual-180.png?check=' + Date.now()
}
