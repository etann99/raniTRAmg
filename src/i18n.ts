export type Language = "mg";

export interface TranslationSchema {
  nav: {
    services: string;
    stats: string;
    cases: string;
    simulator: string;
    contact: string;
  };
  hero: {
    badge: string;
    title: string;
    tagline: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    secureBadge: string;
  };
  services: {
    title: string;
    subtitle: string;
    items: {
      title: string;
      desc: string;
    }[];
  };
  stats: {
    title: string;
    subtitle: string;
    items: {
      value: string;
      label: string;
      desc: string;
    }[];
  };
  cases: {
    title: string;
    subtitle: string;
    viewProject: string;
    items: {
      title: string;
      category: string;
      desc: string;
      metric: string;
    }[];
  };
  simulator: {
    title: string;
    subtitle: string;
    workforceLabel: string;
    hoursLabel: string;
    aiAdvantageLabel: string;
    calculateBtn: string;
    resultsHeader: string;
    monthlySavings: string;
    yearlySavings: string;
    roiFactor: string;
    disclaimer: string;
    cta: string;
  };
  testimonials: {
    title: string;
    subtitle: string;
    items: {
      name: string;
      role: string;
      comment: string;
    }[];
  };
  contact: {
    title: string;
    subtitle: string;
    nameLabel: string;
    emailLabel: string;
    projectTypeLabel: string;
    projectTypes: string[];
    messageLabel: string;
    sendBtn: string;
    sending: string;
    successTitle: string;
    successDesc: string;
    infoTitle: string;
    address: string;
  };
  footer: {
    tagline: string;
    rights: string;
    privacy: string;
    cookies: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  mg: {
    nav: {
      services: "Tolotra",
      stats: "Vokatra",
      cases: "Tetikasa",
      simulator: "Fikajiana ROI",
      contact: "Hifandray",
    },
    hero: {
      badge: "Ranitsaina voafolaka ho an'ny hoavy",
      title: "raniTRA",
      tagline: "Ilontsaina mampandroso.",
      description: "Mamolavola sy manolotra vahaolana amin'ny alalan'ny ilontsaina arinolombelona mifanaraka amin'ny filanao izahay mba hanafainganana ny fomba fiasa, hampitomboana ny vokatra ka hahatonga ny orinasanao ho lohany.",
      ctaPrimary: "Hanomboka tetikasa",
      ctaSecondary: "Kajio ny ROI-ko",
      secureBadge: "Vahaolana azo antoka sy mitandrina tsiambaratelo tanteraka",
    },
    services: {
      title: "Ny tolotra IA anananay",
      subtitle: "Teknolojia avo lenta ampidirina tsara amin'ny rafitra ampiasainao.",
      items: [
        {
          title: "IA mamorona sy LLMs",
          desc: "Fametrahana mpanampy marisika sy mahaleo tena mahafantatra tsara ny orinasanao ary miaro ny tsiambaratelo.",
        },
        {
          title: "Fanafoanana ny asa miverimberina",
          desc: "Fananganana fitaovana mandeha ho azy mampifandray ireo rindrambaiko ampiasainao ho fampihenana ny asa mandany fotoana.",
        },
        {
          title: "Famakafakana mialoha",
          desc: "Fampiasana ny angon-drakitra haminaniana ny tinady, hanatsarana ny fitantanana mba ho lohalaharana hatrany.",
        },
        {
          title: "Fahitana amin'ny solosaina",
          desc: "Fakantsary avo lenta mampiasa IA hanaraha-maso ny kalitaon'ny famokarana sy haminany ny olana ara-teknika.",
        },
        {
          title: "Fampidirana rafitra",
          desc: "Fanavaozana ny rafitra efa misy amin'ny alalan'ny API azo antoka, matanjaka sy mifanaraka amin'ny teknolojia vaovao.",
        },
        {
          title: "Torohevitra stratejika",
          desc: "Fiarahana miasa amin'ireo mpitarika mba hampifanarahana ny tanjona amin'ny fahaiza-manao lehibe entin'ny IA.",
        },
      ],
    },
    stats: {
      title: "Ny vokatry ny asanay",
      subtitle: "Ny fahombiazan'ny vahaolana arosonay araka ny tarehimarika hita maso sy azo tsapain-tanana.",
      items: [
        {
          value: "10x",
          label: "Hafainganam-piasa",
          desc: "Fanafainganana sy fisahanana ny asa miverimberina nataon'olona.",
        },
        {
          value: "+350%",
          label: "Fiverenan'ny fampiasam-bola",
          desc: "Ny tombontsoa mivaingana azo vokatry ny hafainganan'ny fandraisana fanapahan-kevitra.",
        },
        {
          value: "99.9%",
          label: "Taham-pahitsiana",
          desc: "Ny fahitsian'ny valiny omen'ireo algoritma sy mpanampy arinolombelona.",
        },
        {
          value: "48h",
          label: "Andrana",
          desc: "Fe-potoana fanolorana ny dika andrana afaka miasa miainga amin'ny angon-drakitrao.",
        },
      ],
    },
    cases: {
      title: "Ohatra amin'ny tetikasa",
      subtitle: "Jereo ny tantaran'ireo orinasa nivoatra niaraka tamin'ny raniTRA.",
      viewProject: "Hijery ny antsipiriany",
      items: [
        {
          title: "Mpanampy mpanjifa ho an'ny RetailX",
          category: "Varotra an-tambajotra",
          desc: "Fametrahana mpanampy IA miasa foana amin'ny fiteny 12 samihafa, mifandray amin'ny rafitra fandefasana entana.",
          metric: "-65% ny fitohanan'ny filaharana",
        },
        {
          title: "Faminaniana ny tinady ho an'ny AlphaGroup",
          category: "Fitaterana sy famatsiana",
          desc: "Fampiasana fitaovana mampiana-tena naharitra 5 taona haminany ny tahiry sy ny fizarana entana isam-paritra.",
          metric: "+28% ny tombontsoa azo",
        },
        {
          title: "Fanaraha-maso ny famokarana ho an'ny OptimaFab",
          category: "Famokarana indostrialy",
          desc: "Fakantsary mahery vaika mampiasa IA hanaraha-maso vokatra 240 isa isa-minitra eo amin'ny rohim-pamatsiana.",
          metric: "-80% ny fatiantoka",
        },
      ],
    },
    simulator: {
      title: "Fikajiana ROI sy fitsitsiana",
      subtitle: "Kajio avy hatrany ny fitsitsiam-bola amam-potoana mety ho azo amin'ny alalan'ny raniTRA.",
      workforceLabel: "Isan'ny mpiasa manao asa miverimberina",
      hoursLabel: "Ora lany amin'ny asa miverimberina isaky ny mpiasa isan-kerinandro",
      aiAdvantageLabel: "Tomban'ny taham-pahombiazan'ny IA",
      calculateBtn: "Kajio ny fitsitsiana",
      resultsHeader: "Ny tombantombana ho anao",
      monthlySavings: "Tomban'ny ora voatsitsy isam-bolana",
      yearlySavings: "Fitsitsiana isan-taona (Ar)",
      roiFactor: "Taham-pamokarana ankapobeny",
      disclaimer: "Ny taha-pifanakalozana sy ny kajy dia miorina amin'ny salan'isa nasionaly sy iraisam-pirenena 35 000 Ar/ora.",
      cta: "Handefa ny tetikasanao",
    },
    testimonials: {
      title: "Ny hevitry ny mpiaramiombonantoka",
      subtitle: "Fankasitrahana avy amin'ny mpampiasa raniTRA.",
      items: [
        {
          name: "Sophie Rakoto",
          role: "Tale misahana ny haivao, RetailCorp",
          comment: "Nanamora tanteraka ny fifampiraharahana amin'ny mpanjifa ny IA natsangan'i raniTRA. Zary afaka mifantoka amin'ny asa manan-danja kokoa ny mpiasa ao aminay ankehitriny.",
        },
        {
          name: "Eric Rabe",
          role: "CEO, InvestAlpha",
          comment: "Avo lenta ny fahaiza-manao. Ny fitiliana mialoha ataon'ny algoritmany dia tena manafaingana ny fandraisanay fanapahan-kevitra.",
        },
        {
          name: "Koloina Randria",
          role: "Filoha Tale Jeneraly, TselatraBe",
          comment: "Nomen'i raniTRA vahaolana mahomby sy azo antoka izahay tamin'ny olana izay nampihemotra ny fitomboanay efa ho herintaona izay.",
        },
      ],
    },
    contact: {
      title: "Andao hatomboka ny fanovana",
      subtitle: "Vonona hanatsara ny famokaranao ve ianao? Fenoy ity takelaka ity ary hifandray aminao ny matihanina ato aminay ao anatin'ny 24 ora.",
      nameLabel: "Anarana feno",
      emailLabel: "Adiresy mailaka arak'asa",
      projectTypeLabel: "Karazana tetikasa tianao hotanterahina",
      projectTypes: [
        "IA mamorona / LLM",
        "Fanafoanana ny asa miverimberina (Automation)",
        "Famakafakana angon-drakitra mialoha",
        "Fakantsary sy IA (Computer Vision)",
        "Torohevitra sy fiofanana stratejika",
      ],
      messageLabel: "Tsipiriany momba ny tetikasa sy ny sakana misy",
      sendBtn: "Handefa ny fangatahana",
      sending: "Mandefa amin'ny fomba azo antoka...",
      successTitle: "Voaray soa aman-tsara ny hafatrao",
      successDesc: "Misaotra anao tamin'ny fahalianana. Handinika ny mombamomba anao ary hifandray aminao tsy ho ela ny matihanina amin'ny IA ato aminay.",
      infoTitle: "Foibe Fandrindrana",
      address: "8 bis Lalana Tsiombikibo, 75002 Antananarivo, Madagasikara",
    },
    footer: {
      tagline: "Ilontsaina mampandroso.",
      rights: "© 2026 raniTRA Technologies. Zo rehetra voatokana.",
      privacy: "Fepetra fitandremana ny tsiambaratelo",
      cookies: "Fampahafantarana ara-dalàna",
    },
  },
};
