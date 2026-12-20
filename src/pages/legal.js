// Tekstovi pravnih stranica. Datum menjaj kad god menjaš sadržaj.
const UPDATED = '20. decembar 2026.'
const COMPANY = 'Miljan Žikić PR inženjerske delatnosti i tehničko savetovanje Beograd (Zvezdara), poslovno ime Green Ideas Solutions & Consulting, Rudi Čajaveca 1B, 11050 Beograd, MB 67226259, PIB 113971031'

export const legalPages = {
  '/politika-privatnosti': {
    title: 'Politika privatnosti | Green Ideas',
    description: 'Kako Green Ideas prikuplja, koristi i čuva lične podatke posetilaca sajta i klijenata, u skladu sa Zakonom o zaštiti podataka o ličnosti.',
    heading: 'Politika privatnosti',
    updated: UPDATED,
    sections: [
      ['Ko obrađuje vaše podatke', [
        `Rukovalac podacima je ${COMPANY} (u daljem tekstu: „Green Ideas", „mi").`,
        'Za sva pitanja o vašim podacima pišite nam na office@greenideas.solutions ili pozovite +381 65 9133122.',
      ]],
      ['Koje podatke prikupljamo', [
        'Kada popunite kontakt formu na sajtu: ime i prezime, broj telefona, adresu objekta, grad, prosečnu mesečnu potrošnju struje i sadržaj poruke.',
        'Kada nas kontaktirate telefonom, mejlom, preko Instagrama ili drugih mreža: podatke koje nam sami pošaljete.',
        'Tehničke podatke koje svaki sajt automatski beleži (IP adresa, vrsta pregledača, vreme posete) u sistemskim logovima servera.',
        'Kalkulator uštede radi isključivo u vašem pregledaču. Brojeve koje unesete ne čuvamo i ne šaljemo nigde.',
      ]],
      ['Zašto koristimo podatke', [
        'Da odgovorimo na vaš upit, dogovorimo obilazak objekta i pripremimo ponudu ili elaborat (radnje pre zaključenja ugovora, na vaš zahtev).',
        'Da izvršimo ugovor ako postanete naš klijent: projektovanje, nabavka opreme, ugradnja i papirologija za status kupac-proizvođač.',
        'Da ispunimo zakonske obaveze, na primer čuvanje računovodstvene dokumentacije.',
        'Da obezbedimo ispravan i bezbedan rad sajta (legitimni interes).',
        'Ne prodajemo vaše podatke i ne šaljemo vam reklamne poruke bez vaše saglasnosti.',
      ]],
      ['Kome podaci mogu biti dostupni', [
        'Upiti sa kontakt forme stižu nam na poslovnu mejl adresu.',
        'Sajt se hostuje kod kompanije Vercel Inc. (SAD), a fontovi se učitavaju sa servisa Google Fonts (Google LLC), pa ovi pružaoci usluga mogu tehnički videti vašu IP adresu. Oni podatke obrađuju po svojim politikama privatnosti i uz odgovarajuće mere zaštite za prenos podataka.',
        'Kada je to potrebno za vaš projekat, podatke delimo sa nadležnim institucijama i operatorom distributivnog sistema (npr. Elektrodistribucija Srbije) i sa našim saradnicima na projektu, samo u meri potrebnoj za taj posao.',
      ]],
      ['Koliko dugo čuvamo podatke', [
        'Podatke iz upita čuvamo dok traje komunikacija o vašem upitu, a najduže 24 meseca od poslednjeg kontakta, ako ne postanete naš klijent.',
        'Podatke klijenata i dokumentaciju o izvedenim radovima čuvamo onoliko dugo koliko to zahtevaju propisi i garantni rokovi.',
      ]],
      ['Kolačići', [
        'Sajt ne koristi kolačiće za praćenje, analitiku ni reklame.',
      ]],
      ['Vaša prava', [
        'U skladu sa Zakonom o zaštiti podataka o ličnosti („Službeni glasnik RS", br. 87/2018) imate pravo da zatražite pristup svojim podacima, njihovu ispravku ili brisanje, ograničenje obrade i prenosivost podataka, kao i da uložite prigovor na obradu.',
        'Zahtev pošaljite na office@greenideas.solutions i odgovorićemo u zakonskom roku od 30 dana.',
        'Ako smatrate da su vaša prava povređena, možete podneti pritužbu Povereniku za informacije od javnog značaja i zaštitu podataka o ličnosti (www.poverenik.rs).',
      ]],
      ['Izmene politike', [
        'Ovu politiku možemo povremeno menjati. Važeća verzija je uvek objavljena na ovoj stranici, sa datumom poslednje izmene.',
      ]],
    ],
  },
  '/uslovi-koriscenja': {
    title: 'Uslovi korišćenja | Green Ideas',
    description: 'Uslovi korišćenja sajta greenideas.solutions: informacije, kalkulator uštede, ponude, autorska prava i odgovornost.',
    heading: 'Uslovi korišćenja',
    updated: UPDATED,
    sections: [
      ['O sajtu', [
        `Sajt www.greenideas.solutions vodi ${COMPANY}. Korišćenjem sajta prihvatate ove uslove.`,
      ]],
      ['Informacije na sajtu', [
        'Sadržaj sajta služi za opšte informisanje o solarnim sistemima i našim uslugama. Trudimo se da informacije budu tačne i ažurne, ali one ne predstavljaju ponudu u smislu Zakona o obligacionim odnosima.',
        'Cene, rokovi i tehnička rešenja dogovaraju se pojedinačno, nakon obilaska objekta, i obavezujući su samo kada su navedeni u pisanoj ponudi ili ugovoru.',
      ]],
      ['Kalkulator uštede', [
        'Kalkulator daje okvirnu procenu na osnovu podataka koje unesete i prosečnih vrednosti proizvodnje i cena struje. Stvarna proizvodnja i ušteda zavise od lokacije, orijentacije i nagiba krova, senke, opreme, vremenskih uslova, tarifa i propisa, pa se mogu razlikovati od procene.',
        'Tačan proračun dobijate u elaboratu nakon obilaska objekta.',
      ]],
      ['Kontakt forma', [
        'Slanjem upita potvrđujete da su podaci koje ste uneli tačni i da imate pravo da ih podelite. Podatke obrađujemo u skladu sa Politikom privatnosti.',
        'Zabranjeno je slanje neželjenih, uvredljivih ili zlonamernih poruka i bilo kakvo ometanje rada sajta.',
      ]],
      ['Autorska prava', [
        'Tekstovi, logo, fotografije, video i dizajn sajta pripadaju Green Ideas ili su korišćeni uz dozvolu nosilaca prava. Nije dozvoljeno njihovo kopiranje ili korišćenje u komercijalne svrhe bez naše pisane saglasnosti.',
        'Logotipi klijenata i partnera prikazani su samo kao referenca i pripadaju njihovim vlasnicima.',
      ]],
      ['Linkovi ka drugim sajtovima', [
        'Sajt sadrži linkove ka drugim servisima (npr. Google, Instagram). Ne odgovaramo za sadržaj i pravila privatnosti tih sajtova.',
      ]],
      ['Ograničenje odgovornosti', [
        'Ne odgovaramo za štetu nastalu oslanjanjem isključivo na informacije sa sajta, bez pisane ponude, niti za privremenu nedostupnost sajta. Naša odgovornost za izvedene radove uređena je ugovorom sa klijentom i važećim propisima.',
      ]],
      ['Merodavno pravo', [
        'Na ove uslove primenjuje se pravo Republike Srbije. Za sporove je nadležan stvarno nadležni sud u Beogradu.',
      ]],
      ['Izmene i kontakt', [
        'Uslove možemo povremeno menjati, a važeća verzija je uvek na ovoj stranici. Pitanja šaljite na office@greenideas.solutions.',
      ]],
    ],
  },
}
