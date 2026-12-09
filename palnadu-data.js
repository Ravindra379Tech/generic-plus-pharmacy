/**
 * Palnadu Construction & Real Estate - Property Database
 * Comprehensive verified land & property listings across Palnadu District, AP.
 */

const PALNADU_PROPERTIES = [
  {
    id: "PLN-L101",
    title: "DTCP & AP-RERA Approved Gated Layout Plot",
    titleTe: "డీటీసీపీ & ఏపీ రెరా అప్రూవ్డ్ గేటెడ్ లేఅవుట్ ప్లాట్",
    category: "residential-plot",
    categoryLabel: "Residential Plot",
    categoryLabelTe: "రెసిడెన్షియల్ ప్లాట్",
    location: "narasaraopet",
    locationName: "Narasaraopet Bypass Road",
    landmark: "Near New District Collectorate & Courts Complex",
    district: "Palnadu",
    extent: {
      sqYards: 200,
      cents: 4.13,
      acres: 0.0413,
      guntas: 1.65,
      sqFeet: 1800
    },
    facing: "East (తూర్పు)",
    roadWidth: "40 Feet BT Road",
    dimensions: "36 ft x 50 ft",
    pricePerUnit: {
      unit: "Sq. Yard",
      amount: 18500,
      formatted: "₹18,500 / Sq.Yd"
    },
    totalPrice: 3700000,
    priceFormatted: "₹37 Lakhs",
    approval: "DTCP & AP-RERA Approved",
    approvalType: "dtcp-rera",
    status: "For Sale",
    featured: true,
    verified: true,
    zone: "Narasaraopet Municipal Limits",
    surveyNumber: "Sy. No. 412/2A",
    ecStatus: "30 Years Clean Encumbrance Certificate Available",
    waterFacility: "Municipal Drinking Water + Borewell Ground Water",
    electricity: "Underground Cabling with Transformer",
    description: "Premium east-facing residential plot in a well-developed gated community on Narasaraopet Outer Ring Road / Bypass. Immediate construction permitted. Just 5 minutes from RTC Bus Stand, 3 minutes to Collectorate, with 40ft blacktop roads, landscaped parks, compound wall, and 24/7 security. 75% SBI & HDFC bank loan available.",
    amenities: [
      "40ft BT Roads",
      "Underground Drainage",
      "Street Lights & Transformer",
      "Avenue Plantation",
      "Compound Wall with Arch Gate",
      "Spot Bank Loan Facility"
    ],
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=1000&q=80"
    ],
    mapQuery: "Collectorate+Narasaraopet+Palnadu+Andhra+Pradesh"
  },
  {
    id: "PLN-L102",
    title: "4.50 Acres Prime Red Soil Agriculture Farmland with Canal Water",
    titleTe: "4.50 ఎకరాల సారవంతమైన ఎర్ర నేల వ్యవసాయ భూమి (కాలువ నీరు & బోరు)",
    category: "agriculture-land",
    categoryLabel: "Agricultural Land",
    categoryLabelTe: "వ్యవసాయ భూమి",
    location: "macherla",
    locationName: "Macherla - Nagarjuna Sagar Highway",
    landmark: "Near Nagarjuna Sagar Right Canal branch & Kambhampadu",
    district: "Palnadu",
    extent: {
      acres: 4.50,
      cents: 450,
      sqYards: 21780,
      guntas: 180,
      sqFeet: 196020
    },
    facing: "North-East (ఈశాన్యం)",
    roadWidth: "30 Feet All-weather Tar Road Approach",
    dimensions: "Irregular rectangular agricultural holding",
    pricePerUnit: {
      unit: "Acre",
      amount: 3800000,
      formatted: "₹38 Lakhs / Acre"
    },
    totalPrice: 17100000,
    priceFormatted: "₹1.71 Crores",
    approval: "Clear 1B & Adangal Title (100% Private Patta)",
    approvalType: "pattadar-passbook",
    status: "For Sale",
    featured: true,
    verified: true,
    zone: "Agriculture & Horticulture Zone",
    surveyNumber: "Sy. No. 188/1 & 188/3",
    ecStatus: "Nil Encumbrance (Single Family Title since 1982)",
    waterFacility: "NSR Canal direct sluice + 2 High Yield Borewells (4.5 inch)",
    electricity: "Dedicated 3-Phase Free Agricultural Power Line (D-trans)",
    description: "Highly fertile, virgin red-loam agricultural farmland located on Macherla - Sagar route. Excellent ground water along with direct access to Nagarjuna Sagar right canal water. Ideal for Chilli (మిర్చి), Cotton (పత్తి), Lemon & Sweet Orange orchards, or Dairy/Poultry venture. Clear Pattadar Passbook, no litigation, immediate registered sale deed.",
    amenities: [
      "Canal Water Sub-channel",
      "2 Working 4.5\" Borewells",
      "Free Agri 3-Phase Power",
      "Tractor & Lorry Approach Road",
      "Fertile Red Loam Soil",
      "Clean 1B & Adangal Webland Seeded"
    ],
    images: [
      "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1000&q=80"
    ],
    mapQuery: "Macherla+Palnadu+Andhra+Pradesh"
  },
  {
    id: "PLN-L103",
    title: "650 Sq. Yards Commercial Bit on NH-16 / NH-544D Junction",
    titleTe: "650 గజాల ప్రైమ్ కమర్షియల్ హైవే బిట్ (NH-16 బైపాస్ జంక్షన్)",
    category: "commercial-land",
    categoryLabel: "Commercial Land",
    categoryLabelTe: "కమర్షియల్ బిట్",
    location: "chilakaluripet",
    locationName: "Chilakaluripet 6-Lane Highway Bypass",
    landmark: "Adjacent to Major Petrol Bunk & Transport Hub",
    district: "Palnadu",
    extent: {
      sqYards: 650,
      cents: 13.43,
      acres: 0.134,
      guntas: 5.37,
      sqFeet: 5850
    },
    facing: "150 Ft National Highway North-East Facing",
    roadWidth: "150 Feet National Highway + 30 Ft Service Road",
    dimensions: "65 ft Frontage x 90 ft Depth",
    pricePerUnit: {
      unit: "Sq. Yard",
      amount: 45000,
      formatted: "₹45,000 / Sq.Yd"
    },
    totalPrice: 29250000,
    priceFormatted: "₹2.92 Crores",
    approval: "CRDA Commercial Conversion Clear",
    approvalType: "crda-approved",
    status: "For Sale",
    featured: true,
    verified: true,
    zone: "Highway Commercial / Mixed Utility Zone",
    surveyNumber: "Sy. No. 74/B",
    ecStatus: "35 Years Clear EC Verified at Chilakaluripet SRO",
    waterFacility: "Commercial Borewell Point Identified",
    electricity: "High Tension 11KV & Low Tension lines available",
    description: "Exceptional commercial frontage land directly abutting the Chennai - Kolkata National Highway-16 at Chilakaluripet bypass. High daily vehicular traffic and immense visibility. Ideal for Automobile Car/Tractor Showroom, Highway Food Court & Family Restaurant, Logistics Warehouse, Commercial Complex, or Hotel.",
    amenities: [
      "150ft Highway Frontage",
      "30ft Service Road Access",
      "Heavy Vehicle Turning Clearance",
      "Commercial Land Conversion Cleared",
      "Clear Title & Mutation Done",
      "Fast Appreciating Commercial Hub"
    ],
    images: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1541888946425-d0fbb186c5f7?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1000&q=80"
    ],
    mapQuery: "Chilakaluripet+Palnadu+Andhra+Pradesh"
  },
  {
    id: "PLN-L104",
    title: "167 Sq. Yards East Facing Residential Plot near Amaravati Link Road",
    titleTe: "167 గజాల తూర్పు ముఖం నివాస ప్లాట్ (అమరావతి రోడ్ సమీపంలో)",
    category: "residential-plot",
    categoryLabel: "Residential Plot",
    categoryLabelTe: "రెసిడెన్షియల్ ప్లాట్",
    location: "sattenapalle",
    locationName: "Sattenapalle Ring Road Extension",
    landmark: "2 Kms to Sattenapalle Railway Junction & Amaravati Capital Highway",
    district: "Palnadu",
    extent: {
      sqYards: 167,
      cents: 3.45,
      acres: 0.0345,
      guntas: 1.38,
      sqFeet: 1503
    },
    facing: "100% Vastu East Facing",
    roadWidth: "33 Feet CC Cement Road",
    dimensions: "30 ft x 50.1 ft",
    pricePerUnit: {
      unit: "Sq. Yard",
      amount: 14200,
      formatted: "₹14,200 / Sq.Yd"
    },
    totalPrice: 2371400,
    priceFormatted: "₹23.7 Lakhs",
    approval: "DTCP Approved Layout (LP No. Available)",
    approvalType: "dtcp-rera",
    status: "For Sale",
    featured: false,
    verified: true,
    zone: "Sattenapalle Urban Growth Belt",
    surveyNumber: "Sy. No. 295/3",
    ecStatus: "Clean Title & Spot Registration at Sattenapalle SRO",
    waterFacility: "Overhead Water Tank connection ready",
    electricity: "Poles and LED street lights installed",
    description: "Ready-to-construct residential plot in a prime serene colony in Sattenapalle. Strategic location connecting to Guntur, Amaravati, and Narasaraopet. Perfect dimension for a 2BHK or 3BHK independent house or duplex villa. Palnadu Construction provides turnkey building packages with 1-year free maintenance.",
    amenities: [
      "DTCP Approved LP Number",
      "33ft Wide CC Road",
      "Overhead Water Tank",
      "Open Green Park Area",
      "Drainage & Footpaths",
      "Bank Loan Available up to 80%"
    ],
    images: [
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80"
    ],
    mapQuery: "Sattenapalle+Palnadu+Andhra+Pradesh"
  },
  {
    id: "PLN-L105",
    title: "2.25 Acres Industrial & Commercial Land on Piduguralla Highway",
    titleTe: "2.25 ఎకరాల ఇండస్ట్రియల్ & కమర్షియల్ భూమి (పిడుగురాళ్ల బెల్ట్)",
    category: "commercial-land",
    categoryLabel: "Industrial / Commercial",
    categoryLabelTe: "ఇండస్ట్రియల్ ల్యాండ్",
    location: "piduguralla",
    locationName: "Piduguralla Industrial Corridor",
    landmark: "Near Major Limestone Processing & Railway Freight Terminal",
    district: "Palnadu",
    extent: {
      acres: 2.25,
      cents: 225,
      sqYards: 10890,
      guntas: 90,
      sqFeet: 98010
    },
    facing: "West Facing with 60ft Tar Road",
    roadWidth: "60 Feet Industrial Heavy Vehicle Road",
    dimensions: "Wide frontage suited for trailers & multi-axle trucks",
    pricePerUnit: {
      unit: "Acre",
      amount: 5200000,
      formatted: "₹52 Lakhs / Acre"
    },
    totalPrice: 11700000,
    priceFormatted: "₹1.17 Crores",
    approval: "Non-Agricultural Conversion Feasible / Industrial Zone",
    approvalType: "clear-title",
    status: "For Sale",
    featured: false,
    verified: true,
    zone: "Palnadu Limestone & Mineral Processing Belt",
    surveyNumber: "Sy. No. 631/A",
    ecStatus: "30 Years Clear Encumbrance Record",
    waterFacility: "Deep Borewell Ground Water",
    electricity: "High-Capacity 33KV Industrial Substation nearby",
    description: "Prime 2.25 Acres plot located in the booming Piduguralla industrial corridor. Ideal for cement product manufacturing, lime calcination units, granite & stone processing, heavy logistics godowns, or cold storage. Direct wide road access, no waterlogging, excellent sub-soil bearing capacity for heavy structures.",
    amenities: [
      "60ft Trailer Approach Road",
      "Industrial Power Feasibility",
      "Solid Rock Sub-strata",
      "Near Railway Goods Yard",
      "Clear Land Boundaries Fixed",
      "Immediate Documentation"
    ],
    images: [
      "https://images.unsplash.com/photo-1541888946425-d0fbb186c5f7?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=80"
    ],
    mapQuery: "Piduguralla+Palnadu+Andhra+Pradesh"
  },
  {
    id: "PLN-L106",
    title: "1.00 Acre (100 Cents) Gated Farmhouse Land with Mango Orchard & Fencing",
    titleTe: "1 ఎకరం (100 సెంట్లు) ఫెన్సింగ్ & మామిడి తోట గల ఫామ్‌హౌస్ ల్యాండ్",
    category: "farm-land",
    categoryLabel: "Farmhouse / Agri Plot",
    categoryLabelTe: "ఫామ్‌హౌస్ ల్యాండ్",
    location: "vinukonda",
    locationName: "Vinukonda Scenic Foothills Road",
    landmark: "Panoramic Hill View, 12 Mins from Vinukonda Town",
    district: "Palnadu",
    extent: {
      acres: 1.00,
      cents: 100,
      sqYards: 4840,
      guntas: 40,
      sqFeet: 43560
    },
    facing: "North Facing with Mountain Backdrop",
    roadWidth: "25 Feet All-Weather Blacktop Road",
    dimensions: "Square 220 ft x 220 ft perimeter",
    pricePerUnit: {
      unit: "Total",
      amount: 3200000,
      formatted: "₹32 Lakhs (Complete 1 Acre)"
    },
    totalPrice: 3200000,
    priceFormatted: "₹32 Lakhs",
    approval: "Clear Registered Patta & 1B Passbook",
    approvalType: "pattadar-passbook",
    status: "For Sale",
    featured: true,
    verified: true,
    zone: "Eco-Friendly Farmhouse & Horticulture Belt",
    surveyNumber: "Sy. No. 418/C",
    ecStatus: "Clear Title Verified with Certified Encumbrance",
    waterFacility: "Dedicated Solar Borewell + Drip Irrigation Network",
    electricity: "Solar Powered + Rural Electricity Connection",
    description: "Idyllic 1-acre gated weekend farmland surrounded by scenic green hills. Planted with 70 mature Banganapalli mango trees, 30 teakwood trees, and coconut palms. Complete boundary protected with heavy-duty chain-link fence and concrete pillars. Ready foundation and approved site for constructing a weekend retreat villa or cottage.",
    amenities: [
      "Full Chain-link Fencing Done",
      "70+ Yielding Mango Trees",
      "Dedicated Drip System",
      "Solar Water Pumping Set",
      "Farm Watchman Shed",
      "Scenic Mountain View & Clean Air"
    ],
    images: [
      "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?auto=format&fit=crop&w=1000&q=80"
    ],
    mapQuery: "Vinukonda+Palnadu+Andhra+Pradesh"
  },
  {
    id: "PLN-L107",
    title: "240 Sq. Yards Premium Park Facing Villa Plot in Gated Community",
    titleTe: "240 గజాల పార్క్ ఫేసింగ్ ప్రీమియం విల్లా ప్లాట్ (నరసరావుపేట)",
    category: "residential-plot",
    categoryLabel: "Residential Plot",
    categoryLabelTe: "విల్లా ప్లాట్",
    location: "narasaraopet",
    locationName: "Narasaraopet Palnadu Green Meadows",
    landmark: "Near Palnadu Construction Executive Enclave",
    district: "Palnadu",
    extent: {
      sqYards: 240,
      cents: 4.96,
      acres: 0.0496,
      guntas: 1.98,
      sqFeet: 2160
    },
    facing: "North-East Corner Facing Park",
    roadWidth: "40 Feet & 33 Feet Dual Wide Roads",
    dimensions: "40 ft x 54 ft Corner Plot",
    pricePerUnit: {
      unit: "Sq. Yard",
      amount: 21000,
      formatted: "₹21,000 / Sq.Yd"
    },
    totalPrice: 5040000,
    priceFormatted: "₹50.4 Lakhs",
    approval: "AP-RERA Registered & DTCP Final Approved",
    approvalType: "dtcp-rera",
    status: "For Sale",
    featured: true,
    verified: true,
    zone: "High-End Residential Zone",
    surveyNumber: "Sy. No. 512/B",
    ecStatus: "Clear Title with RERA Compliance Certificate",
    waterFacility: "24x7 Pressurized Water Supply & Individual Water Meter",
    electricity: "100% Underground Electrification & Solar Street Lights",
    description: "Exclusive corner villa plot directly overlooking the 1.5-acre landscaped central park and clubhouse in Narasaraopet's premier gated enclave. 100% Vastu-compliant. Palnadu Construction offers custom architectural design, 3D elevations, and turnkey villa construction with flexible milestone payments.",
    amenities: [
      "Corner Park Facing Plot",
      "Clubhouse & Walking Track",
      "Children's Play Arena",
      "24x7 Guarded Entry Gate",
      "Intercom & CCTV Surveillance",
      "100% Vastu Orientation"
    ],
    images: [
      "https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80"
    ],
    mapQuery: "Narasaraopet+Palnadu+Andhra+Pradesh"
  },
  {
    id: "PLN-L108",
    title: "Brand New 3 BHK Luxury Duplex House on 180 Sq. Yds Land",
    titleTe: "కొత్తగా నిర్మించిన 3 BHK లగ్జరీ డ్యూప్లెక్స్ ఇల్లు (180 గజాల స్థలం)",
    category: "ready-house",
    categoryLabel: "Ready Duplex Villa",
    categoryLabelTe: "డ్యూప్లెక్స్ ఇల్లు",
    location: "narasaraopet",
    locationName: "Narasaraopet Ramireddy Pet Extension",
    landmark: "Near Oxford School & Palnadu Multi-specialty Hospital",
    district: "Palnadu",
    extent: {
      sqYards: 180,
      cents: 3.72,
      builtUpSqFt: 2250,
      sqFeet: 1620
    },
    facing: "East Facing Main Door",
    roadWidth: "33 Feet Cement Concrete Road",
    dimensions: "30 ft x 54 ft",
    pricePerUnit: {
      unit: "Total",
      amount: 7800000,
      formatted: "₹78 Lakhs (Complete House + Land)"
    },
    totalPrice: 7800000,
    priceFormatted: "₹78 Lakhs",
    approval: "Municipal Approved Building Plan & Tax Assessment Clear",
    approvalType: "municipal-approved",
    status: "For Sale",
    featured: true,
    verified: true,
    zone: "Prime Residential Colony",
    surveyNumber: "Sy. No. 209/A Plot 14",
    ecStatus: "Clear Title with Nil Encumbrance Certificate",
    waterFacility: "Municipal Tap Connection + Own Borewell with Submersible Pump",
    electricity: "Dual 3-Phase Power Connections with Inverter Wiring",
    description: "Architect-designed, newly built 3 BHK G+1 Duplex Villa by Palnadu Construction. Built with UltraTech Super Cement, Vizag Steel, 100% CP Teak Wood frames, Italian-finish vitrified tiles, Jaquar bath fittings, modular kitchen, and modern POP false ceiling with LED profile lighting. 10-year structural warranty provided by Palnadu Construction.",
    amenities: [
      "Ready to Move In",
      "Teak Wood Doors & Windows",
      "Modular Kitchen with Chimney",
      "Spacious Covered Car Parking",
      "False Ceiling with Warm Lights",
      "10-Year Structural Guarantee"
    ],
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80"
    ],
    mapQuery: "Ramireddypet+Narasaraopet+Palnadu"
  },
  {
    id: "PLN-L109",
    title: "10.00 Acres Compact Agriculture & Solar Suitable Land",
    titleTe: "10 ఎకరాల వ్యవసాయ & సోలార్ అనువైన భూమి (దాచేపల్లి బెల్ట్)",
    category: "agriculture-land",
    categoryLabel: "Agricultural Land",
    categoryLabelTe: "వ్యవసాయ భూమి",
    location: "piduguralla",
    locationName: "Dachepalli - Gurazala Highway Corridor",
    landmark: "Direct Road Connectivity, 8 Kms to Dachepalli Junction",
    district: "Palnadu",
    extent: {
      acres: 10.0,
      cents: 1000,
      sqYards: 48400,
      guntas: 400,
      sqFeet: 435600
    },
    facing: "East Facing Road Stretch",
    roadWidth: "30 Feet Panchayat BT Road",
    dimensions: "Broad square layout holding with clear boundary stones",
    pricePerUnit: {
      unit: "Acre",
      amount: 2400000,
      formatted: "₹24 Lakhs / Acre"
    },
    totalPrice: 24000000,
    priceFormatted: "₹2.40 Crores",
    approval: "Clear Single-Family Pattadar Passbook & Webland Record",
    approvalType: "pattadar-passbook",
    status: "For Sale",
    featured: false,
    verified: true,
    zone: "Agricultural / Renewable Energy Zone",
    surveyNumber: "Sy. No. 510/1, 510/2",
    ecStatus: "Free from any encumbrances, bank mortgages or disputes",
    waterFacility: "Abundant Ground Water at 120ft depth",
    electricity: "11KV Grid Power Line adjacent to property",
    description: "Flat, uniform 10-acre land parcel situated along the Dachepalli-Gurazala road. Excellent solar radiation levels make it prime for commercial Solar Farm projects, large-scale dairy farming, goat/sheep breeding farms, or agro-forestry. Direct BT road access for tractors and trucks. Clean Webland 1B records.",
    amenities: [
      "Direct Panchayat BT Road",
      "Adjacent 11KV Power Line",
      "Flat Terrain (Zero Levelling Needed)",
      "High Groundwater Table",
      "Single Owner Family Title",
      "Immediate Clear SRO Registration"
    ],
    images: [
      "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1000&q=80"
    ],
    mapQuery: "Dachepalli+Palnadu+Andhra+Pradesh"
  },
  {
    id: "PLN-L110",
    title: "300 Sq. Yards Commercial & Residential Mixed Plot in Town Center",
    titleTe: "300 గజాల కమర్షియల్ & రెసిడెన్షియల్ ప్లాట్ (చిలకలూరిపేట టౌన్)",
    category: "commercial-land",
    categoryLabel: "Commercial / Residential",
    categoryLabelTe: "కమర్షియల్ & నివాస ప్లాట్",
    location: "chilakaluripet",
    locationName: "Chilakaluripet Subhas Nagar Main Road",
    landmark: "Walkable to Main Market, Banks, and Municipal Office",
    district: "Palnadu",
    extent: {
      sqYards: 300,
      cents: 6.20,
      acres: 0.062,
      guntas: 2.48,
      sqFeet: 2700
    },
    facing: "West Facing with High Commercial Footfall",
    roadWidth: "33 Feet Municipal Tar Road",
    dimensions: "36 ft Frontage x 75 ft Depth",
    pricePerUnit: {
      unit: "Sq. Yard",
      amount: 3200000 / 100, // 32000
      formatted: "₹32,000 / Sq.Yd"
    },
    totalPrice: 9600000,
    priceFormatted: "₹96 Lakhs",
    approval: "Municipal Clear Title & Registered Sale Deed",
    approvalType: "municipal-approved",
    status: "For Sale",
    featured: false,
    verified: true,
    zone: "Town Commercial & High-Density Residential",
    surveyNumber: "Sy. No. 112/B",
    ecStatus: "Clear EC Record at Chilakaluripet SRO",
    waterFacility: "Municipal Underground Water + Sump",
    electricity: "Commercial Meter Ready",
    description: "Centrally positioned 300 sq. yard plot in Chilakaluripet town. Ideal for building a G+3 multi-story commercial complex with shops on the ground floor and luxury rental apartments or clinic on upper floors. High rental yield and steady commercial appreciation.",
    amenities: [
      "36ft Wide Frontage",
      "High Commercial Rental Yield",
      "Immediate Construction Ready",
      "Clear Municipal Municipal Title",
      "All Civic Utilities Available",
      "Proximity to SRO & Schools"
    ],
    images: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1541888946425-d0fbb186c5f7?auto=format&fit=crop&w=1000&q=80"
    ],
    mapQuery: "Chilakaluripet+Main+Road+Palnadu"
  }
];

// Construction packages details
const PALNADU_CONSTRUCTION_PACKAGES = [
  {
    id: "basic",
    name: "Silver Package",
    nameTe: "సిల్వర్ ప్యాకేజ్ (బేసిక్)",
    ratePerSqFt: 1650,
    tagline: "Quality Construction at Budget-Friendly Cost",
    taglineTe: "బడ్జెట్ ధరలో నాణ్యమైన ఇంటి నిర్మాణం",
    color: "#64748b",
    badge: "Budget Friendly",
    features: [
      "UltraTech / KCP Grade 43/53 Cement",
      "Simhadri / Kamdhenu Fe-550 TMT Steel",
      "Brickwork with First Class Red Clay Bricks",
      "Vitrified Tiles (2' x 2') up to ₹45/sq.ft",
      "Sal Wood door frames & flush doors",
      "Asian Paints Tractor Emulsion interior & exterior",
      "Standard Cera / Parryware sanitary fittings",
      "Finolex / Goldmedal concealed copper wiring",
      "Underground Sump 4,000 Litres + Sintex 1,000L Overhead Tank",
      "1-Year Free Maintenance Guarantee"
    ]
  },
  {
    id: "standard",
    name: "Gold Package",
    nameTe: "గోల్డ్ ప్యాకేజ్ (ప్రీమియం మోడల్)",
    ratePerSqFt: 1950,
    tagline: "Our Most Popular Choice for Modern Family Homes",
    taglineTe: "కుటుంబాలకు అత్యంత అనువైన మోడ్రన్ హోమ్ ప్యాకేజ్",
    color: "#d97706",
    badge: "Most Popular",
    popular: true,
    features: [
      "UltraTech Super / Birla A1 Premium Cement",
      "Tata Tiscon / Vizag Steel Fe-550D TMT Rebars",
      "High-grade Red Bricks with river sand plastering",
      "Premium Glazed Vitrified Tiles (4' x 2') up to ₹75/sq.ft",
      "100% Teak Wood Main Door & Teak internal frames",
      "Asian Paints Apex Ultima exterior & Royale interior",
      "Jaquar / Hindware wall-hung sanitary & diverters",
      "Havells / Polycab flame-retardant wiring & Legrand switches",
      "Granite Kitchen Platform with Carysil Quartz Sink",
      "RCC Sump 6,000 Litres + 2,000L Triple-layer Tank",
      "Architectural 3D Elevation & Vastu Consultation Included",
      "5-Year Structural Guarantee"
    ]
  },
  {
    id: "luxury",
    name: "Platinum Luxury",
    nameTe: "ప్లాటినం ప్యాకేజ్ (అల్ట్రా లగ్జరీ విల్లాస్)",
    ratePerSqFt: 2350,
    tagline: "Supreme Luxury, Italian Finishes & Smart Home Tech",
    taglineTe: "ఇటాలియన్ ఫినిషింగ్ & స్మార్ట్ హోమ్ లగ్జరీ",
    color: "#0f766e",
    badge: "Ultra Luxury",
    features: [
      "UltraTech Weather Plus / ACC Concrete+ Cement",
      "Tata Tiscon Fe-550D Super Ductile Rebars",
      "Italian Marble or Large Format 6' x 4' Designer Tiles (₹140+/sq.ft)",
      "Pure Burma Teak / CP Teak Wood for all doors and windows",
      "Kohler / Grohe Thermostatic Bath Showers & Wall-Hung Toilets",
      "Smart Home Automation wiring (Lights, Curtains & Gate Sensor)",
      "False Ceiling with designer profile lighting in all rooms",
      "Glass Railing with SS 304 Grade Balconies",
      "Weatherproof Texture Exterior Paint (Asian Paints Apex Ultima Protek)",
      "Turnkey Modular Kitchen with German Hafele Hardware",
      "Comprehensive DGPS Soil Test & Structural Engineer Certification",
      "10-Year Full Structural Warranty from Palnadu Construction"
    ]
  }
];

// Palnadu Town Data
const PALNADU_LOCATIONS = [
  { id: "all", name: "All Palnadu Locations", nameTe: "పల్నాడు మొత్తం" },
  { id: "narasaraopet", name: "Narasaraopet (నరసరావుపేట)", desc: "District Headquarters, Commercial & Residential Hub" },
  { id: "chilakaluripet", name: "Chilakaluripet (చిలకలూరిపేట)", desc: "NH-16 Corridor, Transport & Commercial Hotspot" },
  { id: "sattenapalle", name: "Sattenapalle (సత్తెనపల్లి)", desc: "Amaravati Capital Link Road, Fast Growing Real Estate" },
  { id: "piduguralla", name: "Piduguralla (పిడుగురాళ్ల)", desc: "Limestone Industrial Belt, Mineral Hub & Commercial Bits" },
  { id: "macherla", name: "Macherla (మాచర్ల)", desc: "Nagarjuna Sagar Tourism, High-Fertility Canal Farmlands" },
  { id: "vinukonda", name: "Vinukonda (వినుకొండ)", desc: "Horticulture, Hill-view Farmhouses & Guntur Highway" }
];
