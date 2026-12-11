/* IP-SAKTI Sahayak – frontend demo. All data below is SAMPLE data; no backend or AI model is used. */
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- SAMPLE DATA ---------- */
// Official source links (status is a demo label, not a real verification claim)
const SOURCES = [
  { id: 'patents', title: 'Patents Act, 1970 and Rules', org: 'Office of the Controller General of Patents, Designs & Trade Marks', cat: 'Indian IP laws', url: 'https://ipindia.gov.in/', status: 'Listed – pending expert review' },
  { id: 'tm', title: 'Trade Marks Act, 1999', org: 'IP India', cat: 'Indian IP laws', url: 'https://ipindia.gov.in/', status: 'Listed – pending expert review' },
  { id: 'copy', title: 'Copyright Act, 1957', org: 'Copyright Office, Government of India', cat: 'Indian IP laws', url: 'https://copyright.gov.in/', status: 'Listed – pending expert review' },
  { id: 'gi', title: 'Geographical Indications Act, 1999', org: 'IP India', cat: 'Indian IP laws', url: 'https://ipindia.gov.in/', status: 'Listed – pending expert review' },
  { id: 'tkdl', title: 'Traditional Knowledge Digital Library', org: 'CSIR / Ministry of Ayush', cat: 'Traditional knowledge', url: 'https://www.tkdl.res.in/', status: 'Listed – pending expert review' },
  { id: 'ayush', title: 'Ministry of Ayush official portal', org: 'Ministry of Ayush', cat: 'Ayurveda regulations', url: 'https://ayush.gov.in/', status: 'Listed – pending expert review' },
  { id: 'bd', title: 'Biological Diversity Act, 2002', org: 'National Biodiversity Authority', cat: 'Biological Diversity and ABS', url: 'https://nbaindia.org/', status: 'Listed – pending expert review' },
  { id: 'wipo', title: 'WIPO Treaty and IP resources', org: 'World Intellectual Property Organization', cat: 'International treaties', url: 'https://www.wipo.int/', status: 'Listed – pending expert review' },
  { id: 'pat-search', title: 'Patent search and filing information', org: 'IP India', cat: 'Patent information', url: 'https://ipindia.gov.in/', status: 'Listed – pending expert review' }
];
const KB_CATS = ['Indian IP laws', 'Ayurveda regulations', 'Patent information', 'Traditional knowledge', 'International treaties', 'Biological Diversity and ABS'];
const KB = [
  ['Patentability basics', 'Patent information', 'Novelty, inventive step and industrial applicability are the core tests.', 'patents'],
  ['Why prior art matters', 'Patent information', 'Documented traditional use can count as prior art against new claims.', 'tkdl'],
  ['Trademark registration', 'Indian IP laws', 'Brand names and logos for products can be registered as trademarks.', 'tm'],
  ['Copyright in texts', 'Indian IP laws', 'Original written works, such as books and databases, are protected by copyright.', 'copy'],
  ['GI for regional products', 'Indian IP laws', 'GI tags identify goods tied to a region and its quality or reputation.', 'gi'],
  ['Ayush product regulation', 'Ayurveda regulations', 'Ayurvedic drugs follow rules under the Drugs and Cosmetics framework. Confirm current rules.', 'ayush'],
  ['TKDL overview', 'Traditional knowledge', 'A searchable record of traditional knowledge used by patent examiners.', 'tkdl'],
  ['International IP treaties', 'International treaties', 'WIPO administers treaties covering patents, trademarks and copyright.', 'wipo'],
  ['Prior approval for resources', 'Biological Diversity and ABS', 'Use of Indian biological resources may need approval from the NBA.', 'bd'],
  ['Benefit-sharing basics', 'Biological Diversity and ABS', 'Benefits from using resources and knowledge may be shared with providers.', 'bd']
];
const IP_INFO = {
  Patent: ['Protects new inventions that are novel, inventive and industrially applicable. Natural substances and known traditional knowledge alone are generally not patentable. A new process or formulation may qualify if it meets the tests.', 'https://ipindia.gov.in/'],
  Trademark: ['Protects names, logos and marks that identify your product. Useful for branding Ayurvedic products. Registration does not approve the product itself.', 'https://ipindia.gov.in/'],
  Copyright: ['Protects original written, artistic and database works. It covers how knowledge is expressed, not the knowledge itself.', 'https://copyright.gov.in/'],
  'Geographical Indications': ['Protects goods linked to a place, where quality or reputation comes from that origin. Applications are filed by associations or producer groups.', 'https://ipindia.gov.in/'],
  TKDL: ['A digital library of traditional knowledge, including Ayurveda texts, made searchable for patent offices to prevent wrongful patents.', 'https://www.tkdl.res.in/']
};
const ABS_CARDS = [
  ['Biological resource information', 'Plants, animals and microorganisms of actual or potential value. Access for research or commercial use may need approval under the Biological Diversity Act.'],
  ['Traditional knowledge information', 'Knowledge held by communities and practitioners. Using it commercially may involve consent and sharing of benefits.'],
  ['Benefit-sharing awareness', 'Benefits can be monetary (fees, royalties) or non-monetary (training, joint research). Terms are agreed in writing.']
];
const ABS_CHECK = ['Identify the biological resources used', 'Record the source and any traditional knowledge holders', 'Check whether NBA approval applies to your use', 'Document consent and benefit-sharing terms', 'Keep records of access and use', 'Consult an expert before commercial launch'];

// Assistant answers: keyword match -> answer per language, sources, confidence
const ANSWERS = [
  { k: ['patent', 'पेटेंट', 'காப்புரிமை'], conf: 72, src: ['patents', 'tkdl'], a: {
    en: 'A patent needs novelty, an inventive step and industrial use. A formulation already described in classical texts is usually treated as known, so it is unlikely to be patentable. A genuinely new process or combination may qualify after prior-art checks.',
    ta: 'காப்புரிமைக்கு புதுமை, கண்டுபிடிப்பு படி மற்றும் தொழில் பயன்பாடு தேவை. பாரம்பரிய நூல்களில் உள்ள மருந்து பொதுவாக ஏற்கனவே அறியப்பட்டதாக கருதப்படும். புதிய முறை இருந்தால் முன்னோடி ஆய்வுக்குப் பின் பரிசீலிக்கலாம்.',
    hi: 'पेटेंट के लिए नवीनता, आविष्कारी चरण और औद्योगिक उपयोग आवश्यक है। शास्त्रीय ग्रंथों में वर्णित योग सामान्यतः पहले से ज्ञात माना जाता है। नई प्रक्रिया पर पूर्व-कला जाँच के बाद विचार हो सकता है।' } },
  { k: ['trademark', 'brand', 'logo', 'ट्रेडमार्क', 'வர்த்தக'], conf: 78, src: ['tm'], a: {
    en: 'You can register a brand name or logo as a trademark if it is distinctive. A trademark protects the brand, not the formula inside the product.',
    ta: 'தனித்துவமான பெயர் அல்லது சின்னத்தை வர்த்தக முத்திரையாக பதிவு செய்யலாம். இது பிராண்டை பாதுகாக்கும், மருந்து சூத்திரத்தை அல்ல.',
    hi: 'विशिष्ट ब्रांड नाम या लोगो को ट्रेडमार्क के रूप में पंजीकृत किया जा सकता है। यह ब्रांड की रक्षा करता है, उत्पाद के सूत्र की नहीं।' } },
  { k: ['copyright', 'book', 'text', 'कॉपीराइट', 'பதிப்புரிமை'], conf: 70, src: ['copy'], a: {
    en: 'Copyright protects original expression such as books, articles and databases. It does not protect the underlying traditional knowledge or an idea.',
    ta: 'புத்தகங்கள், கட்டுரைகள், தரவுத்தளங்கள் போன்ற அசல் படைப்புகளை பதிப்புரிமை பாதுகாக்கும். அடிப்படை பாரம்பரிய அறிவை அல்ல.',
    hi: 'कॉपीराइट पुस्तकों, लेखों और डेटाबेस जैसी मौलिक अभिव्यक्ति की रक्षा करता है, अंतर्निहित पारंपरिक ज्ञान की नहीं।' } },
  { k: ['gi ', 'geographical', 'भौगोलिक', 'புவிசார்'], conf: 75, src: ['gi'], a: {
    en: 'A Geographical Indication can protect products whose quality is linked to their region. It is filed by a producer association or group, not an individual.',
    ta: 'பகுதியுடன் தரம் இணைந்த பொருட்களை புவிசார் குறியீடு பாதுகாக்கும். இதை உற்பத்தியாளர் சங்கம் அல்லது குழு விண்ணப்பிக்கும்.',
    hi: 'भौगोलिक संकेत उन उत्पादों की रक्षा करता है जिनकी गुणवत्ता क्षेत्र से जुड़ी हो। आवेदन उत्पादक संघ या समूह करता है।' } },
  { k: ['tkdl', 'traditional knowledge', 'पारंपरिक', 'பாரம்பரிய'], conf: 80, src: ['tkdl'], a: {
    en: 'TKDL records Ayurveda and other traditional knowledge in a form patent examiners can search, which helps block patents on already known remedies.',
    ta: 'TKDL ஆயுர்வேத அறிவை காப்புரிமை ஆய்வாளர்கள் தேடக்கூடிய வடிவில் பதிவு செய்கிறது; ஏற்கனவே அறியப்பட்ட மருந்துகளுக்கு காப்புரிமை வழங்குவதைத் தடுக்க உதவுகிறது.',
    hi: 'TKDL आयुर्वेद सहित पारंपरिक ज्ञान को ऐसे रूप में दर्ज करता है जिसे पेटेंट परीक्षक खोज सकें, जिससे ज्ञात उपायों पर पेटेंट रोकने में मदद मिलती है।' } },
  { k: ['abs', 'benefit', 'biodiversity', 'access', 'लाभ', 'பங்கு'], conf: 68, src: ['bd'], a: {
    en: 'Using Indian biological resources or associated knowledge commercially may require approval from the National Biodiversity Authority and a benefit-sharing agreement. Check your case with an expert.',
    ta: 'இந்திய உயிரி வளங்களை வணிகரீதியாகப் பயன்படுத்த தேசிய பல்லுயிர் ஆணையத்தின் ஒப்புதலும் பயன் பகிர்வு ஒப்பந்தமும் தேவைப்படலாம். நிபுணரிடம் உறுதிசெய்யவும்.',
    hi: 'भारतीय जैविक संसाधनों के वाणिज्यिक उपयोग के लिए राष्ट्रीय जैव विविधता प्राधिकरण की अनुमति और लाभ-साझाकरण समझौता आवश्यक हो सकता है। विशेषज्ञ से पुष्टि करें।' } }
];
const ABSTAIN = {
  en: 'I do not have enough supporting sources in this demo to answer that. I will not guess a legal claim. Please try a topic like patents, trademarks, copyright, GI, TKDL or ABS, or request an expert.',
  ta: 'இந்த டெமோவில் இதற்கு போதிய ஆதாரங்கள் இல்லை. சட்டக் கூற்றை நான் ஊகிக்க மாட்டேன். காப்புரிமை, வர்த்தக முத்திரை, GI, TKDL அல்லது ABS பற்றி கேளுங்கள், அல்லது நிபுணரை கோருங்கள்.',
  hi: 'इस डेमो में इसका उत्तर देने के लिए पर्याप्त स्रोत नहीं हैं। मैं कानूनी दावा अनुमान से नहीं दूँगा। पेटेंट, ट्रेडमार्क, कॉपीराइट, GI, TKDL या ABS पूछें, या विशेषज्ञ से अनुरोध करें।'
};
const DISCLAIMER = {
  en: 'Informational only, not legal advice. Sample demo response.',
  ta: 'தகவலுக்காக மட்டும்; சட்ட ஆலோசனை அல்ல. மாதிரி டெமோ பதில்.',
  hi: 'केवल सूचना हेतु, कानूनी सलाह नहीं। नमूना डेमो उत्तर।'
};
const SUGGEST = ['Can I patent a classical formulation?', 'How do I register a trademark?', 'What is TKDL?', 'What is benefit sharing?'];

// Basic UI translations
const I18N = {
  en: {},
  ta: { nav_dashboard: 'முகப்பு', nav_assistant: 'AI சட்ட உதவியாளர்', nav_classify: 'மருந்து வகைப்பாடு', nav_ip: 'அறிவுசார் சொத்து', nav_abs: 'ABS & பயன் பகிர்வு', nav_kb: 'அறிவுத் தளம்', nav_trust: 'ஆதார சரிபார்ப்பு', nav_expert: 'நிபுணர் உதவி', nav_settings: 'அமைப்புகள்', welcome: 'IP-SAKTI சகாயக்கு வரவேற்கிறோம்', overview: 'ஆயுர்வேத அறிவுசார் சொத்து பற்றிய பன்மொழி வழிகாட்டி. இது மாதிரி தரவுடன் கூடிய டெமோ; சட்ட ஆலோசனை அல்ல.', btn_ask: 'கேள்வி கேளுங்கள்', btn_classify: 'மருந்தை வகைப்படுத்து', btn_expert: 'நிபுணர் உதவி கோருங்கள்', stat_res: 'அறிவு ஆதாரங்கள்', stat_cat: 'சட்ட வகைகள்', stat_lang: 'ஆதரிக்கும் மொழிகள்', stat_src: 'பட்டியலிட்ட ஆதாரங்கள்', recent_q: 'சமீபத்திய கேள்விகள்', recent_a: 'சமீபத்திய செயல்பாடு', team: 'திட்டக் குழு', btn_send: 'அனுப்பு', btn_classify_now: 'வகைப்படுத்து', chart_q: 'தலைப்பு வாரியான கேள்விகள் (மாதிரி)', chart_d: 'ஆதார கலவை (மாதிரி)', search_ph: 'ஆதாரங்களைத் தேடுக…' },
  hi: { nav_dashboard: 'डैशबोर्ड', nav_assistant: 'AI कानूनी सहायक', nav_classify: 'योग वर्गीकरण', nav_ip: 'बौद्धिक संपदा', nav_abs: 'ABS और लाभ साझाकरण', nav_kb: 'ज्ञान डेटाबेस', nav_trust: 'स्रोत सत्यापन', nav_expert: 'विशेषज्ञ सहायता', nav_settings: 'सेटिंग्स', welcome: 'IP-SAKTI सहायक में आपका स्वागत है', overview: 'आयुर्वेद बौद्धिक संपदा के लिए बहुभाषी मार्गदर्शक। यह नमूना डेटा वाला डेमो है; कानूनी सलाह नहीं।', btn_ask: 'प्रश्न पूछें', btn_classify: 'योग वर्गीकृत करें', btn_expert: 'विशेषज्ञ सहायता माँगें', stat_res: 'ज्ञान संसाधन', stat_cat: 'कानूनी श्रेणियाँ', stat_lang: 'समर्थित भाषाएँ', stat_src: 'सूचीबद्ध स्रोत', recent_q: 'हाल के प्रश्न', recent_a: 'हाल की गतिविधि', team: 'प्रोजेक्ट टीम', btn_send: 'भेजें', btn_classify_now: 'वर्गीकृत करें', chart_q: 'विषय अनुसार प्रश्न (नमूना)', chart_d: 'संसाधन मिश्रण (नमूना)', search_ph: 'संसाधन खोजें…' }
};

const state = { lang: localStorage.getItem('lang') || 'en', recent: ['Can I patent a Charaka Samhita formulation?', 'How to apply for a GI tag?', 'What is TKDL?'], activity: ['Opened Knowledge Database', 'Viewed ABS checklist', 'Tested abstention rule'] };

/* ---------- UTILITIES ---------- */
function toast(msg) {
  const t = document.createElement('div');
  t.className = 'toast'; t.textContent = msg;
  $('#toasts').appendChild(t);
  setTimeout(() => t.remove(), 3200);
}
function addActivity(text) {
  state.activity.unshift(text); state.activity = state.activity.slice(0, 5); renderLists();
}
function renderLists() {
  $('#recentQ').innerHTML = state.recent.slice(0, 5).map(q => `<li>${esc(q)}</li>`).join('');
  $('#activity').innerHTML = state.activity.map(a => `<li>${esc(a)}<small>just now (demo)</small></li>`).join('');
}

/* ---------- NAVIGATION ---------- */
function go(page) {
  $$('.page').forEach(p => p.classList.toggle('active', p.id === page));
  $$('#nav button').forEach(b => b.classList.toggle('active', b.dataset.page === page));
  $('#sidebar').classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (page === 'dashboard') animateDash();
  observeReveal();
}
$$('#nav button').forEach(b => b.addEventListener('click', () => go(b.dataset.page)));
$$('[data-go]').forEach(b => b.addEventListener('click', () => go(b.dataset.go)));
$('#menuBtn').addEventListener('click', () => $('#sidebar').classList.toggle('open'));
$('#notifBtn').addEventListener('click', () => { $('#notifMenu').hidden = !$('#notifMenu').hidden; $('#notifCount').textContent = '0'; });
document.addEventListener('click', e => { if (!e.target.closest('.notif')) $('#notifMenu').hidden = true; });

/* ---------- LANGUAGE ---------- */
function setLang(l) {
  state.lang = l; localStorage.setItem('lang', l);
  $$('[data-i18n]').forEach(el => { if (!el.dataset.en) el.dataset.en = el.textContent; el.textContent = (I18N[l] && I18N[l][el.dataset.i18n]) || el.dataset.en; });
  $$('[data-i18n-ph]').forEach(el => { if (!el.dataset.en) el.dataset.en = el.placeholder; el.placeholder = (I18N[l] && I18N[l].search_ph) || el.dataset.en; });
  document.documentElement.lang = l;
  $('#langSelect').value = l; $('#setLang').value = l; $('#chatLang').value = l;
}
$('#langSelect').addEventListener('change', e => { setLang(e.target.value); toast('Language changed'); });
$('#setLang').addEventListener('change', e => { setLang(e.target.value); toast('Language changed'); });

/* ---------- THEME & SETTINGS ---------- */
function setTheme(t) {
  document.documentElement.dataset.theme = t; localStorage.setItem('theme', t); $('#setTheme').checked = t === 'light';
}
$('#themeBtn').addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));
$('#setTheme').addEventListener('change', e => setTheme(e.target.checked ? 'light' : 'dark'));
$('#setMotion').addEventListener('change', observeReveal);
$('#clearBtn').addEventListener('click', () => { $('#chatLog').innerHTML = ''; greet(); toast('Chat history cleared'); });

/* ---------- DASHBOARD ---------- */
const TOPICS = [['Patent', 42], ['Trademark', 28], ['Copyright', 17], ['GI', 24], ['TKDL', 31], ['ABS', 19]];
function animateDash() {
  $('#statRes').dataset.count = KB.length;
  $$('.stat b').forEach(el => {
    const end = +el.dataset.count; let n = 0;
    const id = setInterval(() => { n++; el.textContent = n; if (n >= end) clearInterval(id); }, 70);
  });
  const max = Math.max(...TOPICS.map(t => t[1]));
  $('#barChart').innerHTML = TOPICS.map(t => `<div class="bar"><span>${t[1]}</span><i data-h="${t[1] / max * 100}"></i><span>${t[0]}</span></div>`).join('');
  setTimeout(() => $$('.bar i').forEach(i => i.style.height = i.dataset.h + '%'), 60);
}
function drawDonut() {
  const counts = KB_CATS.map(c => KB.filter(k => k[1] === c).length);
  const total = counts.reduce((a, b) => a + b, 0);
  const cols = ['#14b8a6', '#6bbf59', '#3a86c8', '#f0b429', '#9b7ede', '#e07a5f'];
  let acc = 0;
  $('#donut').style.background = 'conic-gradient(' + counts.map((c, i) => { const s = acc / total * 100; acc += c; return `${cols[i]} ${s}% ${acc / total * 100}%`; }).join(',') + ')';
  $('#legend').innerHTML = KB_CATS.map((c, i) => `<li><i style="background:${cols[i]}"></i>${c} (${counts[i]})</li>`).join('');
}

/* ---------- AI LEGAL ASSISTANT (sample responses) ---------- */
function addMsg(html, who) {
  const m = document.createElement('div'); m.className = 'msg ' + who; m.innerHTML = html;
  $('#chatLog').appendChild(m); $('#chatLog').scrollTop = 1e6;
}
function greet() { addMsg('Namaste. This is a demo assistant with sample answers. Ask about patents, trademarks, copyright, GI, TKDL or ABS.', 'bot'); }
function answer(q, lang) {
  const text = ' ' + q.toLowerCase() + ' ';
  const hit = ANSWERS.find(a => a.k.some(k => text.includes(k)));
  if (!hit) return `<b>No supporting evidence found</b><br>${esc(ABSTAIN[lang])}<small>${esc(DISCLAIMER[lang])}</small>`;
  const refs = hit.src.map(id => { const s = SOURCES.find(x => x.id === id); return `<a href="${s.url}" target="_blank" rel="noopener">${esc(s.title)}</a>`; }).join('; ');
  return `${esc(hit.a[lang])}<div class="conf" title="Confidence"><i style="width:${hit.conf}%"></i></div><small>Confidence (sample indicator): ${hit.conf}%</small><small>Sources: ${refs}</small><small>${esc(DISCLAIMER[lang])}</small>`;
}
$('#suggest').innerHTML = SUGGEST.map(s => `<button type="button" class="chip">${esc(s)}</button>`).join('');
$('#suggest').addEventListener('click', e => { if (e.target.classList.contains('chip')) { $('#chatInput').value = e.target.textContent; $('#chatForm').requestSubmit(); } });
$('#chatForm').addEventListener('submit', e => {
  e.preventDefault();
  const q = $('#chatInput').value.trim();
  if (q.length < 3) { $('#chatErr').textContent = 'Enter a question of at least 3 characters.'; return; }
  $('#chatErr').textContent = '';
  addMsg(esc(q), 'user'); $('#chatInput').value = '';
  state.recent.unshift(q); renderLists(); addActivity('Asked: ' + q.slice(0, 40));
  setTimeout(() => addMsg(answer(q, $('#chatLang').value), 'bot'), 400);
});

/* ---------- FORMULATION CLASSIFICATION (rule-based demo) ---------- */
$('#classForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target));
  if (!f.name.trim() || !f.type || !f.ingredients.trim() || !f.purpose.trim()) { $('#classErr').textContent = 'Fill in name, type, ingredients and purpose.'; return; }
  $('#classErr').textContent = '';
  const classical = f.type === 'classical', hasRef = f.refs.trim().length > 2;
  const rows = classical ? [
    ['Classification', 'Likely a classical formulation' + (hasRef ? ' with a cited reference' : ' (reference missing; add one)')],
    ['Patent consideration', 'Unlikely to be novel if documented in classical texts. Check TKDL and prior art.'],
    ['Possible regulatory category', 'Ayurvedic drug under Ayush rules (confirm with licensing authority)'],
    ['Expert verification', 'Required: confirm text reference and formulation identity']
  ] : [
    ['Classification', 'New or modified formulation'],
    ['Patent consideration', 'May be considered if novel and inventive over prior art. A prior-art search is needed first.'],
    ['Possible regulatory category', 'Could be proprietary Ayurvedic medicine, or another category depending on claims (confirm)'],
    ['Expert verification', 'Required: IP expert and regulatory review']
  ];
  $('#classResult').innerHTML = `<h3>${esc(f.name)}</h3>` + rows.map(r => `<p><b>${r[0]}:</b> ${esc(r[1])}</p>`).join('') + '<p class="muted">Sample rule-based output for demonstration. Not an official determination.</p>';
  toast('Sample classification ready'); addActivity('Classified: ' + f.name.slice(0, 30));
});

/* ---------- IP MODULE ---------- */
function showIP(name) {
  $$('#ipTabs button').forEach(b => b.classList.toggle('active', b.textContent === name));
  const [txt, url] = IP_INFO[name];
  const rel = SOURCES.filter(s => (name === 'TKDL' ? s.id === 'tkdl' : name === 'Patent' ? s.id.startsWith('pat') : s.title.toLowerCase().includes(name.split(' ')[0].toLowerCase())));
  $('#ipBody').innerHTML = `<h3>${esc(name)}</h3><p>${esc(txt)}</p><p class="muted">Official source: <a href="${url}" target="_blank" rel="noopener">${url}</a></p>` + rel.map(s => `<span class="res-badge">${esc(s.title)}</span>`).join('');
}
$('#ipTabs').innerHTML = Object.keys(IP_INFO).map(n => `<button>${n}</button>`).join('');
$('#ipTabs').addEventListener('click', e => { if (e.target.tagName === 'BUTTON') showIP(e.target.textContent); });

/* ---------- ABS ---------- */
$('#absCards').innerHTML = ABS_CARDS.map(c => `<div class="glass card reveal"><h3>${c[0]}</h3><p>${c[1]}</p></div>`).join('');
$('#absList').innerHTML = ABS_CHECK.map((c, i) => `<li><label><input type="checkbox" data-i="${i}"> ${c}</label></li>`).join('');
$('#absList').addEventListener('change', () => {
  const done = $$('#absList input:checked').length, pct = Math.round(done / ABS_CHECK.length * 100);
  $('#absBar').style.width = pct + '%'; $('#absMsg').textContent = `${done} of ${ABS_CHECK.length} steps checked (${pct}%). Self-check only, not a compliance certificate.`;
  if (pct === 100) toast('Checklist complete. Confirm with an expert.');
});

/* ---------- KNOWLEDGE DATABASE ---------- */
$('#kbCat').innerHTML = '<option value="">All categories</option>' + KB_CATS.map(c => `<option>${c}</option>`).join('');
function renderKB() {
  const q = $('#kbSearch').value.toLowerCase(), c = $('#kbCat').value;
  const res = KB.filter(k => (!c || k[1] === c) && (k[0] + k[2]).toLowerCase().includes(q));
  $('#kbList').innerHTML = res.length ? res.map(k => { const s = SOURCES.find(x => x.id === k[3]); return `<div class="glass kb-item"><span class="res-badge">${k[1]}</span><b>${k[0]}</b><span>${k[2]}</span><a href="${s.url}" target="_blank" rel="noopener">${esc(s.org)}</a></div>`; }).join('') : '<p class="muted">No results. Try another keyword or category.</p>';
}
$('#kbSearch').addEventListener('input', renderKB); $('#kbCat').addEventListener('change', renderKB);
// Global search jumps to knowledge database
$('#globalSearch').addEventListener('keydown', e => { if (e.key === 'Enter') { $('#kbSearch').value = e.target.value; renderKB(); go('kb'); } });

/* ---------- SOURCE VERIFICATION / ABSTENTION ---------- */
$('#srcTable').innerHTML = SOURCES.map(s => `<tr><td>${esc(s.title)}</td><td>${esc(s.org)}</td><td>${esc(s.cat)}</td><td><a href="${s.url}" target="_blank" rel="noopener">Open</a></td><td>${esc(s.status)}</td></tr>`).join('');
$('#trustForm').addEventListener('submit', e => {
  e.preventDefault();
  const q = $('#trustInput').value.trim();
  if (!q) { toast('Enter a test question'); return; }
  const ok = ANSWERS.some(a => a.k.some(k => (' ' + q.toLowerCase() + ' ').includes(k)));
  $('#trustOut').className = ok ? 'success' : 'warn';
  $('#trustOut').innerHTML = ok ? 'Matching sources found in the sample set. The assistant would answer.' : '<b>Insufficient evidence.</b> ' + esc(ABSTAIN.en);
  addActivity('Tested abstention rule');
});

/* ---------- EXPERT REQUEST (demo only) ---------- */
$('#expForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target));
  if (!f.name.trim() || !f.area || f.q.trim().length < 10) { $('#expErr').textContent = 'Enter your name, pick an area and write a question (10+ characters).'; return; }
  $('#expErr').textContent = '';
  const ok = $('#expOk'); ok.hidden = false;
  ok.textContent = `Thank you, ${f.name}. Your ${f.area} request was recorded in this demo only. Nothing was sent to a real expert.`;
  toast('Demo request submitted'); addActivity('Expert request: ' + f.area); e.target.reset();
});

/* ---------- SCROLL ANIMATIONS ---------- */
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .1 });
function observeReveal() {
  $$('.page.active .card, .page.active .stat').forEach(el => {
    if ($('#setMotion').checked) { el.classList.add('reveal'); io.observe(el); } else { el.classList.remove('reveal'); }
  });
}

/* ---------- INIT ---------- */
setTheme(localStorage.getItem('theme') || 'dark');
setLang(state.lang);
renderLists(); drawDonut(); renderKB(); showIP('Patent'); greet(); animateDash(); observeReveal();
