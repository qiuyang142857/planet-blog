const root = document.documentElement
try { root.dataset.mode = localStorage.getItem('planet-mode') || 'light' } catch {}
document.addEventListener('DOMContentLoaded',()=>{
  document.querySelector('#mode').onclick=()=>{
    root.dataset.mode = root.dataset.mode==='dark'?'light':'dark'
    try { localStorage.setItem('planet-mode',root.dataset.mode) } catch {}
  }
  document.querySelectorAll('[data-filter]').forEach(button=>{
    button.onclick=()=>{
      const tag = button.dataset.filter
      document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
      document.querySelectorAll('.card').forEach(c=>c.hidden=tag!=='0' && c.dataset.tag!==tag)
    }
  })
})
