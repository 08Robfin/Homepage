// Public service details. Plans use [RAM in GB, monthly NOK, estimated players].
// Each translated line below uses English, Norwegian, Swedish in that order.
const details = {
  "email": "kontakt@robfin.no",
  "discord": "https://discord.gg/7XVMssR9Be",
  "finn": "https://www.finn.no/profile/ads?userId=899115574",
  "plans": [
    [
      1,
      24.99,
      "2–3"
    ],
    [
      2,
      49.99,
      "5–7"
    ],
    [
      4,
      99.99,
      "10–15"
    ],
    [
      5,
      124.99,
      "15–20"
    ],
    [
      6,
      149.99,
      "20–25"
    ],
    [
      10,
      249.99,
      "40–50"
    ],
    [
      12,
      299.99,
      "50–60"
    ]
  ],
  "specs": [
    "Intel Core i5-12400F",
    "Gigabyte B660 DS3H AX DDR4",
    "32 GB DDR4",
    "RTX 3060 Ti (Gigabyte)",
    "4 TB Lexar NVMe",
    "MSI MAG A750GL 750W Gold",
    "Windows 11 Home",
    "Fractal North"
  ],
  "upgrades": [
    {
      "name": "Radeon RX 9070 XT",
      "cost": 9498,
      "links": {
        "ASUS Prime": "https://www.komplett.no/product/1318738/datautstyr/pc-komponenter/skjermkort/asus-prime-amd-radeon-rx-9070-xt-oc"
      }
    },
    {
      "name": "Ryzen 7 9700X · AM5",
      "cost": 11860,
      "links": {
        "Ryzen 7": "https://www.proshop.no/ProsessorCPU/AMD-Ryzen-7-9700X-ProsessorCPU-8-kjerner-38-GHz-AMD-AM5-AMD-Boks-uten-kjoeler/3273289",
        "B650 Steel Legend": "https://www.proshop.no/Hovedkort/ASRock-B650-STEEL-LEGEND-WIFI-Hovedkort-AMD-B650-AMD-AM5-socket-DDR5-RAM-ATX/3262140",
        "32 GB DDR5": "https://www.komplett.no/product/1219329/datautstyr/pc-komponenter/minnebrikker/kingston-fury-beast-ddr5-5600mhz-32gb?queryid=2b6bf493f56fcaa4d8a7b8c81e0849d6&sort=PriceAsc",
        "Pure Rock Pro 3": "https://www.proshop.no/Prosessor-kjoeler/be-quiet-PURE-ROCK-PRO-3-Black-CPU-Luftkjoeler-Max-35-dBA/3348114"
      }
    }
  ]
};

const words = {
 home:['Home','Hjem','Hem'],
 hosting:['Hosting','Hosting','Hosting'],
 '3dprint':['3D printing','3D-printing','3D-utskrift'],
 setup:['My setup','Utstyret mitt','Min utrustning'],
 hostingTitle:['Game hosting.','Spillservere.','Spelservrar.'],
 hostingIntro:['I host Minecraft servers on my own hardware in Norway. You get the controls, and I look after the hardware.','Jeg drifter Minecraft-servere på eget utstyr i Norge. Du styrer spillet, jeg tar meg av maskinvaren.','Jag driver Minecraft-servrar på egen utrustning i Norge. Du styr spelet och jag sköter hårdvaran.'],
 '3dprintTitle':['3D printing.','3D-printing.','3D-utskrift.'],
 '3dprintIntro':['Have a model ready or just an idea? I print custom parts and ship them within Norway through FINN.','Har du en ferdig modell eller en idé? Jeg printer deler på bestilling og sender i Norge via FINN.','Har du en modell eller en idé? Jag skriver ut delar på beställning och skickar inom Norge via FINN.'],
 setupTitle:['My setup.','Utstyret mitt.','Min utrustning.'],
 setupIntro:['The PC I use for coding, games and 3D models. Take a look inside and see what I plan to upgrade.','PC-en jeg bruker til koding, spill og 3D-modeller. Ta en titt på delene og hva jeg vil oppgradere.','Datorn jag använder för kod, spel och 3D-modeller. Se delarna och vad jag vill uppgradera.'],
 price:['Choose your server.','Velg server.','Välj server.'],
 month:['kr / month','kr / måned','kr / månad'],
 players:['players, estimated','spillere, anslag','spelare, uppskattning'],
 request:['Ask about this plan','Spør om denne planen','Fråga om denna plan'],
 contact:['Get in touch.','Ta kontakt.','Hör av dig.'],
 support:['Need a different size or another game? Send me a message.','Trenger du en annen størrelse eller et annet spill? Send meg en melding.','Behöver du en annan storlek eller ett annat spel? Skicka ett meddelande.'],
 panel:['Manage files, logs and restarts with your own PufferPanel login.','Styr filer, logger og omstart med egen innlogging i PufferPanel.','Hantera filer, loggar och omstarter med egen inloggning i PufferPanel.'],
 billing:['Monthly billing','Månedlig betaling','Månadsbetalning'],
 payment:['Change or cancel by contacting me directly. Pay by PayPal, or use Vipps or bank transfer in Norway.','Kontakt meg for å endre eller avslutte. Betal med PayPal, eller med Vipps eller bankoverføring i Norge.','Kontakta mig för att ändra eller avsluta. Betala med PayPal, eller med Vipps eller banköverföring i Norge.'],
 estimate:['Confirm availability and pricing with me before ordering.','Avklar pris og kapasitet med meg før bestilling.','Kontrollera pris och kapacitet med mig innan beställning.'],
 quote:['Request a quote','Be om pris','Be om pris'],
 how:['How it works.','Slik fungerer det.','Så fungerar det.'],
 model:['Share a model','Del en modell','Dela en modell'],
 modelText:['Send an STL, OBJ or 3MF file, a link or a sketch of your idea.','Send en STL-, OBJ- eller 3MF-fil, en lenke eller en skisse.','Skicka en STL-, OBJ- eller 3MF-fil, en länk eller en skiss.'],
 offer:['Get a quote','Få et tilbud','Få en offert'],
 offerText:['I estimate material, print time and complexity before you decide.','Jeg vurderer materialbruk, tid og kompleksitet før du bestemmer deg.','Jag uppskattar material, tid och komplexitet innan du bestämmer dig.'],
 pay:['Order on FINN','Bestill på FINN','Beställ på FINN'],
 payText:['Once we agree on the details, we use Fiks ferdig for payment and shipping.','Når vi er enige, bruker vi Fiks ferdig til betaling og frakt.','När vi är överens använder vi Fiks ferdig för betalning och frakt.'],
 receive:['Receive your print','Motta delen','Ta emot din del'],
 receiveText:['I print your part, pack it and let you know when it ships. Norway only.','Jeg printer, pakker og sier fra når delen sendes. Kun i Norge.','Jag skriver ut, packar och meddelar när delen skickas. Endast i Norge.'],
 examples:['What can I print?','Hva kan jeg printe?','Vad kan jag skriva ut?'],
 exampleText:['Find a model you like, send your own, or share a sketch. I’ll check whether it can be printed and what it would cost.','Finn en modell du liker, send inn din egen, eller del en skisse. Jeg sjekker om den kan printes og hva det vil koste.','Hitta en modell du gillar, skicka en egen eller dela en skiss. Jag kollar om den kan skrivas ut och vad det skulle kosta.'],
 norwayOnly:['Available only in Norway','Kun tilgjengelig i Norge','Endast tillgängligt i Norge'],
 idea:['Tell me about the size, colour and quantity. Attach your model to the email if you have one.','Fortell om størrelse, farge og antall. Legg ved modellen i e-posten hvis du har en.','Ange storlek, färg och antal. Bifoga modellen i mejlet om du har en.'],
 finn:['My FINN profile','Min FINN-profil','Min FINN-profil'],
 specs:['Current specs.','Dagens oppsett.','Nuvarande dator.'],
 upgrades:['Upgrade plan.','Oppgraderinger.','Uppgraderingar.'],
 sum:['Planned total','Planlagt sum','Planerad kostnad'],
 budget:['My estimates in NOK, including VAT. Store prices may change.','Mine anslag i NOK inkl. mva. Butikkprisene kan endre seg.','Mina uppskattningar i NOK inkl. moms. Butikspriser kan ändras.'],
 gpu:['Replace the RTX 3060 Ti with a Radeon card.','Bytte ut RTX 3060 Ti med et Radeon-kort.','Byta ut RTX 3060 Ti mot ett Radeon-kort.'],
 cpu:['Move to AM5 with a new processor, motherboard, memory and cooler together.','Gå over til AM5 med ny prosessor, hovedkort, minne og kjøler samtidig.','Byta till AM5 med ny processor, moderkort, minne och kylare samtidigt.'],
 next:['Also on robfin.','Mer på robfin.','Mer på robfin.']
};
