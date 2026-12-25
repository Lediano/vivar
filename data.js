window.VIVAR_DATA = {
  WOODS: [
    {
      id: "walnut",
      swatch: "#4f3524",
      delta: 0,
      name: { en: "Walnut", sq: "Arrë" },
      origin: { en: "Dibër & Tropojë", sq: "Dibër & Tropojë" },
      desc: {
        en: "Dark brown heartwood with warm amber variation that deepens nicely over time.",
        sq: "Dru i errët me nuanca të ngrohta qelibari që pasurohen me kalimin e kohës."
      },
      use: { en: "Dining tables, sideboards", sq: "Tavolina ngrënieje, bufe" }
    },
    {
      id: "oak",
      swatch: "#a98458",
      delta: -120,
      name: { en: "Oak", sq: "Lis" },
      origin: { en: "Pukë & Kukës", sq: "Pukë & Kukës" },
      desc: {
        en: "Dense highland oak with tight grain and strong durability for daily use.",
        sq: "Lis mali i dendur me fibra të ngushta dhe qëndrueshmëri të lartë për përdorim të përditshëm."
      },
      use: { en: "Chairs, tables, shelving", sq: "Karrige, tavolina, rafte" }
    },
    {
      id: "ash",
      swatch: "#d0bc9e",
      delta: -180,
      name: { en: "Ash", sq: "Frashër" },
      origin: { en: "Korçë", sq: "Korçë" },
      desc: {
        en: "Pale, resilient hardwood well suited to bright interiors and open shelving.",
        sq: "Dru i çelët dhe elastik, shumë i përshtatshëm për ambiente me dritë dhe rafte."
      },
      use: { en: "Bookcases, benches", sq: "Librari, stola" }
    },
    {
      id: "olive",
      swatch: "#7e6239",
      delta: 260,
      name: { en: "Olivewood", sq: "Ulliri" },
      origin: { en: "Berat & Vlorë", sq: "Berat & Vlorë" },
      desc: {
        en: "Reclaimed orchard timber with pronounced swirling grain. Stocked in limited slabs.",
        sq: "Dru nga ullishte të vjetra me fibra të dallueshme rrethore. Në sasi të kufizuar."
      },
      use: { en: "Coffee tables, consoles", sq: "Tavolina mesi, konsola" }
    }
  ],

  PIECES: [
    {
      id: "dajti-table",
      featured: true,
      category: "dining",
      defaultWood: "walnut",
      price: 2450,
      image: "assets/piece-table.jpg",
      size: "220 × 98 × 75 cm",
      lead: { en: "6–8 weeks", sq: "6–8 javë" },
      joinery: { en: "Exposed bridal joints", sq: "Lidhje druri të dukshme" },
      title: { en: "Dajti Dining Table", sq: "Tavolinë Dajti" },
      short: {
        en: "Solid full-length walnut top on angled legs joined without metal brackets.",
        sq: "Pllakë arre me gjatësi të plotë mbi këmbë të pjerrëta pa mbajtëse metalike."
      },
      desc: {
        en: "Built from three thick boards running end to end and resting on angled legs secured with exposed wood joinery. Comfortably seats six to eight people.",
        sq: "E punuar nga tre dërrasa të trasha me gjatësi të plotë mbi këmbë të pjerrëta të lidhura me dru. Për gjashtë deri në tetë persona."
      }
    },
    {
      id: "blloku-chair",
      category: "seating",
      defaultWood: "oak",
      price: 590,
      image: "assets/piece-chair.jpg",
      size: "62 × 64 × 74 cm",
      lead: { en: "4–5 weeks", sq: "4–5 javë" },
      joinery: { en: "Pegged mortise & tenon", sq: "Fole dhe thumb me kunja" },
      title: { en: "Blloku Lounge Chair", sq: "Koltuk Blloku" },
      short: {
        en: "Low oak lounge chair with curved armrests and hand-woven paper cord.",
        sq: "Koltuk i ulët prej lisi me krahë të harkuar dhe spango natyrale të thurur me dorë."
      },
      desc: {
        en: "Shaped oak frame locked with wooden pegs and laced by hand with unbleached paper cord for firm, breathable support.",
        sq: "Kornizë lisi e bashkuar me kunja druri dhe e thurur me dorë me spango natyrale për mbështetje të rehatshme."
      }
    },
    {
      id: "berat-sideboard",
      category: "storage",
      defaultWood: "walnut",
      price: 2890,
      image: "assets/piece-credenza.jpg",
      size: "200 × 45 × 72 cm",
      lead: { en: "7–8 weeks", sq: "7–8 javë" },
      joinery: { en: "Waxed wood sliding tracks", sq: "Kanale druri me dyll" },
      title: { en: "Berat Sideboard", sq: "Bufe Berat" },
      short: {
        en: "Fluted sliding doors, carved recessed pulls, and turned tapered legs.",
        sq: "Dyer rrëshqitëse me kanale druri, doreza të gdhendura dhe këmbë të tornuara."
      },
      desc: {
        en: "Solid timber cabinet whose sliding doors move quietly along waxed hardwood tracks without metal runners or hinges.",
        sq: "Bufe prej druri masiv me dyer që lëvizin butë mbi kanale druri të lyera me dyll, pa mekanizma metalikë."
      }
    },
    {
      id: "vlora-coffee",
      category: "living",
      defaultWood: "olive",
      price: 1280,
      image: "assets/piece-coffee.jpg",
      size: "118 × 72 × 36 cm",
      lead: { en: "5–6 weeks", sq: "5–6 javë" },
      joinery: { en: "Wedged turned legs", sq: "Këmbë të tornuara me pykë" },
      title: { en: "Vlora Coffee Table", sq: "Tavolinë Mesi Vlora" },
      short: {
        en: "Single-slab olivewood top supported on three turned cylindrical legs.",
        sq: "Pllakë e vetme ulliri mbi tre këmbë cilindrike të tornuara."
      },
      desc: {
        en: "Cut from aged orchard olivewood, shaped with softly rounded edges so the natural pattern of the wood remains the focus.",
        sq: "E prerë nga ulliri i vjetër me buzë të rrumbullakosura butë që të nxjerrin në pah fibrat natyrale të drurit."
      }
    },
    {
      id: "korca-shelf",
      category: "storage",
      defaultWood: "ash",
      price: 1790,
      image: "assets/piece-shelf.jpg",
      size: "135 × 36 × 208 cm",
      lead: { en: "6–7 weeks", sq: "6–7 javë" },
      joinery: { en: "Pinned through-tenons", sq: "Thumbra të kaluar me kunja" },
      title: { en: "Korça Bookcase", sq: "Raft Librash Korça" },
      short: {
        en: "Open ash and oak shelving designed for books, ceramics, and storage.",
        sq: "Rafte të hapura frashëri dhe lisi për libra, qeramika dhe objekte."
      },
      desc: {
        en: "Tall open bookcase with solid uprights and recessed shelf joints that stay steady even under heavy books.",
        sq: "Librari e lartë dhe e hapur me shtylla masive dhe lidhje druri që qëndrojnë të forta edhe me libra të rëndë."
      }
    }
  ],

  UI: {
    en: {
      "nav.home": "Home",
      "nav.collection": "Collection",
      "nav.workshop": "Workshop",
      "nav.materials": "Materials",
      "nav.showroom": "Showroom",
      "nav.contact": "Contact",
      "hero.kicker": "Woodworking Studio · Tirana",
      "hero.title": "Handcrafted solid wood furniture.",
      "hero.lead":
        "Tables, seating, and storage built to order by hand from regional walnut, oak, ash, and olivewood.",
      "hero.ctaPrimary": "Explore Collection",
      "hero.ctaSecondary": "Visit Showroom",
      "hero.hours": "Mon–Sat",
      "featured.title": "Selected Pieces",
      "featured.sub":
        "A preview from our workshop. Browse the full showcase for dimensions, finishes, and pricing.",
      "featured.cta": "View full collection →",
      "collectionPage.kicker": "Made to Order · Tirana Workshop",
      "collection.title": "Collection",
      "collection.sub":
        "Each piece is made to order in our Tirana workshop and can be adjusted in size or timber.",
      "count.singular": "piece",
      "count.plural": "pieces",
      "filter.all": "All",
      "filter.dining": "Dining",
      "filter.seating": "Seating",
      "filter.living": "Living",
      "filter.storage": "Storage",
      "card.details": "Details →",
      "collection.customNote":
        "Looking for custom dimensions or a trade project? Send a sketch or floor plan and we will prepare a quote.",
      "collection.customCta": "Request a quote →",
      "workshop.title": "Made by hand in Tirana",
      "workshop.lead":
        "Every board is selected, joined, and finished by a small team of woodworkers using traditional tools and methods.",
      "workshop.p1":
        "We source air-dried solid hardwoods from small sawmills across Albania. Instead of veneers or engineered panels, we work with full-length boards joined with mortise, tenon, and dovetail joints designed to stay tight for decades.",
      "workshop.p2":
        "Surfaces are finished by hand with natural linseed oil and beeswax so the wood keeps its natural feel and can be refreshed easily over time.",
      "workshop.f1Title": "Solid Wood",
      "workshop.f1Sub": "No veneer or MDF core",
      "workshop.f2Title": "Hand Joinery",
      "workshop.f2Sub": "Fitted without steel brackets",
      "workshop.f3Title": "Oil Finish",
      "workshop.f3Sub": "Natural & repairable",
      "materials.title": "Timber Selection",
      "materials.sub":
        "Four regional hardwoods stocked in our drying racks and available as oiled sample blocks in the showroom.",
      "materials.useLabel": "Typical use:",
      "showroom.title": "Showroom & Contact",
      "showroom.lead":
        "Visit us in Blloku to view finished pieces, compare timber samples in natural light, and discuss dimensions directly with our team.",
      "showroom.addrLabel": "Address",
      "showroom.hoursLabel": "Hours",
      "showroom.hours": "Mon–Fri, 09:30–18:30<br />Saturday, 10:00–15:00<br />Sunday, by appointment",
      "showroom.phoneLabel": "Phone",
      "showroom.emailLabel": "Email",
      "showroom.cta": "Schedule a Visit",
      "showroom.maps": "Google Maps ↗",
      "order.title": "Ordering & Delivery",
      "order.leadLabel": "Lead Time",
      "order.leadVal":
        "Most pieces are completed within 5 to 8 weeks depending on workshop schedule and timber availability.",
      "order.customLabel": "Custom Sizing",
      "order.customVal":
        "Tables, sideboards, and shelving can be adjusted in length, depth, and wood species prior to cutting.",
      "order.deliveryLabel": "Delivery",
      "order.deliveryVal":
        "Local delivery and assembly across Tirana and Albania. Crated shipping available on request.",
      "order.tradeLabel": "Architects & Hospitality",
      "order.tradeVal":
        "We partner with interior architects on residential and boutique commercial projects.",
      "footer.blurb": "Handcrafted solid wood furniture studio in Tirana, Albania.",
      "footer.nav": "Studio",
      "footer.showroom": "Showroom",
      "footer.contact": "Contact",
      "footer.hours": "Mon–Fri 09:30–18:30<br />Sat 10:00–15:00",
      "footer.note": "Sample contact details and pricing",
      "modal.woodLabel": "Wood option",
      "modal.size": "Dimensions",
      "modal.lead": "Lead time",
      "modal.joinery": "Joinery",
      "modal.finish": "Finish",
      "modal.finishVal": "Linseed oil & beeswax",
      "modal.cta": "Inquire by email"
    },
    sq: {
      "nav.home": "Kreu",
      "nav.collection": "Koleksioni",
      "nav.workshop": "Punishtja",
      "nav.materials": "Druri",
      "nav.showroom": "Ekspozita",
      "nav.contact": "Kontakt",
      "hero.kicker": "Punishte Druri · Tiranë",
      "hero.title": "Mobilje druri masiv të punuara me dorë.",
      "hero.lead":
        "Tavolina, karrige dhe rafte të punuara me porosi nga arrë, lis, frashër dhe ulliri vendas.",
      "hero.ctaPrimary": "Shiko Koleksionin",
      "hero.ctaSecondary": "Vizito Ekspozitën",
      "hero.hours": "Hën–Sht",
      "featured.title": "Pjesë të Përzgjedhura",
      "featured.sub":
        "Një pamje e shkurtër nga punishtja jonë. Vizitoni koleksionin e plotë për përmasat, drurin dhe çmimet.",
      "featured.cta": "Shiko të gjithë koleksionin →",
      "collectionPage.kicker": "Me Porosi · Punishtja në Tiranë",
      "collection.title": "Koleksioni",
      "collection.sub":
        "Çdo pjesë punohet me porosi në punishten tonë në Tiranë dhe mund të përshtatet në përmasa ose lloj druri.",
      "count.singular": "pjesë",
      "count.plural": "pjesë",
      "filter.all": "Të gjitha",
      "filter.dining": "Ngrënie",
      "filter.seating": "Ulëse",
      "filter.living": "Dhomë dite",
      "filter.storage": "Magazinim",
      "card.details": "Detaje →",
      "collection.customNote":
        "Kërkoni përmasa të personalizuara ose projekt të plotë? Na dërgoni një skicë dhe ju përgatisim ofertën.",
      "collection.customCta": "Kërko ofertë →",
      "workshop.title": "Punuar me dorë në Tiranë",
      "workshop.lead":
        "Çdo dërrasë zgjidhet, bashkohet dhe lëmohet nga një ekip i vogël marangozësh me vegla dhe metoda tradicionale.",
      "workshop.p1":
        "Drurin masiv të tharë në ajër e marrim nga sharra të vogla në Shqipëri. Në vend të rimesos apo MDF-së, punojmë me dërrasa të plota të lidhura me fole, thumb dhe nyje dallëndyshe.",
      "workshop.p2":
        "Sipërfaqet lyhen me dorë me vaj lini natyral dhe dyll blete që druri të ruajë prekjen natyrale dhe të rifreskohet lehtë.",
      "workshop.f1Title": "Dru Masiv",
      "workshop.f1Sub": "Pa rimeso dhe pa MDF",
      "workshop.f2Title": "Lidhje me Dorë",
      "workshop.f2Sub": "Pa mbajtëse çeliku",
      "workshop.f3Title": "Vaj Natyral",
      "workshop.f3Sub": "I riparueshëm në kohë",
      "materials.title": "Përzgjedhja e Drurit",
      "materials.sub":
        "Katër lloje druri rajonal të gatshme në punishte dhe me mostra të lyera me vaj në ekspozitë.",
      "materials.useLabel": "Përdorimi:",
      "showroom.title": "Ekspozita & Kontakt",
      "showroom.lead":
        "Vizitoni ekspozitën në Bllok për të parë punimet e gatshme, mostrat e drurit në dritë natyrale dhe për të diskutuar përmasat.",
      "showroom.addrLabel": "Adresa",
      "showroom.hoursLabel": "Orari",
      "showroom.hours": "Hën–Pre, 09:30–18:30<br />E Shtunë, 10:00–15:00<br />E Diel, me takim",
      "showroom.phoneLabel": "Telefon",
      "showroom.emailLabel": "Email",
      "showroom.cta": "Rezervo Takim",
      "showroom.maps": "Google Maps ↗",
      "order.title": "Porosia & Dorëzimi",
      "order.leadLabel": "Afati i Punimit",
      "order.leadVal":
        "Shumica e pjesëve përfundojnë brenda 5 deri në 8 javë, në varësi të radhës së punës dhe drurit.",
      "order.customLabel": "Përmasa të Personalizuara",
      "order.customVal":
        "Tavolinat, bufetë dhe raftet mund të përshtaten në gjatësi, thellësi dhe lloj druri përpara prerjes.",
      "order.deliveryLabel": "Dorëzimi",
      "order.deliveryVal":
        "Dorëzim dhe montim në Tiranë dhe në të gjithë Shqipërinë. Dërgesa të ambalazhuara me kërkesë.",
      "order.tradeLabel": "Arkitektë & Hoteleri",
      "order.tradeVal":
        "Bashkëpunojmë me studio arkitekture për projekte rezidenciale dhe ambiente komerciale.",
      "footer.blurb": "Punishte mobiljesh prej druri masiv të punuara me dorë në Tiranë.",
      "footer.nav": "Studio",
      "footer.showroom": "Ekspozita",
      "footer.contact": "Kontakt",
      "footer.hours": "Hën–Pre 09:30–18:30<br />Sht 10:00–15:00",
      "footer.note": "Të dhëna kontakti dhe çmime shembull",
      "modal.woodLabel": "Lloji i drurit",
      "modal.size": "Përmasat",
      "modal.lead": "Afati",
      "modal.joinery": "Lidhja",
      "modal.finish": "Lyerja",
      "modal.finishVal": "Vaj lini & dyll blete",
      "modal.cta": "Pyet me email"
    }
  }
};
