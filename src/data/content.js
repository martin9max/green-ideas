export const services = [
  {
    id: '01',
    title: 'Analiza i elaborat',
    short: 'Proračun proizvodnje i uštede',
    body:
      'Dolazimo na teren, merimo krov i orijentaciju, i pravimo detaljan elaborat sa proračunom proizvodnje, potrošnje i finansijske isplativosti pre nego što se opredelite za bilo šta.',
    video: '/media/services/service-1.mp4',
  },
  {
    id: '02',
    title: 'Nabavka opreme',
    short: 'Paneli, invertori, oprema',
    body:
      'Biramo i isporučujemo panele, invertere i prateću opremu proverenih proizvođača, usklađene sa vašim krovom, potrošnjom i budžetom bez preprodavaca i nepotrebnih troškova.',
    video: '/media/services/service-2.mp4',
  },
  {
    id: '03',
    title: 'Ugradnja i puštanje u rad',
    short: 'Ključ u ruke',
    body:
      'Naš tim izvodi kompletnu ugradnju, povezivanje i puštanje sistema u rad. Vi ne dirate ništa, sistem preuzimate spreman i proveren.',
    video: '/media/services/service-3.mp4',
  },
  {
    id: '04',
    title: 'Kupac-proizvođač',
    short: 'Kompletna papirologija',
    body:
      'Pripremamo i predajemo svu dokumentaciju potrebnu za dobijanje statusa kupac-proizvođač.',
    video: '/media/services/service-4.mp4',
  },
]

export const clients = [
  { name: 'AVR Solar', file: 'avr-solar.png' },
  { name: 'Ivikom Energy', file: 'ivikom.png' },
  { name: 'Kodar', file: 'kodar.png' },
  { name: 'LiveEO', file: 'liveeo.png' },
  { name: 'Siemens Energy', file: 'siemens-energy.png' },
  { name: 'Tetra Tech', file: 'tetra-tech.png' },
  { name: 'Brvnara Afrodita', file: 'afrodita.png' },
  { name: 'AluIdea', file: 'aluidea.png' },
  { name: 'Castelo Pizzeria', file: 'castelo.png' },
  { name: 'GO2 Power Consulting', file: 'go2-power.png' },
]

export const faqs = [
  {
    q: 'Koliko košta ugradnja solarnih panela?',
    a: 'Cena solarnog sistema zavisi od snage (najčešće 3 do 10 kW za domaćinstvo), vrste krova i izabrane opreme. Nakon besplatnog obilaska objekta dobijate elaborat i tačnu ponudu sa cenom panela, invertera i ugradnje, bez skrivenih troškova.',
  },
  {
    q: 'Gde ugrađujete solarne panele?',
    a: 'Sedište nam je u Beogradu (Zvezdara), a solarne panele i solarne sisteme ugrađujemo za kuće, vikendice i firme širom Srbije.',
  },
  {
    q: 'Koja je razlika između on-grid i off-grid solarnog sistema?',
    a: 'On-grid sistem je povezan na elektrodistributivnu mrežu i višak struje predaje u mrežu kao kupac-proizvođač. Off-grid sistem radi nezavisno od mreže, uz baterije, i idealan je za vikendice i objekte bez priključka.',
  },
  {
    q: 'Koliko traje ugradnja solarnog sistema?',
    a: 'Za prosečno domaćinstvo, od potpisivanja ugovora do puštanja sistema u rad prođe obično 2 do 3 nedelje, u zavisnosti od dostupnosti opreme i procedure kod distributera struje.',
  },
  {
    q: 'Šta znači status „kupac-proizvođač“?',
    a: 'To je status koji vam omogućava da višak proizvedene struje predajete u mrežu i umanjujete svoj račun za struju koju kasnije preuzimate iz mreže. Mi pripremamo i predajemo kompletnu dokumentaciju za dobijanje ovog statusa.',
  },
  {
    q: 'Koliko iznosi ušteda na računu za struju?',
    a: 'Zavisno od veličine sistema, orijentacije krova i vaše potrošnje, klijenti ostvaruju uštede i do 50%. Tačan procenat dobijate u elaboratu koji pravimo pre same ugradnje.',
  },
  {
    q: 'Da li je moj krov pogodan za solarne panele?',
    a: 'Većina krovova (crep, lim ili ravan krov) je pogodna. Prilikom obilaska terena proveravamo orijentaciju, nagib i eventualno zasenčenje, i to uzimamo u obzir pri projektovanju sistema.',
  },
  {
    q: 'Da li dajete garanciju na sistem?',
    a: 'Da. Oprema koju ugrađujemo dolazi sa garancijom proizvođača, a na samu ugradnju i puštanje u rad dajemo posebnu garanciju našeg tima.',
  },
]

export const stats = [
  { value: '3–10', unit: 'kW', label: 'Snaga sistema' },
  { value: '50', unit: '%', label: 'Ušteda na računu' },
  { value: '30', unit: 'god.', label: 'Životni vek sistema' },
  { value: '100', unit: '%', label: 'Ključ u ruke' },
]
// Google recenzije sa Google Business profila (prepisane, ispravljene samo slovne greške).
// Kad stignu nove, dodaj ih ovde i ažuriraj ocenu i broj.
export const googleReviews = {
  rating: '5,0',
  count: 4,
  profileUrl: 'https://www.google.com/maps?cid=14536538136120251384',
  writeUrl: 'https://search.google.com/local/writereview?placeid=ChIJHxBwX1J7WkcR-NNdu2oovMk',
  items: [
    {
      name: 'Brvnara Afrodita',
      text: 'Uradjeni paneli 10kw, sve pohvale za kompaniju na svakom detalju u projektovanju i izradi… svaka preporuka za ove momke! Nisu je samo postavili i pustili u rad, nego su sve vreme i evo posle godinu dana dostupni za svako pitanje ili bilo koji problem. Hvala Miljanu i Saši na neizmernom trudu i profesionalnom radu. Srećno u daljem radu!!!',
    },
    {
      name: 'Miroslav Rasic',
      text: 'Sve pohvale za firmu Green Ideas! Profesionalni, ažurni, tačni i korektni od početka do kraja realizacije. Veliko zadovoljstvo ostvarenom saradnjom. Iskrena preporuka i puno uspeha u daljem radu!',
    },
    {
      name: 'FaL1 koR1',
      text: 'Solarna elektrana je postavljena veoma kvalitetno i uredno. Ekipa je bila profesionalna, organizovana i efikasna. Sve je urađeno kako je dogovoreno, uz odličnu komunikaciju tokom celog procesa. Sve preporuke!',
    },
  ],
}
