export interface NavItemConfig {
  label: string;
  href: string;
}

export interface GridStation {
  id: string;
  name: string;
  city: string;
  highway: string;
  power: string;
  guns: string;
  address: string;
  mapQuery: string;
  lat: number;
  lng: number;
  status?: "LIVE" | "UPCOMING";
  openingMonth?: string;
}

export interface ChargeModeConfig {
  id: "app" | "auto" | "rfid" | "upi";
  tabLabel: string;
  numeral: string;
  title: string;
  description: string;
  footerTag: string;
  footerHighlight: string;
  imageUrl?: string;
  comingSoon?: boolean;
}

export interface ServiceItemConfig {
  num: string;
  title: string;
  text: string;
  icon: "Zap" | "Wrench" | "Activity" | "Handshake" | "Truck" | "Smartphone";
  solidIcon: boolean;
}

export interface StationFormatConfig {
  cls: string;
  name: string;
  where: string;
  offers: string;
  pennantColor: string;
  pennantText: string;
}

export interface ChargingStepConfig {
  step: string;
  text: string;
  icon: "MapPin" | "PlugZap" | "Gauge" | "CheckCircle2";
  discBg: string;
  discInk: string;
}

export interface CounterItemConfig {
  label: string;
  target: number;
  suffix: string;
  variant: 1 | 2 | 3 | 4;
}

export interface PromiseItemConfig {
  num: string;
  title: string;
  line: string;
  icon: "MapPin" | "Zap" | "IndianRupee" | "Activity" | "PhoneCall";
  bgColor: string;
  prevBg: string;
  textDark: boolean;
  accentColor: string;
  alignRight: boolean;
  waveVariant: number;
}

export interface SbiHighlightConfig {
  title: string;
  desc: string;
  icon: "Percent" | "IndianRupee" | "Clock" | "ShieldCheck";
  outerBg: string;
  variant: 1 | 2 | 3 | 4;
}

export interface PartnerModelTierConfig {
  label: string;
  investment: string;
  year1Return: string;
  payback: string;
}

export interface PartnerModelConfig {
  id: string;
  title: string;
  fullName: string;
  whoInvests: string;
  whoOwns: string;
  whoRuns: string;
  investment: string;
  share: string;
  year1Return: string;
  payback: string;
  bestFor: string;
  tiers?: PartnerModelTierConfig[];
  highlight: boolean;
  variant: 1 | 2 | 3 | 4;
}

export interface PartnerStepConfig {
  step: string;
  title: string;
  desc: string;
  icon: "Phone" | "Building2" | "MapPin" | "FileCheck2" | "Wrench" | "CheckCircle2";
  badgeBg: string;
  badgeText: string;
  variant: 1 | 2 | 3 | 4;
}

export interface OpenInvestmentSiteConfig {
  id: string;
  siteName: string;
  district: string;
  siteType: string;
  dailyFootfall: string;
  investment: string;
  model: "FICO" | "FICO-JV";
}

export interface InvestmentBreakdownItemConfig {
  item: string;
  withoutTransformer: number;
  withTransformer: number;
  note: string;
}

export interface FranchiseFaqConfig {
  q: string;
  a: string;
}

export interface DocumentItemConfig {
  doc: string;
  purpose: string;
  cat: "KYC" | "Site & Power" | "Bank Loan" | "Agreement";
}

export interface SocialLinkConfig {
  code: "IG" | "FB" | "IN" | "X" | "YT";
  name: string;
  href: string;
  status: string;
}

export interface AppStoreLinkConfig {
  store: string;
  subtitle: string;
  href: string;
  status: string;
}

export interface ChatbotRuleConfig {
  id: string;
  keywords: string;
  reply: string;
  linkLabel?: string;
  linkHref?: string;
}

export interface SiteContent {
  brand: {
    siteTitle: string;
    siteDescription: string;
    logoDarkUrl: string;
    logoWhiteUrl: string;
    primaryAccent: string;
    deepNavy: string;
    mintAccent: string;
    lightSurface: string;
    skyBlue: string;
  };
  navigation: {
    items: NavItemConfig[];
    chatbotButtonLabel: string;
  };
  home: {
    heroLine1: string;
    heroLine2: string;
    heroLine3: string;
    heroCutout1: string;
    heroCutout2: string;
    heroApplyDesktopLabel: string;
    heroApplyMobileLabel: string;
    heroLink1Label: string;
    heroLink2Label: string;
    heroSubtitle?: string;
    heroImageUrl: string;
    whyEvion: {
      heading: string;
      paragraph: string;
      link1Label: string;
      link2Label: string;
      link3Label?: string;
      link4Label?: string;
      imageUrl: string;
    };
    whatWeDo: {
      heading: string;
      paragraph: string;
      link1Label: string;
      link2Label: string;
      imageUrl: string;
    };
    mosaic: {
      heading?: string;
      card1Title: string;
      card1Subtitle: string;
      card1ImageUrl: string;
      photo1Url: string;
      photo1Alt: string;
      card2Title: string;
      card2Subtitle: string;
      photo2Url: string;
      photo2Alt: string;
      card3Title: string;
      card3Subtitle: string;
      card4Title: string;
      card4Subtitle: string;
      card4ImageUrl: string;
      card5Title?: string;
      card5Subtitle?: string;
    };
    findEvion: {
      heading: string;
      partnerButtonLabel: string;
      stations: GridStation[];
    };
    mindsSection: {
      eyebrow: string;
      titleLine1: string;
      titleLine2: string;
      titleLine3: string;
      subtitle?: string;
      paragraph: string;
      quote?: string;
      ctaLabel: string;
      bannerImageUrl: string;
      founderImageUrl: string;
      founderCaption?: string;
    };
    callBanner: {
      heading: string;
      description: string;
      buttonLabel: string;
    };
    becomeFranchise: {
      eyebrow: string;
      heading: string;
      description: string;
      buttonLabel: string;
    };
    waysToCharge: {
      eyebrow: string;
      heading: string;
      modes: ChargeModeConfig[];
    };
  };
  service: {
    heroEyebrow: string;
    heroTitleMain: string;
    heroTitleHighlight: string;
    heroDescription: string;
    heroBackdropImageUrl: string;
    heroChargerImageUrl: string;
    servicesEyebrow: string;
    servicesHeading: string;
    servicesSubtitle: string;
    servicesList: ServiceItemConfig[];
    formatsEyebrow: string;
    formatsHeading: string;
    stationFormats: StationFormatConfig[];
    hardware: {
      fastSpecTag: string;
      fastTitle: string;
      fastSpecs: string[];
      ultraSpecTag: string;
      ultraTitle: string;
      ultraSpecs: string[];
      chargerImageUrl: string;
      seriesCaption: string;
    };
    howItWorks: {
      eyebrow: string;
      heading: string;
      subtitle: string;
      steps: ChargingStepConfig[];
      paymentsEyebrow: string;
      paymentsHeading: string;
      paymentBadges: string[];
    };
  };
  about: {
    heroEyebrow: string;
    heroTitleMain: string;
    heroTitleHighlight: string;
    heroDescription: string;
    heroStat1Value: string;
    heroStat1Label: string;
    heroStat2Value: string;
    heroStat2Label: string;
    heroStat3Value?: string;
    heroStat3Label?: string;
    heroImageUrl: string;
    heroBookmarkTag: string;
    founder: {
      name: string;
      role: string;
      imageUrl: string;
      photoNote: string;
      linkedinNote: string;
      linkedinHref: string;
      storyEyebrow: string;
      storyHeadingMain: string;
      storyHeadingHighlight: string;
      storyParagraph: string;
      quote: string;
      quoteCite: string;
    };
    atAGlance: {
      eyebrow: string;
      heading: string;
      subtitle: string;
      counters: CounterItemConfig[];
    };
    missionVision: {
      eyebrow: string;
      missionText: string;
      visionEyebrow: string;
      visionText: string;
      brandLineEyebrow: string;
      brandLineMain: string;
      brandLineHighlight: string;
    };
    standFor: {
      eyebrow: string;
      heading: string;
      promises: PromiseItemConfig[];
    };
    ribbons: {
      eyebrow: string;
      line1: string;
      line2: string;
      line3: string;
    };
    copyrightText: string;
  };
  franchise: {
    heroEyebrow: string;
    heroTitleMain: string;
    heroTitleSub: string;
    heroStats: Array<{ val: string; label: string }>;
    sbiMitra: {
      badge: string;
      titleMain: string;
      titleHighlight: string;
      description: string;
      highlights: SbiHighlightConfig[];
      ctaLabel: string;
      smallPrint?: string;
    };
    modelsEyebrow: string;
    modelsHeading: string;
    models: PartnerModelConfig[];
    evionDoes: string[];
    partnerProvides: string[];
    roiDefaults: {
      ficoCapexBase: number;
      ficoCapexTransformer: number;
      jvInvestorRatio: number;
      ficoProfitShare: number;
      jvProfitShare: number;
      defaultVehiclesPerDay: number;
      defaultKwhPerVehicle: number;
      defaultTariff: number;
      loanInterestRatePct: number;
      assuredFirst12MonthsPct: number;
    };
    footnote: string;
    assuredGuaranteeTitle: string;
    assuredGuaranteeText: string;
    stepsEyebrow: string;
    stepsHeading: string;
    steps: PartnerStepConfig[];
    documents: DocumentItemConfig[];
    applyEyebrow: string;
    applyHeading: string;
    applyDescription: string;
    applyDistricts: string[];
    openSites?: OpenInvestmentSiteConfig[];
    investmentBreakdown?: InvestmentBreakdownItemConfig[];
    faqs?: FranchiseFaqConfig[];
  };
  contact: {
    heroEyebrow: string;
    heroTitleMain: string;
    heroTitleHighlight: string;
    kpi1Value: string;
    kpi1Label: string;
    kpi2Value: string;
    kpi2Label: string;
    channelsEyebrow: string;
    channelsHeading: string;
    channelsSubtext: string;
    phoneDisplay: string;
    phoneHref: string;
    whatsappDisplay: string;
    whatsappHref: string;
    emailDisplay: string;
    emailHref: string;
    officeCompany: string;
    officeAddress: string;
    officeNote: string;
    supportTitle: string;
    supportDetail: string;
    mapEmbedUrl: string;
    mapLinkUrl: string;
    socials: SocialLinkConfig[];
    appStores: AppStoreLinkConfig[];
  };
  chatbot: {
    botName: string;
    botSubtitle: string;
    welcomeMessage: string;
    quickPrompts: string[];
    fallbackReply: string;
    rules: ChatbotRuleConfig[];
  };
  footer: {
    companySummary: string;
    networkTitle: string;
    franchiseTitle: string;
    followTitle: string;
    followSubtext: string;
    landCtaLabel: string;
    copyrightText: string;
    legalLinks: Array<{ label: string; href: string }>;
  };
  updatedAt: string;
}

export const DEFAULT_SITE_CONTENT: SiteContent = {
  brand: {
    siteTitle: "EVION Charging | Fast EV Charging Network & Franchise in Kerala",
    siteDescription:
      "Own an EV charging station in Kerala. EVION finds the site, builds it and runs it 24x7.",
    logoDarkUrl: "/images/evion-logo.png",
    logoWhiteUrl: "/images/evion-logo-white.png",
    primaryAccent: "#00b4d8",
    deepNavy: "#06283d",
    mintAccent: "#7ee3ce",
    lightSurface: "#f1f6fa",
    skyBlue: "#7ec8e3",
  },
  navigation: {
    items: [
      { label: "Home", href: "/" },
      { label: "What We Do", href: "/service" },
      { label: "Franchise", href: "/franchise" },
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
    chatbotButtonLabel: "ASK EVION",
  },
  home: {
    heroLine1: "Kerala's next",
    heroLine2: "EV charging station",
    heroLine3: "could be yours",
    heroCutout1: "HOW WILL",
    heroCutout2: "YOU PARTNER?",
    heroApplyDesktopLabel: "APPLY FOR FRANCHISE",
    heroApplyMobileLabel: "APPLY FOR FRANCHISE",
    heroLink1Label: "SEE UPCOMING STATIONS",
    heroLink2Label: "CHECK YOUR RETURNS",
    heroSubtitle:
      "You invest. EVION finds the site, builds the station and runs it 24x7.",
    heroImageUrl: "/images/hero-station-charger-family-v5.jpg",
    whyEvion: {
      heading: "Why EVION?",
      paragraph:
        "EVION is a franchise-first EV charging company from Kerala. Own a station, or co-invest with us. We choose the site on data, build it and run it around the clock, with no staff needed at the station.",
      link1Label: "UNMANNED, MONITORED 24X7",
      link2Label: "30-120KW DUAL GUN CCS FAST CHARGING",
      link3Label: "EVERY SITE SCORED OUT OF 100",
      link4Label: "FOUNDED BY A FRANCHISE OWNER",
      imageUrl: "/images/why-evion-india-gate.jpg",
    },
    whatWeDo: {
      heading: "What We Do",
      paragraph:
        "EVION handles every step of a charging station, from finding the site to running it day and night. Partners invest; we do the rest.",
      link1Label: "TURNKEY SET-UP & 24x7 OPS",
      link2Label: "30-120kW DC & FLEET CHARGING",
      imageUrl: "/images/what-we-do-taj-mahal.jpg",
    },
    mosaic: {
      heading: "EVION Promises",
      card1Title: "Easy to charge",
      card1Subtitle: "Simple, guided charging from plug-in to payment.",
      card1ImageUrl: "/images/evion-station-cafe-plaza-travelers-desktop-wide.jpg",
      photo1Url: "/images/evion-family-fast-charging-2.jpg",
      photo1Alt: "EV Drivers in Kerala",
      card2Title: "Clear pricing",
      card2Subtitle: "Price per kWh shown before you plug in. No hidden costs.",
      photo2Url: "/images/hero-station-charger-mobile-optimized.jpg",
      photo2Alt: "Kerala EV Highway Superhub Corridor",
      card3Title: "Reliable service",
      card3Subtitle: "Stations monitored 24x7 from our central control room.",
      card4Title: "Real support",
      card4Subtitle: "Real people on call, 24x7.",
      card4ImageUrl: "/images/evion-station-evening-travelers-hero-wide.jpg",
      card5Title: "Easy to find",
      card5Subtitle: "Every station on Google Maps and in the EVION app.",
    },
    findEvion: {
      heading: "Find EVION Near You",
      partnerButtonLabel: "Partner Near This Hub",
      stations: [
        {
          id: "kannur",
          name: "EVION Kannur Superhub",
          city: "Kannur",
          highway: "NH-66 Malabar Spine",
          power: "30-120kW DC",
          guns: "2 / 2 Guns Online",
          address: "NH-66 Thazhe Chovva, Kannur, Kerala",
          mapQuery: "Kannur, Kerala",
          lat: 11.8745,
          lng: 75.3704,
          status: "UPCOMING",
          openingMonth: "April 2027",
        },
        {
          id: "kasaragod",
          name: "EVION Kasaragod Hub",
          city: "Kasaragod",
          highway: "NH-66 North Gateway",
          power: "30-120kW DC",
          guns: "2 / 2 Guns Online",
          address: "NH-66 Vidyanagar, Kasaragod, Kerala",
          mapQuery: "Kasaragod, Kerala",
          lat: 12.4996,
          lng: 74.9869,
          status: "UPCOMING",
          openingMonth: "March 2027",
        },
        {
          id: "wayanad",
          name: "EVION Wayanad Gateway",
          city: "Wayanad",
          highway: "NH-766 Foothills",
          power: "30-120kW DC",
          guns: "2 / 2 Guns Online",
          address: "NH-766 Kalpetta Bypass, Wayanad, Kerala",
          mapQuery: "Kalpetta, Wayanad, Kerala",
          lat: 11.6103,
          lng: 76.0828,
          status: "UPCOMING",
          openingMonth: "May 2027",
        },
        {
          id: "kozhikode",
          name: "EVION Malabar Coast Hub",
          city: "Kozhikode",
          highway: "NH-66 Malabar Spine",
          power: "30-120kW DC",
          guns: "2 / 2 Guns Online",
          address: "Beach Road & Mini Bypass, Kozhikode, Kerala",
          mapQuery: "Kozhikode, Kerala",
          lat: 11.2588,
          lng: 75.7804,
          status: "UPCOMING",
          openingMonth: "April 2027",
        },
        {
          id: "malappuram",
          name: "EVION Malappuram Hub",
          city: "Malappuram",
          highway: "NH-66 Corridor",
          power: "30-120kW DC",
          guns: "2 / 2 Guns Online",
          address: "NH-66 Kottakkal Junction, Malappuram, Kerala",
          mapQuery: "Malappuram, Kerala",
          lat: 11.0046,
          lng: 76.0044,
          status: "UPCOMING",
          openingMonth: "March 2027",
        },
        {
          id: "palakkad",
          name: "EVION Palakkad Gateway",
          city: "Palakkad",
          highway: "NH-544 Gateway",
          power: "180kW DC",
          guns: "3 / 4 Guns Online",
          address: "NH-544 Chandranagar Bypass, Palakkad, Kerala",
          mapQuery: "Palakkad, Kerala",
          lat: 10.7867,
          lng: 76.6548,
          status: "UPCOMING",
          openingMonth: "June 2027",
        },
        {
          id: "thrissur",
          name: "EVION Mannuthy Superhub",
          city: "Thrissur",
          highway: "NH-544 Corridor",
          power: "180kW DC",
          guns: "4 / 4 Guns Online",
          address: "Highway Food Street Complex, Mannuthy, Thrissur",
          mapQuery: "Mannuthy, Thrissur, Kerala",
          lat: 10.5303,
          lng: 76.265,
          status: "UPCOMING",
          openingMonth: "June 2027",
        },
        {
          id: "ernakulam",
          name: "EVION Superhub Edappally",
          city: "Ernakulam",
          highway: "NH-66 / NH-544 Junction",
          power: "180kW DC",
          guns: "3 / 4 Guns Online",
          address: "Near Lulu Mall, Edappally, Kochi, Ernakulam",
          mapQuery: "Edappally, Kochi, Ernakulam, Kerala",
          lat: 10.0261,
          lng: 76.3125,
          status: "UPCOMING",
          openingMonth: "July 2027",
        },
        {
          id: "idukki",
          name: "EVION Tea Highlands Hub",
          city: "Idukki",
          highway: "NH-85 Hill Corridor",
          power: "60kW DC + 22kW AC",
          guns: "2 / 3 Guns Online",
          address: "Munnar Corridor, Idukki, Kerala",
          mapQuery: "Munnar, Idukki, Kerala",
          lat: 10.0889,
          lng: 77.0595,
          status: "UPCOMING",
          openingMonth: "August 2027",
        },
        {
          id: "kottayam",
          name: "EVION Kottayam Hub",
          city: "Kottayam",
          highway: "MC Road Spine",
          power: "30-120kW DC",
          guns: "2 / 2 Guns Online",
          address: "MC Road Nagampadam, Kottayam, Kerala",
          mapQuery: "Kottayam, Kerala",
          lat: 9.5916,
          lng: 76.5222,
          status: "UPCOMING",
          openingMonth: "August 2027",
        },
        {
          id: "alappuzha",
          name: "EVION Cherthala Waypoint",
          city: "Alappuzha",
          highway: "NH-66 Coastal Route",
          power: "30-120kW DC",
          guns: "2 / 2 Guns Online",
          address: "NH-66 Cherthala Bypass, Alappuzha, Kerala",
          mapQuery: "Alappuzha, Kerala",
          lat: 9.6836,
          lng: 76.336,
          status: "UPCOMING",
          openingMonth: "September 2027",
        },
        {
          id: "pathanamthitta",
          name: "EVION Pathanamthitta Hub",
          city: "Pathanamthitta",
          highway: "Central Travancore Route",
          power: "30-120kW DC",
          guns: "2 / 2 Guns Online",
          address: "TK Road Junction, Pathanamthitta, Kerala",
          mapQuery: "Pathanamthitta, Kerala",
          lat: 9.2648,
          lng: 76.787,
          status: "UPCOMING",
          openingMonth: "September 2027",
        },
        {
          id: "kollam",
          name: "EVION Kollam Coastal Hub",
          city: "Kollam",
          highway: "NH-66 Bypass",
          power: "30-120kW DC",
          guns: "2 / 2 Guns Online",
          address: "Chinnakada NH-66 Bypass, Kollam, Kerala",
          mapQuery: "Kollam, Kerala",
          lat: 8.8932,
          lng: 76.6141,
          status: "UPCOMING",
          openingMonth: "October 2027",
        },
        {
          id: "thiruvananthapuram",
          name: "EVION Flagship Technopark",
          city: "Thiruvananthapuram",
          highway: "NH-66 Bypass",
          power: "180kW DC",
          guns: "3 / 4 Guns Online",
          address: "Opposite Technopark Phase 3 Gate, Thiruvananthapuram",
          mapQuery: "Technopark Phase 3, Thiruvananthapuram, Kerala",
          lat: 8.5499,
          lng: 76.8794,
          status: "UPCOMING",
          openingMonth: "October 2027",
        },
      ],
    },
    mindsSection: {
      eyebrow: "BORN IN KERALA • GROWING ACROSS INDIA",
      titleLine1: "THE MIND",
      titleLine2: "BEHIND",
      titleLine3: "EVION",
      subtitle: "IN BUSINESS AT 18. NOW BUILDING FOR INDIA.",
      paragraph:
        "Sayanth Suresh K started his first business in 2021, in clothing retail. A mechanical engineer by training, he chose to build companies of his own. While running his stores, he saw what was coming next: electric vehicles, and the charging stations they would need. That is how EVION began in Kerala. The goal is 500 stations across India in five years.",
      quote: "Building businesses today. Powering India's electric future tomorrow.",
      ctaLabel: "MEET OUR FOUNDER",
      bannerImageUrl: "/images/the-states-network-banner-evion.jpg",
      founderImageUrl: "/images/evion-founder-portrait-v2.jpg",
      founderCaption: "Sayanth Suresh K, Founder & Managing Director",
    },
    callBanner: {
      heading: "EVERY DRIVER ANSWERS THE CALL",
      description:
        "In everything we make, deploy, and power, we are answering a call to unlock zero-emission travel across Kerala.",
      buttonLabel: "PARTNER WITH EVION",
    },
    becomeFranchise: {
      eyebrow: "PARTNER WITH EVION",
      heading: "Become a Franchise",
      description:
        "Own a fast-charging EV hub across Kerala with turnkey setup, 24x7 central monitoring, and flexible FICO, FICO-JV, and COCO site-lease partnership models.",
      buttonLabel: "EXPLORE FRANCHISE",
    },
    waysToCharge: {
      eyebrow: "WAYS TO CHARGE • MOBILE APP READY AT LAUNCH",
      heading: "Plug In. Tap. Or Go.",
      modes: [
        {
          id: "app",
          tabLabel: "Mobile App",
          numeral: "01",
          title: "MOBILE APP",
          description: "Select The Charger Connect Your Vehicle. Click Start Charging.",
          footerTag: "Launch Day Ready",
          footerHighlight: "• EVION App",
          imageUrl: "/images/evion-mobile-app-transparent.png",
          comingSoon: false,
        },
        {
          id: "auto",
          tabLabel: "Auto Charge",
          numeral: "02",
          title: "JUST - PLUG & CHARGE",
          description: "Avoid The Hassle Just Start Charging!",
          footerTag: "Coming soon",
          footerHighlight: "• Phase 2 Rollout",
          comingSoon: true,
        },
        {
          id: "rfid",
          tabLabel: "RFID Card",
          numeral: "03",
          title: "RFID CARD",
          description: "Connect Your Vehicle. Tap Your RFID Card To Start.",
          footerTag: "Coming soon",
          footerHighlight: "• Fleet Cards",
          imageUrl: "/images/evion-rfid-card-transparent.png",
          comingSoon: true,
        },
        {
          id: "upi",
          tabLabel: "UPI QR",
          numeral: "04",
          title: "UPI QR",
          description: "Scan The Charger QR. Pay Instantly Using Any UPI App.",
          footerTag: "Coming soon",
          footerHighlight: "• QR Scan & Pay",
          comingSoon: true,
        },
      ],
    },
  },
  service: {
    heroEyebrow: "WHAT WE DO",
    heroTitleMain: "Turnkey EV charging,",
    heroTitleHighlight: "handled end-to-end.",
    heroDescription:
      "EVION handles every step of a charging station, from finding the site to running it day and night. Partners invest; we do the rest.",
    heroBackdropImageUrl: "/images/evion-station-cafe-plaza-travelers-desktop-wide.jpg",
    heroChargerImageUrl: "/images/evion-dc-dual-gun-charger.png",
    servicesEyebrow: "END-TO-END CAPABILITIES",
    servicesHeading: "Our Services",
    servicesSubtitle:
      "Six core pillars powering every EVION charging hub across Kerala and India.",
    servicesList: [
      {
        num: "01",
        title: "Public DC fast charging",
        text: "30-120 kW charging for cars, taxis and fleets at highway, city and destination sites.",
        icon: "Zap",
        solidIcon: true,
      },
      {
        num: "02",
        title: "Turnkey station set-up",
        text: "Site study, design, approvals, installation and commissioning through our charging network partner.",
        icon: "Wrench",
        solidIcon: false,
      },
      {
        num: "03",
        title: "24x7 network operations",
        text: "Our central control room watches every charger, every session and every fault, around the clock.",
        icon: "Activity",
        solidIcon: false,
      },
      {
        num: "04",
        title: "Franchise and investment models",
        text: "Own a station, co-invest with EVION, or invest in an EVION-owned station.",
        icon: "Handshake",
        solidIcon: false,
      },
      {
        num: "05",
        title: "Fleet and corporate charging",
        text: "Charging plans and bulk arrangements for taxi, delivery, logistics and corporate fleets.",
        icon: "Truck",
        solidIcon: false,
      },
      {
        num: "06",
        title: "EVION app",
        text: "Find a station, check availability, start charging and pay in one app.",
        icon: "Smartphone",
        solidIcon: false,
      },
    ],
    formatsEyebrow: "STATION FORMATS",
    formatsHeading: "Four Station Formats",
    stationFormats: [
      {
        cls: "A",
        name: "EVION Hub",
        where: "Large sites on highways and city edges",
        offers: "Charging plus food court, shops, ATM and parking",
        pennantColor: "#00b4d8",
        pennantText: "#ffffff",
      },
      {
        cls: "B",
        name: "EVION Express",
        where: "Roadside, city and highway-edge sites",
        offers: "Fast charging, petrol-pump style, open to all",
        pennantColor: "#0086a8",
        pennantText: "#ffffff",
      },
      {
        cls: "C",
        name: "Host Premises",
        where: "Malls, hotels, offices, hospitals, apartments",
        offers: "Charging while you dine, shop, stay or work",
        pennantColor: "#00b4d8",
        pennantText: "#ffffff",
      },
      {
        cls: "D",
        name: "Fleet & Depot",
        where: "Taxi, delivery and bus depots",
        offers: "High-power and overnight charging for fleets",
        pennantColor: "#0086a8",
        pennantText: "#ffffff",
      },
    ],
    hardware: {
      fastSpecTag: "STANDARD EVION STATION",
      fastTitle: "Fast Charging",
      fastSpecs: [
        "30-120 kW DC fast charger",
        "Dual gun CCS2",
        "500 sq.ft. bay",
        "Canopy",
        "Metering and distribution panels",
        "CCTV surveillance",
        "Battery back-up",
        "EVION branding",
        "160 kVA transformer (where site needs one)",
      ],
      ultraSpecTag: "",
      ultraTitle: "Ultra Fast Charging",
      ultraSpecs: [
        "180–360 kW fast charger",
        "Metering and distribution panels",
        "Canopy",
        "1000+ sq.ft. bay",
        "CCTV surveillance",
        "Battery back-up",
        "EVION branding",
      ],
      chargerImageUrl: "/images/evion-dc-dual-gun-charger.png",
      seriesCaption: "EVION DC Hardware Series",
    },
    howItWorks: {
      eyebrow: "DRIVER EXPERIENCE",
      heading: "How charging works",
      subtitle: "Four simple steps from arrival to departure.",
      steps: [
        {
          step: "1",
          text: "Find a station in the EVION app.",
          icon: "MapPin",
          discBg: "#00b4d8",
          discInk: "#ffffff",
        },
        {
          step: "2",
          text: "Plug in and scan or tap Start.",
          icon: "PlugZap",
          discBg: "#06283d",
          discInk: "#7ee3ce",
        },
        {
          step: "3",
          text: "Watch the charge live in the app.",
          icon: "Gauge",
          discBg: "#ffffff",
          discInk: "#06283d",
        },
        {
          step: "4",
          text: "Pay in the app and drive on.",
          icon: "CheckCircle2",
          discBg: "#0086a8",
          discInk: "#ffffff",
        },
      ],
      paymentsEyebrow: "COMPATIBILITY & CHECKOUT",
      paymentsHeading: "Accepted connectors and payment methods",
      paymentBadges: ["CCS2", "UPI", "GPay", "PhonePe", "Cards"],
    },
  },
  about: {
    heroEyebrow: "WHO WE ARE",
    heroTitleMain: "A charging network",
    heroTitleHighlight: "built with its partners.",
    heroDescription:
      "EVION Charging Private Limited is a Kerala-based EV charging company. We design, install, run and monitor DC fast-charging stations, so EV drivers can charge with confidence and partners can own a share of India's charging network. We start in Kerala and grow one city and one corridor at a time.",
    heroStat1Value: "25 STATIONS",
    heroStat1Label: "KERALA, YEAR 1 TARGET",
    heroStat3Value: "500 STATIONS",
    heroStat3Label: "INDIA, YEAR 5 TARGET",
    heroStat2Value: "30-120 kW DC",
    heroStat2Label: "UNMANNED, MONITORED 24X7",
    heroImageUrl: "/images/evion-station-family-hub.jpg",
    heroBookmarkTag: "Charge Ahead, Together.",
    founder: {
      name: "Sayanth Suresh K",
      role: "Founder & Managing Director",
      imageUrl: "/images/evion-founder-portrait-v2.jpg",
      photoNote: "",
      linkedinNote: "LinkedIn Profile",
      linkedinHref: "",
      storyEyebrow: "OUR STORY",
      storyHeadingMain: "Franchise discipline, built for",
      storyHeadingHighlight: "EV charging.",
      storyParagraph:
        "EVION was founded by Sayanth Suresh K, a mechanical engineer who chose entrepreneurship straight after his degree. He began in retail in 2021 and runs two FirstCry (Brainbees) franchise outlets. Operating those franchises showed him how a well-run partner model can scale, and where EV drivers were being let down. EVION brings that franchise discipline to EV charging.",
      quote: "Building businesses today. Powering India's electric future tomorrow.",
      quoteCite: "— Sayanth Suresh K, Founder & Managing Director",
    },
    atAGlance: {
      eyebrow: "COMPANY FACTS STRIP",
      heading: "At a Glance",
      subtitle: "EVION Charging Private Limited • Kerala, India",
      counters: [
        { label: "Stations, Year 1 target", target: 25, suffix: "", variant: 1 },
        { label: "Monitoring", target: 24, suffix: "x7", variant: 2 },
        { label: "Team members at launch", target: 15, suffix: "", variant: 3 },
        { label: "Kerala districts in Phase 1", target: 14, suffix: "", variant: 4 },
      ],
    },
    missionVision: {
      eyebrow: "02 • MISSION, VISION AND VALUES",
      missionText:
        "To build an EV charging network people can trust: stations that are easy to find, easy to use, clearly priced and always supported, run in partnership with local investors and site owners.",
      visionEyebrow: "SCALE ROADMAP",
      visionText:
        "To become India's most reliable partner-owned EV charging network, growing from 25 stations in Kerala to 500 stations across India.",
      brandLineEyebrow: "BRAND LINE",
      brandLineMain: "Charge Ahead,",
      brandLineHighlight: "Together.",
    },
    standFor: {
      eyebrow: "OUR FIVE PROMISES",
      heading: "What we stand for",
      promises: [
        {
          num: "01",
          title: "Easy to find",
          line: "Every station verified on Google Maps and in the EVION app.",
          icon: "MapPin",
          bgColor: "#ffffff",
          prevBg: "#ffffff",
          textDark: true,
          accentColor: "#00b4d8",
          alignRight: false,
          waveVariant: 0,
        },
        {
          num: "02",
          title: "Easy to charge",
          line: "Simple, guided charging from plug-in to payment.",
          icon: "Zap",
          bgColor: "#f1f6fa",
          prevBg: "#ffffff",
          textDark: true,
          accentColor: "#00b4d8",
          alignRight: true,
          waveVariant: 1,
        },
        {
          num: "03",
          title: "Clear pricing",
          line: "Price per kWh shown before you plug in. No hidden costs.",
          icon: "IndianRupee",
          bgColor: "#dff4f9",
          prevBg: "#f1f6fa",
          textDark: true,
          accentColor: "#065f73",
          alignRight: false,
          waveVariant: 2,
        },
        {
          num: "04",
          title: "Reliable service",
          line: "Stations monitored 24x7 from our central control room.",
          icon: "Activity",
          bgColor: "#7ee3ce",
          prevBg: "#dff4f9",
          textDark: true,
          accentColor: "#06283d",
          alignRight: true,
          waveVariant: 3,
        },
        {
          num: "05",
          title: "Real support",
          line: "Real people on call, 24x7.",
          icon: "PhoneCall",
          bgColor: "#00b4d8",
          prevBg: "#7ee3ce",
          textDark: false,
          accentColor: "#ffffff",
          alignRight: false,
          waveVariant: 4,
        },
      ],
    },
    ribbons: {
      eyebrow: "CHARGE WHILE YOU...",
      line1: "Charge while you dine.",
      line2: "Charge while you shop.",
      line3: "Charge while you stay.",
    },
    copyrightText: "© 2026 EVION Charging Private Limited. All rights reserved.",
  },
  franchise: {
    heroEyebrow: "PARTNER WITH EVION • FRANCHISE & INVEST",
    heroTitleMain: "Own an EV charging station.",
    heroTitleSub: "We build it, run it and keep it charging.",
    heroStats: [
      { val: "₹17.5 L", label: "FICO INVESTMENT • 30-120 KW STATION, WITHOUT TRANSFORMER" },
      { val: "12–16 Wks", label: "Site to Live Hub" },
    ],
    sbiMitra: {
      badge: "SBI EV MITRA SCHEME • ABOVE ₹10 LAKH – ₹5 CRORE",
      titleMain: "Need a bank loan?",
      titleHighlight: "We help you apply for SBI's EV Mitra loan.",
      description:
        "Whether you're setting up your first EV charging station or expanding your commercial portfolio, EVION assists partners with project reports and loan application support under State Bank of India's EV Mitra scheme — covering loans above ₹10 lakh, up to ₹5 crore.",
      highlights: [
        {
          icon: "IndianRupee",
          title: "Above ₹10L – ₹5 Cr",
          desc: "Above ₹10 lakh, up to ₹5 crore",
          variant: 1,
          outerBg: "bg-[#00b4d8]",
        },
        {
          icon: "Percent",
          title: "From 7.50% / yr",
          desc: "From 7.50% a year (SBI rate from 15 October 2026)",
          variant: 2,
          outerBg: "bg-[#06283d]",
        },
        {
          icon: "ShieldCheck",
          title: "Up to 75%",
          desc: "Up to 75%. You bring at least 25%.",
          variant: 3,
          outerBg: "bg-[#00b4d8]",
        },
        {
          icon: "Clock",
          title: "Up to 8 Years",
          desc: "Up to 8 years, including a moratorium of up to 9 months",
          variant: 4,
          outerBg: "bg-[#06283d]",
        },
      ],
      ctaLabel: "Contact Us",
      smallPrint:
        "Rates and terms are set by SBI and can change. Loan approval is at the bank's discretion.",
    },
    modelsEyebrow: "CHOOSE YOUR STRUCTURE",
    modelsHeading: "Partner Models & Breakdown",
    models: [
      {
        id: "FICO",
        title: "FICO",
        fullName: "Franchise Invested, Company Operated",
        whoInvests: "Franchisee, 100%",
        whoOwns: "Franchisee",
        whoRuns: "EVION",
        investment: "Without transformer: ₹17.5 L | With transformer: ₹24.0 L",
        share: "80% of station profit",
        year1Return: "15.7% / 8.6%",
        payback: "4 years 1 month / 5 years 5 months",
        bestFor: "Investors with own land or a site",
        tiers: [
          {
            label: "Without transformer",
            investment: "₹17.5 L",
            year1Return: "15.7%",
            payback: "4 years 1 month",
          },
          {
            label: "With transformer",
            investment: "₹24.0 L",
            year1Return: "8.6%",
            payback: "5 years 5 months",
          },
        ],
        highlight: true,
        variant: 1,
      },
      {
        id: "FICO-JV",
        title: "FICO-JV (70:30)",
        fullName: "FICO Joint Venture",
        whoInvests: "Investor 70%, EVION 30%",
        whoOwns: "Investor and EVION",
        whoRuns: "EVION",
        investment: "Without transformer: ₹12.25 L | With transformer: ₹16.80 L",
        share: "56% of station profit",
        year1Return: "17.2% / 10.0%",
        payback: "3 years 11 months / 5 years 2 months",
        bestFor: "Investors who want EVION to co-invest",
        tiers: [
          {
            label: "Without transformer",
            investment: "₹12.25 L",
            year1Return: "17.2%",
            payback: "3 years 11 months",
          },
          {
            label: "With transformer",
            investment: "₹16.80 L",
            year1Return: "10.0%",
            payback: "5 years 2 months",
          },
        ],
        highlight: false,
        variant: 2,
      },
      {
        id: "COCO",
        title: "COCO",
        fullName: "Company Owned, Company Operated",
        whoInvests: "EVION",
        whoOwns: "EVION",
        whoRuns: "EVION",
        investment: "EVION's own stations",
        share: "Site Lease",
        year1Return: "",
        payback: "",
        bestFor: "EVION's own stations. Have land on a good road? Lease it to us.",
        highlight: false,
        variant: 3,
      },
    ],
    evionDoes: [
      "Site study and feasibility",
      "Design and approvals",
      "Installation via network partner",
      "Branding and launch",
      "App listing and payments",
      "24x7 monitoring & fault response",
      "Monthly statement & settlement",
      "Bank finance help (SBI EV Mitra)",
    ],
    partnerProvides: [
      "The capital investment (or co-investment under FICO-JV)",
      "The site or land (or EVION finds a qualified site for you)",
      "Electricity connection in the partner's name where required",
    ],
    roiDefaults: {
      ficoCapexBase: 1750000,
      ficoCapexTransformer: 2400000,
      jvInvestorRatio: 0.7,
      ficoProfitShare: 0.8,
      jvProfitShare: 0.56,
      defaultVehiclesPerDay: 6,
      defaultKwhPerVehicle: 35,
      defaultTariff: 23,
      loanInterestRatePct: 8,
      assuredFirst12MonthsPct: 10,
    },
    footnote:
      "*Standard 30-120 kW station without transformer, 6 vehicles a day in Year 1, after depreciation, 8% loan interest and 25% tax. 20% of station profit goes to the land owner.",
    assuredGuaranteeTitle: "Minimum return, first 12 months (after legal clearance):",
    assuredGuaranteeText:
      "EVION assures every FICO and FICO-JV investor a minimum return of 10% of the investment for the first 12 months, or the actual return, whichever is higher (excluding taxes and statutory charges).",
    stepsEyebrow: "12 TO 16 WEEKS AFTER SITE APPROVAL",
    stepsHeading: "How to Become a Partner",
    steps: [
      {
        step: "01",
        title: "Enquire",
        desc: "Fill in the form; our CRM team calls you within 24 hours.",
        icon: "Phone",
        badgeBg: "#00b4d8",
        badgeText: "#ffffff",
        variant: 1,
      },
      {
        step: "02",
        title: "Choose a model",
        desc: "We explain FICO and FICO-JV and share a station proposal.",
        icon: "Building2",
        badgeBg: "#00b4d8",
        badgeText: "#ffffff",
        variant: 2,
      },
      {
        step: "03",
        title: "Site check",
        desc: "Our team checks plot visibility, highway access, and power feasibility.",
        icon: "MapPin",
        badgeBg: "#00b4d8",
        badgeText: "#ffffff",
        variant: 3,
      },
      {
        step: "04",
        title: "Agreement",
        desc: "Sign the franchise agreement and complete KYC and loan documentation.",
        icon: "FileCheck2",
        badgeBg: "#06283d",
        badgeText: "#ffffff",
        variant: 4,
      },
      {
        step: "05",
        title: "Build",
        desc: "Design, DISCOM approval, installation and testing by our network partner.",
        icon: "Wrench",
        badgeBg: "#06283d",
        badgeText: "#ffffff",
        variant: 1,
      },
      {
        step: "06",
        title: "Go live",
        desc: "Launch, app listing and 24x7 monitoring with monthly statement & settlement.",
        icon: "CheckCircle2",
        badgeBg: "#06283d",
        badgeText: "#ffffff",
        variant: 2,
      },
    ],
    documents: [
      { doc: "PAN and Aadhaar of the applicant", purpose: "KYC", cat: "KYC" },
      { doc: "Address proof and passport-size photo", purpose: "KYC", cat: "KYC" },
      { doc: "Land ownership deed or registered lease (if you have a site)", purpose: "Site", cat: "Site & Power" },
      { doc: "Latest electricity bill and connection details for the site", purpose: "Power", cat: "Site & Power" },
      { doc: "Site photos and Google Maps location pin", purpose: "Site check", cat: "Site & Power" },
      { doc: "Bank statements, last 6 months", purpose: "Bank loan", cat: "Bank Loan" },
      { doc: "Income tax returns, last 2 to 3 years", purpose: "Bank loan", cat: "Bank Loan" },
      { doc: "GST and business registration (if a firm or company)", purpose: "Agreement", cat: "Agreement" },
    ],
    applyEyebrow: "PARTNER ONBOARDING",
    applyHeading: "Apply to Partner",
    applyDescription:
      "Share your details and site preference. Our franchise specialists score your location and reach out within 24 hours.",
    applyDistricts: [
      "Malappuram (First Launch Phase)",
      "Kasaragod (First Launch Phase)",
      "Kannur",
      "Kozhikode",
      "Wayanad",
      "Palakkad",
      "Thrissur",
      "Ernakulam (Kochi)",
      "Idukki",
      "Kottayam",
      "Alappuzha",
      "Pathanamthitta",
      "Kollam",
      "Thiruvananthapuram",
    ],
    openSites: [
      {
        id: "site-kottakkal",
        siteName: "NH-66 Kottakkal Highway Plaza",
        district: "Malappuram (First Launch Phase)",
        siteType: "Highway Food & Transit Stop",
        dailyFootfall: "4,200+ vehicles/day (est. 6–10 EVs/day)",
        investment: "₹17.5 L (without transformer)",
        model: "FICO",
      },
      {
        id: "site-kasaragod",
        siteName: "NH-66 Vidyanagar Corridor Bay",
        district: "Kasaragod (First Launch Phase)",
        siteType: "Roadside Commercial Forecourt",
        dailyFootfall: "3,400+ vehicles/day (est. 6–8 EVs/day)",
        investment: "₹12.25 L (70% FICO-JV share)",
        model: "FICO-JV",
      },
      {
        id: "site-kozhikode",
        siteName: "Thondayad Bypass Retail Hub",
        district: "Kozhikode",
        siteType: "Retail & Hospitality Complex",
        dailyFootfall: "5,100+ vehicles/day (est. 8–12 EVs/day)",
        investment: "₹24.0 L (with transformer)",
        model: "FICO",
      },
      {
        id: "site-kannur",
        siteName: "Koothuparamba–Kannur Arterial Bay",
        district: "Kannur",
        siteType: "Commercial Petrol-Style Forecourt",
        dailyFootfall: "3,100+ vehicles/day (est. 6–9 EVs/day)",
        investment: "₹16.80 L (70% FICO-JV, w/ transformer)",
        model: "FICO-JV",
      },
    ],
    investmentBreakdown: [
      {
        item: "30-120 kW Turnkey Station Package",
        withoutTransformer: 1750000,
        withTransformer: 1750000,
        note: "One 30-120 kW dual-gun CCS2 charger, 500 sq.ft. bay canopy, metering/distribution panels, CCTV, battery back-up & EVION branding",
      },
      {
        item: "160 kVA Transformer & HT Grid Hookup",
        withoutTransformer: 0,
        withTransformer: 650000,
        note: "Included where the site requires a dedicated 160 kVA transformer",
      },
    ],
    faqs: [
      {
        q: "How much do I invest?",
        a: "Under FICO (100% partner investment), total investment is ₹17,50,000 (₹17.5 L) without a transformer—covering the 30-120 kW dual-gun CCS2 station package, 500 sq.ft. bay canopy, metering/distribution panels, CCTV, battery back-up, and EVION branding—or ₹24,00,000 (₹24.0 L) where a 160 kVA transformer is needed. Under FICO-JV (70:30), your 70% share is ₹12.25 L without a transformer or ₹16.80 L with one.",
      },
      {
        q: "Do I need staff?",
        a: "No. EVION stations operate unmanned around the clock and are monitored 24x7 from our central control room. Drivers self-serve via the EVION app, UPI QR, Auto Charge, or RFID card while our operations desk handles monitoring and maintenance coordination.",
      },
      {
        q: "Do I need my own land?",
        a: "No. Having your own land is optional—if you do not have a site, EVION identifies high-potential locations scored out of 100 for FICO and FICO-JV partners. Conversely, if you have highway land and prefer not to invest in chargers, you can lease it to EVION under COCO.",
      },
      {
        q: "What return can I expect?",
        a: "At 6 vehicles a day (35 kWh each at ₹23/kWh), an 8% bank loan, 10% p.a. asset depreciation, and 25% tax, estimated Year-1 after-tax partner return is 15.7% (₹22,960/month, 49-month payback) for FICO without a transformer, and 17.2% (47-month payback) for FICO-JV without a transformer. With a transformer, Year-1 return is 8.6% (65-month payback) for FICO and 10.0% (62-month payback) for FICO-JV.",
      },
      {
        q: "Can I take a bank loan?",
        a: "Yes. We assist partners in applying under SBI's EV Mitra loan scheme for amounts above ₹10 lakh up to ₹5 crore, with interest starting from 7.50% a year (SBI rate from 15 October 2026), financing up to 75% (you bring at least 25%), and tenure up to 8 years including a moratorium of up to 9 months. Approval and rates remain at the bank's discretion.",
      },
      {
        q: "How am I paid?",
        a: "All charging transactions paid through the EVION app, UPI, or RFID are tracked digitally. Your partner share (80% of station profit under FICO or 56% under FICO-JV) is settled directly to your registered bank account every month alongside a transparent itemized statement.",
      },
    ],
  },
  contact: {
    heroEyebrow: "CONTACT EVION • SUPPORT & HEAD OFFICE",
    heroTitleMain: "Talk to Our Team.",
    heroTitleHighlight: "24x7 Network Support & Partner Desk.",
    kpi1Value: "24x7 Desk",
    kpi1Label: "24x7 Customer Support",
    kpi2Value: "< 24 Hours",
    kpi2Label: "Franchise Callback SLA",
    channelsEyebrow: "DIRECT CHANNELS",
    channelsHeading: "Reach Us Directly",
    channelsSubtext:
      "Connect with EVION across our 24x7 support desk, franchise advisory team, and official channels.",
    phoneDisplay: "+91 6238-887611",
    phoneHref: "tel:+916238887611",
    whatsappDisplay: "+91 6238-887611",
    whatsappHref: "https://wa.me/916238887611",
    emailDisplay: "Info@evioncharging.com",
    emailHref: "mailto:Info@evioncharging.com",
    officeCompany: "EVION Charging Private Limited",
    officeAddress:
      "Building No./Flat No.: 5/324, Road/Street: T C ROAD, Nearby Landmark: NEAR RELIANCE PETROL BUNK, Locality/Sub Locality: KOOTHUPARAMBA, City/Town/Village: Koothuparamba, District: Kannur, State: Kerala, PIN Code: 670643",
    officeNote: "",
    supportTitle: "24x7 Customer Support",
    supportDetail: "Active Around the Clock (Charger Support)",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=T%20C%20Road,%20Koothuparamba,%20Kannur,%20Kerala%20670643&t=&z=15&ie=UTF8&iwloc=&output=embed",
    mapLinkUrl:
      "https://maps.google.com/?q=5%2F324+T+C+Road+Near+Reliance+Petrol+Bunk+Koothuparamba+Kannur+Kerala+670643",
    socials: [
      { code: "IG", name: "Instagram", href: "https://www.instagram.com/evioncharging?avpt=MXI3dnl2bzFmb3N4cQ==", status: "@evioncharging" },
      { code: "FB", name: "Facebook", href: "https://www.facebook.com/profile.php?id=61597765143467", status: "Evion Charging" },
      { code: "IN", name: "LinkedIn", href: "#linkedin", status: "Coming soon" },
      { code: "X", name: "X (Twitter)", href: "https://x.com/evioncharging?s=11", status: "@evioncharging" },
      { code: "YT", name: "YouTube", href: "#youtube", status: "Coming soon" },
    ],
    appStores: [
      {
        store: "Google Play",
        subtitle: "GET IT ON",
        href: "https://play.google.com/store/apps/details?id=com.namp.evion",
        status: "Live",
      },
      {
        store: "App Store",
        subtitle: "DOWNLOAD ON THE",
        href: "https://apps.apple.com/in/app/evion-charging/id6836651522",
        status: "Live",
      },
    ],
  },
  chatbot: {
    botName: "EVION Assistant",
    botSubtitle: "24x7 Instant Franchise & Hub Help",
    welcomeMessage:
      "Hi! I am the EVION Assistant. Ask me about franchise models (FICO, FICO-JV, COCO Site Lease), SBI EV Mitra loans, charger specs, or Kerala hub locations.",
    quickPrompts: [
      "Franchise Models",
      "SBI EV Mitra Loan",
      "Space & Charger kW",
      "How Charging Works",
      "Contact Support",
    ],
    fallbackReply:
      "I can help with EVION Franchise Models (FICO / FICO-JV / COCO Site Lease), SBI EV Mitra loan support, station space & 30–360 kW specs, charging & UPI payments, or 24x7 customer support (+91 6238-887611). Try one of the quick topics below or submit an enquiry!",
    rules: [
      {
        id: "sbi",
        keywords: "sbi,loan,mitra,finance,interest",
        reply:
          "We help you apply for State Bank of India's EV Mitra loan: above ₹10 lakh up to ₹5 crore, interest from 7.50% a year (SBI rate from 15 October 2026), financing up to 75% (you bring at least 25%), and tenure up to 8 years including a moratorium of up to 9 months.",
        linkLabel: "View SBI EV Mitra Details",
        linkHref: "/franchise#sbi-ev-mitra",
      },
      {
        id: "model",
        keywords: "model,fico,coco,franchise,invest,roi,return,payback",
        reply:
          "EVION offers FICO (100% partner investment, 80% station profit share), FICO-JV (70:30 co-investment, 56% partner share), and COCO (EVION's own stations — landowners can lease commercial highway sites to us). For the first 12 months only, investors receive 10% of investment or actual profit, whichever is higher. You can simulate returns live in our calculator.",
        linkLabel: "Open ROI Calculator",
        linkHref: "/franchise#calculator",
      },
      {
        id: "spec",
        keywords: "space,sq,kw,spec,charger,fast,ultra,transformer,ccs2",
        reply:
          "EVION builds two station hardware tiers: Fast Charging — Standard EVION Station (one 30-120 kW DC dual-gun CCS2 fast charger, 500 sq.ft. bay, canopy, metering and distribution panels, CCTV, battery back-up, EVION branding, plus a 160 kVA transformer where the site needs one) and Ultra Fast Charging (180–360 kW charger in a 1000+ sq.ft. bay). Go-live takes 12–16 weeks after site approval.",
        linkLabel: "See Station Hardware",
        linkHref: "/service#standard-station",
      },
      {
        id: "charge",
        keywords: "charge,app,rfid,upi,pay,ccs2",
        reply:
          "Stations support universal CCS2 fast charging across four modes: EVION Mobile App, Auto Charge (Just Plug & Charge), RFID Card, and UPI Scan & Pay. Accepted payment options include UPI, GPay, PhonePe, and Cards.",
        linkLabel: "Explore How Charging Works",
        linkHref: "/service#how-it-works",
      },
      {
        id: "land",
        keywords: "land,site,property",
        reply:
          "Have highway or commercial land? Our network team conducts turnkey site feasibility surveys across Kerala. You can submit your landlord details, location, and 3 site photos via the 'Do you have land ?' option in the footer or apply directly on our Franchise page.",
        linkLabel: "Apply for Site Survey",
        linkHref: "/franchise#apply",
      },
      {
        id: "contact",
        keywords: "contact,phone,call,email,support,location,kannur,koothuparamba,kochi,kerala",
        reply:
          "Reach EVION 24x7 Customer Support at +91 6238-887611 or Info@evioncharging.com. Head office: 5/324, T C Road, Near Reliance Petrol Bunk, Koothuparamba, Kannur, Kerala 670643 — covering all 14 Kerala districts.",
        linkLabel: "Go to Contact Page",
        linkHref: "/contact",
      },
    ],
  },
  footer: {
    companySummary: "EVION Charging Private Limited",
    networkTitle: "Charging Network",
    franchiseTitle: "Franchise Hubs",
    followTitle: "Follow EVION",
    followSubtext: "EVION EV Partner Network",
    landCtaLabel: "Do you have land ?",
    copyrightText: "© 2026 EVION Charging Private Limited. All rights reserved.",
    legalLinks: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms and Conditions", href: "/terms-and-conditions" },
      { label: "Cookies Policy", href: "/cookies-policy" },
    ],
  },
  updatedAt: new Date(0).toISOString(),
};

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

const UNSAFE_KEYS = new Set(["__proto__", "constructor", "prototype"]);
const URL_KEYS = new Set([
  "href",
  "imageUrl",
  "logoDarkUrl",
  "logoWhiteUrl",
  "heroImageUrl",
  "heroBackdropImageUrl",
  "heroChargerImageUrl",
  "chargerImageUrl",
  "bannerImageUrl",
  "founderImageUrl",
  "card1ImageUrl",
  "card4ImageUrl",
  "photo1Url",
  "photo2Url",
  "linkedinHref",
  "mapEmbedUrl",
  "mapLinkUrl",
  "phoneHref",
  "whatsappHref",
  "emailHref",
  "linkHref",
]);

function sanitizeUrlValue(val: string, fallback: string, key = ""): string {
  const trimmed = val.trim();
  if (!trimmed) return "";

  // Strictly restrict mapEmbedUrl to Google Maps HTTPS embed origins (prevents SSRF / arbitrary iframe injection)
  if (key === "mapEmbedUrl") {
    try {
      const parsed = new URL(trimmed);
      if (
        parsed.protocol === "https:" &&
        (parsed.hostname === "maps.google.com" || parsed.hostname === "www.google.com") &&
        parsed.pathname.startsWith("/maps")
      ) {
        return trimmed;
      }
      return fallback;
    } catch {
      return fallback;
    }
  }

  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return trimmed;
  if (trimmed.startsWith("#")) return trimmed;
  if (/^(https?:|mailto:|tel:)/i.test(trimmed)) return trimmed;
  return fallback;
}

export function deepMergeContent<T>(defaults: T, override: unknown): T {
  if (Array.isArray(defaults)) {
    return (Array.isArray(override) ? override : defaults) as T;
  }
  if (isPlainObject(defaults) && isPlainObject(override)) {
    const out: Record<string, unknown> = { ...defaults };
    for (const key of Object.keys(defaults)) {
      if (UNSAFE_KEYS.has(key)) continue;
      if (Object.prototype.hasOwnProperty.call(override, key)) {
        const merged = deepMergeContent(
          (defaults as Record<string, unknown>)[key],
          override[key]
        );
        if (typeof merged === "string" && URL_KEYS.has(key)) {
          const defVal = (defaults as Record<string, unknown>)[key];
          const sanitized = sanitizeUrlValue(
            merged,
            typeof defVal === "string" ? defVal : "",
            key
          );
          out[key] =
            sanitized === "/images/evion-founder-portrait.jpg"
              ? "/images/evion-founder-portrait-v2.jpg"
              : sanitized;
        } else if (merged === "/images/evion-founder-portrait.jpg") {
          out[key] = "/images/evion-founder-portrait-v2.jpg";
        } else if (typeof merged === "string") {
          out[key] = merged.replace(/\bSayanth Suresh\b(?! K\b)/g, "Sayanth Suresh K");
        } else {
          out[key] = merged;
        }
      }
    }
    return out as T;
  }
  return (override !== undefined && override !== null ? override : defaults) as T;
}
