window.VIVAR_DATA = {
  WOODS: [
    {
      id: "walnut",
      swatch: "#4f3524",
      name: { en: "Walnut", sq: "Arrë" },
      desc: {
        en: "Dark brown heartwood with warm amber variation that deepens nicely over time.",
        sq: "Dru i errët me nuanca të ngrohta qelibari që pasurohen me kalimin e kohës."
      },
      use: { en: "Dining tables, sideboards", sq: "Tavolina ngrënieje, bufe" }
    },
    {
      id: "oak",
      swatch: "#a98458",
      name: { en: "Oak", sq: "Lis" },
      desc: {
        en: "Dense oak with tight grain and strong durability for daily use.",
        sq: "Lis i dendur me fibra të ngushta dhe qëndrueshmëri të lartë për përdorim të përditshëm."
      },
      use: { en: "Chairs, tables, shelving", sq: "Karrige, tavolina, rafte" }
    },
    {
      id: "ash",
      swatch: "#d0bc9e",
      name: { en: "Ash", sq: "Frashër" },
      desc: {
        en: "Pale, resilient hardwood well suited to bright interiors and open shelving.",
        sq: "Dru i çelët dhe elastik, shumë i përshtatshëm për ambiente me dritë dhe rafte."
      },
      use: { en: "Bookcases, benches", sq: "Librari, stola" }
    },
    {
      id: "olive",
      swatch: "#7e6239",
      name: { en: "Olivewood", sq: "Ulliri" },
      desc: {
        en: "Timber with pronounced swirling grain. Stocked in limited slabs.",
        sq: "Dru me fibra të dallueshme rrethore. Në sasi të kufizuar."
      },
      use: { en: "Coffee tables, consoles", sq: "Tavolina mesi, konsola" }
    }
  ],

  /* ---------------------------------------------------------
     PUNIMET (galeria)
     category: kitchen | bedroom | living | commercial | business
     images:   një ose më shumë foto; e para është kopertina
     location, desc, furniture, materials, details: hiqi nëse nuk duhen
     sample:   true = shfaq shenjën "Shembull"; hiqe te punimet reale
     --------------------------------------------------------- */
  PROJECTS: [
    {
      id: "endri-apartament",
      category: "kitchen",
      images: [
        "assets/endri-apartament/kuzhine-1.jpg",
        "assets/endri-apartament/kuzhine-2.jpg",
        "assets/endri-apartament/kuzhine-3.jpg",
        "assets/endri-apartament/kuzhine-4.jpg"
      ],
      title: { sq: "Endri Apartament", en: "Endri Apartment" },
      furniture: {
        sq: ["Kuzhinë", "Tavolinë ngrënie"],
        en: ["Kitchen", "Dining table"]
      },
      materials: {
        sq: ["MDF e lyer", "MDF me rimeso lisi", "Doreza metalike"],
        en: ["Painted MDF", "Oak-veneered MDF", "Metal handles"]
      }
    },
    {
      id: "visi-home",
      category: "living",
      images: [
        "assets/visi-home/visi-home-1.jpg",
        "assets/visi-home/visi-home-2.jpg",
        "assets/visi-home/visi-home-3.jpg"
      ],
      title: { sq: "Visi Home", en: "Visi Home" },
      furniture: {
        sq: ["Veshje muri", "Mobilie TV", "Vitrinë xhami", "Divan kënd", "Tavolinë 90 × 90 cm me hapje"],
        en: ["Wall panelling", "TV unit", "Glass display cabinet", "Corner sofa", "Extendable table, 90 × 90 cm"]
      },
      materials: {
        sq: ["MDF e lyer, me frezime", "Melaminë imitim druri", "Xham bronzi", "Doreza metalike"],
        en: ["Painted MDF with milled grooves", "Wood-effect melamine", "Bronze glass", "Metal handles"]
      }
    },
    {
      id: "visi-home-dhome-gjumi-1",
      category: "bedroom",
      images: [
        "assets/visi-home/dhome-gjumi-1-1.jpg",
        "assets/visi-home/dhome-gjumi-1-2.jpg",
        "assets/visi-home/dhome-gjumi-1-3.jpg",
        "assets/visi-home/dhome-gjumi-1-4.jpg",
        "assets/visi-home/dhome-gjumi-1-5.jpg"
      ],
      title: { sq: "Visi Home · Dhomë gjumi 1", en: "Visi Home · Bedroom 1" },
      furniture: {
        sq: ["Veshje muri", "Komo", "Dollap", "Krevat dopio me tapiceri", "Komodina"],
        en: ["Wall panelling", "Chest of drawers", "Wardrobe", "Upholstered double bed", "Bedside tables"]
      },
      materials: {
        sq: ["MDF e lyer", "Melaminë imitim druri", "Doreza metalike", "Tapiceri"],
        en: ["Painted MDF", "Wood-effect melamine", "Metal handles", "Upholstery"]
      }
    },
    {
      id: "visi-home-dhome-gjumi-2",
      category: "bedroom",
      images: [
        "assets/visi-home/dhome-gjumi-2-1.jpg",
        "assets/visi-home/dhome-gjumi-2-2.jpg",
        "assets/visi-home/dhome-gjumi-2-3.jpg",
        "assets/visi-home/dhome-gjumi-2-4.jpg",
        "assets/visi-home/dhome-gjumi-2-5.jpg",
        "assets/visi-home/dhome-gjumi-2-6.jpg"
      ],
      title: { sq: "Visi Home · Dhomë gjumi 2", en: "Visi Home · Bedroom 2" },
      furniture: {
        sq: ["Veshje muri", "Komo", "Tavolinë pune", "Pasqyrë", "Dollap", "Krevat dopio me tapiceri", "Komodina"],
        en: ["Wall panelling", "Chest of drawers", "Desk", "Mirror", "Wardrobe", "Upholstered double bed", "Bedside tables"]
      },
      materials: {
        sq: ["MDF e lyer", "Melaminë imitim druri", "Veshje muri me riga, imitim mermeri", "Doreza metalike", "Tapiceri"],
        en: ["Painted MDF", "Wood-effect melamine", "Ribbed marble-effect wall panelling", "Metal handles", "Upholstery"]
      }
    },
    {
      id: "hotel-sauk-dhome-matrimoniale-1",
      category: "commercial",
      images: [
        "assets/hotel-sauk/dhome-matrimoniale-1-1.jpg",
        "assets/hotel-sauk/dhome-matrimoniale-1-2.jpg",
        "assets/hotel-sauk/dhome-matrimoniale-1-3.jpg",
        "assets/hotel-sauk/dhome-matrimoniale-1-4.jpg",
        "assets/hotel-sauk/dhome-matrimoniale-1-5.jpg",
        "assets/hotel-sauk/dhome-matrimoniale-1-6.jpg"
      ],
      title: { sq: "Hotel Sauk · Dhomë matrimoniale 1", en: "Hotel Sauk · Double room 1" },
      furniture: {
        sq: ["Veshje muri", "Komo", "Dollap", "Krevat dopio me tapiceri", "Komodina"],
        en: ["Wall panelling", "Chest of drawers", "Wardrobe", "Upholstered double bed", "Bedside tables"]
      },
      materials: {
        sq: ["MDF e lyer", "Melaminë imitim druri", "Doreza metalike", "Tapiceri"],
        en: ["Painted MDF", "Wood-effect melamine", "Metal handles", "Upholstery"]
      }
    }
  ],

  CONTACT: {
    email: "vivartirana@gmail.com",
    phone: "+355693071560"
  },

  UI: {
    en: {
      "hero.slogan": "<span>From idea</span> <span>to sketch</span> <span>to furniture</span>",
      "process.idea": "Idea",
      "process.ideaText": "Call us to discuss your project, materials and dimensions.",
      "process.sketch": "Sketch",
      "process.sketchText": "Send a sketch or floor plan and we will prepare a quote.",
      "process.piece": "Furniture",
      "process.pieceText": "Local delivery and assembly across Tirana and Albania.",
      "process.caption": "Endri Apartment: drag to go from drawing to kitchen.",
      "process.slider": "Compare the drawing with the finished kitchen",
      "view.photos": "View all photos",
      "filter.all": "All",
      "filter.kitchen": "Kitchens",
      "filter.bedroom": "Bedrooms",
      "filter.living": "Living rooms",
      "filter.commercial": "Commercial spaces",
      "filter.business": "Businesses",
      "count.singular": "project",
      "count.plural": "projects",
      "sample": "Sample",
      "view.location": "Location",
      "view.furniture": "Furniture",
      "view.materials": "Materials used",
      "view.details": "Materials and details",
      "view.zoom": "Enlarge photo",
      "view.unzoom": "Show description",
      "view.close": "Close",
      "view.prev": "Previous photo",
      "view.next": "Next photo",
      "view.cta": "Call us about a similar project",
      "showroom.follow": "Instagram",
      "footer.note": "Founded in 1994",
      "nav.home": "Home",
      "nav.collection": "Collection",
      "nav.workshop": "Workshop",
      "nav.materials": "Materials",
      "nav.showroom": "Showroom",
      "nav.contact": "Contact",
      "hero.kicker": "Woodworking Studio · Tirana",
      "hero.title": "Handcrafted furniture.",
      "hero.lead":
        "Kitchens, bedrooms, living rooms and business interiors, designed and built to order.",
      "hero.ctaPrimary": "View our work",
      "hero.ctaSecondary": "Contact us",
      "hero.hours": "Mon–Sat",
      "featured.title": "Our work",
      "featured.sub":
        "Choose a category to see projects, materials and details.",
      "featured.cta": "View all work →",
      "collectionPage.kicker": "Made to order · Tirana",
      "collection.title": "Our work",
      "collection.sub":
        "Projects made for homes and businesses. Click a photo to enlarge it and see the details.",
      "collection.customNote":
        "Looking for custom dimensions or a trade project? Send a sketch or floor plan and we will prepare a quote.",
      "collection.customCta": "Request a quote →",
      "workshop.title": "Made by hand in Tirana",
      "workshop.lead":
        "Every board is selected, joined, and finished by a small team of woodworkers using traditional tools and methods.",
      "workshop.p1":
        "We work with painted or veneered MDF, melamine, wood and glass. We choose the material together with you, to suit the space and how it will be used.",
      "workshop.p2":
        "Solid wood parts are finished by hand with natural linseed oil and beeswax, so the wood keeps its natural feel and is easy to refresh.",
      "workshop.f1Title": "Materials to suit",
      "workshop.f1Sub": "MDF, melamine, wood and glass",
      "workshop.f2Title": "Hand Joinery",
      "workshop.f2Sub": "Fitted without steel brackets",
      "workshop.f3Title": "Oil Finish",
      "workshop.f3Sub": "Natural & repairable",
      "materials.title": "Timber Selection",
      "materials.sub":
        "Choose the wood that suits your space and how it will be used.",
      "materials.useLabel": "Typical use:",
      "showroom.title": "Showroom & Contact",
      "showroom.lead":
        "Find us in Kombinat, at Pallatet Derveni. Call us to discuss your project, materials and dimensions.",
      "showroom.addrLabel": "Address",
      "showroom.hoursLabel": "Hours",
      "showroom.hours": "Monday–Friday, 08:00–16:30<br />Saturday, 08:00–15:30<br />Sunday, closed",
      "showroom.phoneLabel": "Phone",
      "showroom.emailLabel": "Email",
      "showroom.cta": "Call now",
      "showroom.maps": "Google Maps ↗",
      "order.title": "Ordering & Delivery",
      "order.customLabel": "Custom Sizing",
      "order.customVal":
        "Tables, sideboards, and shelving can be adjusted in length, depth, and wood species prior to cutting.",
      "order.deliveryLabel": "Delivery",
      "order.deliveryVal":
        "Local delivery and assembly across Tirana and Albania. Crated shipping available on request.",
      "order.tradeLabel": "Architects & Hospitality",
      "order.tradeVal":
        "We partner with interior architects on residential and boutique commercial projects.",
      "footer.blurb": "Custom furniture for homes and businesses, made in Tirana.",
      "footer.nav": "Studio",
      "footer.showroom": "Showroom",
      "footer.contact": "Contact",
      "footer.hours": "Mon–Fri 08:00–16:30<br />Sat 08:00–15:30"
    },
    sq: {
      "hero.slogan": "<span>Ideja</span> <span>tek skica</span> <span>tek mobilia</span>",
      "process.idea": "Ideja",
      "process.ideaText": "Na telefononi për të diskutuar projektin, materialet dhe përmasat.",
      "process.sketch": "Skica",
      "process.sketchText": "Na dërgoni një skicë dhe ju përgatisim ofertën.",
      "process.piece": "Mobilia",
      "process.pieceText": "Dorëzim dhe montim në Tiranë dhe në të gjithë Shqipërinë.",
      "process.caption": "Endri Apartament: rrëshqit për të kaluar nga vizatimi te kuzhina.",
      "process.slider": "Krahaso vizatimin me kuzhinën e përfunduar",
      "view.photos": "Shiko të gjitha fotot",
      "filter.all": "Të gjitha",
      "filter.kitchen": "Kuzhina",
      "filter.bedroom": "Dhoma gjumi",
      "filter.living": "Dhoma ndenjeje",
      "filter.commercial": "Ambiente komerciale",
      "filter.business": "Biznese",
      "count.singular": "punim",
      "count.plural": "punime",
      "sample": "Shembull",
      "view.location": "Vendndodhja",
      "view.furniture": "Mobiliet",
      "view.materials": "Materialet e përdorura",
      "view.details": "Materialet dhe detajet",
      "view.zoom": "Zmadho foton",
      "view.unzoom": "Shfaq përshkrimin",
      "view.close": "Mbyll",
      "view.prev": "Fotoja e mëparshme",
      "view.next": "Fotoja tjetër",
      "view.cta": "Na telefono për një projekt të tillë",
      "showroom.follow": "Instagram",
      "footer.note": "Themeluar në 1994",
      "nav.home": "Kreu",
      "nav.collection": "Koleksioni",
      "nav.workshop": "Punishtja",
      "nav.materials": "Druri",
      "nav.showroom": "Ekspozita",
      "nav.contact": "Kontakt",
      "hero.kicker": "Punishte Druri · Tiranë",
      "hero.title": "Mobilje të punuara me dorë.",
      "hero.lead":
        "Kuzhina, dhoma gjumi, dhoma ndenjeje dhe ambiente biznesi, të projektuara dhe të punuara me porosi.",
      "hero.ctaPrimary": "Shiko punimet",
      "hero.ctaSecondary": "Na kontakto",
      "hero.hours": "Hën–Sht",
      "featured.title": "Punimet tona",
      "featured.sub":
        "Zgjidh një kategori për të parë projektet, materialet dhe detajet.",
      "featured.cta": "Shiko të gjitha punimet →",
      "collectionPage.kicker": "Punuar me porosi · Tiranë",
      "collection.title": "Koleksioni i punimeve",
      "collection.sub":
        "Projekte të realizuara për shtëpi dhe biznese. Kliko një foto për ta zmadhuar dhe për të parë detajet.",
      "collection.customNote":
        "Kërkoni përmasa të personalizuara ose projekt të plotë? Na dërgoni një skicë dhe ju përgatisim ofertën.",
      "collection.customCta": "Kërko ofertë →",
      "workshop.title": "Punuar me dorë në Tiranë",
      "workshop.lead":
        "Çdo dërrasë zgjidhet, bashkohet dhe lëmohet nga një ekip i vogël marangozësh me vegla dhe metoda tradicionale.",
      "workshop.p1":
        "Punojmë me MDF të lyer ose me rimeso, melaminë, dru dhe xham. Materialin e zgjedhim bashkë me ju, sipas ambientit dhe përdorimit.",
      "workshop.p2":
        "Pjesët prej druri masiv lyhen me dorë me vaj lini natyral dhe dyll blete, që druri të ruajë prekjen natyrale dhe të rifreskohet lehtë.",
      "workshop.f1Title": "Materiale sipas projektit",
      "workshop.f1Sub": "MDF, melaminë, dru dhe xham",
      "workshop.f2Title": "Lidhje me Dorë",
      "workshop.f2Sub": "Pa mbajtëse çeliku",
      "workshop.f3Title": "Vaj Natyral",
      "workshop.f3Sub": "I riparueshëm në kohë",
      "materials.title": "Përzgjedhja e Drurit",
      "materials.sub":
        "Zgjidhni drurin që i shkon ambientit dhe përdorimit.",
      "materials.useLabel": "Përdorimi:",
      "showroom.title": "Ekspozita & Kontakt",
      "showroom.lead":
        "Na gjeni në Kombinat, te Pallatet Derveni. Na telefononi për të diskutuar projektin, materialet dhe përmasat.",
      "showroom.addrLabel": "Adresa",
      "showroom.hoursLabel": "Orari",
      "showroom.hours": "E Hënë–E Premte, 08:00–16:30<br />E Shtunë, 08:00–15:30<br />E Diel, mbyllur",
      "showroom.phoneLabel": "Telefon",
      "showroom.emailLabel": "Email",
      "showroom.cta": "Telefono tani",
      "showroom.maps": "Google Maps ↗",
      "order.title": "Porosia & Dorëzimi",
      "order.customLabel": "Përmasa të Personalizuara",
      "order.customVal":
        "Tavolinat, bufetë dhe raftet mund të përshtaten në gjatësi, thellësi dhe lloj druri përpara prerjes.",
      "order.deliveryLabel": "Dorëzimi",
      "order.deliveryVal":
        "Dorëzim dhe montim në Tiranë dhe në të gjithë Shqipërinë. Dërgesa të ambalazhuara me kërkesë.",
      "order.tradeLabel": "Arkitektë & Hoteleri",
      "order.tradeVal":
        "Bashkëpunojmë me studio arkitekture për projekte rezidenciale dhe ambiente komerciale.",
      "footer.blurb": "Mobilje me porosi për shtëpi dhe biznese, të punuara në Tiranë.",
      "footer.nav": "Studio",
      "footer.showroom": "Ekspozita",
      "footer.contact": "Kontakt",
      "footer.hours": "Hën–Pre 08:00–16:30<br />Sht 08:00–15:30"
    }
  }
};
