/* ==========================================================================
   SUNGRID STRUCTURED CATALOG, SOLUTIONS, PROJECTS & EDITORIAL DATA
   ========================================================================== */

(function (global) {
  'use strict';

  const products = [
    {
      id: 'helios-580-nt',
      name: 'HeliosCore 580W N-Type Bifacial',
      category: 'Solar Panels',
      price: 345,
      efficiency: 22.8,
      powerWatts: 580,
      warranty: '30-Year Linear Power',
      image: 'assets/images/product-panel.webp',
      gallery: [
        'assets/images/product-panel.webp',
        'assets/images/blog-perovskite.webp',
        'assets/images/solution-residential.webp',
        'assets/images/product-mounting.webp'
      ],
      badge: 'Flagship Module',
      summary: 'Dual-glass N-Type TOPCon monocrystalline module engineered for ultra-low degradation and up to 25% rear-side albedo gain.',
      compatibility: ['AuroraPro 12kW Hybrid', 'AeroLock Rail System', 'MC4-Evo2 Connectors'],
      features: [
        'Zero Light-Induced Degradation (LID) with phosphorus-doped N-Type wafer',
        'Anti-reflective tempered 2.0mm dual glass for 5400 Pa snow load resilience',
        'Ultra-low temperature coefficient (-0.29%/°C) for peak hot-climate output',
        'PID-resistant encapsulation certified for coastal and desert environments'
      ],
      specs: {
        'Peak Power (Pmax)': '580 Wp',
        'Module Efficiency': '22.8%',
        'Cell Architecture': '144 Half-Cut N-Type TOPCon',
        'Open Circuit Voltage (Voc)': '51.4 V',
        'Temperature Coefficient': '-0.29 %/°C',
        'Dimensions': '2278 × 1134 × 30 mm',
        'Weight': '31.5 kg (Dual Glass)',
        'Warranty': '15-Yr Product / 30-Yr 87.4% Output'
      }
    },
    {
      id: 'aurorapro-12k',
      name: 'AuroraPro 12kW Hybrid Inverter',
      category: 'Hybrid Inverters',
      price: 3290,
      efficiency: 98.4,
      powerWatts: 12000,
      warranty: '12-Year Standard',
      image: 'assets/images/product-inverter.webp',
      gallery: [
        'assets/images/product-inverter.webp',
        'assets/images/solution-hybrid.webp',
        'assets/images/process-commissioning.webp',
        'assets/images/product-battery-lithium.webp'
      ],
      badge: '98.4% Peak Eff.',
      summary: 'Intelligent bi-directional hybrid inverter featuring triple-MPPT strings, sub-10ms UPS transfer, and native generator/EV orchestration.',
      compatibility: ['VaultCell 15.4 kWh LFP', 'HeliosCore 580W', 'SunGrid Cloud Telemetry'],
      features: [
        'Seamless <10ms automatic backup switchover during utility grid outages',
        '3 independent MPPT channels supporting complex multi-azimuth roofs',
        'Fanless convection thermal architecture rated IP66 for indoor/outdoor walls',
        'Built-in AI time-of-use tariff optimization and zero-export CT sensing'
      ],
      specs: {
        'Rated AC Output': '12,000 W (Split / 3-Phase)',
        'Max PV Input Power': '18,000 W DC',
        'Max Efficiency': '98.4% (97.9% CEC)',
        'MPPT Voltage Range': '150 V – 850 V',
        'Backup Switchover': '< 10 ms Seamless UPS',
        'Ingress Protection': 'IP66 Outdoor Rated',
        'Acoustic Noise': '< 28 dBA Silent Mode',
        'Warranty': '12-Year Extendable to 20 Years'
      }
    },
    {
      id: 'vaultcell-15lfp',
      name: 'VaultCell 15.4 kWh Lithium Tower',
      category: 'Lithium Batteries',
      price: 6850,
      efficiency: 96.5,
      powerWatts: 15400,
      warranty: '15-Year / 8,000 Cycles',
      image: 'assets/images/product-battery-lithium.webp',
      gallery: [
        'assets/images/product-battery-lithium.webp',
        'assets/images/solution-hybrid.webp',
        'assets/images/product-inverter.webp',
        'assets/images/blog-storage.webp'
      ],
      badge: 'LiFePO4 Safe',
      summary: 'Modular cobalt-free lithium iron phosphate (LFP) storage bank with integrated thermal management and 95% depth of discharge.',
      compatibility: ['AuroraPro Hybrid Series', 'PulseTrack MPPT', 'Parallel up to 92 kWh'],
      features: [
        'Automotive-grade prismatic LiFePO4 cells with zero thermal runaway risk',
        'Tool-free blind-mate stacking expands from 15.4 kWh to 92.4 kWh',
        'Self-heating internal film enables full charging down to -20°C',
        'Cell-level BMS telemetry via CAN/RS485 and encrypted Wi-Fi'
      ],
      specs: {
        'Usable Capacity': '15.4 kWh (100% DoD Rated)',
        'Chemistry': 'Cobalt-Free LiFePO4',
        'Round-Trip Efficiency': '96.5%',
        'Cycle Life': '8,000+ Cycles @ 80% Retention',
        'Nominal Voltage': '51.2 V / High-Volt Ready',
        'Max Continuous Power': '10 kW Charge / Discharge',
        'Enclosure': 'IP65 Brushed Aluminum & Slate',
        'Warranty': '15 Years or 45 MWh Throughput'
      }
    },
    {
      id: 'terrabank-48v',
      name: 'TerraBank 48V Commercial Battery',
      category: 'Solar Batteries',
      price: 4480,
      efficiency: 94.8,
      powerWatts: 10200,
      warranty: '10-Year Heavy Duty',
      image: 'assets/images/product-battery-solar.webp',
      gallery: [
        'assets/images/product-battery-solar.webp',
        'assets/images/blog-storage.webp',
        'assets/images/solution-industrial.webp',
        'assets/images/product-controller.webp'
      ],
      badge: 'Rack & Microgrid',
      summary: 'High-discharge commercial and off-grid solar battery cabinet built for rugged industrial microgrids, telecom shelters, and farms.',
      compatibility: ['48V Industrial Inverters', 'PulseTrack 100A MPPT', 'Off-Grid Arrays'],
      features: [
        'Heavy-duty steel rack architecture with active thermal airflow balancing',
        'Supports high-surge inductive loads (pumps, HVAC compressors, welders)',
        'Dual hardware DC breaker protection and dry-contact generator auto-start',
        'Hot-swappable module trays simplify field serviceability'
      ],
      specs: {
        'Nominal Capacity': '10.24 kWh (200 Ah @ 51.2 V)',
        'Round-Trip Efficiency': '94.8%',
        'Max Surge Output': '15 kW (10 sec Peak)',
        'Operating Temp': '-15°C to +55°C',
        'Communication': 'CAN / Modbus RTU / SNMP',
        'Mounting': '19-Inch Server Rack / Floor',
        'Weight': '96 kg',
        'Warranty': '10-Year Commercial Duty'
      }
    },
    {
      id: 'aerolock-rail',
      name: 'AeroLock Anodized Mounting System',
      category: 'Mounting Structures',
      price: 185,
      efficiency: 99.0,
      powerWatts: 1000,
      warranty: '25-Year Structural',
      image: 'assets/images/product-mounting.webp',
      gallery: [
        'assets/images/product-mounting.webp',
        'assets/images/process-install.webp',
        'assets/images/solution-commercial.webp',
        'assets/images/product-panel.webp'
      ],
      badge: '165 mph Wind Rated',
      summary: 'Aerospace-grade 6005-T6 black anodized aluminum racking with integrated wire-management channels and single-tool torque locks.',
      compatibility: ['Standing Seam Metal', 'Clay & Concrete Tile', 'Asphalt Shingle & Flat Roof'],
      features: [
        'Integrated EPDM waterproof flashing engineered for zero roof leaks',
        'Single-socket 13mm stainless hardware reduces roof install time by 40%',
        'Certified for Hurricane Category 5 uplift and coastal salt-mist corrosion',
        'UL 2703 integrated grounding path eliminates copper lug clutter'
      ],
      specs: {
        'Alloy Grade': '6005-T6 Anodized Aluminum',
        'Fasteners': '304 / 316 Marine Stainless Steel',
        'Wind Load Rating': 'Up to 165 mph (265 km/h)',
        'Snow Load Rating': '90 psf (4.3 kPa)',
        'Bonding Standard': 'UL 2703 Integrated Grounding',
        'Finish': 'Matte Obsidian Anodized',
        'Rail Span': 'Up to 2.4 m Structural Span',
        'Warranty': '25-Year Structural & Corrosion'
      }
    },
    {
      id: 'mppt-pulse-100',
      name: 'PulseTrack 100A MPPT Controller',
      category: 'Charge Controllers',
      price: 690,
      efficiency: 99.2,
      powerWatts: 5800,
      warranty: '8-Year Electronics',
      image: 'assets/images/product-controller.webp',
      gallery: [
        'assets/images/product-controller.webp',
        'assets/images/product-battery-solar.webp',
        'assets/images/solution-offgrid.webp',
        'assets/images/process-commissioning.webp'
      ],
      badge: '99.2% Tracking',
      summary: 'Ultra-fast dual-algorithm MPPT solar charge controller that harvests up to 30% more energy on overcast and fast-changing sky days.',
      compatibility: ['12V / 24V / 48V Battery Banks', 'TerraBank 48V', 'Off-Grid Cabins'],
      features: [
        'Ultra-fast 100 Hz global sweep eliminates partial-shade local maxima drops',
        'Die-cast aluminum heatsink body operates silently with zero moving fans',
        'Auto-detects LiFePO4, AGM, Gel, and flooded lead-acid charge curves',
        'High-contrast OLED telemetry screen + Bluetooth mobile diagnostics'
      ],
      specs: {
        'Max Charge Current': '100 A Continuous',
        'Tracking Efficiency': '99.2% Dynamic Sweep',
        'Max PV Array Voltage': '250 V DC Open Circuit',
        'System Voltage': '12 / 24 / 36 / 48 V Auto',
        'Peak Conversion Eff.': '98.5%',
        'Enclosure': 'Die-Cast IP43 Convection',
        'Self-Consumption': '< 25 mA Standby',
        'Warranty': '8-Year Replacement Guarantee'
      }
    },
    {
      id: 'gridlink-ev22',
      name: 'GridLink 22kW Solar EV Charger',
      category: 'Solar Accessories',
      price: 1190,
      efficiency: 97.6,
      powerWatts: 22000,
      warranty: '5-Year Connected',
      image: 'assets/images/product-accessory.webp',
      gallery: [
        'assets/images/product-accessory.webp',
        'assets/images/solution-commercial.webp',
        'assets/images/hero-home1.webp',
        'assets/images/product-inverter.webp'
      ],
      badge: 'Excess-Solar Mode',
      summary: 'Smart architectural wallbox that routes surplus rooftop solar directly into your EV before exporting a single watt to the grid.',
      compatibility: ['All Type-2 / NACS EVs', 'AuroraPro Inverters', 'OCPP 2.0.1 Cloud'],
      features: [
        'Eco-Surplus mode modulates charge amps dynamically from 1.4 kW to 22 kW',
        'Dynamic load balancing prevents main breaker tripping during HVAC peaks',
        'Machined matte slate weatherproof faceplate rated IK10 & IP65',
        'RFID fleet billing support and scheduled off-peak tariff automation'
      ],
      specs: {
        'Charging Capacity': 'Up to 22 kW (32A 3-Phase / 48A 1-Phase)',
        'Cable Length': '7.5 m High-Flex TPU Tethered',
        'Solar Divert Mode': 'Dynamic 1A Resolution',
        'Protection': 'Integrated 6mA DC + Type A RCD',
        'Connectivity': 'Wi-Fi / Ethernet / 4G LTE / OCPP',
        'Rating': 'IP65 Outdoor / IK10 Impact',
        'Dimensions': '310 × 195 × 95 mm',
        'Warranty': '5-Year Parts & Firmware'
      }
    },
    {
      id: 'apex-440-shingle',
      name: 'ApexSlate 440W Architectural Panel',
      category: 'Solar Panels',
      price: 295,
      efficiency: 22.1,
      powerWatts: 440,
      warranty: '25-Year Aesthetic + Power',
      image: 'assets/images/solution-residential.webp',
      gallery: [
        'assets/images/solution-residential.webp',
        'assets/images/hero-home1.webp',
        'assets/images/product-panel.webp',
        'assets/images/blog-architecture.webp'
      ],
      badge: 'Zero-Busbar Look',
      summary: 'Stealth all-black shingle-matrix solar module with invisible back-contact conductors built specifically for design-conscious homes.',
      compatibility: ['AeroLock Flush Skirt', 'Microinverters & String', 'Residential Roofs'],
      features: [
        'Uniform obsidian matte surface with zero visible silver grid lines or busbars',
        'Flush black perimeter skirt integrates seamlessly with modern architecture',
        'Parallel micro-cell routing minimizes energy loss from chimney or tree shadows',
        'Lightweight 20.5 kg ergonomic frame simplifies steep-roof installation'
      ],
      specs: {
        'Peak Power (Pmax)': '440 Wp',
        'Module Efficiency': '22.1%',
        'Cell Technology': 'Back-Contact Shingled Monocrystalline',
        'Aesthetic Grade': 'Pure Obsidian Architectural Matte',
        'Frame': '30 mm Matte Black Anodized',
        'Dimensions': '1762 × 1134 × 30 mm',
        'Weight': '20.5 kg',
        'Warranty': '25-Year Product & Output'
      }
    },
    {
      id: 'auroragrid-30k',
      name: 'AuroraGrid 30kW Commercial Inverter',
      category: 'Hybrid Inverters',
      price: 5640,
      efficiency: 98.7,
      powerWatts: 30000,
      warranty: '15-Year Commercial SLA',
      image: 'assets/images/solution-hybrid.webp',
      gallery: [
        'assets/images/solution-hybrid.webp',
        'assets/images/product-inverter.webp',
        'assets/images/solution-commercial.webp',
        'assets/images/process-commissioning.webp'
      ],
      badge: '98.7% 3-Phase',
      summary: 'High-voltage three-phase string and LFP battery converter built for commercial rooftops, logistics depots, and microgrid black-start resilience.',
      compatibility: ['TerraBank 48V / HV Clusters', 'HeliosCore 580W', 'SunGrid SCADA'],
      features: [
        '4 independent dual-string MPPT inputs handle complex multi-zone commercial roofs',
        'Built-in Type II AC/DC surge suppression & arc-fault circuit interruption (AFCI)',
        'Zero-latency black-start capability forms islanded 480V three-phase grids',
        'IP66 marine-grade die-cast enclosure engineered for rooftop ambient heat'
      ],
      specs: {
        'Rated AC Output': '30,000 W (400V / 480V 3-Phase)',
        'Max PV Input Power': '45,000 W DC',
        'Max Efficiency': '98.7% (98.2% Euro)',
        'MPPT Channels': '4 Independent Dual-String',
        'Backup Transfer': '< 10 ms Microgrid Sync',
        'Enclosure': 'IP66 / C5M Coastal',
        'Dimensions': '640 × 520 × 245 mm',
        'Warranty': '15-Year Commercial Fleet SLA'
      }
    }
  ];

  const solutions = [
    {
      id: 'residential',
      title: 'Residential Architectural Solar',
      category: 'Residential',
      capacityRange: '5 kW – 24 kW',
      payback: '4.5 – 6.5 Years',
      image: 'assets/images/solution-residential.webp',
      tagline: 'Invisible architectural aesthetics paired with total home energy autonomy.',
      description: 'Engineered for modern single-family residences, luxury villas, and multi-unit townhouses. Our flush-mounted all-black N-Type arrays integrate cleanly with architectural rooflines while powering HVAC, heat pumps, and EV chargers.',
      highlights: [
        'Flush black perimeter skirts with concealed conduit routing',
        'Optional VaultCell LFP battery bank for 24/7 blackout protection',
        'Real-time circuit-level mobile telemetry & solar EV charging',
        '92%–100% annual utility bill offset tailored to your roof geometry'
      ],
      specs: [
        ['Typical System Size', '6.4 kW – 18.6 kW DC'],
        ['Module Type', 'ApexSlate 440W / HeliosCore 580W'],
        ['Inverter Architecture', 'Hybrid String or Microinverter'],
        ['Roof Compatibility', 'Asphalt, Standing Seam Metal, Clay/Slate Tile'],
        ['Monitoring & Control', 'SunGrid Cloud + Per-Panel Diagnostics'],
        ['Turnkey Timeline', '3 – 5 Weeks Including Permitting']
      ],
      requirements: 'South, East, or West roof exposure with minimum 28 m² unshaded area and 100A+ main electrical service panel (upgrades included if needed).'
    },
    {
      id: 'commercial',
      title: 'Commercial Rooftop & Solar Carports',
      category: 'Commercial',
      capacityRange: '50 kW – 1.5 MW',
      payback: '3.2 – 4.8 Years',
      image: 'assets/images/solution-commercial.webp',
      tagline: 'Turn flat corporate rooftops and parking lots into high-yield clean energy assets.',
      description: 'Designed for office parks, retail plazas, hospitality campuses, and medical facilities. Combine ballasted non-penetrating rooftop arrays with cantilevered EV-ready solar carports that slash peak demand charges.',
      highlights: [
        'Non-penetrating aerodynamic ballasted mounting preserves roof warranties',
        'Peak-demand shaving algorithm reduces utility kVA demand penalties',
        'Integrated dual-port commercial EV fleet & visitor charging',
        'Eligible for accelerated depreciation and commercial green incentives'
      ],
      specs: [
        ['Typical System Size', '75 kW – 1,500 kW DC'],
        ['Mounting Options', 'Ballasted Flat Roof / Cantilever Carport'],
        ['Grid Voltage', '208V / 480V Three-Phase Interconnection'],
        ['Module Efficiency', '22.8% Bifacial N-Type Dual Glass'],
        ['Warranty Coverage', '30-Year Power + 10-Year Workmanship'],
        ['O&M Service', 'Bi-Annual Thermal Drone Audit Included']
      ],
      requirements: 'Structural engineer PE stamp for roof load capacity (min 3.5 psf reserve) or geotechnical soil test for cantilevered parking carports.'
    },
    {
      id: 'industrial',
      title: 'Industrial High-Load PV & Microgrids',
      category: 'Industrial',
      capacityRange: '500 kW – 15 MW',
      payback: '2.8 – 4.2 Years',
      image: 'assets/images/solution-industrial.webp',
      tagline: 'Mission-critical megawatt generation engineered for heavy manufacturing & logistics.',
      description: 'Built for factories, cold-storage logistics centers, data hubs, and processing plants operating continuous daytime shifts. Our megawatt-scale systems stabilize power quality, cut Scope 2 emissions, and lock in sub-$0.04/kWh levelized energy.',
      highlights: [
        'High-voltage 1500V DC architecture minimizes cable losses across vast roofs',
        'Containerized BESS microgrid synchronization with backup diesel gensets',
        'Automated power factor correction and harmonic filtering',
        'Turnkey SCADA dashboard integration & ESG carbon reporting exports'
      ],
      specs: [
        ['Typical System Size', '500 kW – 15 MW DC'],
        ['DC Bus Architecture', '1500V Utility-Grade String Inverters'],
        ['Annual Yield Factor', '1,450 – 1,850 kWh / kWp'],
        ['Safety Compliance', 'NEC Rapid Shutdown + Arc-Fault Protection'],
        ['Storage Integration', '1 MWh – 20 MWh Containerized LFP'],
        ['ESG Reporting', 'Automated Verified Carbon Offset Logs']
      ],
      requirements: 'Medium-voltage transformer capacity verification (11kV–33kV) and utility grid impact study managed end-to-end by SunGrid engineers.'
    },
    {
      id: 'hybrid',
      title: 'Hybrid Solar + LFP Storage Microgrids',
      category: 'Hybrid',
      capacityRange: '10 kW – 500 kW',
      payback: '4.8 – 6.8 Years',
      image: 'assets/images/solution-hybrid.webp',
      tagline: 'Seamless solar harvesting, intelligent battery dispatch, and zero-downtime resilience.',
      description: 'Our most versatile architecture combines high-yield PV generation with Cobalt-Free LFP battery storage and smart load panels. Automatically charge during peak sunlight, power critical circuits through grid failures, and export only when grid rates peak.',
      highlights: [
        '<10ms sub-cycle UPS switchover keeps servers and medical gear uninterrupted',
        'AI storm-watch mode automatically pre-charges batteries ahead of severe weather',
        'Smart sub-panel load shedding prioritizes refrigeration, lighting, and comms',
        'Expandable modular storage scales seamlessly as energy needs grow'
      ],
      specs: [
        ['PV Array Capacity', '10 kW – 500 kW'],
        ['Storage Capacity', '15.4 kWh – 1,200 kWh Modular LFP'],
        ['Transfer Time', '< 10 Milliseconds Automatic'],
        ['Battery Cycle Life', '8,000+ Cycles (15-Year Warranty)'],
        ['Operating Modes', 'Self-Consumption / TOU Arbitrage / Backup'],
        ['Expansion', 'Hot-Add Modular Battery Cabinets']
      ],
      requirements: 'Climate-sheltered wall or utility room space (indoor or IP65 outdoor shaded wall) and critical loads sub-panel mapping.'
    },
    {
      id: 'offgrid',
      title: 'Off-Grid Autonomous Energy Systems',
      category: 'Off-Grid',
      capacityRange: '8 kW – 250 kW',
      payback: 'Immediate Grid Avoidance',
      image: 'assets/images/solution-offgrid.webp',
      tagline: '100% independent clean power where utility lines cannot or should not reach.',
      description: 'Engineered for remote estates, eco-resorts, agricultural pumping stations, and mountain research outposts. Sized with multi-day winter autonomy reserves, cold-weather heated LFP banks, and optional whisper-quiet backup generator auto-start.',
      highlights: [
        '3 to 5 days of overcast battery autonomy built into custom load modeling',
        'Self-heating LFP battery architecture operates reliably down to -20°C',
        'High-surge pure sine wave inverters start heavy well pumps and tools',
        'Satellite-ready remote diagnostics for effortless oversight anywhere'
      ],
      specs: [
        ['Autonomy Reserve', '72 – 120 Hours Zero-Sun Buffer'],
        ['Array Mounting', 'Ground-Mount Galvanized / Elevated Cabin Roof'],
        ['Charge Control', 'Dual-Algorithm 100A High-Volt MPPT'],
        ['Generator Bridge', '2-Wire Auto-Start Dry Contact Relay'],
        ['Snow / Wind Spec', 'Up to 90 psf Snow / 165 mph Wind'],
        ['Service Life', '25+ Years Field-Proven Reliability']
      ],
      requirements: 'Detailed daily appliance load profile (kWh/day and peak inductive surge kW) plus cleared south-facing ground or roof aperture.'
    },
    {
      id: 'utility',
      title: 'Utility-Scale Solar Farms & Agrivoltaics',
      category: 'Utility Scale',
      capacityRange: '2 MW – 100+ MW',
      payback: '4.0 – 5.5 Years (PPA)',
      image: 'assets/images/solution-utility.webp',
      tagline: 'Single-axis solar tracking and dual-use agrivoltaic plants delivering grid-scale clean power.',
      description: 'Large-scale ground-mounted photovoltaic power plants engineered for municipalities, IPPs, and corporate Power Purchase Agreements (PPAs). Features smart single-axis sun trackers that boost daily energy capture by up to 24% while allowing dual agricultural grazing or crop cultivation underneath.',
      highlights: [
        'Single-axis astronomical trackers with automated wind-stow and hail-tilt AI',
        'Bifacial dual-glass panels capture ground-reflected light for +18% yield',
        'Optional agrivoltaic elevated piers preserve topsoil health and biodiversity',
        'End-to-end EPC execution: permitting, substation civil works, and PPA telemetry'
      ],
      specs: [
        ['Plant Capacity', '2 MWp – 100+ MWp'],
        ['Tracking Geometry', 'Single-Axis ±55° Backtracking'],
        ['Land Footprint', '~3.5 Acres per MW (Standard) / Dual-Use'],
        ['Grid Tie', 'Medium / High-Voltage Substation (33kV–138kV)'],
        ['Availability SLA', '99.4% Guaranteed Annual Plant Uptime'],
        ['Lifecycle Design', '35-Year Structural Civil Engineering']
      ],
      requirements: 'Land parcel feasibility, geotechnical pile-driving survey, environmental compliance assessment, and utility transmission queue verification.'
    }
  ];

  const projects = [
    {
      id: 'coastal-horizon-villa',
      title: 'Coastal Horizon Zero-Energy Villa',
      category: 'Residential',
      location: 'Monterey Peninsula, CA',
      capacity: '18.6 kW + 30.8 kWh',
      annualGen: '29.4 MWh / yr',
      co2Offset: '20.8 Metric Tons / yr',
      completion: 'Q3 2026',
      image: 'assets/images/project-villa-coastal.webp',
      gallery: [
        'assets/images/project-villa-coastal.webp',
        'assets/images/hero-home1.webp',
        'assets/images/solution-hybrid.webp'
      ],
      summary: 'A landmark coastal glass residence engineered with marine-grade all-black shingled panels and dual VaultCell batteries for seamless oceanfront autonomy.',
      challenge: 'Salt-mist corrosion exposure, strict coastal architectural board aesthetic guidelines, and frequent winter grid wind-shutoffs.',
      implementation: 'Deployed 42 ApexSlate 440W zero-busbar modules using marine 316 stainless hardware, concealed attic conduit, and 30.8 kWh coastal-rated LFP storage.',
      monthlyMWh: [1.6, 1.9, 2.5, 2.9, 3.2, 3.4, 3.3, 3.1, 2.7, 2.2, 1.5, 1.1]
    },
    {
      id: 'verde-tech-campus',
      title: 'Verde BioTech Corporate Campus',
      category: 'Commercial',
      location: 'Austin, Texas',
      capacity: '840 kW + 24 EV Bays',
      annualGen: '1,385 MWh / yr',
      co2Offset: '982 Metric Tons / yr',
      completion: 'Q2 2026',
      image: 'assets/images/project-tech-campus.webp',
      gallery: [
        'assets/images/project-tech-campus.webp',
        'assets/images/solution-commercial.webp',
        'assets/images/product-accessory.webp'
      ],
      summary: 'Integrated architectural rooftop array and cantilevered solar parking canopies powering 78% of campus laboratories and employee EV fleets.',
      challenge: 'High daytime HVAC peak demand tariffs combined with zero roof-penetration warranty constraints on the main laboratory membrane.',
      implementation: 'Installed 1,448 HeliosCore 580W bifacial modules across non-penetrating east-west ballasted racks and four architectural steel carport spans.',
      monthlyMWh: [82, 94, 118, 128, 141, 152, 156, 149, 126, 102, 78, 59]
    },
    {
      id: 'solaris-logistics-hub',
      title: 'Solaris Cold-Chain Logistics Hub',
      category: 'Industrial',
      location: 'Phoenix, Arizona',
      capacity: '3.4 MW + 2.5 MWh BESS',
      annualGen: '6,240 MWh / yr',
      co2Offset: '4,420 Metric Tons / yr',
      completion: 'Q1 2026',
      image: 'assets/images/solution-industrial.webp',
      gallery: [
        'assets/images/solution-industrial.webp',
        'assets/images/blog-storage.webp',
        'assets/images/process-commissioning.webp'
      ],
      summary: 'Megawatt-scale automated warehouse roof installation paired with containerized battery storage to shave desert refrigeration peak loads.',
      challenge: 'Extreme 48°C summer ambient roof temperatures and massive afternoon refrigeration compressor spikes.',
      implementation: 'Utilized high-temperature-resilient N-Type dual-glass modules (-0.29%/°C) feeding 1500V inverters synchronized with a 2.5 MWh LFP battery bank.',
      monthlyMWh: [370, 420, 530, 590, 640, 675, 655, 625, 560, 480, 365, 330]
    },
    {
      id: 'meadowbrook-agrivoltaic',
      title: 'Meadowbrook Agrivoltaic Solar Park',
      category: 'Utility Scale',
      location: 'San Joaquin Valley, CA',
      capacity: '18.5 MW Dual-Use',
      annualGen: '37,800 MWh / yr',
      co2Offset: '26,780 Metric Tons / yr',
      completion: 'Q4 2025',
      image: 'assets/images/project-agritech.webp',
      gallery: [
        'assets/images/project-agritech.webp',
        'assets/images/hero-projects.webp',
        'assets/images/solution-utility.webp'
      ],
      summary: 'Elevated single-axis solar tracker farm enabling shade-tolerant organic crop cultivation and sheep grazing beneath 31,900 bifacial modules.',
      challenge: 'Balancing utility-scale MW density with generous agricultural tractor clearances and microclimate moisture retention.',
      implementation: 'Engineered 3.1m elevated single-axis trackers with wide row spacing, boosting crop water efficiency by 28% while delivering 37.8 GWh annually.',
      monthlyMWh: [1980, 2340, 3120, 3580, 4050, 4390, 4420, 4120, 3490, 2790, 1950, 1570]
    },
    {
      id: 'cascade-alpine-lodge',
      title: 'Cascade Ridge Off-Grid Eco Lodge',
      category: 'Residential',
      location: 'Bend, Oregon',
      capacity: '42 kW + 123 kWh LFP',
      annualGen: '58.2 MWh / yr',
      co2Offset: '41.2 Metric Tons / yr',
      completion: 'Q3 2025',
      image: 'assets/images/project-alpine-microgrid.webp',
      gallery: [
        'assets/images/project-alpine-microgrid.webp',
        'assets/images/solution-offgrid.webp',
        'assets/images/product-controller.webp'
      ],
      summary: 'Four-season autonomous mountain sanctuary running completely off-grid with heavy snow-load arrays and self-heating LFP battery vaults.',
      challenge: 'Sub-zero winter nights (-18°C), 85 psf snow accumulation, and 4 miles from the nearest utility distribution line.',
      implementation: 'Steep 45-degree ground-mounted bifacial arrays shed snow automatically and capture winter snow albedo reflection for 42% higher Dec–Feb yield.',
      monthlyMWh: [2.4, 3.1, 4.7, 5.6, 6.4, 6.9, 7.1, 6.8, 5.5, 4.1, 2.9, 2.7]
    },
    {
      id: 'meridian-precision-plant',
      title: 'Meridian Clean Manufacturing Facility',
      category: 'Industrial',
      location: 'Bavaria Tech Corridor, DE',
      capacity: '5.2 MW + Smart Grid',
      annualGen: '5,910 MWh / yr',
      co2Offset: '4,185 Metric Tons / yr',
      completion: 'Q2 2026',
      image: 'assets/images/hero-solutions.webp',
      gallery: [
        'assets/images/hero-solutions.webp',
        'assets/images/hero-home2.webp',
        'assets/images/product-battery-solar.webp'
      ],
      summary: 'Precision CNC manufacturing complex achieving 74% daytime clean-energy self-sufficiency via east-west high-density rooftop generation.',
      challenge: 'Northern latitude diffuse light conditions and strict European grid feed-in reactive power regulation.',
      implementation: 'East-west 12° low-profile layout doubled installed rooftop density compared to south-only tilt, flattening morning-to-evening generation curves.',
      monthlyMWh: [215, 295, 465, 595, 710, 760, 745, 675, 520, 395, 290, 245]
    }
  ];

  const articles = [
    {
      id: 'ntypes-vs-perc-2026',
      title: 'Why N-Type TOPCon Modules Redefined Rooftop Energy Yield',
      category: 'Solar Tech',
      author: 'Dr. Elena Rostova',
      authorRole: 'Chief Technology Officer, SunGrid',
      date: 'November 18, 2026',
      readTime: '6 min read',
      image: 'assets/images/blog-perovskite.webp',
      excerpt: 'How phosphorus-doped silicon wafers eliminated early-year degradation, improved low-light efficiency, and unlocked 30-year output guarantees.',
      content: [
        'For over a decade, P-Type PERC monocrystalline cells served as the backbone of global solar deployment. Yet even the finest P-Type modules suffered from an unavoidable physics bottleneck: boron-oxygen light-induced degradation (LID) during their first weeks in sunlight.',
        'SunGrid’s transition to N-Type Tunnel Oxide Passivated Contact (TOPCon) silicon completely changes the multi-decade yield curve. By doping wafers with phosphorus rather than boron, electron mobility rises sharply while zero LID occurs upon commissioning.',
        'Equally impactful in real-world architecture is the temperature coefficient. Conventional solar roofs lose roughly 0.38% efficiency per degree Celsius above 25°C. N-Type TOPCon drops that penalty to -0.29%/°C—translating into measurably higher afternoon air-conditioning coverage during peak July heatwaves.',
        'When paired with dual-glass encapsulation and bifacial rear albedo capture, modern 580W modules deliver up to 14% more lifetime kilowatt-hours per square meter of roof footprint—making compact urban roofs dramatically more productive.'
      ],
      quote: 'Every 0.1% improvement in cell temperature stability compounds across 9,000+ afternoons of peak solar harvest over a 30-year system life.'
    },
    {
      id: 'lfp-storage-economics',
      title: 'The New Math of Home LFP Storage Under Time-of-Use Tariffs',
      category: 'Energy Storage',
      author: 'Marcus Vance',
      authorRole: 'VP of Grid Architecture',
      date: 'November 04, 2026',
      readTime: '7 min read',
      image: 'assets/images/blog-storage.webp',
      excerpt: 'With utility evening peak rates climbing past $0.45/kWh in major metros, cobalt-free LFP batteries now pay for themselves through daily arbitrage.',
      content: [
        'Batteries used to be viewed strictly as storm insurance—a luxury add-on that waited quietly in the garage for blackouts. Today, smart Time-of-Use (TOU) utility rate structures have turned Lithium Iron Phosphate (LiFePO4) banks into active financial engines.',
        'Across major metropolitan grids, daytime solar export credits have dropped while 4 PM–9 PM peak import rates have soared. Storing midday rooftop kilowatt-hours inside a 15.4 kWh VaultCell system and discharging through evening cooking, cooling, and EV top-ups protects homeowners from punishing peak spreads.',
        'Beyond pure economics, cobalt-free LFP chemistry solves the longevity question. Unlike older NMC lithium packs rated for 3,000 cycles, modern prismatic LFP banks exceed 8,000 full cycles—meaning daily cycling for over 20 years without thermal runaway anxiety.'
      ],
      quote: 'Intelligent battery dispatch turns a passive roof into a 24-hour energy hedge that shields households from utility rate inflation.'
    },
    {
      id: 'net-zero-architecture',
      title: 'Designing Invisible Solar Roofs for Modern Timber & Glass Homes',
      category: 'Sustainability',
      author: 'Sora Takahashi',
      authorRole: 'Principal Architectural Engineer',
      date: 'October 22, 2026',
      readTime: '5 min read',
      image: 'assets/images/blog-architecture.webp',
      excerpt: 'How zero-busbar obsidian wafers, concealed racking rails, and low-profile skirts made solar an architectural asset rather than an afterthought.',
      content: [
        'Architects once hid solar panels behind parapet walls because silver grid lines, shiny aluminum frames, and exposed conduit disrupted clean facade proportions. Today, architectural solar design achieves complete visual harmony.',
        'By specifying back-contact all-black modules alongside matte obsidian anodized AeroLock rails and integrated edge skirts, arrays sit flush within 45 millimeters of the roof plane—creating a sleek, unified obsidian glass plane.',
        'Early CAD collaboration between architects and SunGrid structural engineers allows internal conduit pathways to route straight through rafters into garage inverter recesses before drywall even closes.'
      ],
      quote: 'True sustainable architecture doesn’t bolt technology onto a building—it weaves energy generation directly into the building envelope.'
    },
    {
      id: 'microgrid-resilience',
      title: 'Sub-10ms Microgrids: Protecting Commercial Operations From Outages',
      category: 'Solar Tech',
      author: 'Dr. Elena Rostova',
      authorRole: 'Chief Technology Officer, SunGrid',
      date: 'October 09, 2026',
      readTime: '6 min read',
      image: 'assets/images/hero-home2.webp',
      excerpt: 'Inside the power electronics enabling laboratories, cold-chain hubs, and clinics to ride out grid disturbances without a flicker.',
      content: [
        'Even a 200-millisecond voltage sag can trip sensitive CNC spindles, biotech incubators, and commercial server racks. Traditional standby diesel generators take 10 to 30 seconds to spin up—leaving a costly gap bridged only by heavy lead-acid UPS rooms.',
        'Modern grid-forming hybrid inverters paired with LFP battery arrays detect grid frequency anomalies within 4 milliseconds and island the facility cleanly under 10 milliseconds—faster than digital power supplies notice.',
        'Better still, when solar continues charging the microgrid each morning, operations remain self-sustaining for days without fuel deliveries or diesel exhaust.'
      ],
      quote: 'Grid-forming solar microgrids merge clean sustainability with industrial-grade uptime that diesel backups simply cannot match.'
    },
    {
      id: 'tax-credits-roi-guide',
      title: 'Navigating Clean Energy Incentives & Accelerated Commercial ROI',
      category: 'Policy & ROI',
      author: 'David Alverez',
      authorRole: 'Director of Project Finance',
      date: 'September 27, 2026',
      readTime: '8 min read',
      image: 'assets/images/hero-about.webp',
      excerpt: 'A clear framework for homeowners and CFOs evaluating upfront tax credits, accelerated depreciation, and utility net-billing payback.',
      content: [
        'Evaluating solar strictly on sticker price misses half the financial picture. Between federal clean energy investment credits, state solar renewable energy certificates (SRECs), and commercial MACRS depreciation, net capital outlays frequently drop 30% to 55% within the first tax cycle.',
        'For commercial owners, pairing solar with battery storage amplifies peak-demand shaving savings—often pushing real-world internal rates of return (IRR) above 18% with 3- to 4-year cash payback.',
        'SunGrid’s engineering proposals always model conservative utility escalation rates (3.5%/yr) and transparent degradation curves so financial projections stand up to CFO audit scrutiny.'
      ],
      quote: 'Solar isn’t an expense line—it’s a 25-year fixed-cost power plant sitting above your roof at a fraction of grid utility rates.'
    },
    {
      id: 'seasonal-pv-maintenance',
      title: 'Thermal Drones & Preventive Care for 25-Year Peak Array Output',
      category: 'Maintenance Tips',
      author: 'Tariq Mansoor',
      authorRole: 'Lead Field Commissioning Engineer',
      date: 'September 11, 2026',
      readTime: '5 min read',
      image: 'assets/images/process-assessment.webp',
      excerpt: 'Why modern solar arrays require minimal upkeep—and how aerial IR imaging spots micro-hotspots years before they affect energy yield.',
      content: [
        'Solar technology contains zero moving parts across the photovoltaic roof plane itself, meaning routine upkeep is refreshingly light. Rain naturally clears most dust across tilted panels, though arid regions benefit from bi-annual deionized water rinses.',
        'Where real proactive value emerges is infrared aerial thermography and string-level IV-curve telemetry. During preventive audits, SunGrid drones capture thermal maps across hundreds of modules in minutes—spotting loose junction terminations or shaded bypass diodes before yield dips.',
        'Combined with real-time inverter firmware updates and torque checks on main AC isolators, preventive maintenance safeguards 99%+ system availability across decades.'
      ],
      quote: 'Consistent telemetry paired with non-invasive infrared diagnostics keeps clean-energy assets performing above nameplate forecasts.'
    }
  ];

  const pricingPackages = {
    residential: [
      {
        name: 'Essential Solar 6.2 kW',
        badge: 'Compact Homes',
        cashPrice: '$14,800',
        monthlyEst: '$138 / mo est.',
        afterCredit: '$10,360 est. after 30% credit',
        capacity: '6.2 kW DC • 14 Panels',
        output: '~9,400 kWh / year',
        featured: false,
        features: [
          '14× ApexSlate 440W All-Black Panels',
          'Smart String / Microinverter Optimization',
          'AeroLock Flush Waterproof Mounting',
          'Full Permitting & Utility Interconnection',
          'SunGrid Mobile Telemetry App',
          '25-Year Product & Output Warranty'
        ]
      },
      {
        name: 'Autonomy Hybrid 10.6 kW',
        badge: 'Most Popular',
        cashPrice: '$28,900',
        monthlyEst: '$249 / mo est.',
        afterCredit: '$20,230 est. after 30% credit',
        capacity: '10.6 kW DC + 15.4 kWh LFP',
        output: '~16,400 kWh / year + Backup',
        featured: true,
        features: [
          '24× ApexSlate 440W Architectural Panels',
          'AuroraPro 12kW Seamless UPS Inverter',
          'VaultCell 15.4 kWh Cobalt-Free LFP Bank',
          'Critical Loads Smart Sub-Panel Integration',
          'AI Storm-Watch & Time-of-Use Dispatch',
          '30-Year Panel / 15-Year Battery Warranty'
        ]
      },
      {
        name: 'Estate Microgrid 18.6 kW',
        badge: 'Zero-Net Estate',
        cashPrice: '$46,500',
        monthlyEst: '$395 / mo est.',
        afterCredit: '$32,550 est. after 30% credit',
        capacity: '18.6 kW DC + 30.8 kWh LFP',
        output: '~29,200 kWh / year + EV Ready',
        featured: false,
        features: [
          '32× HeliosCore 580W N-Type Modules',
          'Dual Hybrid Inverters + 30.8 kWh Storage',
          'GridLink 22kW Excess-Solar EV Charger',
          'Whole-Home 200A Backup Transfer Switch',
          'Annual Thermal Drone & Maintenance Audit',
          'Priority 24/7 Engineering Support SLA'
        ]
      }
    ],
    commercial: [
      {
        name: 'Business Core 50 kW',
        badge: 'Retail & Office',
        cashPrice: '$86,000',
        monthlyEst: '$790 / mo est.',
        afterCredit: 'Net ~$43,000 w/ Tax Credit + MACRS',
        capacity: '50 kW DC Ballasted Array',
        output: '~82,000 kWh / year',
        featured: false,
        features: [
          '86× HeliosCore 580W Bifacial Panels',
          'Zero-Penetration Aerodynamic Flat Rack',
          '480V / 208V 3-Phase Inverter Architecture',
          'PE Structural & Electrical Stamp Included',
          'Real-Time Demand Shaving Telemetry',
          '30-Year Performance + 10-Yr Workmanship'
        ]
      },
      {
        name: 'Campus Hybrid 250 kW',
        badge: 'Commercial Favorite',
        cashPrice: '$395,000',
        monthlyEst: '$3,450 / mo est.',
        afterCredit: 'Net ~$198,000 w/ Tax Credit + MACRS',
        capacity: '250 kW DC + 150 kWh BESS',
        output: '~415,000 kWh / year',
        featured: true,
        features: [
          '432× HeliosCore 580W Dual-Glass Modules',
          '150 kWh LFP Peak-Demand Shaving Storage',
          '4× Dual-Port 22kW Fleet EV Chargers',
          'SCADA & ESG Carbon Reporting Portal',
          '5-Year Bi-Annual Preventive Maintenance',
          '99.2% System Uptime SLA Guarantee'
        ]
      },
      {
        name: 'Solar Carport 500 kW',
        badge: 'Parking + Shade',
        cashPrice: '$840,000',
        monthlyEst: '$7,200 / mo est.',
        afterCredit: 'Net ~$420,000 w/ Tax Credit + MACRS',
        capacity: '500 kW Cantilever Steel Canopy',
        output: '~850,000 kWh / year',
        featured: false,
        features: [
          '862× Bifacial High-Albedo Canopy Modules',
          'Architectural Cantilevered Steel Structure',
          'Integrated LED Under-Canopy Lighting',
          '12× Smart OCPP EV Charging Stations',
          'Geotechnical Foundation Engineering',
          'Turnkey Utility Grid Study & Commissioning'
        ]
      }
    ],
    industrial: [
      {
        name: 'Industrial Megawatt 1 MW',
        badge: 'Logistics & Cold Chain',
        cashPrice: '$1.35M',
        monthlyEst: 'PPA from $0.052/kWh',
        afterCredit: 'Typical 3.1-Yr Net Payback',
        capacity: '1.0 MWp High-Volt 1500V DC',
        output: '~1,780 MWh / year',
        featured: false,
        features: [
          '1,724× HeliosCore 580W Utility Modules',
          '1500V DC High-Efficiency Inverter Bank',
          'Automated Power Factor & Arc Protection',
          'Medium-Voltage Transformer Interconnection',
          '5-Year Thermal Drone & IV Diagnostics',
          'Dedicated Industrial Project Manager'
        ]
      },
      {
        name: 'Microgrid Plant 3.5 MW',
        badge: 'Enterprise Standard',
        cashPrice: '$4.85M',
        monthlyEst: 'PPA from $0.044/kWh',
        afterCredit: 'Typical 2.9-Yr Net Payback',
        capacity: '3.5 MWp + 2.0 MWh Container BESS',
        output: '~6,350 MWh / year',
        featured: true,
        features: [
          '6,035× Bifacial N-Type Industrial Modules',
          '2.0 MWh Liquid-Cooled Containerized BESS',
          'Sub-10ms Factory Microgrid Islanding',
          'Diesel Generator Auto-Sync Controller',
          'Full Utility Interconnection & Civil EPC',
          '10-Year Comprehensive O&M Contract'
        ]
      },
      {
        name: 'Utility Tracker 10+ MW',
        badge: 'Ground-Mount & PPA',
        cashPrice: 'Custom EPC Quote',
        monthlyEst: 'PPA from $0.036/kWh',
        afterCredit: '35-Year Civil Asset Life',
        capacity: '10 MWp – 100 MWp Trackers',
        output: '19,500+ MWh / year per 10 MW',
        featured: false,
        features: [
          'Single-Axis AI Astronomical Sun Trackers',
          'Automated Hail-Tilt & High-Wind Stow',
          'Optional Dual-Use Agrivoltaic Piers',
          'High-Voltage Substation & SCADA Integration',
          'Full Environmental & Geotechnical Studies',
          '99.4% Annual Plant Availability SLA'
        ]
      }
    ]
  };

  global.SunGridData = {
    products,
    solutions,
    projects,
    articles,
    pricingPackages
  };
})(window);
