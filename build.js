import fs from 'node:fs'
import {createServer} from 'node:http'
import {marked} from 'marked'

const read = path => fs.readFileSync(path, 'utf8')
const esc = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const site = JSON.parse(read('site.json'))
const posts = fs.readdirSync('posts').filter(f=>f.endsWith('.md') && !f.startsWith('_')).map(file=>{
  const slug = file.slice(0,-3)
  const [heading, meta, ...body] = read('posts/'+file).replaceAll('\r','').split('\n')
  const match = /^(\d{4}-\d\d-\d\d) *\| *(.+)$/.exec(meta)
  if(!/^[a-z0-9-]+$/.test(slug) || slug==='index' || !heading.startsWith('# ') || !match)
    throw Error('检查文件名、标题和日期分类行 '+file)
  const [,date,tag] = match
  if(new Date(date).toISOString().slice(0,10)!==date) throw Error(file+' 日期无效')
  return {slug,date,tag:tag.trim(),title:esc(heading.slice(2)),body:marked(body.join('\n'))}
}).sort((a,b)=>b.date.localeCompare(a.date))

// Stable colours and orbit geometry, independent of article order.
function planet(slug){
  const h = [...slug].reduce((n,c) => (n*31+c.charCodeAt(0))%360, 0)
  return `<div class="planet" aria-hidden="true" style="--h:${h};--tilt:-${10+h%15}deg;--period:${18+h%11}s"><i></i></div>`
}
const nav = `<nav><a href="index.html">◉　${esc(site.name)}</a><a href="index.html#posts">文章</a><button id="mode">切换明暗</button></nav>`
function page(title,content){
  return `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} · ${esc(site.name)}</title><link rel="stylesheet" href="assets/style.css">
<body><script src="assets/ui.js"></script>${content}
<footer>© ${esc(site.author)}　·　<a href="https://github.com/qiuyang142857/planet-blog">Planet Blog ↗</a></footer></body></html>`
}
fs.rmSync('dist',{force:true,recursive:true})
fs.cpSync('assets','dist/assets',{recursive:true})
const tags = [...new Set(posts.map(p=>p.tag))]
const filters = ['全部',...tags].map((t,i)=>`<button aria-pressed="${!i}" data-filter="${i}">${esc(t)}</button>`).join('')
const cards = posts.map(p=>{
  const meta = `<small>${esc(p.tag)}　/　${p.date}</small>`
  fs.writeFileSync('dist/'+p.slug+'.html',page(p.title,`${nav}<article>${planet(p.slug)}${meta}<h1>${p.title}</h1>${p.body}<a href="index.html#posts">← 全部文章</a></article>`))
  return `<a class="card" data-tag="${tags.indexOf(p.tag)+1}" href="${p.slug}.html">${planet(p.slug)}${meta}<h3>${p.title} ↗</h3></a>`
}).join('')
fs.writeFileSync('dist/index.html',page('首页',`<header>${nav}<section><small>✦　${esc(site.author)}</small><h1>${esc(site.headline)}</h1><p>${esc(site.intro)}</p><a href="#posts">开始探索　↓</a></section></header>
<main id="posts"><h2>文章星系</h2><div class="filters">${filters}</div><div class="grid">${cards||'这里还没有文章。'}</div></main>`))

if(process.argv.includes('--serve')){
  const files = new Set(fs.readdirSync('dist',{recursive:true}))
  createServer((req,res)=>{
    const path = decodeURIComponentSafe(req.url.split('?')[0].slice(1)||'index.html')
    if(!files.has(path)||!fs.statSync('dist/'+path).isFile()) return res.writeHead(404).end()
    const types = {html:'text/html',css:'text/css',js:'text/javascript',webp:'image/webp',jpg:'image/jpeg',png:'image/png',svg:'image/svg+xml'}
    res.setHeader('Content-Type',types[path.split('.').pop()]||'application/octet-stream')
    fs.createReadStream('dist/'+path).pipe(res)
  }).listen(4173,'127.0.0.1',()=>console.log('http://127.0.0.1:4173'))
}
function decodeURIComponentSafe(value){
  try { return decodeURIComponent(value) } catch { return '' }
}
