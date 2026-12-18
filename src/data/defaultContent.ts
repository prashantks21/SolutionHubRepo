import type { CmsContent, WhyChooseItem } from '../types/site';

export const CONTACT_INFO = {
  companyName: 'Solution Hub Consulting',
  shortName: 'Solution Hub',
  tagline: 'Design · Engineer · Deliver',
  heroHeadline: 'Complete Engineering & NOC Solutions Under One Roof',
  closingSlogan: "Let's Build a Better Tomorrow Together",
  closingSubline: 'We ensure smooth, reliable and timely execution of all services.',
  visionLine: 'Our vision. Our expertise. Your successful execution.',
  multiStateBanner:
    'Successfully delivering highway and infrastructure projects across multiple states.',
  phoneDisplay: '7987478279',
  phoneHref: 'tel:+917987478279',
  whatsappHref:
    'https://wa.me/917987478279?text=Hello%20Solution%20Hub%20Consulting%2C%20I%20would%20like%20to%20enquire%20about%20your%20engineering%20and%20NOC%20services.',
  email: 'gunjansharma@solutionhubpl.com',
  emailHref: 'mailto:gunjansharma@solutionhubpl.com',
  address: 'A-51 Abhyudayam Janki Residency, Hinotiya Alam, Bhopal 462020',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Abhyudayam+Janki+Residency,+Hinotiya+Alam,+Bhopal+462020&t=&z=14&ie=UTF8&iwloc=&output=embed',
  mapDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=A-51+Abhyudayam+Janki+Residency,+Hinotiya+Alam,+Bhopal+462020',
  domain: 'solutionhubpl.com',
};

export const ABOUT_PARAGRAPHS: string[] = [
  'We are Solution Hub Consulting, a consultant associated with MoRTH, IOCL, BPCL, HPCL, Reliance and Nayara.',
  'We are engaged in design and detailed engineering works for highway projects, building projects, geo-technical investigation, land surveying, estimating and costing, scheduling, and more.',
  'We also specialise in preparing NOC applications and documentation for obtaining access permissions from NHAI, NHPWD, State Highway Authorities and the Public Works Department.',
  'Since our establishment, we have been working with reputed companies by providing technical support through design engineers, planning engineers and quantity surveyors.',
  'We have also collaborated and delivered services with reputed organisations such as Megha Engineering, GHV Infra, Malhotra Buildcon, PO Agrawal and Kedareshwar Infrastructure Developer Private Limited.',
];

export const COLLABORATORS: Array<{ name: string; shortCode: string; sector: string }> = [
  { name: 'Megha Engineering', shortCode: 'MEIL', sector: 'Highway & Heavy Infrastructure' },
  { name: 'GHV Infra', shortCode: 'GHV', sector: 'EPC & Road Construction' },
  { name: 'Malhotra Buildcon', shortCode: 'MBC', sector: 'Civil & Infrastructure Works' },
  { name: 'PO Agrawal', shortCode: 'POA', sector: 'Highway & Allied Contracting' },
  {
    name: 'Kedareshwar Infrastructure Developer Private Limited',
    shortCode: 'KIDPL',
    sector: 'Infrastructure Development',
  },
];

export const ASSOCIATED_ORGANISATIONS: Array<{
  id: 'morth' | 'iocl' | 'bpcl' | 'hpcl' | 'jiobp' | 'nayara' | 'hmel';
  name: string;
  shortName: string;
  category: string;
}> = [
  {
    id: 'morth',
    name: 'Ministry of Road Transport & Highways',
    shortName: 'MoRTH',
    category: 'Government Authority',
  },
  { id: 'iocl', name: 'IndianOil', shortName: 'IOCL', category: 'Oil Marketing Company' },
  { id: 'bpcl', name: 'Bharat Petroleum', shortName: 'BPCL', category: 'Oil Marketing Company' },
  { id: 'hpcl', name: 'Hindustan Petroleum', shortName: 'HP', category: 'Oil Marketing Company' },
  { id: 'jiobp', name: 'Jio-bp', shortName: 'Jio-bp', category: 'Fuel & Mobility' },
  { id: 'nayara', name: 'Nayara Energy', shortName: 'Nayara', category: 'Energy & Retail' },
  { id: 'hmel', name: 'HPCL-Mittal Energy Limited', shortName: 'HMEL', category: 'Energy & Refining' },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'experienced-team',
    title: 'Experienced Team',
    description: 'Skilled professionals with domain expertise',
    icon: 'users',
  },
  {
    id: 'timely-delivery',
    title: 'Timely Delivery',
    description: 'Committed to quality and timelines',
    icon: 'clock',
  },
  {
    id: 'reliable-solutions',
    title: 'Reliable Solutions',
    description: 'End-to-end support you can trust',
    icon: 'shield',
  },
  {
    id: 'approval-experts',
    title: 'Approval Experts',
    description: 'Smooth and fast NOC approvals',
    icon: 'file-check',
  },
  {
    id: 'client-satisfaction',
    title: 'Client Satisfaction',
    description: 'Building long-term relationships',
    icon: 'handshake',
    hasHmelAccent: true,
  },
];

export const DEFAULT_CMS_CONTENT: CmsContent = {
  services: [
    {
      id: 'noc-approvals',
      code: 'A',
      title: 'NOC & Approval Services',
      summary:
        'Statutory clearance documentation and authority liaisoning for retail outlets, highways, utilities, and land access.',
      icon: 'shield-check',
      items: [
        'DM NOC (District Magistrate Approval)',
        'Access permission for petrol pump and other properties from National Highway, State Highway and other authorities',
        'Forest diversion for road project, transmission line project and petrol pump project',
        'Land acquisition support under NH Act and IS/HS Act',
        'Road access permission (private and government property)',
        'Water pipeline permission',
        'Electric line / pipeline permission',
      ],
    },
    {
      id: 'surveys-investigation',
      code: 'B',
      title: 'Surveys & Investigation',
      summary:
        'Precision field investigation, geotechnical testing, and contour mapping to de-risk project alignment and foundations.',
      icon: 'compass',
      items: [
        'Feasibility study',
        'Topographical and contour survey',
        'Soil testing and investigation',
        'ERT (Electrical Resistivity Test)',
        'Land surveying services',
        'Geo-technical investigation',
      ],
    },
    {
      id: 'engineering-consultancy',
      code: 'C',
      title: 'Engineering & Consultancy',
      summary:
        'Civil and structural engineering, highway access drawings, cost estimation, DPR preparation, and project management.',
      icon: 'drafting-compass',
      items: [
        'Design and detailed engineering (civil/structural: highways and buildings)',
        'Drawings and documentation for highway access permissions (NHAI/PWD)',
        'Estimating and costing',
        'Scheduling and planning',
        'DPR for Water Resources Department (WRD)',
        'PMC (Project Management Consultancy) for RBML, HMEL',
      ],
    },
    {
      id: 'construction-services',
      code: 'D',
      title: 'Construction Services',
      summary:
        'End-to-end civil execution for fuel retail outlets built strictly to oil marketing company engineering specifications.',
      icon: 'building-2',
      items: [
        'Construction of retail outlets on labour and turnkey basis, as per specification and quality standards',
      ],
    },
    {
      id: 'other-services',
      code: 'E',
      title: 'Other Services',
      summary:
        'Coordinated departmental follow-up, technical networking, and compliance documentation from submission to sign-off.',
      icon: 'network',
      items: [
        'All kinds of networking and technical services',
        'Liaisoning with government departments',
        'End-to-end documentation support',
      ],
    },
  ],
  projects: [
    {
      id: 'updhd-063',
      code: 'UPDHD-063',
      title: 'Fatehpur – Hapur',
      status: 'ongoing',
      phase: 'ongoing',
      phaseLabel: 'Current Work (Ongoing)',
      corridor: 'Uttar Pradesh Highway Corridor',
    },
    {
      id: 'updhd-066',
      code: 'UPDHD-066',
      title: 'Gauriganj – Amethi',
      status: 'ongoing',
      phase: 'ongoing',
      phaseLabel: 'Current Work (Ongoing)',
      corridor: 'Uttar Pradesh Highway Corridor',
    },
    {
      id: 'cgf-073',
      code: 'CGF 073',
      title: 'Abhanpur Rajim Road',
      status: 'completed',
      phase: 'phase4-2021-2023',
      phaseLabel: 'NRO Phase 4: 2021 to 2023',
      corridor: 'Chhattisgarh',
    },
    {
      id: 'cgf-076',
      code: 'CGF 076',
      title: 'Mulle to Abhanpur',
      status: 'completed',
      phase: 'phase4-2021-2023',
      phaseLabel: 'NRO Phase 4: 2021 to 2023',
      corridor: 'Chhattisgarh',
    },
    {
      id: 'cgf-061',
      code: 'CGF 061',
      title: 'Nandghat',
      status: 'completed',
      phase: 'phase4-2021-2023',
      phaseLabel: 'NRO Phase 4: 2021 to 2023',
      corridor: 'Chhattisgarh',
    },
    {
      id: 'cgf-058',
      code: 'CGF 058',
      title: 'Bilaspur Bypass Road',
      status: 'completed',
      phase: 'phase4-2021-2023',
      phaseLabel: 'NRO Phase 4: 2021 to 2023',
      corridor: 'Chhattisgarh',
    },
    {
      id: 'cgf-096',
      code: 'CGF 096',
      title: 'Ring Road 3 Raipur',
      status: 'completed',
      phase: 'phase4-2021-2023',
      phaseLabel: 'NRO Phase 4: 2021 to 2023',
      corridor: 'Chhattisgarh',
    },
    {
      id: 'cgf-025',
      code: 'CGF 025',
      title: 'Ring Road 4 Raipur',
      status: 'completed',
      phase: 'phase4-2021-2023',
      phaseLabel: 'NRO Phase 4: 2021 to 2023',
      corridor: 'Chhattisgarh',
    },
    {
      id: 'cgf-079',
      code: 'CGF 079',
      title: 'Tilda Raipur',
      status: 'completed',
      phase: 'phase4-2021-2023',
      phaseLabel: 'NRO Phase 4: 2021 to 2023',
      corridor: 'Chhattisgarh',
    },
    {
      id: 'cgf-017',
      code: 'CGF 017',
      title: 'Watforf Raipur',
      status: 'completed',
      phase: 'phase4-2021-2023',
      phaseLabel: 'NRO Phase 4: 2021 to 2023',
      corridor: 'Chhattisgarh',
    },
    {
      id: 'mpf-270',
      code: 'MPF 270',
      title: 'Raigarh',
      status: 'completed',
      phase: 'phase4-2022-2024',
      phaseLabel: 'NRO Phase 4: 2022 to 2024',
      corridor: 'Madhya Pradesh / Chhattisgarh',
    },
    {
      id: 'mpf-183',
      code: 'MPF 183',
      title: 'Khategaon',
      status: 'completed',
      phase: 'phase4-2022-2024',
      phaseLabel: 'NRO Phase 4: 2022 to 2024',
      corridor: 'Madhya Pradesh',
    },
    {
      id: 'mpf-112',
      code: 'MPF 112',
      title: 'Harda Ater Sama',
      status: 'completed',
      phase: 'phase4-2022-2024',
      phaseLabel: 'NRO Phase 4: 2022 to 2024',
      corridor: 'Madhya Pradesh',
    },
    {
      id: 'uef-222',
      code: 'UEF 222',
      title: 'Kabrai -02',
      status: 'completed',
      phase: 'phase4-2022-2024',
      phaseLabel: 'NRO Phase 4: 2022 to 2024',
      corridor: 'Uttar Pradesh',
    },
    {
      id: 'uef-217',
      code: 'UEF 217',
      title: 'Talbehat',
      status: 'completed',
      phase: 'phase4-2022-2024',
      phaseLabel: 'NRO Phase 4: 2022 to 2024',
      corridor: 'Uttar Pradesh',
    },
  ],
  updatedAt: '2026-01-01T00:00:00.000Z',
};

export const CLIENT_VERIFICATION_NOTES = [
  {
    field: 'Bhopal Office PIN Code',
    brochureValue: '4620242',
    websiteValue: '462020',
    note: 'Brochure prints 4620242 (7 digits); confirm whether 462020 is the exact PIN code.',
  },
  {
    field: 'Land Acquisition Statute',
    brochureValue: 'NH ACT AND IS/HS ACT',
    websiteValue: 'NH Act and IS/HS Act',
    note: 'Source print is slightly blurred around IS/HS Act; confirm exact statute abbreviation.',
  },
  {
    field: 'Authority Abbreviation',
    brochureValue: 'NHPWD',
    websiteValue: 'NHPWD',
    note: 'Confirm whether NHPWD should remain as printed or expand to National Highway PWD / MPRDC.',
  },
  {
    field: 'Project Name (CGF 017)',
    brochureValue: 'Watforf Raipur',
    websiteValue: 'Watforf Raipur',
    note: 'Confirm whether "Watforf" is intended as "Watford" or "Watgaon".',
  },
];
