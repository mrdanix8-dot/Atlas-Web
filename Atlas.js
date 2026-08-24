/* ==============================
   ATLAS — JavaScript
   Interactive world geography app
   ============================== */

"use strict";

// ══════════════════════════════
// DATA
// ══════════════════════════════
const COUNTRIES = [
  // América del Norte
  { id:"us",  flag:"🇺🇸", name:"Estados Unidos",    continent:"América del Norte", capital:"Washington D.C.", population:"335 millones", area:"9.8M km²",  language:"Inglés",    currency:"Dólar USD",    gdp:"25.5 billones USD", history:"Fundados en 1776 tras la independencia de Gran Bretaña. Potencia mundial desde el siglo XX.", culture:"Mosaico multicultural con fuerte influencia de la inmigración, referente global en música, cine y tecnología.", economy:"La mayor economía del mundo, con sectores dominantes en tecnología, finanzas y manufactura.", lat:37.09, lng:-95.71 },
  { id:"mx",  flag:"🇲🇽", name:"México",             continent:"América del Norte", capital:"Ciudad de México", population:"130 millones", area:"1.96M km²", language:"Español",   currency:"Peso MXN",     gdp:"1.3 billones USD",  history:"Antigua civilización maya y azteca. Independencia en 1821. Rica historia prehispánica.", culture:"Famoso por su gastronomía (Patrimonio UNESCO), mariachi, Día de Muertos y arte vibrante.", economy:"Economía emergente, grandes industrias de manufactura, petróleo y turismo.", lat:23.63, lng:-102.55 },
  { id:"ca",  flag:"🇨🇦", name:"Canadá",             continent:"América del Norte", capital:"Ottawa",           population:"38 millones",  area:"9.98M km²", language:"Inglés/Francés", currency:"Dólar CAD", gdp:"2.1 billones USD",  history:"Territorio de pueblos nativos, colonizado por franceses y británicos. Independencia progresiva del Reino Unido.", culture:"Multicultural por decreto, famoso por hockey, naturaleza espectacular y calidad de vida.", economy:"Ricas reservas naturales, petróleo, madera y minería. Economía del G7.", lat:56.13, lng:-106.35 },

  // América del Sur
  { id:"br",  flag:"🇧🇷", name:"Brasil",             continent:"América del Sur",   capital:"Brasilia",         population:"215 millones", area:"8.5M km²",  language:"Portugués", currency:"Real BRL",     gdp:"1.9 billones USD",  history:"Colonia portuguesa desde 1500. Independencia en 1822. La mayor nación de América del Sur.", culture:"Carnaval, samba, futebol y la selva amazónica. Cultura mestiza vibrante y diversa.", economy:"Economía más grande de América Latina. Agricultura, minería y manufactura son pilares.", lat:-14.23, lng:-51.93 },
  { id:"ar",  flag:"🇦🇷", name:"Argentina",          continent:"América del Sur",   capital:"Buenos Aires",     population:"46 millones",  area:"2.78M km²", language:"Español",   currency:"Peso ARS",     gdp:"0.63 billones USD", history:"Independencia en 1816. Tierra de inmigrantes europeos y gauchesca cultura pampeana.", culture:"Cuna del tango, mate y el asado. Fuerte tradición literaria e intelectual.", economy:"Agricultura, ganadería y energías renovables. Economía con historia de altibajos.", lat:-38.42, lng:-63.62 },
  { id:"cl",  flag:"🇨🇱", name:"Chile",              continent:"América del Sur",   capital:"Santiago",         population:"19 millones",  area:"756K km²",  language:"Español",   currency:"Peso CLP",     gdp:"0.36 billones USD", history:"Independencia en 1818. Geografía extrema: desierto Atacama al norte, Patagonia al sur.", culture:"Poesía (Neruda, Mistral), folclore andino y gastronomía marina excepcional.", economy:"Mayor exportador mundial de cobre. Sólida estabilidad económica en la región.", lat:-35.67, lng:-71.54 },
  { id:"co",  flag:"🇨🇴", name:"Colombia",           continent:"América del Sur",   capital:"Bogotá",           population:"52 millones",  area:"1.14M km²", language:"Español",   currency:"Peso COP",     gdp:"0.35 billones USD", history:"Independencia en 1810. Centro del mundo precolombino muisca y de la conquista española.", culture:"Cumbia, vallenato, café de fama mundial y biodiversidad extraordinaria.", economy:"Petróleo, café, flores y minería. Economía en crecimiento con inversión extranjera.", lat:4.57, lng:-74.30 },
  { id:"pe",  flag:"🇵🇪", name:"Perú",               continent:"América del Sur",   capital:"Lima",             population:"33 millones",  area:"1.28M km²", language:"Español/Quechua", currency:"Sol PEN", gdp:"0.25 billones USD", history:"Cuna del Imperio Inca, el más extenso de América precolombina. Independencia en 1821.", culture:"Machu Picchu, gastronomía reconocida mundialmente y textiles andinos milenarios.", economy:"Minería de cobre, oro y plata. Turismo e industria pesquera en crecimiento.", lat:-9.19, lng:-75.01 },

  // Europa
  { id:"es",  flag:"🇪🇸", name:"España",             continent:"Europa",            capital:"Madrid",           population:"47 millones",  area:"506K km²",  language:"Español",   currency:"Euro EUR",     gdp:"1.6 billones USD",  history:"Imperio que conquistó gran parte de América en el s. XVI. Democracia desde 1978.", culture:"Flamenco, toros, Gaudí, Velázquez y gastronomía Patrimonio de la Humanidad.", economy:"Turismo, automóvil, agricultura mediterránea y energías renovables.", lat:40.46, lng:-3.75 },
  { id:"fr",  flag:"🇫🇷", name:"Francia",            continent:"Europa",            capital:"París",            population:"68 millones",  area:"643K km²",  language:"Francés",   currency:"Euro EUR",     gdp:"3.0 billones USD",  history:"Cuna de la Revolución Francesa (1789) que transformó el concepto de derechos humanos.", culture:"Arte, moda, gastronomía y filosofía. El país más visitado del mundo.", economy:"Aeroespacial, lujo, turismo y agroindustria. Potencia nuclear.", lat:46.23, lng:2.21 },
  { id:"de",  flag:"🇩🇪", name:"Alemania",           continent:"Europa",            capital:"Berlín",           population:"84 millones",  area:"357K km²",  language:"Alemán",    currency:"Euro EUR",     gdp:"4.1 billones USD",  history:"Reunificada en 1990 tras la caída del Muro de Berlín. Motor económico de Europa.", culture:"Oktoberfest, música clásica (Beethoven, Bach), filosofía y precisión industrial.", economy:"Líder mundial en ingeniería, automóvil (BMW, Volkswagen, Mercedes) y química.", lat:51.17, lng:10.45 },
  { id:"it",  flag:"🇮🇹", name:"Italia",             continent:"Europa",            capital:"Roma",             population:"60 millones",  area:"301K km²",  language:"Italiano",  currency:"Euro EUR",     gdp:"2.2 billones USD",  history:"Cuna del Imperio Romano, el Renacimiento y la República italiana moderna (1946).", culture:"Arte, moda (Armani, Versace), gastronomía y la mayor concentración de Patrimonio UNESCO.", economy:"Moda, diseño, turismo, automóvil y manufactura de precisión.", lat:41.87, lng:12.57 },
  { id:"gb",  flag:"🇬🇧", name:"Reino Unido",        continent:"Europa",            capital:"Londres",          population:"67 millones",  area:"243K km²",  language:"Inglés",    currency:"Libra GBP",    gdp:"3.1 billones USD",  history:"Imperio que gobernó un cuarto del mundo. Revolución Industrial y cuna de la democracia moderna.", culture:"Shakespeare, Beatles, fútbol, tradición monárquica y humor británico.", economy:"Finanzas globales (City de Londres), servicios, farmacéutica y creatividad.", lat:55.38, lng:-3.44 },
  { id:"pt",  flag:"🇵🇹", name:"Portugal",           continent:"Europa",            capital:"Lisboa",           population:"10 millones",  area:"92K km²",   language:"Portugués", currency:"Euro EUR",     gdp:"0.28 billones USD", history:"Pionero de la Era de los Descubrimientos en el s. XV. Primera potencia colonial global.", culture:"Fado (Patrimonio UNESCO), azulejos, pastel de nata y saudade.", economy:"Turismo, corcho, vino, pesca y tecnología emergente.", lat:39.40, lng:-8.22 },

  // Asia
  { id:"cn",  flag:"🇨🇳", name:"China",              continent:"Asia",              capital:"Pekín",            population:"1.400 millones", area:"9.59M km²", language:"Mandarín",  currency:"Yuan CNY",     gdp:"17.9 billones USD", history:"Civilización de 5.000 años. Gran Muralla, dinastías imperiales y República Popular desde 1949.", culture:"Kung fu, caligrafía, té, seda, Año Nuevo Lunar y filosofía confuciana.", economy:"Segunda economía mundial. Manufactura global, tecnología y comercio exterior.", lat:35.86, lng:104.19 },
  { id:"jp",  flag:"🇯🇵", name:"Japón",              continent:"Asia",              capital:"Tokio",            population:"124 millones",   area:"378K km²",  language:"Japonés",   currency:"Yen JPY",      gdp:"4.2 billones USD",  history:"Imperio milenario. Modernización Meiji en s. XIX. Potencia económica postguerra.", culture:"Manga, anime, samurái, geishas, gastronomía (sushi, ramen) y tecnología innovadora.", economy:"Líder en automóviles (Toyota, Honda), electrónica y robótica.", lat:36.20, lng:138.25 },
  { id:"in",  flag:"🇮🇳", name:"India",              continent:"Asia",              capital:"Nueva Delhi",      population:"1.430 millones", area:"3.29M km²", language:"Hindi/Inglés", currency:"Rupia INR",  gdp:"3.4 billones USD",  history:"Civilización del Indo de 4.500 años. Independencia de Reino Unido en 1947 (Gandhi).", culture:"Bollywood, yoga, especias, saris, Taj Mahal y 22 idiomas oficiales.", economy:"IT y software (Bangalore), farmacéutica, textil y la mayor democracia del mundo.", lat:20.59, lng:78.96 },
  { id:"ru",  flag:"🇷🇺", name:"Rusia",              continent:"Asia",              capital:"Moscú",            population:"144 millones",   area:"17.1M km²", language:"Ruso",       currency:"Rublo RUB",    gdp:"1.8 billones USD",  history:"Imperio zarista, Revolución bolchevique (1917), URSS y Federación Rusa desde 1991.", culture:"Ballet, literatura (Dostoievski, Tolstoi), arquitectura imperial y tradición ortodoxa.", economy:"Petróleo, gas natural, minerales y armas. Economía afectada por sanciones.", lat:61.52, lng:105.32 },
  { id:"sa",  flag:"🇸🇦", name:"Arabia Saudita",    continent:"Asia",              capital:"Riad",             population:"36 millones",    area:"2.15M km²", language:"Árabe",      currency:"Riyal SAR",    gdp:"1.1 billones USD",  history:"Fundada en 1932 por Ibn Saud. Custodio de los lugares más sagrados del Islam.", culture:"Islam, hospitalidad beduina, danza ardah y arquitectura islámica milenaria.", economy:"Mayor exportador de petróleo del mundo. Diversificación con Vision 2030.", lat:23.89, lng:45.08 },

  // África
  { id:"eg",  flag:"🇪🇬", name:"Egipto",             continent:"África",            capital:"El Cairo",         population:"106 millones", area:"1.0M km²",  language:"Árabe",     currency:"Libra EGP",    gdp:"0.48 billones USD", history:"Civilización faraónica de 3.000 años. Pirámides, Esfinge y el Nilo, cuna de la escritura.", culture:"Pirámides (Maravilla del Mundo), momias, jeroglíficos y música árabe clásica.", economy:"Turismo, Canal de Suez, petróleo y remesas. Economía en reforma.", lat:26.82, lng:30.80 },
  { id:"ng",  flag:"🇳🇬", name:"Nigeria",            continent:"África",            capital:"Abuya",            population:"220 millones", area:"923K km²",  language:"Inglés",    currency:"Naira NGN",    gdp:"0.48 billones USD", history:"Independencia del Reino Unido en 1960. Mayor economía de África.", culture:"Nollywood (cine), afrobeats, 250 grupos étnicos y rica artesanía.", economy:"Petróleo, gas, servicios financieros y telecomunicaciones.", lat:9.08, lng:8.68 },
  { id:"za",  flag:"🇿🇦", name:"Sudáfrica",         continent:"África",            capital:"Pretoria",         population:"60 millones",  area:"1.22M km²", language:"11 idiomas", currency:"Rand ZAR",    gdp:"0.42 billones USD", history:"Fin del Apartheid en 1994 (Nelson Mandela). 'Nación Arcoíris'.", culture:"Ubuntu, jazz, vino y las Cataratas Victoria. Naturaleza salvaje excepcional.", economy:"Minería (oro, diamantes), manufactura y servicios financieros.", lat:-30.56, lng:22.94 },
  { id:"ma",  flag:"🇲🇦", name:"Marruecos",         continent:"África",            capital:"Rabat",            population:"38 millones",  area:"447K km²",  language:"Árabe/Bereber", currency:"Dírham MAD", gdp:"0.14 billones USD", history:"Antiguo reino bereber. Protectorado francés-español hasta 1956.", culture:"Zocos, kasbahs, música gnawa, tajín y la ciudad de Marrakech.", economy:"Fosfatos, turismo, agricultura y energía solar.", lat:31.79, lng:-7.09 },

  // Oceanía
  { id:"au",  flag:"🇦🇺", name:"Australia",          continent:"Oceanía",           capital:"Canberra",         population:"26 millones",  area:"7.69M km²", language:"Inglés",    currency:"Dólar AUD",    gdp:"1.7 billones USD",  history:"Continente habitado por aborígenes por 50.000 años. Colonia británica desde 1788.", culture:"Pueblos aborígenes, ópera de Sídney, cricket, rugby y naturaleza única (canguros, koalas).", economy:"Minería, agricultura, servicios y educación internacional.", lat:-25.27, lng:133.78 },
  { id:"nz",  flag:"🇳🇿", name:"Nueva Zelanda",     continent:"Oceanía",           capital:"Wellington",       population:"5 millones",   area:"268K km²",  language:"Inglés/Maorí", currency:"Dólar NZD", gdp:"0.25 billones USD", history:"Poblada por maoríes hace 700 años. Colonia británica, independencia en 1907.", culture:"Haka maorí, hobbit (El Señor de los Anillos), rugby (All Blacks) y paisajes volcánicos.", economy:"Agricultura, turismo, energía geotérmica e industria creativa.", lat:-40.90, lng:174.89 },
];

const QUIZ_QUESTIONS = [
  { cat:"🏛️ Capitales", q:"¿Cuál es la capital de Australia?", options:["Sídney","Canberra","Melbourne","Brisbane"], ans:1 },
  { cat:"🌍 Geografía", q:"¿Cuál es el río más largo del mundo?", options:["Amazonas","Nilo","Yangtsé","Misisipi"], ans:1 },
  { cat:"🗺️ Países", q:"¿Qué país tiene la mayor superficie del mundo?", options:["Canadá","China","EE.UU.","Rusia"], ans:3 },
  { cat:"🏛️ Capitales", q:"¿Cuál es la capital de Brasil?", options:["São Paulo","Río de Janeiro","Brasilia","Salvador"], ans:2 },
  { cat:"🌍 Geografía", q:"¿En qué continente está Egipto?", options:["Asia","Europa","África","Oriente Medio"], ans:2 },
  { cat:"🏔️ Naturaleza", q:"¿Cuál es el océano más grande del mundo?", options:["Atlántico","Índico","Ártico","Pacífico"], ans:3 },
  { cat:"🗺️ Países", q:"¿Qué país tiene más habitantes en América del Sur?", options:["Argentina","Colombia","Brasil","Perú"], ans:2 },
  { cat:"🏛️ Capitales", q:"¿Cuál es la capital de Japón?", options:["Osaka","Tokio","Kioto","Hiroshima"], ans:1 },
  { cat:"🌍 Geografía", q:"¿Cuál es el desierto más grande del mundo?", options:["Sahara","Gobi","Ártico","Atacama"], ans:2 },
  { cat:"🗺️ Países", q:"¿Qué país es conocido como 'La Tierra del Sol Naciente'?", options:["China","Corea del Sur","Tailandia","Japón"], ans:3 },
  { cat:"🏛️ Capitales", q:"¿Cuál es la capital de la India?", options:["Mumbai","Calcuta","Nueva Delhi","Bangalore"], ans:2 },
  { cat:"🏔️ Naturaleza", q:"¿Cuál es la montaña más alta del mundo?", options:["K2","Everest","Aconcagua","Kangchenjunga"], ans:1 },
  { cat:"🗺️ Países", q:"¿Qué país produce más café en el mundo?", options:["Colombia","Vietnam","Brasil","Etiopía"], ans:2 },
  { cat:"🌍 Geografía", q:"¿Cuántos continentes hay en el mundo?", options:["5","6","7","8"], ans:2 },
  { cat:"🏛️ Capitales", q:"¿Cuál es la capital de Canadá?", options:["Toronto","Vancouver","Montreal","Ottawa"], ans:3 },
];

// ══════════════════════════════
// AUTH
// ══════════════════════════════
let currentUser = null;

function switchTab(tab) {
  document.getElementById('tab-login').classList.toggle('active', tab === 'login');
  document.getElementById('tab-signup').classList.toggle('active', tab === 'signup');
  document.getElementById('form-login').classList.toggle('active', tab === 'login');
  document.getElementById('form-signup').classList.toggle('active', tab === 'signup');
  document.getElementById('login-error').textContent = '';
  document.getElementById('signup-error').textContent = '';
}

function handleLogin() {
  const user = document.getElementById('login-user').value.trim();
  const pass = document.getElementById('login-pass').value;
  const err  = document.getElementById('login-error');

  if (!user || !pass) { err.textContent = 'Completa todos los campos.'; return; }
  if (pass.length < 4) { err.textContent = 'Contraseña incorrecta.'; return; }

  // Simulated login (check localStorage for saved account)
  const saved = JSON.parse(localStorage.getItem('atlas_user') || '{}');
  if (saved.username === user && saved.password === pass) {
    loginSuccess(saved.name || user);
  } else if (!saved.username) {
    // Guest-mode accept any credential
    loginSuccess(user);
  } else {
    err.textContent = 'Usuario o contraseña incorrectos.';
  }
}

function handleSignup() {
  const name  = document.getElementById('signup-name').value.trim();
  const email = document.getElementById('signup-email').value.trim();
  const pass  = document.getElementById('signup-pass').value;
  const err   = document.getElementById('signup-error');

  if (!name || !email || !pass) { err.textContent = 'Completa todos los campos.'; return; }
  if (pass.length < 6) { err.textContent = 'La contraseña debe tener mínimo 6 caracteres.'; return; }
  if (!email.includes('@')) { err.textContent = 'Ingresa un correo válido.'; return; }

  localStorage.setItem('atlas_user', JSON.stringify({ name, username: email, password: pass }));
  loginSuccess(name);
}

function enterAsGuest() {
  loginSuccess('Invitado');
}

function loginSuccess(name) {
  currentUser = name;
  document.getElementById('user-name-display').textContent = name;
  document.getElementById('user-avatar').textContent = name.charAt(0).toUpperCase();
  document.getElementById('login-screen').classList.add('hidden');
  document.getElementById('app').classList.remove('hidden');
  initApp();
}

function logout() {
  currentUser = null;
  document.getElementById('app').classList.add('hidden');
  document.getElementById('login-screen').classList.remove('hidden');
  document.getElementById('login-user').value = '';
  document.getElementById('login-pass').value = '';
  document.getElementById('login-error').textContent = '';
}

// ══════════════════════════════
// APP INIT
// ══════════════════════════════
let mapInstance = null;
let currentContinent = 'all';

function initApp() {
  buildCountryList(COUNTRIES);
  buildCountryGrid(COUNTRIES);
  initMap();
  updateHighScore();
  showSection('map');
}

// ══════════════════════════════
// NAVIGATION
// ══════════════════════════════
function showSection(id) {
  ['map','countries','quiz'].forEach(s => {
    document.getElementById(`section-${s}`).classList.toggle('active', s === id);
    document.getElementById(`section-${s}`).classList.toggle('hidden', s !== id);
    const link = document.querySelector(`[data-section="${s}"]`);
    if (link) link.classList.toggle('active', s === id);
  });
  if (id === 'map' && mapInstance) {
    setTimeout(() => mapInstance.invalidateSize(), 200);
  }
}

// ══════════════════════════════
// LEAFLET MAP
// ══════════════════════════════
function initMap() {
  if (mapInstance) return;
  mapInstance = L.map('map', { zoomControl: true, scrollWheelZoom: true })
    .setView([20, 10], 2);

  L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
    attribution: '© OpenStreetMap, © CARTO',
    subdomains: 'abcd', maxZoom: 19,
  }).addTo(mapInstance);

  // Add markers for each country
  COUNTRIES.forEach(c => {
    const marker = L.circleMarker([c.lat, c.lng], {
      radius: 7,
      fillColor: getContinentColor(c.continent),
      color: '#fff',
      weight: 1.5,
      opacity: 1,
      fillOpacity: 0.85,
    }).addTo(mapInstance);

    marker.bindTooltip(`
      <div style="font-family:Inter,sans-serif;padding:.2rem .4rem">
        <b>${c.flag} ${c.name}</b><br/>
        <span style="color:#8b9ab0;font-size:.8rem">Capital: ${c.capital}</span><br/>
        <span style="color:#8b9ab0;font-size:.8rem">Población: ${c.population}</span>
      </div>`, { direction: 'top', offset: [0, -8] });

    marker.on('click', () => openCountryPanel(c));
    marker._countryData = c;
  });
}

function getContinentColor(cont) {
  const colors = {
    'América del Norte': '#e76f51',
    'América del Sur':   '#2a9d8f',
    'Europa':            '#457b9d',
    'Asia':              '#e9c46a',
    'África':            '#f4a261',
    'Oceanía':           '#a8dadc',
  };
  return colors[cont] || '#aaa';
}

function filterContinent(continent, btn) {
  currentContinent = continent;
  document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');

  const filtered = continent === 'all' ? COUNTRIES : COUNTRIES.filter(c => c.continent === continent);
  buildCountryList(filtered);

  // Pan map
  if (mapInstance) {
    if (continent === 'all') {
      mapInstance.setView([20, 10], 2);
    } else {
      const avg = filtered.reduce((acc, c) => ({ lat: acc.lat + c.lat / filtered.length, lng: acc.lng + c.lng / filtered.length }), { lat: 0, lng: 0 });
      mapInstance.setView([avg.lat, avg.lng], 3);
    }
  }
}

// ══════════════════════════════
// COUNTRY LIST (sidebar)
// ══════════════════════════════
function buildCountryList(list) {
  const el = document.getElementById('country-list');
  el.innerHTML = list.map(c => `
    <div class="country-list-item" onclick="focusCountry('${c.id}')">
      <span class="cli-flag">${c.flag}</span>
      <span>${c.name}</span>
    </div>`).join('');
}

function focusCountry(id) {
  const c = COUNTRIES.find(x => x.id === id);
  if (!c || !mapInstance) return;
  mapInstance.setView([c.lat, c.lng], 5, { animate: true });
}

// ══════════════════════════════
// COUNTRY GRID
// ══════════════════════════════
function buildCountryGrid(list) {
  const el = document.getElementById('country-grid');
  el.innerHTML = list.map(c => `
    <div class="country-card" onclick="openCountryPanel(${JSON.stringify(c).replace(/"/g,'&quot;')})">
      <div class="cc-flag">${c.flag}</div>
      <div class="cc-name">${c.name}</div>
      <div class="cc-continent">${c.continent}</div>
    </div>`).join('');
}

// ══════════════════════════════
// COUNTRY PANEL
// ══════════════════════════════
function openCountryPanel(c) {
  // If c is a string (attr), parse it
  if (typeof c === 'string') {
    c = COUNTRIES.find(x => x.id === c);
    if (!c) return;
  }

  document.getElementById('panel-content').innerHTML = `
    <div class="panel-header">
      <span class="panel-flag">${c.flag}</span>
      <div>
        <div class="panel-title">${c.name}</div>
        <div class="panel-continent">${c.continent}</div>
      </div>
    </div>
    <div class="panel-stats">
      <div class="stat-chip"><span class="stat-label">Capital</span><span class="stat-val">${c.capital}</span></div>
      <div class="stat-chip"><span class="stat-label">Población</span><span class="stat-val">${c.population}</span></div>
      <div class="stat-chip"><span class="stat-label">Superficie</span><span class="stat-val">${c.area}</span></div>
      <div class="stat-chip"><span class="stat-label">Idioma</span><span class="stat-val">${c.language}</span></div>
      <div class="stat-chip"><span class="stat-label">Moneda</span><span class="stat-val">${c.currency}</span></div>
      <div class="stat-chip"><span class="stat-label">PIB</span><span class="stat-val">${c.gdp}</span></div>
    </div>
    <div class="panel-section"><h3>Historia</h3><p>${c.history}</p></div>
    <div class="panel-section"><h3>Cultura</h3><p>${c.culture}</p></div>
    <div class="panel-section"><h3>Economía</h3><p>${c.economy}</p></div>
    <div style="margin-top:1.5rem">
      <button class="btn-primary" style="max-width:220px;margin:0 auto;display:block"
        onclick="closePanel();showSection('map');setTimeout(()=>focusCountry('${c.id}'),400)">
        📍 Ver en el mapa
      </button>
    </div>
  `;
  document.getElementById('country-panel').classList.remove('hidden');
}

function closePanel() {
  document.getElementById('country-panel').classList.add('hidden');
}

// ══════════════════════════════
// SEARCH
// ══════════════════════════════
function searchCountries(query) {
  const dd = document.getElementById('search-dropdown');
  if (!query.trim()) { dd.classList.add('hidden'); return; }

  const q = query.toLowerCase();
  const matches = COUNTRIES.filter(c =>
    c.name.toLowerCase().includes(q) ||
    c.capital.toLowerCase().includes(q) ||
    c.continent.toLowerCase().includes(q)
  ).slice(0, 7);

  if (!matches.length) { dd.classList.add('hidden'); return; }

  dd.innerHTML = matches.map(c => `
    <div class="search-item" onclick="selectSearchResult('${c.id}')">
      <span class="s-flag">${c.flag}</span>
      <span>${c.name} — ${c.capital}</span>
    </div>`).join('');
  dd.classList.remove('hidden');
}

function selectSearchResult(id) {
  const c = COUNTRIES.find(x => x.id === id);
  if (!c) return;
  document.getElementById('global-search').value = '';
  document.getElementById('search-dropdown').classList.add('hidden');
  showSection('map');
  setTimeout(() => {
    focusCountry(id);
    setTimeout(() => openCountryPanel(c), 800);
  }, 300);
}

// Close dropdown when clicking outside
document.addEventListener('click', e => {
  if (!e.target.closest('.search-bar')) {
    document.getElementById('search-dropdown')?.classList.add('hidden');
  }
});

// ══════════════════════════════
// QUIZ
// ══════════════════════════════
let quizState = { questions: [], idx: 0, score: 0, correct: 0, wrong: 0, answered: false };

function updateHighScore() {
  const hs = parseInt(localStorage.getItem('atlas_hs') || '0');
  document.getElementById('hs-display').textContent = hs;
}

function startQuiz() {
  // Shuffle and pick 10
  const shuffled = [...QUIZ_QUESTIONS].sort(() => Math.random() - .5).slice(0, 10);
  quizState = { questions: shuffled, idx: 0, score: 0, correct: 0, wrong: 0, answered: false };

  document.getElementById('quiz-start').classList.add('hidden');
  document.getElementById('quiz-result').classList.add('hidden');
  document.getElementById('quiz-game').classList.remove('hidden');

  renderQuestion();
}

function renderQuestion() {
  const { questions, idx } = quizState;
  const q = questions[idx];

  document.getElementById('q-counter').textContent = `${idx + 1} / ${questions.length}`;
  document.getElementById('q-score').textContent = `${quizState.score} pts`;
  document.getElementById('quiz-bar').style.width = `${((idx + 1) / questions.length) * 100}%`;
  document.getElementById('q-category').textContent = q.cat;
  document.getElementById('q-text').textContent = q.q;
  document.getElementById('q-feedback').textContent = '';
  document.getElementById('q-feedback').className = 'q-feedback';

  const opts = document.getElementById('q-options');
  opts.innerHTML = q.options.map((opt, i) => `
    <button class="q-opt" onclick="answerQuiz(${i})">${opt}</button>
  `).join('');

  quizState.answered = false;
}

function answerQuiz(selected) {
  if (quizState.answered) return;
  quizState.answered = true;

  const q = quizState.questions[quizState.idx];
  const correct = q.ans;
  const btns = document.querySelectorAll('.q-opt');
  btns.forEach(b => b.disabled = true);
  btns[correct].classList.add('correct');

  const feedback = document.getElementById('q-feedback');
  if (selected === correct) {
    btns[selected].classList.add('correct');
    quizState.score += 10;
    quizState.correct++;
    feedback.textContent = '✅ ¡Correcto! +10 puntos';
    feedback.className = 'q-feedback correct';
  } else {
    btns[selected].classList.add('wrong');
    quizState.wrong++;
    feedback.textContent = `❌ Incorrecto. Era: ${q.options[correct]}`;
    feedback.className = 'q-feedback wrong';
  }

  setTimeout(() => {
    quizState.idx++;
    if (quizState.idx < quizState.questions.length) {
      renderQuestion();
    } else {
      endQuiz();
    }
  }, 1500);
}

function endQuiz() {
  const { score, correct, wrong } = quizState;
  const total = quizState.questions.length;
  const pct = Math.round((correct / total) * 100);

  document.getElementById('quiz-game').classList.add('hidden');
  document.getElementById('quiz-result').classList.remove('hidden');

  // Update highscore
  const hs = parseInt(localStorage.getItem('atlas_hs') || '0');
  const newHs = Math.max(hs, score);
  localStorage.setItem('atlas_hs', newHs);
  updateHighScore();

  // Result display
  let emoji = '😅', title = '¡Sigue practicando!', desc = 'Revisa los países del atlas e inténtalo de nuevo.';
  if (pct >= 80) { emoji = '🏆'; title = '¡Excelente!'; desc = '¡Dominas la geografía mundial!'; }
  else if (pct >= 60) { emoji = '🎉'; title = '¡Muy bien!'; desc = 'Tienes buen conocimiento del mundo.'; }
  else if (pct >= 40) { emoji = '🌍'; title = '¡Buen intento!'; desc = 'Explora más países para mejorar.'; }

  document.getElementById('result-emoji').textContent = emoji;
  document.getElementById('result-title').textContent = title;
  document.getElementById('result-desc').textContent = desc;
  document.getElementById('result-score').textContent = `${score} pts`;
  document.getElementById('r-correct').textContent = correct;
  document.getElementById('r-wrong').textContent = wrong;
  document.getElementById('r-hs').textContent = newHs;
}