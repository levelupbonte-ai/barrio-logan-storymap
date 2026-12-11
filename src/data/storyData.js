export const COURSE_META = {
  course: 'CITY GEOG 154 — Urban Geography (Fall 2026)',
  project: 'Sense of Place STEAM Capstone Project',
  option: 'Option 1: Interactive Visual Presentation with Map & Street-Level Landscape Cues',
  studyArea: 'Barrio Logan, San Diego, California',
  coordinates: '32.6975° N, 117.1435° W',
};

export const HERO_CONTENT = {
  title: 'Barrio Logan: Cultural Identity, Industrial Coexistence, and Gentrification in San Diego',
  subtitle: 'An Interactive Urban Geography "Sense of Place" Field Study',
  proposalLabel: 'Week 2 · Project Proposal',
  proposalStatement:
    'Situated immediately south of Downtown San Diego along the San Diego Bay shoreline, Barrio Logan exhibits one of Southern California’s most distinctive yet contested urban landscapes. This capstone study examines how the neighborhood actively maintains a vibrant Chicano sense of place through monumental public murals, bilingual commercial storefronts, and community-anchored gathering spaces—even while confronting a sharp spatial boundary with heavy maritime shipyards, elevated freeway infrastructure, and southward real estate redevelopment pressures.',
  researchQuestions: [
    'How did the 1970 community reclamation of Chicano Park transform divisive highway infrastructure into an enduring cultural anchor?',
    'What spatial and environmental justice conflicts emerge where Harbor Drive’s industrial maritime corridor directly abuts residential blocks?',
    'How are Logan Avenue’s vernacular bilingual storefronts navigating art-led redevelopment and displacement pressures from Downtown San Diego?',
  ],
};

export const MAP_CONFIG = {
  center: [32.6975, -117.1435],
  zoom: 15,
};

export const SPATIAL_FEATURES = [
  {
    id: 'chicano-park',
    number: '01',
    name: 'Chicano Park',
    shortLabel: 'Chicano Park Murals',
    category: 'Cultural Reclamation',
    coords: [32.6997, -117.1431],
    address: '1949 Logan Ave · Under I-5 / SR-75 Interchange',
    summary:
      'National Historic Landmark directly under the I-5 / Coronado Bridge (SR-75) interchange; over 80 community-painted pillar murals.',
    fieldDetail:
      'Reclaimed by residents during a 12-day occupation in April 1970 after the state began grading for a Highway Patrol station. Today, the monumental concrete pylons serve as an open-air visual archive of Mesoamerican heritage, labor organizing, and neighborhood sovereignty.',
    accentColor: '#8C2D19',
    linkedCueId: 'cue-chicano-park',
  },
  {
    id: 'gateway-archway',
    number: '02',
    name: 'Barrio Logan Gateway Archway',
    shortLabel: 'Gateway Archway',
    category: 'Symbolic Boundary',
    coords: [32.7024, -117.1463],
    address: 'Cesar Chavez Pkwy & Logan Ave',
    summary:
      'Cultural landmark on Cesar Chavez Pkwy & Logan Ave welcoming visitors into the historic neighborhood.',
    fieldDetail:
      'Marking the northern threshold from Downtown’s East Village into Barrio Logan, this vibrant archway signals a distinct cultural transition. In urban geography terms, it functions as a symbolic boundary marker affirming neighborhood identity at the edge of downtown expansion.',
    accentColor: '#D9822B',
    linkedCueId: null,
  },
  {
    id: 'logan-avenue',
    number: '03',
    name: 'Logan Avenue Commercial Corridor',
    shortLabel: 'Logan Ave Corridor',
    category: 'Vernacular & Changing Commerce',
    coords: [32.6982, -117.1418],
    address: '1800–2200 Blocks of Logan Ave',
    summary:
      'Vernacular spine of bilingual signage, family-owned panaderías/restaurants, low-rider culture, and newer art galleries/coffee shops.',
    fieldDetail:
      'Walking Logan Avenue reveals overlapping urban eras side by side: legacy Mexican-American bakeries, auto shops, and mercados share the sidewalk with specialty coffee roasters, craft breweries, and contemporary galleries—illustrating both cultural continuity and emerging "gentefication" pressures.',
    accentColor: '#B85D19',
    linkedCueId: 'cue-logan-avenue',
  },
  {
    id: 'harbor-drive',
    number: '04',
    name: 'Harbor Drive Industrial & Maritime Interface',
    shortLabel: 'Harbor Dr Interface',
    category: 'Environmental Justice',
    coords: [32.6938, -117.1468],
    address: 'Harbor Dr & Sampson St / S 28th St',
    summary:
      'Heavy shipyards, naval/maritime facilities, and freight corridors bordering residential blocks (incompatible zoning & environmental justice issue).',
    fieldDetail:
      'Unlike most coastal cities where waterfronts transition smoothly into parks, Barrio Logan’s residential blocks face massive shipyard cranes, dry docks, and heavy diesel truck routes across Harbor Drive—a legacy of mid-century industrial rezoning that cut residents off from San Diego Bay.',
    accentColor: '#3E4C59',
    linkedCueId: 'cue-harbor-drive',
  },
];

export const MAP_ZONES = [
  {
    id: 'residential-core',
    name: 'Residential & Cultural Core',
    description:
      'Historic mixed-use neighborhood centered along Logan and National Avenues, anchored by Chicano Park, single-family cottages, and community businesses.',
    color: '#D9822B',
    fillOpacity: 0.22,
    type: 'polygon',
    coordinates: [
      [32.7034, -117.1476],
      [32.7014, -117.1422],
      [32.6979, -117.1362],
      [32.6947, -117.1384],
      [32.6974, -117.1445],
      [32.7003, -117.1494],
    ],
  },
  {
    id: 'industrial-zone',
    name: 'Harbor Drive Heavy Industrial Zone',
    description:
      'Waterfront shipyards (including NASSCO), naval support facilities, metal fabrication, and freight truck corridors bordering residential streets.',
    color: '#3E4C59',
    fillOpacity: 0.28,
    type: 'polygon',
    coordinates: [
      [32.7003, -117.1494],
      [32.6974, -117.1445],
      [32.6947, -117.1384],
      [32.6922, -117.1362],
      [32.6894, -117.1418],
      [32.6934, -117.1495],
      [32.6976, -117.1526],
    ],
  },
  {
    id: 'highway-barrier',
    name: 'I-5 & Coronado Bridge (SR-75) Barrier',
    description:
      'Elevated 1960s freeway and bridge approaches that severed Barrio Logan from neighboring Logan Heights and cut directly overhead through Chicano Park.',
    color: '#8C2D19',
    fillOpacity: 0.35,
    type: 'corridor',
    lines: [
      [
        [32.7052, -117.1502],
        [32.7036, -117.1466],
        [32.7011, -117.1418],
        [32.6983, -117.1358],
        [32.6962, -117.1325],
      ],
      [
        [32.7016, -117.1404],
        [32.6997, -117.1431],
        [32.6978, -117.1465],
        [32.6956, -117.1508],
      ],
    ],
  },
];

export const RESEARCH_SUMMARIES = [
  {
    id: 'week-3',
    week: 'Week 3',
    theme: 'Cultural Reclamation',
    title: 'The 1970 Chicano Park Takeover & Mural Sovereignty',
    summary:
      'In April 1970, Barrio Logan residents halted construction of a Highway Patrol station beneath the newly built Coronado Bridge, occupying the site for twelve days to establish Chicano Park. Through over eighty monumental pillar murals, community artists transformed divisive freeway infrastructure into an enduring sanctuary of Chicano identity and spatial reclamation.',
    citation:
      'Delgado, K. (1998). A Turning Point: The Formation of Chicano Park and the Barrio Logan Community. The Journal of San Diego History, 44(1).',
    keyConcept: 'Insurgent Citizenship & Visual Sovereignty',
    fieldConnection:
      'Directly informs our analysis of Chicano Park’s painted concrete pylons as living historical counter-monuments against top-down highway displacement.',
    relatedPinId: 'chicano-park',
  },
  {
    id: 'week-4',
    week: 'Week 4',
    theme: 'Environmental Justice & Zoning',
    title: 'Incompatible Land Uses & Diesel Exposure Along Harbor Drive',
    summary:
      'Postwar municipal rezoning converted parts of residential Barrio Logan into heavy industrial parcels along Harbor Drive, placing homes and elementary schools directly beside shipyards, plating shops, and diesel freight routes. Community-led air monitoring with the Environmental Health Coalition has documented severe asthma disparities, fueling decades of advocacy for protective land-use buffers.',
    citation:
      'Minkler, M., Garcia, A. P., Williams, J., LoPresti, T., & Lilly, J. (2010). Sí se puede: Using participatory research to promote environmental justice in a Latino community in San Diego, California. Journal of Urban Health, 87(5), 796–812.',
    keyConcept: 'Environmental Racism & Participatory Zoning Reform',
    fieldConnection:
      'Explains why Sampson Street and Harbor Drive exhibit such an abrupt visual and acoustic clash between modest bungalows and industrial shipyard cranes.',
    relatedPinId: 'harbor-drive',
  },
  {
    id: 'week-5',
    week: 'Week 5',
    theme: 'Redevelopment & Gentrification',
    title: 'Southward Real Estate Pressure & "Gentefication" on Logan Ave',
    summary:
      'As Downtown San Diego’s East Village expanded southward, rising property values and creative-class branding spilled onto Logan Avenue through craft breweries, galleries, and specialty cafés. Scholars describe this shift as "gentefication"—where culturally themed redevelopment revitalizes storefronts yet still intensifies rent pressures and displacement risks for long-term working-class Latino families.',
    citation:
      'Delgado, E. E., & Swanson, K. (2021). Gentefication in the barrio: Displacement and urban change in Southern California. Journal of Urban Affairs, 43(7).',
    keyConcept: 'Gentefication & Commercial Displacement',
    fieldConnection:
      'Helps decode the juxtaposition along the 1800–2200 blocks of Logan Avenue, where boutique coffee shops now sit beside multi-generational family bakeries.',
    relatedPinId: 'logan-avenue',
  },
  {
    id: 'week-6',
    week: 'Week 6',
    theme: 'Vernacular Landscapes & Sense of Place',
    title: 'Bilingual Signage, Street Art, and Collective Memory',
    summary:
      'Everyday built features along Logan Avenue—hand-painted bilingual signage, vibrant stucco facades, panaderías, and weekend lowrider gatherings—operate as a living vernacular landscape. Rather than passive scenery, these street-level cues encode collective Mexican-American memory and neighborhood resilience, anchoring a recognizable sense of place even as surrounding urban pressures steadily intensify.',
    citation:
      'Herzog, L. A. (2004). Globalization of the Barrio: Transformation of the Latino Cultural Landscapes of San Diego, California. In D. D. Arreola (Ed.), Hispanic Spaces, Latino Places (pp. 103–124). University of Texas Press.',
    keyConcept: 'Barrio Vernacular Landscape & Everyday Place-Making',
    fieldConnection:
      'Frames how storefront typography, porch modifications, and public gathering rituals visibly anchor Chicano identity across the built environment.',
    relatedPinId: 'gateway-archway',
  },
];

export const LANDSCAPE_CUES = [
  {
    id: 'cue-chicano-park',
    cueNumber: 'Cue 01',
    title: 'Monumental Bridge Pillar Murals (Chicano Park)',
    subtitle: 'Symbolic Reclamation of Dividing Infrastructure',
    location: 'Chicano Park · I-5 & SR-75 Underpass',
    pinId: 'chicano-park',
    defaultImage: './images/cue-chicano-park.jpg',
    imageAlt: 'Vibrant Chicano murals painted on massive concrete Coronado Bridge pillars in Chicano Park, San Diego',
    photoNote: 'Default field illustration (click "Customize / Replace Photo" to upload your own Chicano Park photo)',
    tags: ['Visual Sovereignty', '1970 Reclamation', 'National Historic Landmark'],
    observation:
      'Standing beneath the Coronado Bridge interchange, the scale of the concrete freeway ramps initially feels overwhelming and loud. Yet every structural pillar is wrapped floor-to-deck in saturated reds, ochres, and Mesoamerican iconography—turning cold state highway engineering into a deeply inhabited civic sanctuary.',
    geographicAnalysis:
      'In urban geography, infrastructure like I-5 typically acts as a hard barrier that erases neighborhood fabric. Here, residents flipped the spatial script: the very pillars designed to carry suburban commuters over Barrio Logan became permanent public canvases asserting historical continuity and community ownership.',
  },
  {
    id: 'cue-harbor-drive',
    cueNumber: 'Cue 02',
    title: 'Industrial vs. Residential Contrast (Harbor Drive / Sampson St)',
    subtitle: 'Shipyard Cranes Directly Across from Homes and Schools',
    location: 'Harbor Dr & Sampson St Interface',
    pinId: 'harbor-drive',
    defaultImage: './images/cue-harbor-drive.jpg',
    imageAlt: 'Street view looking toward massive shipyard cranes and naval port facilities directly behind residential blocks along Harbor Drive',
    photoNote: 'Default field illustration (click "Customize / Replace Photo" to upload your own Harbor Drive photo)',
    tags: ['Incompatible Zoning', 'Environmental Justice', 'Bayfront Access'],
    observation:
      'Walking south toward Harbor Drive, single-story stucco homes, parked family sedans, and palm-lined sidewalks terminate abruptly at chain-link perimeters and towering maritime gantry cranes. Heavy diesel truck traffic rumbles yards away from front porches, while high fences block visual and physical access to San Diego Bay.',
    geographicAnalysis:
      'This street-level juxtaposition makes postwar zoning inequity immediately legible without needing a zoning ordinance map. Proximity to heavy shipyards and freight corridors exposes residents to cumulative air pollution and noise, demonstrating how municipal land-use policy spatially concentrates environmental burdens.',
  },
  {
    id: 'cue-logan-avenue',
    cueNumber: 'Cue 03',
    title: 'Bilingual Storefronts & Changing Commerce (Logan Avenue)',
    subtitle: 'Legacy Mexican-American Businesses Alongside Art-Led Gentrification',
    location: '1800–2200 Blocks of Logan Ave',
    pinId: 'logan-avenue',
    defaultImage: './images/cue-logan-avenue.jpg',
    imageAlt: 'Walkable Logan Avenue block with traditional bilingual Mexican storefronts alongside newer galleries and coffee shops',
    photoNote: 'Default field illustration (click "Customize / Replace Photo" to upload your own Logan Avenue photo)',
    tags: ['Vernacular Landscape', 'Bilingual Signage', 'Gentefication'],
    observation:
      'Along Logan Avenue, hand-lettered Spanish-English awnings for panaderías, carnicerías, and family restaurants sit directly beside minimalist coffee bars, independent art spaces, and boutique storefronts. Classic lowriders parked along the curb coexist with newer pedestrian traffic spilling south from Downtown.',
    geographicAnalysis:
      'Commercial corridors act as barometers of neighborhood transition. Bilingual signage and family-owned eateries sustain everyday cultural belonging for longtime residents, while newer galleries and cafés signal rising commercial rents—capturing the delicate tension between cultural celebration and economic displacement.',
  },
];

export const SYNTHESIS_CONTENT = {
  label: 'Week 11 · Capstone Synthesis',
  title: 'Tying It All Together: An Active Negotiation of Place',
  lead:
    'Barrio Logan’s landscape cannot be understood as a static cultural enclave or a simple victim of urban decline. Instead, every block reflects an ongoing spatial negotiation between top-down planning forces and bottom-up community pride.',
  pillars: [
    {
      title: 'Symbolism as Spatial Defense',
      body: 'From the Gateway Archway on Cesar Chavez Parkway to the 80+ murals under the Coronado Bridge, public art and bilingual storefronts are not merely aesthetic flourishes—they visibly claim territory and transmit collective memory across generations.',
    },
    {
      title: 'Spatial & Environmental Justice',
      body: 'Where Harbor Drive’s shipyards tower over residential streets, Barrio Logan exposes the human cost of incompatible zoning. Decades of grassroots data collection and community plan advocacy prove that protecting a sense of place also requires clean air and safe land-use buffers.',
    },
    {
      title: 'Navigating Urban Change',
      body: 'As Downtown San Diego’s real estate market pushes south along Logan Avenue, Barrio Logan faces a defining urban geography question: how to welcome neighborhood investment and artistic visibility without pricing out the working-class families who built its identity.',
    },
  ],
  closingReflection:
    'Viewed together—through interactive cartography, peer-reviewed urban scholarship, and street-level landscape cues—Barrio Logan shows us that "sense of place" is something residents actively build, defend, and reimagine every single day.',
};
