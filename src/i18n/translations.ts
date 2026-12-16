import { Lang } from '../data/pricing';

export const TRANSLATIONS: Record<
  Lang,
  {
    metaTitle: string;
    nav: {
      models: string;
      games: string;
      branding: string;
      pricing: string;
      faq: string;
      cta: string;
    };
    hero: {
      eyebrow: string;
      titleLead: string;
      titleHighlight: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
      trustChips: string[];
      mockupHeader: string;
      mockupTapHint: string;
      mockupPlaying: string;
      mockupBack: string;
      sizeCompareTitle: string;
      sizeCompareSub: string;
    };
    industries: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: { title: string; desc: string; icon: string }[];
    };
    models: {
      eyebrow: string;
      title: string;
      subtitle: string;
      buyLabel: string;
      rentLabel: string;
      perMonth: string;
      exVat: string;
      selectBtn: string;
      mountsTitle: string;
      mountIncludedBadge: string;
      mountExtraBadge: string;
      mounts: { title: string; desc: string }[];
      specsNote: string;
      colorsTitle: string;
      colorsNote: string;
      colorsAllLabel: string;
      colorsClickHint: string;
      frameStripesNote: string;
      realHardware: {
        title: string;
        subtitle: string;
        menuCaption: string;
        idleCaption: string;
      };
    };
    games: {
      eyebrow: string;
      title: string;
      subtitle: string;
      note: string;
      categories: { id: 'all' | 'puzzle' | 'creative' | 'action' | 'learning'; label: string }[];
      agePrefix: string;
      safetyPills: string[];
      crew: {
        title: string;
        subtitle: string;
        members: {
          id: 'plixi' | 'roxie' | 'trixi';
          name: string;
          role: string;
          bio: string;
        }[];
      };
    };
    branding: {
      eyebrow: string;
      title: string;
      subtitle: string;
      presetLabel: string;
      presets: {
        id: string;
        name: string;
        brandTitle: string;
        idleText: string;
        gameBanner: string;
        accent: string;
        bg: string;
        badge: string;
      }[];
      tier1Title: string;
      tier1Price: string;
      tier1Desc: string;
      tier2Title: string;
      tier2Price: string;
      tier2Desc: string;
      cta: string;
    };
    calculator: {
      eyebrow: string;
      title: string;
      subtitle: string;
      modeRent: string;
      modeRentSub: string;
      modeBuy: string;
      modeBuySub: string;
      stepModel: string;
      quantityLabel: string;
      colorLabel: string;
      mountLabel: string;
      mountStandardTag: string;
      stepGames: string;
      stepCare: string;
      careIncludedTitle: string;
      careIncludedDesc: string;
      careBuyTitle: string;
      careBuyDesc: string;
      insightsTitle: string;
      insightsDesc: string;
      stepBranding: string;
      menuBrandingTitle: string;
      menuBrandingDesc: string;
      gameBrandingTitle: string;
      gameBrandingDesc: string;
      gamesCountUnit: string;
      summaryTitle: string;
      summaryModel: string;
      summaryColor: string;
      summaryMount: string;
      summaryGames: string;
      summaryCare: string;
      summaryInsights: string;
      summaryBranding: string;
      oneTimeLabel: string;
      monthlyLabel: string;
      bindingNote: string;
      exVatNote: string;
      negotiationNote: string;
      ctaSend: string;
      included: string;
      none: string;
      onRequest: string;
      brandedGamesQuoteNote: string;
    };
    trust: {
      eyebrow: string;
      title: string;
      items: { title: string; desc: string }[];
    };
    faq: {
      eyebrow: string;
      title: string;
      items: { q: string; a: string }[];
    };
    contact: {
      eyebrow: string;
      title: string;
      subtitle: string;
      companyLabel: string;
      nameLabel: string;
      emailLabel: string;
      phoneLabel: string;
      summaryLabel: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitBtn: string;
      mailtoFallback: string;
      directEmailLabel: string;
      successTitle: string;
      successDesc: string;
      sendAnother: string;
    };
    footer: {
      tagline: string;
      rights: string;
      linksTitle: string;
      contactTitle: string;
    };
  }
> = {
  no: {
    metaTitle: 'PlixiPlay — Interaktive barneskjermer for bedrifter',
    nav: {
      models: 'Modeller',
      games: 'Spill',
      branding: 'Branding',
      pricing: 'Priskalkulator',
      faq: 'FAQ',
      cta: 'Be om tilbud',
    },
    hero: {
      eyebrow: 'Nordisk B2B-løsning for barnevennlige miljøer',
      titleLead: 'Fornøyde gjester.',
      titleHighlight: 'Gladere barn.',
      subtitle:
        'Robuste, Android-baserte touchskjermer i tre størrelser med et stadig voksende utvalg egenutviklede, reklamefrie spill — og mulighet for full kundebranding.',
      primaryCta: 'Beregn pris & pakke',
      secondaryCta: 'Utforsk spillene',
      trustChips: [
        'Egenutviklede barnespill',
        '100 % reklamefri',
        'Fungerer offline',
        'Norsk support & drift',
      ],
      mockupHeader: 'Trykk på et spill for å teste',
      mockupTapHint: 'Interaktiv forhåndsvisning',
      mockupPlaying: 'Spiller nå',
      mockupBack: 'Tilbake til meny',
      sizeCompareTitle: 'Tre skjermstørrelser — samme robuste kvalitet',
      sizeCompareSub: 'Klikk på en skjerm for å se spesifikasjoner og priser',
    },
    industries: {
      eyebrow: 'Hvor passer PlixiPlay?',
      title: 'Bygget for steder der familier venter',
      subtitle:
        'Når barna trives, får foreldrene ro til å handle, spise ferdig eller gjennomføre timen uten stress.',
      items: [
        {
          icon: '🦷',
          title: 'Tannlege & helseklinikk',
          desc: 'Demper uro før timen og er enkel å desinfisere mellom pasienter.',
        },
        {
          icon: '🍽️',
          title: 'Restaurant & kafé',
          desc: 'Gir familier en hyggeligere matopplevelse uten løse leker på gulvet.',
        },
        {
          icon: '🚗',
          title: 'Bilforhandler & verksted',
          desc: 'Lar foreldre snakke med selger i fred mens barna leker trygt.',
        },
        {
          icon: '🏨',
          title: 'Hotell, ferge & reise',
          desc: 'Tåler høy trafikk i lobby, lekerom og ombord på ferger.',
        },
        {
          icon: '🛍️',
          title: 'Kjøpesenter & butikk',
          desc: 'Skaper et naturlig samlingspunkt som øker oppholdstiden i butikken.',
        },
        {
          icon: '✂️',
          title: 'Frisør & servicekontor',
          desc: 'Kompakt nok for små lokaler og alltid klar uten vedlikehold.',
        },
      ],
    },
    models: {
      eyebrow: 'Maskinvare i tre størrelser',
      title: 'Velg skjermen som passer lokalet ditt',
      subtitle:
        'Alle modeller leveres i kommersiell Android-utførelse med herdet glass, låst kiosk-modus og valgfritt feste. Alle priser eks. mva.',
      buyLabel: 'Kjøp fra',
      rentLabel: 'Leie (36 mnd) fra',
      perMonth: '/mnd',
      exVat: 'eks. mva',
      selectBtn: 'Velg i kalkulator',
      mountsTitle: 'Fleksible festeløsninger — passer alle 3 størrelser',
      mountIncludedBadge: 'Standard · inkludert',
      mountExtraBadge: 'Pristillegg · på forespørsel',
      mounts: [
        {
          title: 'Veggfeste',
          desc: 'Mest populære valg. Monteres på vegg i sitte- eller ståhøyde for barn, gjerne over bord eller benk.',
        },
        {
          title: 'Bordfeste',
          desc: 'Monteres rett på bord eller skranke der det ikke finnes vegg. Tar svært liten plass.',
        },
        {
          title: 'Rygg mot rygg',
          desc: 'To touchskjermer montert rygg mot rygg på bord eller benk for dobbelt så mye lek fra begge sider.',
        },
        {
          title: 'Søylefeste (1 eller 2 skjermer)',
          desc: 'Én eller to rene touchskjermer montert på gulvfestet søyle midt i rommet — helt uten løse håndkontrollere.',
        },
        {
          title: 'Frittstående gulvstativ',
          desc: 'Robust, flyttbart gulvstativ med stødig fot — ingen boring i vegg eller gulv nødvendig.',
        },
      ],
      specsNote: 'Alle 3 størrelser fås med alle 5 festemåter · 8, 16 eller 24 spill',
      colorsTitle: 'Valgfri farge på hus & brakett',
      colorsNote:
        'Velg blant 5 standardfarger inkludert i prisen — eller egen bedrifts-/RAL-farge mot tillegg.',
      colorsAllLabel: 'Alle 5 farger',
      colorsClickHint: 'Klikk på en farge for å se hvordan rammen ser ut',
      frameStripesNote: 'Stripen på rammen viser alle 5 standardfargene du kan velge mellom.',
      realHardware: {
        title: 'Ekte bilder av PlixiPlay 15,6"',
        subtitle:
          'Se hvordan vår fysiske 15,6"-skjerm ser ut i bruk — her i familierestaurant og klinikkventerom.',
        menuCaption: 'Spillmeny i familierestaurant (15,6")',
        idleCaption: 'Hvilemodus i venterom (15,6")',
      },
    },
    games: {
      eyebrow: 'Egenutviklet spillbibliotek',
      title: 'Leken moro uten reklame eller nettkrav',
      subtitle:
        'Fordi vi utvikler alle spillene selv, får du en trygg, rask og sammenhengende opplevelse som oppdateres fortløpende.',
      note: 'Under ser du et utvalg av våre 24 tilgjengelige spill. Eget spillbibliotek utvides kontinuerlig.',
      categories: [
        { id: 'all', label: 'Alle kategorier' },
        { id: 'puzzle', label: 'Hjernetrim' },
        { id: 'creative', label: 'Kreativ lek' },
        { id: 'action', label: 'Fart & reaksjon' },
        { id: 'learning', label: 'Læring' },
      ],
      agePrefix: 'Alder',
      safetyPills: [
        'Null reklame',
        'Ingen kjøp i app',
        'Låst kiosk-modus',
        'Kjører lokalt uten Wi-Fi',
      ],
      crew: {
        title: 'Møt PlixiPlay-gjengen',
        subtitle:
          'Våre tre egne maskoter ønsker barna velkommen i spillmenyen og gjør det lekende lett å finne nye favoritter.',
        members: [
          {
            id: 'plixi',
            name: 'Plixi',
            role: 'Leken leder · Hjernetrim & bokstaver',
            bio: 'Den blide gule lederen som guider barna trygt gjennom tall, bokstaver og lure oppgaver i eget tempo.',
          },
          {
            id: 'roxie',
            name: 'Roxie',
            role: 'Energisk racer · Fart & action',
            bio: 'Alltid klar for fart, reaksjonsspill og spennende utfordringer som gir skikkelig mestringsglede.',
          },
          {
            id: 'trixi',
            name: 'Trixi',
            role: 'Nysgjerrig utforsker · Kreativitet',
            bio: 'Elsker farger, tegning og fantasifulle verdener der små kunstnere får skape sine egne eventyr.',
          },
        ],
      },
    },
    branding: {
      eyebrow: 'Skreddersydd merkevare',
      title: 'Gjør spillene til din egen markedsføring',
      subtitle:
        'Vil du at logoen, maskoten eller fargene dine skal møte barna og foreldrene? Prøv forhåndsvisningen under.',
      presetLabel: 'Velg eksempelbedrift:',
      presets: [
        {
          id: 'plixiplay',
          name: 'Standard PlixiPlay',
          brandTitle: 'PlixiPlay Arcade',
          idleText: 'Velkommen! Trykk på skjermen for å spille.',
          gameBanner: 'Trygge, reklamefrie barnespill',
          accent: '#FF5A1F',
          bg: '#FFB703',
          badge: 'Original',
        },
        {
          id: 'dental',
          name: 'Nordic Tannklinikk',
          brandTitle: 'Nordic Smil',
          idleText: 'Velkommen til Nordic Tannklinikk — spill mens du venter!',
          gameBanner: 'Puss & Lek Edition',
          accent: '#0EA5E9',
          bg: '#E0F2FE',
          badge: 'Kundebrandet',
        },
        {
          id: 'hotel',
          name: 'Fjord Hotell',
          brandTitle: 'Fjord Kids Club',
          idleText: 'Velkommen til Fjord Hotell! Frokost serveres 07–10.',
          gameBanner: 'Fjord Maskot-utgave',
          accent: '#10B981',
          bg: '#D1FAE5',
          badge: 'Kundebrandet',
        },
      ],
      tier1Title: 'Skjermsparer, film & menybranding',
      tier1Price: '4 900 kr engangs',
      tier1Desc:
        'Din logo, fargepalett og egen film eller markedsmateriell som skjermsparer når spillene ikke er i bruk — perfekt for kampanjer, åpningstider eller velkomstinfo.',
      tier2Title: 'Branding per spill',
      tier2Price: 'Ta kontakt for pristilbud',
      tier2Desc:
        'Vi integrerer logo, farger eller maskot direkte inne i selve spillene — skreddersydd pris gis på forespørsel basert på antall spill og omfang.',
      cta: 'Beregn branding i kalkulator',
    },
    calculator: {
      eyebrow: 'Transparent prising',
      title: 'Bygg din PlixiPlay-pakke',
      subtitle:
        'Velg mellom forutsigbar månedsleie (as a Service) eller engangskjøp. Sender du forespørsel på flere skjermer, gir vi gjerne et skreddersydd pakketilbud.',
      modeRent: 'PlixiPlay as a Service (Leie)',
      modeRentSub: '36 mnd · Drift, nye spill & byttegaranti inkludert',
      modeBuy: 'Kjøp skjerm',
      modeBuySub: 'Engangsinvestering · Valgfri PlixiCare driftsavtale',
      stepModel: '1. Velg skjermstørrelse og antall',
      quantityLabel: 'Antall skjermer',
      colorLabel: 'Farge på hus & brakett',
      mountLabel: 'Monteringsmåte',
      mountStandardTag: 'Inkludert',
      stepGames: '2. Velg spillpakke',
      stepCare: '3. Drift & trygghet (PlixiCare)',
      careIncludedTitle: 'PlixiCare er inkludert i leieprisen',
      careIncludedDesc:
        'Automatisk fjernstyring (MDM), programvareoppdateringer, nye spill, norsk support og rask byttegaranti.',
      careBuyTitle: 'Legg til PlixiCare driftsavtale',
      careBuyDesc:
        'Fjernovervåkning, automatiske oppdateringer, nye spill etter hvert som de lanseres, samt norsk support og byttegaranti.',
      insightsTitle: 'Legg til PlixiInsights (rapport & auto-plassering)',
      insightsDesc:
        'Få oversikt over hvilke spill og skjermposisjoner som brukes mest, og la mindre spilte spill automatisk løftes til bedre plassering.',
      stepBranding: '4. Valgfri kundebranding',
      menuBrandingTitle: 'Skjerm- & menybranding (engangs)',
      menuBrandingDesc: 'Egen logo, farger og tilpasset skjermsparer med film eller markedsmateriell når ingen spiller.',
      gameBrandingTitle: 'Spill-branding (antall spill som brandes)',
      gameBrandingDesc: 'Tilpasses én gang og gjelder på tvers av alle dine skjermer.',
      gamesCountUnit: 'spill',
      summaryTitle: 'Estimert oppsett',
      summaryModel: 'Maskinvare',
      summaryColor: 'Husfarge',
      summaryMount: 'Montering',
      summaryGames: 'Spillpakke',
      summaryCare: 'Drift (PlixiCare)',
      summaryInsights: 'Innsikt (PlixiInsights)',
      summaryBranding: 'Branding',
      oneTimeLabel: 'Engangskostnad',
      monthlyLabel: 'Månedlig kostnad',
      bindingNote: '36 mnd leieperiode · alt inkludert',
      exVatNote: 'Alle priser er veiledende eks. mva.',
      negotiationNote: 'Flere skjermer eller kjedekunde? Vi tilpasser tilbudet når du tar kontakt.',
      ctaSend: 'Send dette oppsettet for tilbud',
      included: 'Inkludert',
      none: 'Ikke valgt',
      onRequest: 'Pris på forespørsel',
      brandedGamesQuoteNote: 'Pris for spill-branding gis på forespørsel',
    },
    trust: {
      eyebrow: 'Laget for daglig B2B-bruk',
      title: 'Null vedlikehold for deg og dine ansatte',
      items: [
        {
          title: 'Herdet glass & enkel rengjøring',
          desc: 'Front i slitesterkt herdet glass uten støvkanter — tåler sprit og daglig desinfisering.',
        },
        {
          title: 'Låst kiosk-modus',
          desc: 'Barn kommer aldri ut til Android-menyer, nettleser eller innstillinger.',
        },
        {
          title: 'Fungerer både med og uten nett',
          desc: 'Spillene ligger lokalt på skjermen. Koble til Wi-Fi kun når du ønsker oppdateringer.',
        },
        {
          title: 'Norsk support & rask utskifting',
          desc: 'Du snakker direkte med oss i Norge — ikke en supportkø på andre siden av kloden.',
        },
        {
          title: 'Film & markedsmateriell som skjermsparer',
          desc: 'Når ingen spiller, kan skjermen automatisk vise reklamefilm, kampanjer eller velkomstinformasjon.',
        },
        {
          title: 'PlixiInsights: Rapport & auto-plassering',
          desc: 'Se hvilke spill og skjermposisjoner som brukes mest, og aktiver automatisk plassering så alle spill får god synlighet.',
        },
      ],
    },
    faq: {
      eyebrow: 'Ofte stilte spørsmål',
      title: 'Alt du lurer på før bestilling',
      items: [
        {
          q: 'Må skjermene være koblet til internett hele tiden?',
          a: 'Nei. Alle spillene lagres lokalt på skjermen og fungerer 100 % offline. Vi anbefaler likevel å ha skjermene koblet til nett (Wi-Fi eller kabel), slik at dere automatisk mottar fjernoppdateringer, nye spill og enklere fjernsupport.',
        },
        {
          q: 'Hva er forskjellen på Kjøp og PlixiPlay as a Service (Leie)?',
          a: 'Ved leie slipper du stor oppstartsinvestering og får alt inkludert i én fast månedspris (skjerm, drift, nye spill og byttegaranti over 36 mnd). Ved kjøp eier du skjermen selv fra dag én, og kan velge månedlig PlixiCare driftsavtale i tillegg.',
        },
        {
          q: 'Kan vi bytte spill eller oppgradere fra 8 til 24 spill senere?',
          a: 'Ja! Siden hele plattformen er vår egen, kan vi aktivere flere spillpakker eller kundebrandede spill i etterkant uten at du må bytte skjerm.',
        },
        {
          q: 'Hvordan fungerer branding av spillene?',
          a: 'Du sender oss logo og fargeprofil. Vi tilpasser menyen/skjermspareren og/eller legger inn logo og farger direkte i de spillene du ønsker. Betales én gang per brandet spill og kan brukes på alle skjermene deres.',
        },
        {
          q: 'Hva slags strøm og montering trengs?',
          a: 'Skjermene bruker vanlig stikkontakt (230V), og alle 3 størrelser kan brukes med alle 5 monteringsmåter. Veggfeste eller bordfeste er inkludert som standard, mens rygg mot rygg, gulvboltet søylefeste (1 eller 2 skjermer) og frittstående gulvstativ leveres mot pristillegg som avtales ved forespørsel.',
        },
        {
          q: 'Gir dere rabatt ved kjøp eller leie av flere skjermer?',
          a: 'Ja, prisene på nettsiden er veiledende listepriser. Ta kontakt for kjedeløsninger eller flere skjermer, så setter vi sammen et godt pakketilbud.',
        },
      ],
    },
    contact: {
      eyebrow: 'Klar for å se PlixiPlay i aksjon?',
      title: 'Be om tilbud eller digital demo',
      subtitle:
        'Fyll ut skjemaet under med oppsettet ditt, så tar vi kontakt innen én virkedag med et uforpliktende tilbud.',
      companyLabel: 'Bedrift / klinikk',
      nameLabel: 'Kontaktperson',
      emailLabel: 'E-post',
      phoneLabel: 'Telefon (valgfritt)',
      summaryLabel: 'Valgt konfigurasjon fra kalkulator',
      messageLabel: 'Spørsmål eller ønsker (f.eks. feste, branding, antall)',
      messagePlaceholder: 'Fortell gjerne litt om lokalet og når dere ønsker oppstart...',
      submitBtn: 'Send forespørsel',
      mailtoFallback: 'Åpne i e-postprogrammet mitt i stedet',
      directEmailLabel: 'Eller send e-post direkte til',
      successTitle: 'Takk for forespørselen!',
      successDesc:
        'Oppsettet ditt er klargjort. Klikk på knappen under hvis du vil sende det direkte via ditt e-postprogram nå med en gang, eller vent på svar fra oss.',
      sendAnother: 'Lag ny forespørsel',
    },
    footer: {
      tagline: 'Interaktive, reklamefrie barneskjermer for bedrifter.',
      rights: 'Alle rettigheter reservert.',
      linksTitle: 'Snarveier',
      contactTitle: 'Kontakt',
    },
  },
  en: {
    metaTitle: 'PlixiPlay — Interactive Kids Touchscreens for Businesses',
    nav: {
      models: 'Models',
      games: 'Games',
      branding: 'Branding',
      pricing: 'Pricing',
      faq: 'FAQ',
      cta: 'Request Quote',
    },
    hero: {
      eyebrow: 'Nordic B2B solution for family-friendly spaces',
      titleLead: 'Relaxed guests.',
      titleHighlight: 'Happier kids.',
      subtitle:
        'Commercial Android touchscreens in three sizes loaded with a growing library of ad-free, in-house kids games — with optional custom brand integration.',
      primaryCta: 'Configure & price',
      secondaryCta: 'Explore the games',
      trustChips: [
        'In-house kids games',
        '100% ad-free',
        'Works offline',
        'Nordic support & warranty',
      ],
      mockupHeader: 'Tap a game tile to preview',
      mockupTapHint: 'Interactive preview',
      mockupPlaying: 'Now playing',
      mockupBack: 'Back to menu',
      sizeCompareTitle: 'Three screen sizes — same commercial quality',
      sizeCompareSub: 'Click any screen to explore specs & pricing',
    },
    industries: {
      eyebrow: 'Built for family venues',
      title: 'Turn wait time into quality time',
      subtitle:
        'When children are happily engaged, parents can focus on their appointment, meal, or purchase without stress.',
      items: [
        {
          icon: '🦷',
          title: 'Dental & medical clinics',
          desc: 'Reduces pre-appointment anxiety and wipes clean between patients.',
        },
        {
          icon: '🍽️',
          title: 'Restaurants & cafés',
          desc: 'Gives families a relaxed dining experience with zero loose toy clutter.',
        },
        {
          icon: '🚗',
          title: 'Car dealerships & service',
          desc: 'Lets parents focus on advisors while kids play safely nearby.',
        },
        {
          icon: '🏨',
          title: 'Hotels, ferries & travel',
          desc: 'Commercial durability built for high-traffic lobbies and lounges.',
        },
        {
          icon: '🛍️',
          title: 'Retail & shopping centers',
          desc: 'Creates a welcoming family corner that increases dwell time.',
        },
        {
          icon: '✂️',
          title: 'Salons & service desks',
          desc: 'Compact footprints that fit tight spaces with zero maintenance.',
        },
      ],
    },
    models: {
      eyebrow: 'Three commercial sizes',
      title: 'Pick the screen built for your space',
      subtitle:
        'Every unit runs locked-down commercial Android with tempered glass and flexible mounting. All prices ex. VAT.',
      buyLabel: 'Buy from',
      rentLabel: 'Rent (36 mo) from',
      perMonth: '/mo',
      exVat: 'ex. VAT',
      selectBtn: 'Select in calculator',
      mountsTitle: 'Flexible mounting options — available for all 3 sizes',
      mountIncludedBadge: 'Standard · included',
      mountExtraBadge: 'Add-on · on request',
      mounts: [
        {
          title: 'Wall Mount',
          desc: 'Most popular option. Mounted at kid-friendly sitting or standing height, or directly above a counter.',
        },
        {
          title: 'Table Mount',
          desc: 'Mounted straight onto a tabletop or counter when wall space is limited. Minimal footprint.',
        },
        {
          title: 'Back to Back',
          desc: 'Two touchscreens mounted back-to-back on a table or counter for twice the fun from both sides.',
        },
        {
          title: 'Post Mount / Multi-Mount',
          desc: 'One or two pure touchscreens on a floor-bolted post in the middle of the room — zero loose hand controllers.',
        },
        {
          title: 'Freestanding Floor Stand',
          desc: 'Sturdy, movable floor stand with a weighted steel base — no drilling into walls or floors required.',
        },
      ],
      specsNote: 'All 3 sizes support all 5 mounting options · 8, 16, or 24 games',
      colorsTitle: 'Enclosure & bracket colors',
      colorsNote:
        'Choose from 5 included standard colors — or powder-coated in your custom RAL brand color for an additional fee.',
      colorsAllLabel: 'All 5 colors',
      colorsClickHint: 'Click any color below to preview the frame',
      frameStripesNote: 'The diagonal stripes on the bezel showcase all 5 standard frame colors.',
      realHardware: {
        title: 'Real photos of PlixiPlay 15.6"',
        subtitle:
          'See our real 15.6" unit up close in a family burger restaurant and a clinic waiting room.',
        menuCaption: 'Game launcher in family restaurant (15.6")',
        idleCaption: 'Idle screen in waiting room (15.6")',
      },
    },
    games: {
      eyebrow: 'In-house game library',
      title: 'Playful fun with zero ads or Wi-Fi dependency',
      subtitle:
        'Because we build all 24 games in-house, every experience is cohesive, child-safe, responsive, and continuously updated.',
      note: 'Below is a preview from our 24-game library. New titles are added regularly.',
      categories: [
        { id: 'all', label: 'All categories' },
        { id: 'puzzle', label: 'Puzzles' },
        { id: 'creative', label: 'Creative' },
        { id: 'action', label: 'Action' },
        { id: 'learning', label: 'Learning' },
      ],
      agePrefix: 'Ages',
      safetyPills: [
        'Zero ads',
        'No in-app purchases',
        'Locked kiosk mode',
        'Runs 100% offline',
      ],
      crew: {
        title: 'Meet the PlixiPlay Crew',
        subtitle:
          'Our three original mascots greet kids on the home screen and guide them into playful, age-appropriate worlds.',
        members: [
          {
            id: 'plixi',
            name: 'Plixi',
            role: 'Playful leader · Puzzles & letters',
            bio: 'Our cheerful yellow guide who helps kids explore letters, patterns, and brain-teasers at their own pace.',
          },
          {
            id: 'roxie',
            name: 'Roxie',
            role: 'Energetic racer · Action star',
            bio: 'Always ready for high-energy challenges, quick reflexes, and upbeat mini-games full of movement.',
          },
          {
            id: 'trixi',
            name: 'Trixi',
            role: 'Curious explorer · Creative artist',
            bio: 'Loves colors, sketching, and imaginative play — inspiring young creators to experiment and build.',
          },
        ],
      },
    },
    branding: {
      eyebrow: 'Custom Brand Integration',
      title: 'Put your brand inside the play experience',
      subtitle:
        'Want your logo, colors, or mascot to welcome families? Switch presets below to see live customization in action.',
      presetLabel: 'Preview brand preset:',
      presets: [
        {
          id: 'plixiplay',
          name: 'Standard PlixiPlay',
          brandTitle: 'PlixiPlay Arcade',
          idleText: 'Welcome! Tap anywhere to start playing.',
          gameBanner: 'Safe, ad-free kids games',
          accent: '#FF5A1F',
          bg: '#FFB703',
          badge: 'Original',
        },
        {
          id: 'dental',
          name: 'Nordic Dental Clinic',
          brandTitle: 'Nordic Smile',
          idleText: 'Welcome to Nordic Dental — play while you wait!',
          gameBanner: 'Brush & Play Edition',
          accent: '#0EA5E9',
          bg: '#E0F2FE',
          badge: 'Custom Branded',
        },
        {
          id: 'hotel',
          name: 'Fjord Hotel',
          brandTitle: 'Fjord Kids Club',
          idleText: 'Welcome to Fjord Hotel! Breakfast served 07–10.',
          gameBanner: 'Fjord Mascot Edition',
          accent: '#10B981',
          bg: '#D1FAE5',
          badge: 'Custom Branded',
        },
      ],
      tier1Title: 'Screensaver, Video & Menu Branding',
      tier1Price: '€420 one-time',
      tier1Desc:
        'Your logo, brand palette, and custom promotional video or marketing visuals as an idle screensaver when no one is playing.',
      tier2Title: 'Per-Game Branding',
      tier2Price: 'Contact us for pricing',
      tier2Desc:
        'We integrate your logo, brand colors, or mascot directly inside the games — custom pricing is quoted upon request based on scope and number of games.',
      cta: 'Configure branding below',
    },
    calculator: {
      eyebrow: 'Transparent B2B pricing',
      title: 'Build your PlixiPlay package',
      subtitle:
        'Choose between all-inclusive monthly PlixiPlay as a Service or outright purchase. Ordering multiple units? We offer tailored volume pricing.',
      modeRent: 'PlixiPlay as a Service (Rent)',
      modeRentSub: '36 mo · Operations, new games & swap warranty included',
      modeBuy: 'Purchase outright',
      modeBuySub: 'One-time hardware · Optional PlixiCare plan',
      stepModel: '1. Select screen size & quantity',
      quantityLabel: 'Number of screens',
      colorLabel: 'Enclosure & bracket color',
      mountLabel: 'Mounting option',
      mountStandardTag: 'Included',
      stepGames: '2. Choose game pack',
      stepCare: '3. Operations & warranty (PlixiCare)',
      careIncludedTitle: 'PlixiCare is included in your monthly plan',
      careIncludedDesc:
        'Remote device management (MDM), automatic updates, new games, direct support, and fast swap warranty.',
      careBuyTitle: 'Add PlixiCare operations plan',
      careBuyDesc:
        'Remote monitoring, automatic updates, access to new games as we release them, and extended swap warranty.',
      insightsTitle: 'Add PlixiInsights (analytics & auto-placement)',
      insightsDesc:
        'Track which games and screen positions get played most, and automatically rotate less-played games into prime spots.',
      stepBranding: '4. Optional custom branding',
      menuBrandingTitle: 'Screen & menu branding (one-time)',
      menuBrandingDesc: 'Custom logo, brand palette, and video or marketing screensaver when idle.',
      gameBrandingTitle: 'Per-game branding (number of branded games)',
      gameBrandingDesc: 'Configured once and deployed across all your screens.',
      gamesCountUnit: 'games',
      summaryTitle: 'Estimated configuration',
      summaryModel: 'Hardware',
      summaryColor: 'Enclosure color',
      summaryMount: 'Mounting',
      summaryGames: 'Game pack',
      summaryCare: 'Operations (PlixiCare)',
      summaryInsights: 'Analytics (PlixiInsights)',
      summaryBranding: 'Branding',
      oneTimeLabel: 'One-time total',
      monthlyLabel: 'Monthly total',
      bindingNote: '36-month service term · all-inclusive',
      exVatNote: 'All list prices shown ex. VAT.',
      negotiationNote: 'Multi-unit or chain rollout? Request a tailored quote for volume terms.',
      ctaSend: 'Request quote with this setup',
      included: 'Included',
      none: 'None',
      onRequest: 'Custom quote',
      brandedGamesQuoteNote: 'Per-game branding is quoted upon request',
    },
    trust: {
      eyebrow: 'Commercial reliability',
      title: 'Zero daily maintenance for your staff',
      items: [
        {
          title: 'Tempered glass & easy wipe-down',
          desc: 'Flush edge-to-edge tempered glass built to withstand daily sanitizing.',
        },
        {
          title: 'Tamper-proof kiosk lock',
          desc: 'Kids stay inside PlixiPlay — never accessing Android settings or browsers.',
        },
        {
          title: 'Offline-first reliability',
          desc: 'All games run locally on-device. Wi-Fi is only needed for remote updates.',
        },
        {
          title: 'Direct Nordic support & warranty',
          desc: 'Fast, personal support directly from our team without global call-center queues.',
        },
        {
          title: 'Video & promo screensaver',
          desc: 'When no one is playing, the screen doubles as digital signage showing your videos, campaigns, or welcome info.',
        },
        {
          title: 'PlixiInsights: Analytics & auto-placement',
          desc: 'See which games and tile positions perform best, and auto-rotate underplayed games into higher-visibility spots.',
        },
      ],
    },
    faq: {
      eyebrow: 'Frequently asked questions',
      title: 'Everything you need to know',
      items: [
        {
          q: 'Do the screens need constant internet access?',
          a: 'No. Every game runs locally on the device and works 100% offline. However, we recommend keeping the screens connected to the internet (Wi-Fi or Ethernet) so you automatically receive remote updates, new game drops, and seamless remote support.',
        },
        {
          q: 'What is the difference between Purchase and PlixiPlay as a Service?',
          a: 'As a Service spreads the cost over a predictable 36-month subscription with hardware, PlixiCare management, new games, and swap warranty included. Purchasing gives you outright ownership with optional PlixiCare.',
        },
        {
          q: 'Can we upgrade from 8 to 16 or 24 games later?',
          a: 'Yes! Since we own the entire software stack, we can unlock additional game packs or branded games remotely at any time.',
        },
        {
          q: 'How does custom game branding work?',
          a: 'Send us your logo and brand guidelines. We customize the idle screen/menu and/or integrate your brand assets inside your chosen games as a one-time fee reusable across all your units.',
        },
        {
          q: 'How are the screens mounted and powered?',
          a: 'Each unit plugs into a standard power outlet, and all 3 screen sizes support all 5 mounting options. Wall mount or table mount is included as standard, while back-to-back, floor-bolted post/multi-mount (1 or 2 screens), and freestanding floor stands are available at an additional fee quoted upon request.',
        },
        {
          q: 'Do you offer discounts for multiple screens?',
          a: 'Yes — prices shown here are standard list rates. Contact us with your quantity and requirements for a tailored multi-unit quote.',
        },
      ],
    },
    contact: {
      eyebrow: 'Ready to see PlixiPlay in action?',
      title: 'Request a quote or live demo',
      subtitle:
        'Send your selected configuration below and we will reply within one business day with a tailored proposal.',
      companyLabel: 'Company / clinic',
      nameLabel: 'Contact name',
      emailLabel: 'Email',
      phoneLabel: 'Phone (optional)',
      summaryLabel: 'Selected configuration',
      messageLabel: 'Notes or questions (mounting, branding, timeline)',
      messagePlaceholder: 'Tell us briefly about your venue and desired timeline...',
      submitBtn: 'Send quote request',
      mailtoFallback: 'Open in my email client instead',
      directEmailLabel: 'Or email us directly at',
      successTitle: 'Request prepared!',
      successDesc:
        'Your configuration summary is ready. Click below to send it directly via your email client right away, or wait for our follow-up.',
      sendAnother: 'Edit or send another request',
    },
    footer: {
      tagline: 'Interactive, ad-free kids touchscreens for businesses.',
      rights: 'All rights reserved.',
      linksTitle: 'Navigation',
      contactTitle: 'Contact',
    },
  },
};
