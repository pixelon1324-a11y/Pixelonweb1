import './style.css';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || '';
const supabase = SUPABASE_URL && SUPABASE_ANON_KEY ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

const path = location.pathname.replace(/\/+$/, '') || '/';
const page = path === '/' ? 'home' : path.split('/').pop().replace('.html','');
const pages = [
  ['home','Domov','/'], ['about','O mne','/about.html'],
  ['roe','ROE Media Team','/roe.html'], ['eon','PROJECT EON','/eon.html'],
  ['contact','Kontakt','/contact.html']
];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let settings = {
  progress: 13, status: 'Vo vývoji', last_updated: 'Zatiaľ neaktualizované',
  eon_description: 'Experimentálny modulárny AI systém, ktorý Pixelon vyvíja s cieľom podporovať riešenie náročných problémov a ďalší vedecký a technologický vývoj.',
  hero_text: 'Ambícia premieňať nápady na niečo skutočné.'
};

async function loadSettings() {
  if (!supabase) return;
  const { data } = await supabase.from('site_settings').select('*').eq('id', 1).maybeSingle();
  if (data) settings = {...settings, ...data};
}
function nav() {
  return `<header class="topbar"><a class="brand" href="/"><img src="/assets/pixelon-logo.png" alt="Pixelon logo"></a><nav>${pages.map(([id,label,url])=>`<a class="${page===id?'active':''}" href="${url}">${label}</a>`).join('')}</nav><div class="top-actions"><button class="theme-toggle" id="themeToggle" aria-label="Prepnúť farebný režim">◐</button><button class="menu-toggle" id="menuToggle" aria-label="Otvoriť menu">☰</button></div></header>`;
}
function footer() {
 return `<footer><span>© ${new Date().getFullYear()} Pixelon</span><span>EDIT. CREATE. DOMINATE.</span><a href="/admin.html">Administrácia</a></footer>`;
}
function shell(content) {
 document.querySelector('#app').innerHTML = `${nav()}<main>${content}</main>${footer()}<div class="ambient ambient-one"></div><div class="ambient ambient-two"></div><canvas id="particles"></canvas>`;
 bindGlobal();
}
function home() {
 shell(`<section class="hero"><div class="hero-copy"><div class="eyebrow"><i></i> ANONYMNÁ ONLINE IDENTITA</div><h1>Nie som len<br><span>meno.</span></h1><p class="lead">${esc(settings.hero_text)}</p><div class="hero-cta"><a class="btn primary" href="/about.html">Spoznaj Pixelona <b>↗</b></a><a class="text-link" href="/eon.html">Objav PROJECT EON <span>→</span></a></div><div class="hero-meta"><span>01 / DIGITÁLNA IDENTITA</span><span>SLOVENSKO · ONLINE</span></div></div><div class="hero-mark"><div class="orbit orbit-a"></div><div class="orbit orbit-b"></div><img src="/assets/pixelon-logo.png" alt="Logo Pixelon"><div class="mark-caption">PIXELON <span>— PERSONAL PROFILE</span></div></div></section><section class="intro-strip"><span class="eyebrow">KTO SOM</span><p>Ambiciózny a kreatívny človek so záujmom o <strong>umelú inteligenciu</strong>, <strong>programovanie</strong> a digitálnu tvorbu.</p></section><section class="feature-grid"><a class="feature-card" href="/about.html"><span>01 / IDENTITA</span><h2>O mne</h2><p>Kto je Pixelon, čo ho zaujíma a kam chce smerovať.</p><b>Preskúmať ↗</b></a><a class="feature-card" href="/roe.html"><span>02 / TVORBA</span><h2>ROE Media Team</h2><p>Moje pôsobenie v mediálnom tíme Minecraft servera ROE.</p><b>Preskúmať ↗</b></a><a class="feature-card featured" href="/eon.html"><span>03 / VÝVOJ</span><h2>PROJECT EON</h2><p>Môj hlavný osobný projekt a vízia pokročilej AI.</p><b>Preskúmať ↗</b></a></section>`);
}
function about() {
 shell(`<section class="page-hero"><div class="eyebrow"><i></i> 01 / O MNE</div><h1>Kto je<br><span>Pixelon?</span></h1><p class="lead">Online vystupujem pod menom Pixelon. Svoje súkromie si nechávam pre seba; na tomto webe predstavujem to, čo ma zaujíma, čo tvorím a na čom pracujem.</p></section><section class="content-two"><div><div class="section-label">MOJA OSOBNOSŤ</div><h2>Ambícia. Kreativita.<br><span>Zvedavosť.</span></h2></div><div class="prose"><p>Zaujímam sa najmä o umelú inteligenciu a programovanie. Baví ma premýšľať nad novými nápadmi a premieňať ich na vlastné projekty.</p><p>Vo voľnom čase sa venujem aj hraniu hier a vareniu. Dôležitou súčasťou mojej online identity je tvorba v ROE Media Teame a vývoj PROJECT EON.</p></div></section><section class="quote-panel"><span class="eyebrow">MÔJ PRÍSTUP</span><h2>Nechcem iba hovoriť o nápadoch.<br><span>Chcem ich skúšať vytvárať.</span></h2></section>`);
}
function roe() {
 shell(`<section class="page-hero"><div class="eyebrow"><i></i> 02 / MEDIA TEAM</div><h1>ROE <span>Media Team</span></h1><p class="lead">Pôsobím v AT-Media tíme na Minecraft serveri ROE, kde sa venujem video tvorbe a mediálnemu obsahu.</p></section><section class="content-two"><div><div class="section-label">MOJA ÚLOHA</div><h2>Video.<br><span>Editovanie.</span></h2></div><div class="prose"><p>Natáčam videá a trailery, pripravujem cinematic zábery a venujem sa editovaniu. Podieľam sa na rôznych podobách mediálnej tvorby pre ROE.</p><p>Na tomto webe zatiaľ nezverejňujem ukážky svojej tvorby. Nájdeš tu však odkaz na komunitu.</p><a class="btn primary" href="https://discord.gg/xPE3GFFyf" target="_blank" rel="noreferrer">Navštíviť ROE Discord ↗</a></div></section>`);
}
function eon() {
 const pct = Math.max(0, Math.min(100, Number(settings.progress)||0));
 shell(`<section class="page-hero"><div class="eyebrow"><i></i> 03 / HLAVNÝ PROJEKT</div><h1>PROJECT <span>EON</span></h1><p class="lead">${esc(settings.eon_description)}</p><a class="btn primary" href="https://superb-squirrel-1ce8ea.netlify.app/" target="_blank" rel="noreferrer">Oficiálny web EON ↗</a></section><section class="eon-status"><div class="status-head"><div><div class="section-label">AKTUÁLNY STAV</div><h2>${esc(settings.status)}</h2></div><div class="progress-number">${pct}<small>%</small></div></div><div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div><div class="progress-foot"><span>INDIKATÍVNY POSTUP VÝVOJA</span><span>Posledná aktualizácia: ${esc(settings.last_updated)}</span></div></section><section class="content-two"><div><div class="section-label">VÍZIA</div><h2>AI ako nástroj<br><span>pre objavovanie.</span></h2></div><div class="prose"><p>PROJECT EON je experimentálny projekt, ktorý vyvíjam samostatne. Mojou víziou je vytvoriť pokročilý AI systém, ktorý by v budúcnosti mohol pomáhať pri riešení náročných problémov a podporovať vývoj v rôznych oblastiach.</p><ul class="topic-list"><li>Medicína</li><li>Matematika</li><li>Fyzika</li><li>Chémia</li><li>Vedecký a technologický vývoj</li></ul><p class="note">EON je vo vývoji. Uvedené oblasti predstavujú dlhodobú víziu projektu, nie tvrdenie, že ich už systém dokáže samostatne riešiť.</p></div></section>`);
}
function contact() {
 shell(`<section class="page-hero"><div class="eyebrow"><i></i> 04 / KONTAKT</div><h1>Spojenie<br><span>s Pixelonom.</span></h1><p class="lead">Nájdeš ma na týchto platformách.</p></section><section class="contact-grid"><a class="contact-card" href="https://discord.gg/n9kDngta" target="_blank" rel="noreferrer"><span>01 / DISCORD</span><h2>Discord</h2><p>p1xelon</p><b>Kontaktovať ↗</b></a><a class="contact-card" href="https://www.instagram.com/pixelon18/" target="_blank" rel="noreferrer"><span>02 / INSTAGRAM</span><h2>Instagram</h2><p>@pixelon18</p><b>Otvoriť profil ↗</b></a><a class="contact-card" href="mailto:pixelon1324@gmail.com"><span>03 / E-MAIL</span><h2>E-mail</h2><p>pixelon1324@gmail.com</p><b>Napísať ↗</b></a></section><p class="privacy-note">Zverejnené kontakty sú určené na online kontakt. Zváž, či chceš na verejnom webe zobrazovať osobnú e-mailovú adresu.</p>`);
}
function admin() {
 document.querySelector('#app').innerHTML = `${nav()}<main class="admin-wrap"><section class="admin-panel"><div class="eyebrow"><i></i> PIXELON / CONTROL PANEL</div><h1>Administrácia</h1><p class="lead">Prihlás sa účtom, ktorý má oprávnenie správcu.</p><div id="adminNotice" class="notice">${supabase?'':'Najprv nastav Supabase podľa súboru SETUP.md. Zatiaľ je administrácia v ukážkovom režime.'}</div><form id="loginForm" class="admin-form"><label>E-mail<input id="email" type="email" autocomplete="username" required></label><label>Heslo<input id="password" type="password" autocomplete="current-password" required></label><button class="btn primary" type="submit">Prihlásiť sa ↗</button></form><div id="editor" hidden><div class="divider"></div><h2>Nastavenia webu</h2><form id="settingsForm" class="admin-form"><label>Percentá vývoja EONu (0–100)<input id="progress" type="number" min="0" max="100" required></label><label>Stav projektu<input id="status" required></label><label>Dátum poslednej aktualizácie<input id="updated" placeholder="napr. 2. december 2026"></label><label>Opis EONu<textarea id="description" rows="4"></textarea></label><label>Úvodný text<textarea id="hero" rows="2"></textarea></label><button class="btn primary" type="submit">Uložiť zmeny ↗</button></form><button id="logout" class="text-link">Odhlásiť sa</button></div></section></main>${footer()}`;
 bindGlobal();
 const notice = document.querySelector('#adminNotice');
 const editor = document.querySelector('#editor');
 const loginForm = document.querySelector('#loginForm');
 const settingsForm = document.querySelector('#settingsForm');
 if (!supabase) { loginForm.addEventListener('submit',e=>{e.preventDefault();notice.textContent='Administrácia nie je nakonfigurovaná. Pozri SETUP.md.';}); return; }
 async function refresh() {
   const {data:{user}} = await supabase.auth.getUser();
   if (!user) { editor.hidden = true; loginForm.hidden = false; return; }
   const {data:adminRow} = await supabase.from('admin_users').select('user_id').eq('user_id',user.id).maybeSingle();
   if (!adminRow) { notice.textContent='Tento účet nemá oprávnenie správcu.'; await supabase.auth.signOut(); return; }
   loginForm.hidden = true; editor.hidden = false; notice.textContent='Prihlásenie úspešné.';
   document.querySelector('#progress').value=settings.progress;
   document.querySelector('#status').value=settings.status;
   document.querySelector('#updated').value=settings.last_updated;
   document.querySelector('#description').value=settings.eon_description;
   document.querySelector('#hero').value=settings.hero_text;
 }
 loginForm.addEventListener('submit',async e=>{e.preventDefault();notice.textContent='Prihlasujem…';const {error}=await supabase.auth.signInWithPassword({email:document.querySelector('#email').value,password:document.querySelector('#password').value});if(error){console.error('Supabase login error:',error);notice.textContent='Chyba: '+error.message;return;}await refresh();});
 settingsForm.addEventListener('submit',async e=>{e.preventDefault();const update={id:1,progress:Number(document.querySelector('#progress').value),status:document.querySelector('#status').value,last_updated:document.querySelector('#updated').value,eon_description:document.querySelector('#description').value,hero_text:document.querySelector('#hero').value};const {error}=await supabase.from('site_settings').upsert(update);notice.textContent=error?'Uloženie sa nepodarilo. Skontroluj databázové pravidlá.':'Zmeny boli uložené.';if(!error)settings=update;});
 document.querySelector('#logout').addEventListener('click',async()=>{await supabase.auth.signOut();await refresh();});
 refresh();
}
function bindGlobal() {
 const themeBtn=document.querySelector('#themeToggle');
 const current=localStorage.getItem('pixelon-theme')||'dark';
 document.documentElement.dataset.theme=current;
 themeBtn?.addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=next;localStorage.setItem('pixelon-theme',next);});
 document.querySelector('#menuToggle')?.addEventListener('click',()=>document.querySelector('.topbar nav')?.classList.toggle('open'));
 const canvas=document.querySelector('#particles');
 if(canvas){const ctx=canvas.getContext('2d');let w,h,pts=[];const resize=()=>{w=canvas.width=innerWidth;h=canvas.height=innerHeight;pts=Array.from({length:Math.min(70,Math.floor(w/18))},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.5+.3,v:Math.random()*.25+.05}));};resize();addEventListener('resize',resize);const draw=()=>{ctx.clearRect(0,0,w,h);for(const p of pts){p.y-=p.v;if(p.y<0)p.y=h;ctx.fillStyle='rgba(57,151,255,.55)';ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();}requestAnimationFrame(draw);};draw();}
}
if(page==='admin') admin();
else ({home,about,roe,eon,contact}[page]||home)();

loadSettings().then(() => {
  if (page === 'eon') eon();
  if (page === 'home') home();
}).catch(error => console.error('Supabase settings error:', error));

if(page==='home'&&!sessionStorage.getItem('pixelon-intro')){document.body.classList.add('intro-active');setTimeout(()=>{document.body.classList.remove('intro-active');sessionStorage.setItem('pixelon-intro','1');},1250);}
