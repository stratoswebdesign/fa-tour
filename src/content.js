// A FA TOUR oldal szerkeszthető tartalma egy helyen.
// Ami később bővül (nagykövetek, támogatók, rendezvények, a pályázati videó), azt itt kell kitölteni:
// a séta, a menü és a megnyitott képek melletti szövegek mind ebből a fájlból épülnek fel.

const PAINT = 'assets/paintings/', AMB = 'assets/ambassadors/', PEOPLE = 'assets/people/';

// ---------- később tölthető listák ----------

// Támogatók: { name: 'Szervezet neve', url: 'https://…', logo: 'assets/supporters/logo.png' } – url és logo elhagyható.
// A logó világos táblán jelenik meg, ezért sötét betűs, átlátszó hátterű változat kell belőle.
export const SUPPORTERS = [
  { name: 'BKV Zrt.', url: 'https://www.bkv.hu/', logo: 'assets/supporters/bkv.png' },
  { name: 'Stratos Webdesign', url: 'https://stratosweb.hu/', logo: 'assets/supporters/stratos-webdesign.png' },
];

// Rendezvények: { date: '2027. március 21.', title: 'Megnyitó', place: 'Helyszín, város', url: 'https://…' } – url elhagyható.
export const EVENTS = [
  { date: '2027. március 21.', title: 'A FA TOUR ünnepélyes megnyitója', place: 'OFF Kultur, Budapest' },
  { date: 'A megnyitó után, három héten át', title: 'Kiállítás a kiválasztott festményekből', place: 'MOM Kulturális Központ, Budapest' },
];

// A pályázati videó címe (YouTube- vagy Vimeo-link). Amíg üres, a videó helye nem látszik.
const COMPETITION_VIDEO = '';

// A pályázat időpontjai, a jelentkezés e-mail-címe és a Facebook-oldal linkje.
// Amíg a `facebook` üres, a „Kövess minket Facebook-oldalunkon” bekezdés nem látszik.
const COMPETITION = { from: '2026. december 11.', to: '2027. február 11.', email: 'fatourpalyazat@gmail.com', facebook: '' };

// Nagykövetek. Új nagykövet: fotó az assets/ambassadors mappába (4:5 arányú állókép), majd egy új sor ide.
// Az üres keretek („Hamarosan”) számát az EMPTY_FRAMES adja meg.
const AMBASSADORS = [
  {
    id: 'fur-aniko', name: 'Für Anikó', src: AMB + 'fur-aniko.jpg',
    role: 'Jászai Mari-díjas magyar színésznő, érdemes művész, a Halhatatlanok Társulatának örökös tagja',
    lead: 'Ezzel a mondattal indokolnám, miért támogatom a FA TOUR kezdeményezést.',
    quote: 'Ha tudnám is, hogy holnap elpusztul a világ, még akkor is ültetnék egy almafát.', by: 'Luther Márton',
  },
  {
    id: 'palya-bea', name: 'Palya Bea', src: AMB + 'palya-bea.jpg',
    role: 'Énekes, dalszerző, az Énekeld magad szabaddá önismereti-hangmunka program alapítója és vezetője',
    lead: 'A természethez fűződő kapcsolatáról így fogalmazott:',
    quote: 'Az erdő erőt ad, otthon vagyok benne. Éjjel is, nappal is', by: 'Palya Bea',
  },
  {
    id: 'markus-ritzel-ani', name: 'Márkus-Ritzel Ani', src: AMB + 'markus-ritzel-ani.jpg',
    role: 'Magyar énekesnő',
    lead: 'Ezzel a mondattal indokolnám, miért támogatom a FA TOUR kezdeményezést.',
    quote: 'Regeneratív gazdálkodóként, erdőtulajdonosként és előadóművészként egyaránt fontos számomra, hogy ne csak a művészet eszközeivel, hanem konkrét tettekkel és támogatással is kiálljak az életet és a fenntarthatóságot szolgáló kézzelfogható és értékteremtő kezdeményezések mellett.',
    by: 'Márkus-Ritzel Ani',
  },
  {
    id: 'tarjan-zsofia-rebeka', name: 'Tarján Zsófia Rebeka', src: AMB + 'tarjan-zsofia-rebeka.jpg',
    role: 'Magyar énekesnő, grafikus',
    lead: 'Ezzel a mondattal indokolnám, miért támogatom a FA TOUR kezdeményezést.',
    quote: 'Azért támogatom a FA TOUR tevékenységét, mert fontosnak tartom, hogy hosszú távon egészségesebbé és élhetővé tegyük a környezetünket országszerte, és az utóbbi években kialakult súlyos aszályos helyzet megmutatta, mennyire fontos, hogy minél több fát ültessünk.',
    by: 'Tarján Zsófia Rebeka',
  },
  {
    id: 'sinha-robert', name: 'Sinha Róbert', src: AMB + 'sinha-robert.jpg',
    role: 'Gitárművész',
    lead: 'Személyes gondolata:',
    quote: 'A gitár a fák második élete, én pedig azért vagyok itt, hogy az elsőt is megvédjük.', by: 'Sinha Róbert',
  },
  {
    id: 'nagy-aliz', name: 'Nagy Aliz', src: AMB + 'nagy-aliz.jpg',
    role: 'Festőművész, tervezőgrafikus',
    lead: 'A FA TOUR tiszteletbeli nagyköveteként:',
    quote: 'A festészet arra tanított, hogy időt adjak annak, amit nézek. Egy kézfejen a bőr finom rajzolata éppúgy képes lekötni a figyelmemet, mint egy öreg fa kérgén a repedések. Mindkettőn láthatóvá válik az idő. Azért állok a FA TOUR mellé, mert arra hívja az alkotókat, hogy ilyen személyes figyelemmel forduljanak a természet felé. Kíváncsi vagyok, ki mit vesz észre a körülötte lévő világban és abból mit mutat meg nekünk.',
    by: 'Nagy Aliz',
  },
];
const EMPTY_FRAMES = 0;

const AMBASSADORS_INTRO = 'Nagyköveteink saját hangjukkal és történetükkel segítenek közelebb vinni az emberekhez a kezdeményezést. Számukra is fontos, hogy a művészeten keresztül figyelmet adjunk a fák és az erdők ügyének.';

// ---------- a séta közben beúszó sorok: a küldetés szövegének eleje ----------
// z: hol jár a látogató az ösvényen (méterben), amikor a sorok a legjobban látszanak.
export const VERSES = [
  { z: -15.2, side: 'right', lines: ['A művészet erejével', 'a természetért'] },
  { z: -32.5, side: 'left', lines: ['A FA TOUR azért jött létre,', 'hogy a művészeten keresztül', 'közelebb hozza az emberekhez', 'a fák és az erdők világát.'] },
  { z: -49.2, side: 'right', lines: ['Hiszünk benne,', 'hogy a festmények nemcsak', 'gondolatokat ébreszthetnek,', 'hanem valódi segítséggé', 'is válhatnak.'] },
  { z: -66.5, side: 'left', label: 'Nagyköveteink', lines: ['Ismerd meg azokat,', 'akik a FA TOUR', 'mellé álltak.'] },
  { z: -113, side: 'right', lines: ['Az alkotások bevételének', 'egy részével a 10 Millió Fa', 'Alapítvány munkáját', 'támogatjuk, így új fák', 'ültetését segítjük.'] },
];

// ---------- a megnyitott képek melletti szövegek ----------
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const steps = `
  <ol class="p-steps">
    <li><h3>Kiállítás</h3><p>A fák és erdők ihlette festmények vándorkiállításon találkoznak a közönséggel.</p></li>
    <li><h3>Új gazdára találás</h3><p>A kiállított festmények megvásárolhatóak, és új gazdára találnak. Az eladásukból befolyó összeg egy részét faültetés támogatására fordítjuk.</p></li>
    <li><h3>Faültetés</h3><p>Az eladásokból származó felajánlással a 10 Millió Fa Alapítvány munkáját támogatjuk, és hozzájárulunk a Pölöskefőn tervezett, 6 hektáros erdő telepítéséhez.</p></li>
  </ol>`;

const supportersHtml = () => (SUPPORTERS.length
  ? `<ul class="p-list">${SUPPORTERS.map((s) => {
    const inner = `${s.logo ? `<img src="${esc(s.logo)}" alt="" loading="lazy">` : ''}<span>${esc(s.name)}</span>`;
    return `<li>${s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener">${inner}</a>` : inner}</li>`;
  }).join('')}</ul>`
  : '<p class="p-soon">Támogatóinkat hamarosan itt mutatjuk be.</p>');

const ambassadorHtml = (a) => `
  <p class="p-role">${esc(a.role)}</p>
  <p class="p-lead">${esc(a.lead)}</p>
  <blockquote><p>„${esc(a.quote)}”</p><footer>${esc(a.by)}</footer></blockquote>
  <p class="p-aside">${AMBASSADORS_INTRO}</p>`;

// ---------- a séta állomásai, sorrendben ----------
// section: melyik menüponthoz tartozik. side: +1 jobb, -1 bal, 0 az ösvény végén szemben.
// h: a kép magassága méterben. title: a keret réztábláján álló felirat.
// glow: a kép saját fénye (1 az alap); világos, pasztell képnél érdemes csökkenteni.
const SECTION_STOPS = [
  {
    id: 'kuldetes', section: 'kuldetes', src: PAINT + 'orokseg-gyokerei.jpg', title: 'Örökségünk gyökerei', z: -9, side: 1, h: 1.85, glow: 0.6,
    kicker: 'Küldetésünk', heading: 'A művészet erejével a természetért',
    caption: 'Moldvai Réka Örökségünk gyökerei c. festménye',
    html: `
      <p>A FA TOUR azért jött létre, hogy a művészeten keresztül közelebb hozza az emberekhez a fák és az erdők világát. Hiszünk benne, hogy a festmények nemcsak gondolatokat ébreszthetnek, hanem valódi segítséggé is válhatnak: az alkotások bevételének egy részével a 10 Millió Fa Alapítvány munkáját támogatjuk, így új fák ültetését segítjük.</p>`,
  },
  {
    id: 'rolunk', section: 'rolunk', src: PAINT + 'kek-orias.jpg', title: 'Kék Óriás', z: -26, side: -1, h: 1.55,
    kicker: 'Rólunk', heading: 'Két ember, egy közös ügy',
    caption: 'Moldvai Réka Kék Óriás c. festménye',
    html: `
      <p>A FA TOUR-t Moldvai Réka festőművész kezdeményezte, hogy a festészeten keresztül tegyen a természetért. Veronika társszervezőként dolgozik vele azon, hogy az ötletből vándorkiállítás szülessen, amely művészeket és közönséget kapcsol össze a fák és az erdők ügyéért.</p>
      <figure class="p-figure"><img src="${PEOPLE}reka-es-veronika.jpg" alt="A FA TOUR két szervezője, Moldvai Réka és Tóth Veronika" width="1200" height="1217" loading="lazy"></figure>
      <section class="p-person">
        <header><img src="${PEOPLE}toth-veronika.jpg" alt="Tóth Veronika portréja" loading="lazy"><div><h3>Tóth Veronika</h3><p class="label">Társszervező</p></div></header>
        <p>„A festészet mellett a művészeti projektek létrehozása és szervezése is fontos része az életemnek. Az elmúlt években volt szerencsém számos festészeti pályázat és kiállítás megálmodásában, megszervezésében és lebonyolításában részt vállalni.</p>
        <p>Moldvai Rékával egy korábbi szervezőmunkám révén ismerkedtem meg. Nagy megtiszteltetés számomra, hogy felkért a FA TOUR festménypályázatának koordinálására, amelyre örömmel mondtam igent. A kezdeményezés különösen közel áll hozzám, hiszen az erdők, a fák és a természet értékeinek megőrzése számomra is szívügy. Hiszem, hogy az erdők nem csupán természeti kincseink, hanem az élet, a megújulás és a jövőnk zálogai is, amelyek megóvásáért mindannyiunknak felelősséget kell vállalnunk.</p>
        <p>Meggyőződésem, hogy a művészet képes olyan gondolatokat és érzéseket közvetíteni, amelyek cselekvésre ösztönöznek. A FA TOUR-ban éppen ezt a lehetőséget látom: hogy az alkotás öröme és a természet iránti felelősségvállalás egy közös, valódi értéket teremtő üggyé kapcsolódjon össze.</p>
        <p>A FA TOUR számomra izgalmas és egyben nagy kihívást jelentő vállalás, amelyben rengeteg lehetőséget látok. Bízom benne, hogy kezdeményezésünk sok alkotóművészt megszólít és megmozgat, és együtt egy olyan művészeti összefogást hozhatunk létre, amelynek nemcsak kulturális, hanem valódi természeti értéke is lesz.</p>
        <p>Szeretném, ha a művészet nemcsak a falakon hagyna nyomot, hanem a természetben is maradandó értéket teremtene.”</p>
      </section>
      <section class="p-person">
        <header><img src="${PEOPLE}moldvai-reka.jpg" alt="Moldvai Réka portréja" loading="lazy"><div><h3>Moldvai Réka</h3><p class="label">Festőművész, a FA TOUR kezdeményezője</p></div></header>
        <p>Festőművészként a természet, különösen a fák, az erdők és a madarak világa mindig közel állt hozzám. Alkotásaimban gyakran jelennek meg ezek a motívumok, álomszerű, színekben gazdag világba helyezve. Szeretem, amikor egy festmény nemcsak látványt ad, hanem érzéseket, emlékeket és saját történeteket is előhív a nézőből. Tehetségemet áldásnak tekintem, és fontos számomra, hogy az alkotásaimon keresztül valami értékeset adhassak tovább.</p>
        <p>Régóta foglalkoztatott, hogyan lehetne a művészet erejét a természet szolgálatába állítani. Ebből a gondolatból született meg a FA TOUR: egy jótékonysági vándorkiállítás terve, amely a fák és az erdők ügyére irányítja a figyelmet, és valódi természetvédelmi célt kapcsol az alkotáshoz.</p>
        <p>Veronikával egy korábbi szervezőmunka során ismerkedtem meg. Amikor felkértem, hogy koordinálja a pályázatot, örömmel mondott igent. Azóta közösen dolgozunk azon, hogy a FA TOUR sok alkotót és természetbarátot összekapcsoló, maradandó kezdeményezéssé váljon.</p>
        <p>Hiszem, hogy egy festmény képes megállítani, megszólítani és cselekvésre hívni. Számomra a FA TOUR annak a lehetősége, hogy az alkotásból közös ügy, a közös ügyből pedig valódi segítség szülessen a természet számára.</p>
      </section>`,
  },
  {
    id: 'mukodes', section: 'mukodes', src: PAINT + 'angel-oak.jpg', title: 'Angel Oak', z: -43, side: 1, h: 1.3,
    kicker: 'Így működik', heading: 'A vászontól az erdőig',
    caption: 'Moldvai Réka Angel Oak c. festménye',
    html: `
      <p>A FA TOUR útja a kiállítástól az eladáson át vezet a faültetés támogatásáig.</p>
      ${steps}`,
  },
  {
    id: 'palyazat', section: 'palyazat', src: PAINT + 'arany-arnyekok.jpg', title: 'Arany árnyékok', z: -60, side: -1, h: 1.3,
    kicker: 'Festészeti pályázat', heading: 'Alkoss a természetért, alkoss a jövőért!',
    caption: 'Moldvai Réka Arany árnyékok c. festménye',
    html: `
      <p>A FA TOUR festészeti pályázat a fák és az erdők különleges világát, valamint a természet és az ember egymásra gyakorolt hatását állítja középpontba. Arra hívja az alkotókat, hogy egyéni művészi látásmódjukon keresztül mutassák meg, milyen jelentéssel bírnak számukra a fák, az erdők és hogyan jelenik meg mindez saját élményeikben, gondolataikban és érzéseikben.</p>
      ${COMPETITION_VIDEO ? `<p><a class="p-link" href="${esc(COMPETITION_VIDEO)}" target="_blank" rel="noopener">Nézd meg a pályázat videóját</a></p>` : ''}
      <h3>A pályázatról</h3>
      <p>A pályázatra 16 éves kortól várjuk az alkotók saját kezűleg készített festményeit, bármilyen festészeti technikával. Digitálisan vagy mesterséges intelligenciával generált alkotásokkal nem lehet pályázni.</p>
      <dl class="p-facts">
        <div><dt>Téma</dt><dd>a fák és az erdők világa, valamint az ember hozzájuk fűződő viszonya</dd></div>
        <div><dt>Elfogadott technika</dt><dd>bármilyen festészeti technika</dd></div>
        <div><dt>Maximális képméret</dt><dd>100 × 100 cm</dd></div>
        <div><dt>Beküldhető alkotások száma</dt><dd>alkotónként legfeljebb 2 db festmény</dd></div>
        <div><dt>Nevezési díj</dt><dd>10&nbsp;000&nbsp;Ft / alkotó, függetlenül a beküldött festmények számától</dd></div>
      </dl>
      <h3>A szakmai zsűri</h3>
      <p>A pályázatra beérkezett alkotásokat három elismert festőművészből álló szakmai zsűri értékeli:</p>
      <ul class="p-bullets">
        <li>Gasztonyi Kálmán</li>
        <li>Győrfi András</li>
        <li>Cene gál István</li>
      </ul>
      <h3>Jelentkezés menete</h3>
      <p>A pályázaton való részvételhez küldd el a festményeid jó minőségű fotóját a <a class="p-link" href="mailto:${COMPETITION.email}">${COMPETITION.email}</a> e-mail-címre.</p>
      <p>A levélben kérjük feltüntetni:</p>
      <ul class="p-bullets">
        <li>az alkotó nevét,</li>
        <li>a festmény címét,</li>
        <li>az alkalmazott festészeti technikát,</li>
        <li>az alkotás méretét.</li>
      </ul>
      <p>Egy alkotó legfeljebb két festménnyel pályázhat. A pályázati anyag beérkezését követően e-mailben tájékoztatunk a további teendőkről, a nevezési díj befizetésének módjáról és a pályázat részleteiről.</p>
      <h3>Fontos dátumok</h3>
      <dl class="p-facts">
        <div><dt>Pályázati időszak</dt><dd>${COMPETITION.from} – ${COMPETITION.to}</dd></div>
        <div><dt>Eredményhirdetés</dt><dd>2027. február vége</dd></div>
        <div><dt>Megnyitó</dt><dd>2027. március 21.</dd></div>
        <div><dt>Kiállítás</dt><dd>a kiválasztott festmények ezt követően három héten át a MOM Kulturális Központban (MOMkult) lesznek láthatók.</dd></div>
      </dl>
      <p>A zsűri döntéséről és a kiállításra kiválasztott festményekről az érintett pályázókat e-mailben értesítjük.</p>
      <h3>Díjazás</h3>
      <p>Az első három helyezett alkotó pénzdíjazásban részesül, amelynek összege a pályázat eredményességétől függ.</p>
      <p>A díjazottak emellett a BKV Zrt. jóvoltából múzeumi belépőjegyet kapnak, valamint a három díjazott közös csoportos kiállításon mutatkozhat be díjmentesen a budapesti Passata 2.0 – Pizza Napoletana étteremben, a Váci utcában.</p>
      <h3>Kiállítás és megnyitó</h3>
      <p>A kiválasztott festmények és a FA TOUR ünnepélyes megnyitójára 2027. március 21-én, az erdők világnapján kerül sor Budapesten, az OFF Kulturban.</p>
      <p>A megnyitót követően a festmények három héten keresztül a MOM Kulturális Központban lesznek kiállítva.</p>
      <h3>Online galéria és műalkotások értékesítése</h3>
      <p>A kiállításra kiválasztott festmények felkerülnek a FA TOUR online galériájába, ahol az érdeklődők megismerhetik az alkotásokat és alkotóikat. Weboldalunkon a művek díjmentes értékesítésére is lehetőség nyílik. Az alkotók maguk dönthetik el, hogy az eladási bevételük mekkora részével kívánják támogatni a 10 Millió Fa Alapítvány pölöskefői erdőtelepítési projektjét.</p>
      ${COMPETITION.facebook ? `<p>Kövess minket <a class="p-link" href="${esc(COMPETITION.facebook)}" target="_blank" rel="noopener">Facebook-oldalunkon</a> is, hogy elsőként értesülj a FA TOUR legfrissebb híreiről, a pályázattal kapcsolatos tudnivalókról és a közelgő eseményekről!</p>` : ''}
      <p>Légy részese a FA TOUR-nak és mutassuk meg együtt, hogyan kapcsolódhat össze a művészet, a természet szeretete és az erdők jövője!</p>
      <p class="p-close">FA TOUR – Festett fákból valódi erdők.</p>`,
  },
];

const TAIL_STOPS = [
  {
    id: 'tamogatok', section: 'tamogatok', src: PAINT + 'egyutt.jpg', title: 'Együtt', z: -121, side: -1, h: 1.5,
    kicker: 'Támogatóink', heading: 'A projektet segítő szervezetek és partnerek',
    caption: 'Moldvai Réka Együtt c. festménye',
    html: supportersHtml(),
  },
  {
    id: 'galeria', section: 'galeria', src: PAINT + 'fenykapu.jpg', title: 'Fénykapu', z: -149, side: 0, h: 1.75,
    kicker: 'Online galéria', heading: 'Lépj be a FA TOUR online galériájába',
    caption: 'Moldvai Réka Fénykapu c. festménye',
    html: `
      <p>Az erdei séta végén vár a galéria. Fedezd fel a kiállítás festményeit, ismerd meg az alkotókat, és találd meg azt a képet, amelyik megszólít. Az alkotók műveiket eladásra is kínálhatják; az általuk felajánlott vételárrész a 10 Millió Fa Alapítvány pölöskefői, hathektáros közösségi erdőtelepítését segítheti.</p>`,
    // Amíg a galéria nem készült el, a gomb ezt az üzenetet írja ki. Ha megvan a címe, a `url` mezőbe kerül.
    cta: { label: 'Belépek a galériába', url: '', soon: 'A galéria hamarosan megnyílik: a kiállítás képei ide kerülnek fel.' },
  },
];

// A nagykövetek portréi cikcakkban, öt méterenként függnek az ösvény két oldalán.
const AMB_START = -76, AMB_STEP = 5;
const AMBASSADOR_STOPS = [
  ...AMBASSADORS.map((a) => ({
    id: a.id, section: 'nagykovetek', src: a.src, title: a.name, label: a.name, photo: true,
    kicker: 'Nagykövetünk', heading: a.name, html: ambassadorHtml(a),
  })),
  ...Array.from({ length: EMPTY_FRAMES }, (_, i) => ({ id: `ures-${i + 1}`, section: 'nagykovetek', title: 'Hamarosan', photo: true, empty: true })),
].map((s, i) => ({ ...s, z: AMB_START - i * AMB_STEP, side: i % 2 ? -1 : 1, h: 1.05, off: 2.7, glow: 1.25 }));

export const STOPS = [...SECTION_STOPS, ...AMBASSADOR_STOPS, ...TAIL_STOPS];

// A menü: a séta oldalsó jelzőjén ebben a sorrendben jelennek meg a pontok.
// A `href` a séta utáni oldalrészre visz.
export const MENU = [
  { section: 'kuldetes', label: 'Küldetésünk' },
  { section: 'rolunk', label: 'Rólunk' },
  { section: 'mukodes', label: 'Így működik' },
  { section: 'palyazat', label: 'Festészeti pályázat' },
  { section: 'nagykovetek', label: 'Nagyköveteink' },
  { section: 'tamogatok', label: 'Támogatóink' },
  { section: 'galeria', label: 'Online galéria' },
  { href: '#rendezvenyek', label: 'Rendezvények' },
];
