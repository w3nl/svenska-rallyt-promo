// Every text of the page, in the game's three languages. A new text goes in all three (npm test checks it).
const en = {
  lang: "en", name: "English", path: "", title: "Svenska Rallyt: a free rally game through Sweden",
  description: "Two neighbours, two car towns, one rally through Sweden. A free 3D rally game for your browser, Android and Linux, with no ads and no account.",
  menu: { story: "The neighbours", tracks: "Tracks", race: "Racing", film: "Film", download: "Download" }, langs: "Language", skip: "Skip to the page",
  play: "Play now", playIn: "Play in your browser", download: "Download", watch: "Watch the film", pause: "Pause the background film", resume: "Play the background film",
  tagline: "Two neighbours, two car towns, one rally through Sweden.", free: "Free. No ads, no account, nothing to buy.",
  story: {
    h: "It started over a fence in Småland", alt: "Two neighbours argue over the fence between a red and a yellow house, each with his own car on the drive and a cat in the middle",
    rune: "swears by the cars of Göteborg. Big, square and built to last, as he will gladly tell you.",
    ove: "swears by the cars of Trollhättan. Turbos, odd shapes and an answer to everything Rune says.",
    p: "When one buys a new car, the other gets an even newer one. After years of arguing they settle it on the road, all the way to the far north. Pick a town and drive as its neighbour. Who wins is up to you."
  },
  duel: { h: "A newer car on every stage", p: "Drag through the years, from {from} to {to}.", stage: "Stage", animal: (a) => `Swedish for ${a}`, top: "km/h", to100: "s to 100", both: "{a} and {b} side by side in {place}", years: "Stage of the neighbours' rally",
    own: "The cars are our own designs in the spirit of Swedish classics, and each is named after an animal. In a normal race you can drive every one of them from the start.",
    trip: ["A journey before every stage", "A map shows how far you have come and where the rally goes next. The narrator tells you the way, introduces both cars and has something to say about the neighbours."], tripAlt: "The journey card before the stage in Gränna: a map of Sweden with the route, and both neighbours' cars by a hot-air balloon" },
  tracks: { h: "All of Sweden is the track", p: "Pick a place on the map. Each has its own road, season and weather, and new ones keep coming.", prev: "Previous track", next: "Next track", map: "Map of Sweden with the tracks",
    sommar: "Summer", host: "Autumn", vinter: "Winter", dag: "day", schemer: "dusk", nacht: "night", list: "All tracks" },
  facts: {
    h: "Good to know at the coffee stop", road: ["{km} km", "of road when you drive every track once. Visiting the real places in that order takes some {crow} km, as the crow flies."],
    pace: ["{slow} or {fast}", "is what those {km} km take at top speed: the first in the old {slowCar}, the second in the {fastCar}."], hour: "{h} h {m} min", min: "{m} min",
    snow: ["{snow} km", "of it is snow and ice, partly over frozen lakes and a frozen sea."], steep: ["{up} metres", "lie between the lowest and highest point of {steep}. On {flat} it is only {low}."],
    ove: ["{ove} km shorter", "is the rally for Ove: the stage in his home town is not as long. Rune has remarked on it."],
    cups: "Championships by distance", duel: "Neighbours' Rally", winter: "Winter Rally", coast: "Coast Rally", mountain: "Mountain Rally", caravan: "Caravan Race", laps: "laps of" },
  race: {
    h: "Brake before the bend, gas through it", p: "The car slides, and gravel, snow and ice each grip in their own way. A tap on the handbrake brings the tail round.",
    rivals: ["Opponents with a temper", "Up to seven of them, from easy to hard: a daredevil, a tidy one, one who shuts the door. You hear their engines beside you, and every bump leaves a dent."],
    caravan: ["The Caravan Race", "Everyone pulls a painted caravan, and you are lent one. Bump, sway and stay upright: whoever loses theirs finishes behind everyone who still has one. A strong, heavy tow car beats a fast one here."], caravanAlt: "The Caravan Race in Småland: an old grey estate with milk churns on the roof, its caravan tipping over, and more cars with coloured caravans behind it",
    photo: ["Watch it again, and take the picture", "Your race as a film, with cameras beside the road, behind the car and up in the air. Stop it at the best moment, fly round your car, zoom in and save the photo. You can do that halfway through a race too."], photoAlt: "Photo mode in Småland: the race stands still, with a zoom slider and a button to take the photo",
    garage: ["Points buy parts, money never does", "Every race you finish earns points for tyres, tuning, paint and a roof rack. Or a Christmas tree with lights. Your own text on the number plate costs nothing. Or save up for a caravan, or for a camper top on the back of a hatchback: a whole bedroom, and nothing that sways."],
    own: ["Make your own track or car", "Copy the instructions from the game into your AI chat and say what you want: a night stage through the snow, or your grandfather's first car. The game checks the file and you drive it. Send it to a friend and they can drive it too, each on your own.", "Start from one of the game's own"],
    rivalsAlt: "A race in Småland: opponents ahead on a forest road", garageAlt: "The garage, with a camper top in place of a hatchback's tailgate", ownAlt: "Own tracks and cars in the game, with a home-made green car on a home-made track",
    more: [
      ["Race your friends", "Share a link and race live, phone against computer. The game connects you directly, without a game server."],
      ["Listen to your co-driver", "“Left 3, into hairpin right, jump!” In the mist of Fårö that voice is all you have. Pick the one you like; it also works offline."],
      ["Beat your own ghost", "Your best race drives along as a see-through car. Send it to a friend as a link and dare them to beat it."],
      ["Drive a championship", "The Neighbours' Rally, or a winter, coast or mountain rally, or the Caravan Race. The damage comes along to the next stage."],
      ["Win gold", "Bronze, silver and gold on every track, with times that fit the car you drive. So an old car can win gold too."],
      ["Look around", "Moose cross the road, crowds cheer behind straw bales, mechanics work in their service tents, and an icebreaker sails past while you race over the sea."],
      ["Play your way", "Keyboard, controller, touch buttons, or steer by tilting your phone."],
      ["Hear a fiddle", "Swedish folk music, made by the game itself and never the same twice. A polska in the menu and, if you like, folk rock in the race."],
      ["Meet who lives there", "Bears, lynxes, arctic foxes and seals: each animal is only where it really lives in Sweden. Most run when they hear you coming."],
      ["Finished first? Watch the rest", "Follow the friends who still drive, from behind their car or with a camera that flies free."]
    ]
  },
  film: { h: "See it move", main: "Göteborg vs Trollhättan", mainP: "The story of the two neighbours, in a little over a minute.",
    play: "Play the film", note: "Films from YouTube load only when you press play." },
  get: {
    h: "Get the game", store: "Get it on Google Play", apk: "Without Google Play", p: "The same game everywhere, in English, Dutch and Swedish.",
    web: ["In your browser", "On a computer, tablet or phone. Nothing to install.", "Windows, Mac, iPhone and Chromebook: open the game, then choose Install in the settings to keep it as an app. It then plays offline too."],
    android: ["Android", "Phones, tablets and Chromebooks with Android 7 or newer.", "Download the APK", ["Open the downloaded file on your phone.", "Android asks whether your browser may install apps. Allow it, this once.", "Tap Install."]],
    snap: "Get it from the Snap Store", snapCli: "Or in a terminal:", nosnap: "Without the Snap Store",
    linux: ["Linux", "For 64-bit computers, also ARM such as a Raspberry Pi. From the Snap Store it keeps itself up to date.", "Download the AppImage (runs on almost every distribution)", ["Right-click the file and open Properties.", "Allow it to run as a program.", "Double-click it."], "A message about FUSE? Start it in a terminal with --appimage-extract-and-run."],
    other: "Other packages", arm: "64-bit ARM, such as a Raspberry Pi", sums: "Checksums (SHA-256)", version: "Version"
  },
  foot: { help: "The game stays free, without ads. Would you like to help or support it?", join: "Join in", source: "Source code", bug: "Report a bug or share an idea", privacy: "Privacy", made: "Free and open source (GPL-3.0). The cars are our own designs; the game is not connected to any car maker." }
};

const nl = {
  lang: "nl", name: "Nederlands", path: "nl/", title: "Svenska Rallyt: een gratis rallyspel door Zweden",
  description: "Twee buren, twee autosteden, één rally door Zweden. Een gratis 3D-rallyspel voor je browser, Android en Linux, zonder reclame en zonder account.",
  menu: { story: "De buren", tracks: "Banen", race: "Racen", film: "Film", download: "Downloaden" }, langs: "Taal", skip: "Naar de inhoud",
  play: "Speel nu", playIn: "Speel in je browser", download: "Downloaden", watch: "Bekijk de film", pause: "Zet de achtergrondfilm stil", resume: "Speel de achtergrondfilm af",
  tagline: "Twee buren, twee autosteden, één rally door Zweden.", free: "Gratis. Geen reclame, geen account, niets te koop.",
  story: {
    h: "Het begon bij een hek in Småland", alt: "Twee buren kibbelen over het hek tussen een rood en een geel huis, elk met zijn eigen auto op de oprit en een kat ertussen",
    rune: "zweert bij auto's uit Göteborg. Groot, vierkant en gebouwd voor het leven, zoals hij je graag vertelt.",
    ove: "zweert bij auto's uit Trollhättan. Turbo's, eigenwijze vormen en een antwoord op alles wat Rune zegt.",
    p: "Koopt de een een nieuwe auto, dan haalt de ander een nóg nieuwere. Na jaren ruzie maken ze het uit op de weg, tot in het hoge noorden. Kies een stad en rijd als die buurman. Wie er wint, beslis jij."
  },
  duel: { h: "Elke etappe een nieuwere auto", p: "Sleep door de jaren, van {from} tot {to}.", stage: "Etappe", animal: (a) => `Zweeds voor ${a}`, top: "km/u", to100: "s naar 100", both: "{a} en {b} naast elkaar in {place}", years: "Etappe van de burenrally",
    own: "De auto's zijn eigen ontwerpen in de geest van Zweedse klassiekers, elk genoemd naar een dier. In een gewone race kun je ze vanaf het begin allemaal rijden.",
    trip: ["Vóór elke etappe een stukje reis", "Op de kaart zie je hoe ver je bent en waar de rally nu heen gaat. De verteller wijst de weg, stelt beide auto's voor en heeft over de buren ook altijd iets te zeggen."], tripAlt: "De reiskaart vóór de etappe in Gränna: een kaart van Zweden met de route, en de auto's van beide buren bij een luchtballon" },
  tracks: { h: "Heel Zweden is de baan", p: "Kies een plek op de kaart. Elke baan heeft een eigen weg, seizoen en weer, en er komen er steeds bij.", prev: "Vorige baan", next: "Volgende baan", map: "Kaart van Zweden met de banen",
    sommar: "Zomer", host: "Herfst", vinter: "Winter", dag: "dag", schemer: "schemering", nacht: "nacht", list: "Alle banen" },
  facts: {
    h: "Leuk voor bij de koffie", road: ["{km} km", "weg, als je elke baan één keer rijdt. De tocht langs de echte plekken is hemelsbreed zo'n {crow} km."],
    pace: ["{slow} of {fast}", "duren die {km} km op topsnelheid: het eerste in de oude {slowCar}, het tweede in de {fastCar}."], hour: "{h} u {m} min", min: "{m} min",
    snow: ["{snow} km", "daarvan is sneeuw en ijs, voor een deel over bevroren meren en een bevroren zee."], steep: ["{up} meter", "zit er tussen het laagste en het hoogste punt van {steep}. Op {flat} is dat maar {low}."],
    ove: ["{ove} km korter", "is de rally voor Ove: de etappe in zijn eigen stad is minder lang. Rune heeft er al iets van gezegd."],
    cups: "Kampioenschappen op afstand", duel: "Burenrally", winter: "Winterrally", coast: "Kustrally", mountain: "Bergrally", caravan: "Caravanrace", laps: "ronden van" },
  race: {
    h: "Rem vóór de bocht, gas erdoorheen", p: "De auto glijdt, en grind, sneeuw en ijs hebben elk hun eigen grip. Met een tik op de handrem komt de achterkant om.",
    rivals: ["Tegenstanders met karakter", "Tot zeven stuks, van makkelijk tot moeilijk: een waaghals, een nette, een die de deur dichtgooit. Je hoort hun motor naast je, en elke botsing laat een deuk achter."],
    caravan: ["De caravanrace", "Iedereen trekt een beschilderde caravan, en die van jou is geleend. Botsen, slingeren, overeind blijven: wie hem verliest, eindigt achter iedereen die hem nog heeft. Een sterke, zware trekauto wint het hier van een snelle."], caravanAlt: "De caravanrace in Småland: een oude grijze stationcar met melkbussen op het dak, zijn caravan die omslaat, en daarachter meer auto's met gekleurde caravans",
    photo: ["Kijk je race terug en maak de foto", "Je race als film, met camera's langs de weg, achter de auto en hoog in de lucht. Zet hem stil op het mooiste moment, vlieg om je auto heen, zoom in en bewaar de foto. Midden in een race kan dat ook."], photoAlt: "De fotostand in Småland: de race staat stil, met een schuif om te zoomen en een knop om de foto te maken",
    garage: ["Onderdelen koop je met punten, nooit met geld", "Elke race die je uitrijdt levert punten op voor banden, tuning, lak en een dakrek. Of een kerstboom met lampjes. Je eigen tekst op het kenteken kost niets. Of spaar voor een caravan, of voor een camperdak achter op je hatchback: een hele slaapkamer, en niets dat slingert."],
    own: ["Maak je eigen baan of auto", "Kopieer de uitleg uit het spel naar je AI-chat en vertel wat je wilt: een nachtetappe door de sneeuw, of de eerste auto van je opa. Het spel controleert het bestand en jij rijdt ermee. Stuur het naar een vriend en die kan er ook mee rijden, ieder voor zich.", "Begin met een baan of auto uit het spel"],
    rivalsAlt: "Een race in Småland: tegenstanders voor je op een bosweg", garageAlt: "De garage, met een camperdak in plaats van de achterklep van een hatchback", ownAlt: "Eigen banen en auto's in het spel, met een zelfgemaakte groene auto op een zelfgemaakte baan",
    more: [
      ["Race tegen je vrienden", "Deel een link en race live, telefoon tegen computer. Het spel verbindt jullie rechtstreeks, zonder spelserver."],
      ["Luister naar je bijrijder", "‘Links 3, dan haarspeld rechts, sprong!’ In de mist van Fårö is die stem alles wat je hebt. Kies wie er praat, ook zonder internet."],
      ["Versla je eigen spookauto", "Je beste race rijdt mee als doorzichtige auto. Stuur hem als link naar een vriend en daag die uit."],
      ["Rijd een kampioenschap", "De burenrally, een winter-, kust- of bergrally, of de caravanrace. De schade gaat mee naar de volgende etappe."],
      ["Win goud", "Brons, zilver en goud op elke baan, met tijden die passen bij je auto. Zo kan een oude auto ook goud halen."],
      ["Kijk om je heen", "Elanden steken over, publiek juicht achter strobalen, monteurs sleutelen in hun servicetent, en een ijsbreker vaart langs terwijl jij over de zee racet."],
      ["Speel zoals jij wilt", "Toetsenbord, controller, aanraakknoppen, of stuur door je telefoon te kantelen."],
      ["Hoor een viool", "Zweedse volksmuziek die het spel zelf maakt, nooit twee keer hetzelfde. Een polska in het menu en, als je wilt, folkrock tijdens de race."],
      ["Ontmoet wie er woont", "Beren, lynxen, poolvossen en zeehonden: elk dier zie je alleen waar het in Zweden echt leeft. De meeste rennen weg als ze je horen."],
      ["Als eerste klaar? Kijk mee", "Volg de vrienden die nog rijden, van achter hun auto of met een camera die vrij rondvliegt."]
    ]
  },
  film: { h: "Zie het bewegen", main: "Göteborg vs Trollhättan", mainP: "Het verhaal van de twee buren, in iets meer dan een minuut.",
    play: "Speel de film af", note: "Films van YouTube laden pas als je op afspelen drukt." },
  get: {
    h: "Haal het spel", store: "Open in Google Play", apk: "Zonder Google Play", p: "Overal hetzelfde spel, in het Nederlands, Engels en Zweeds.",
    web: ["In je browser", "Op een computer, tablet of telefoon. Niets te installeren.", "Windows, Mac, iPhone en Chromebook: open het spel en kies Installeren in de instellingen om het als app te bewaren. Dan speelt het ook offline."],
    android: ["Android", "Telefoons, tablets en Chromebooks met Android 7 of nieuwer.", "Download de APK", ["Open het gedownloade bestand op je telefoon.", "Android vraagt of je browser apps mag installeren. Sta dat voor deze keer toe.", "Tik op Installeren."]],
    snap: "Open in de Snap Store", snapCli: "Of in een terminal:", nosnap: "Zonder Snap Store",
    linux: ["Linux", "Voor 64-bits computers, ook ARM zoals een Raspberry Pi. Uit de Snap Store houdt het zichzelf bij.", "Download de AppImage (werkt op bijna elke distributie)", ["Klik met rechts op het bestand en open Eigenschappen.", "Sta toe dat het als programma wordt uitgevoerd.", "Dubbelklik erop."], "Een melding over FUSE? Start het in een terminal met --appimage-extract-and-run."],
    other: "Andere pakketten", arm: "64-bits ARM, zoals een Raspberry Pi", sums: "Controlegetallen (SHA-256)", version: "Versie"
  },
  foot: { help: "Het spel blijft gratis, zonder reclame. Wil je meehelpen of het steunen?", join: "Doe mee", source: "Broncode", bug: "Meld een fout of deel een idee", privacy: "Privacy", made: "Gratis en open source (GPL-3.0). De auto's zijn eigen ontwerpen; het spel is niet verbonden aan een autofabrikant." }
};

const sv = {
  lang: "sv", name: "Svenska", path: "sv/", title: "Svenska Rallyt: ett gratis rallyspel genom Sverige",
  description: "Två grannar, två bilstäder, ett rally genom Sverige. Ett gratis rallyspel i 3D för webbläsaren, Android och Linux, utan reklam och utan konto.",
  menu: { story: "Grannarna", tracks: "Banor", race: "Körning", film: "Film", download: "Ladda ner" }, langs: "Språk", skip: "Till innehållet",
  play: "Spela nu", playIn: "Spela i webbläsaren", download: "Ladda ner", watch: "Se filmen", pause: "Pausa bakgrundsfilmen", resume: "Spela bakgrundsfilmen",
  tagline: "Två grannar, två bilstäder, ett rally genom Sverige.", free: "Gratis. Ingen reklam, inget konto, inget att köpa.",
  story: {
    h: "Det började vid ett staket i Småland", alt: "Två grannar grälar över staketet mellan ett rött och ett gult hus, var och en med sin egen bil på uppfarten och en katt emellan",
    rune: "svär vid bilar från Göteborg. Stora, fyrkantiga och byggda för att hålla, som han gärna berättar.",
    ove: "svär vid bilar från Trollhättan. Turbo, egensinniga former och ett svar på allt Rune säger.",
    p: "Köper den ene en ny bil hämtar den andre en ännu nyare. Efter år av gräl ska det avgöras på vägen, hela vägen upp i norr. Välj en stad och kör som den grannen. Vem som vinner avgör du."
  },
  duel: { h: "En nyare bil på varje sträcka", p: "Dra genom åren, från {from} till {to}.", stage: "Sträcka", animal: () => "", top: "km/h", to100: "s till 100", both: "{a} och {b} sida vid sida i {place}", years: "Sträcka i Grannrallyt",
    own: "Bilarna är egna konstruktioner i andan av svenska klassiker, var och en uppkallad efter ett djur. I ett vanligt lopp kan du köra alla från början.",
    trip: ["En resa före varje sträcka", "Kartan visar hur långt du har kommit och vart rallyt går härnäst. Berättaren visar vägen, presenterar båda bilarna och har alltid något att säga om grannarna."], tripAlt: "Resekortet före sträckan i Gränna: en Sverigekarta med vägen, och båda grannarnas bilar vid en luftballong" },
  tracks: { h: "Hela Sverige är banan", p: "Välj en plats på kartan. Varje bana har sin egen väg, årstid och sitt väder, och det kommer hela tiden nya.", prev: "Föregående bana", next: "Nästa bana", map: "Sverigekarta med banorna",
    sommar: "Sommar", host: "Höst", vinter: "Vinter", dag: "dag", schemer: "skymning", nacht: "natt", list: "Alla banor" },
  facts: {
    h: "Kul att veta till fikat", road: ["{km} km", "väg om du kör varje bana en gång. Resan mellan de riktiga platserna är omkring {crow} km fågelvägen."],
    pace: ["{slow} eller {fast}", "tar de {km} kilometerna i toppfart: det första i gamla {slowCar}, det andra i {fastCar}."], hour: "{h} tim {m} min", min: "{m} min",
    snow: ["{snow} km", "av dem är snö och is, delvis över frusna sjöar och ett fruset hav."], steep: ["{up} meter", "skiljer den lägsta och högsta punkten i {steep}. På {flat} är det bara {low}."],
    ove: ["{ove} km kortare", "är rallyt för Ove: sträckan i hans egen stad är inte lika lång. Rune har redan påpekat det."],
    cups: "Mästerskapen efter längd", duel: "Grannrallyt", winter: "Vinterrallyt", coast: "Kustrallyt", mountain: "Fjällrallyt", caravan: "Husvagnsracet", laps: "varv på" },
  race: {
    h: "Bromsa före kurvan, gasa genom den", p: "Bilen glider, och grus, snö och is har alla sitt eget grepp. Ett lätt tryck på handbromsen får runt bakvagnen.",
    rivals: ["Motståndare med humör", "Upp till sju, från lätt till svår: en våghals, en prydlig, en som stänger dörren. Du hör deras motorer bredvid dig, och varje krock lämnar en buckla."],
    caravan: ["Husvagnsracet", "Alla drar en målad husvagn, och din är lånad. Knuffas, vingla, håll dig upprätt: den som tappar sin hamnar efter alla som har sin kvar. En stark och tung dragbil slår en snabb här."], caravanAlt: "Husvagnsracet i Småland: en gammal grå kombi med mjölkkannor på taket, husvagnen som välter, och fler bilar med färgglada husvagnar bakom",
    photo: ["Se om loppet och ta bilden", "Ditt lopp som film, med kameror längs vägen, bakom bilen och uppe i luften. Stanna i det bästa ögonblicket, flyg runt bilen, zooma in och spara fotot. Det går mitt i ett lopp också."], photoAlt: "Fotoläget i Småland: loppet står stilla, med ett reglage för zoom och en knapp som tar fotot",
    garage: ["Delar köper du för poäng, aldrig för pengar", "Varje lopp du kör klart ger poäng till däck, trimning, lack och takräcke. Eller en julgran med ljus. Din egen text på nummerplåten kostar ingenting. Eller spara till en husvagn, eller till en campingtopp bak på din halvkombi: ett helt sovrum, och inget som vinglar."],
    own: ["Gör din egen bana eller bil", "Kopiera instruktionerna från spelet till din AI-chatt och berätta vad du vill ha: en nattsträcka genom snön, eller morfars första bil. Spelet kontrollerar filen och sedan kör du. Skicka den till en vän som också kan köra den, var och en för sig.", "Börja med en bana eller bil ur spelet"],
    rivalsAlt: "Ett lopp i Småland: motståndare framför dig på en skogsväg", garageAlt: "Garaget, med en campingtopp i stället för bakluckan på en halvkombi", ownAlt: "Egna banor och bilar i spelet, med en hemgjord grön bil på en hemgjord bana",
    more: [
      ["Kör mot dina vänner", "Dela en länk och kör live, mobil mot dator. Spelet kopplar ihop er direkt, utan spelserver."],
      ["Lyssna på kartläsaren", "”Vänster 3, in i hårnål höger, hopp!” I dimman på Fårö är den rösten allt du har. Den hörs även utan internet."],
      ["Slå din egen spökbil", "Ditt bästa lopp kör med som en genomskinlig bil. Skicka det som en länk och utmana en vän."],
      ["Kör ett mästerskap", "Grannrallyt, ett vinter-, kust- eller fjällrally, eller Husvagnsracet. Skadorna följer med till nästa sträcka."],
      ["Ta guld", "Brons, silver och guld på varje bana, med tider som passar bilen du kör. Så kan även en gammal bil ta guld."],
      ["Se dig omkring", "Älgar går över vägen, publiken jublar bakom halmbalar, mekaniker skruvar i sina servicetält, och en isbrytare passerar medan du kör över havet."],
      ["Spela som du vill", "Tangentbord, handkontroll, pekknappar, eller styr genom att luta telefonen."],
      ["Hör en fiol", "Svensk folkmusik som spelet gör själv, aldrig likadan två gånger. En polska i menyn och, om du vill, folkrock under loppet."],
      ["Möt dem som bor där", "Björnar, lodjur, fjällrävar och sälar: varje djur finns bara där det verkligen lever i Sverige. De flesta springer när de hör dig komma."],
      ["Först i mål? Titta på resten", "Följ vännerna som fortfarande kör, bakom deras bil eller med en kamera som flyger fritt."]
    ]
  },
  film: { h: "Se det i rörelse", main: "Göteborg mot Trollhättan", mainP: "Historien om de två grannarna, på drygt en minut.",
    play: "Spela filmen", note: "Filmer från YouTube laddas först när du trycker på spela." },
  get: {
    h: "Hämta spelet", store: "Hämta på Google Play", apk: "Utan Google Play", p: "Samma spel överallt, på svenska, engelska och nederländska.",
    web: ["I webbläsaren", "På dator, surfplatta eller mobil. Inget att installera.", "Windows, Mac, iPhone och Chromebook: öppna spelet och välj Installera i inställningarna för att ha det som app. Då går det även att spela offline."],
    android: ["Android", "Mobiler, surfplattor och Chromebooks med Android 7 eller nyare.", "Ladda ner APK-filen", ["Öppna den nedladdade filen på telefonen.", "Android frågar om webbläsaren får installera appar. Tillåt det för den här gången.", "Tryck på Installera."]],
    snap: "Hämta i Snap Store", snapCli: "Eller i en terminal:", nosnap: "Utan Snap Store",
    linux: ["Linux", "För 64-bitarsdatorer, även ARM som en Raspberry Pi. Från Snap Store håller det sig uppdaterat.", "Ladda ner AppImage (fungerar på nästan alla distributioner)", ["Högerklicka på filen och öppna Egenskaper.", "Tillåt att den körs som ett program.", "Dubbelklicka på den."], "Ett meddelande om FUSE? Starta den i en terminal med --appimage-extract-and-run."],
    other: "Andra paket", arm: "64-bitars ARM, som en Raspberry Pi", sums: "Kontrollsummor (SHA-256)", version: "Version"
  },
  foot: { help: "Spelet förblir gratis, utan reklam. Vill du hjälpa till eller stödja det?", join: "Var med", source: "Källkod", bug: "Rapportera ett fel eller dela en idé", privacy: "Integritet", made: "Gratis och öppen källkod (GPL-3.0). Bilarna är egna konstruktioner; spelet har ingen koppling till någon biltillverkare." }
};
module.exports = { en, nl, sv };
