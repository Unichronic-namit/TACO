// Mock Data for TACO Manufacturing APQP System

// Enhanced VOC Items with comprehensive fields
export const mockVOCItems = [
  {
    id: 'VOC-001',
    sourceType: 'Customer Interview',
    collectionMethod: 'Personal Interview',
    customerProgram: 'Tesla Model Y BTMS',
    customerType: 'External', // Internal or External
    customerSegment: 'OEM - Premium EV',
    vocStatement: 'Coolant system must maintain temperature within ±2°C under all operating conditions',
    requirementType: 'Stated', // Stated or Unstated
    importance: 5,
    tags: ['thermal', 'CTQ', 'safety'],
    notes: 'Critical for battery safety and performance',
    createdDate: '2025-01-05',
    collectedBy: 'John Smith',
    lastReviewedDate: '2025-01-10',

    // Collection Details (Priority 4)
    sampleSize: 15,
    responseRate: '93%',
    confidenceLevel: 'High',
    rawDataAttachments: ['interview_transcript_tesla_2025.pdf', 'customer_spec_sheet.xlsx'],
    interviewNotes: 'Customer emphasized this is non-negotiable for safety certification. Referenced FMVSS standards.',

    // Integration Tracking
    integrationStatus: 'In QFD', // Pending, In QFD, Addressed
    linkedQFDHows: ['H1'], // Links to QFD engineering characteristics
    translatedToSpec: 'Coolant Flow Rate 8-12 L/min',
    designImpact: 'High - drives thermal system design',
  },
  {
    id: 'VOC-002',
    sourceType: 'Warranty & Field Issues',
    collectionMethod: 'Field Data Analysis',
    customerProgram: 'Previous Gen BTMS',
    customerType: 'External',
    customerSegment: 'Field Service Data',
    vocStatement: 'Reduce coolant leakage incidents (currently 3% warranty claims)',
    requirementType: 'Unstated', // Learned from warranty data
    importance: 5,
    tags: ['reliability', 'warranty', 'quality'],
    notes: 'Historical issue from Gen 1 product',
    createdDate: '2025-01-05',
    collectedBy: 'Quality Team',
    lastReviewedDate: '2025-01-11',

    sampleSize: 3420, // Warranty claims reviewed
    responseRate: '100%',
    confidenceLevel: 'High',
    rawDataAttachments: ['warranty_analysis_2024.xlsx', 'pareto_chart_failures.pdf'],
    interviewNotes: 'Root cause: gasket degradation and over-torque during assembly. Top warranty cost driver.',

    integrationStatus: 'In QFD',
    linkedQFDHows: ['H2', 'H5'],
    translatedToSpec: 'Gasket compression 0.5mm, Surface finish <1.6 Ra',
    designImpact: 'Critical - requires design FMEA focus',
  },
  {
    id: 'VOC-003',
    sourceType: 'Market Research',
    collectionMethod: 'Survey',
    customerProgram: 'Industry Benchmark',
    customerType: 'External',
    customerSegment: 'Market Intelligence',
    vocStatement: 'System weight must be <15kg for competitive advantage',
    requirementType: 'Stated',
    importance: 4,
    tags: ['cost', 'NVH', 'manufacturability'],
    notes: 'Competitor systems average 18kg',
    createdDate: '2025-01-06',
    collectedBy: 'Marketing Team',
    lastReviewedDate: '2025-01-09',

    sampleSize: 250,
    responseRate: '68%',
    confidenceLevel: 'Medium',
    rawDataAttachments: ['market_survey_results.pdf', 'competitor_teardown_photos.zip'],
    interviewNotes: 'Survey of 250 OEM engineers. 73% said weight <15kg is "very important". Valeo system is 18kg.',

    integrationStatus: 'In QFD',
    linkedQFDHows: ['H3', 'H4'],
    translatedToSpec: 'Plate thickness <3.0mm, Fastener count <20',
    designImpact: 'Medium - influences material selection',
  },
  {
    id: 'VOC-004',
    sourceType: 'Internal Team Experience',
    collectionMethod: 'Focus Group',
    customerProgram: 'N/A',
    customerType: 'Internal', // Internal customer
    customerSegment: 'Manufacturing Engineering',
    vocStatement: 'Assembly time should be <30 minutes to meet takt time',
    requirementType: 'Stated',
    importance: 4,
    tags: ['manufacturability', 'cost'],
    notes: 'Current process takes 45 min',
    createdDate: '2025-01-06',
    collectedBy: 'Manufacturing Engineering',
    lastReviewedDate: '2025-01-12',

    sampleSize: 8, // Focus group participants
    responseRate: '100%',
    confidenceLevel: 'High',
    rawDataAttachments: ['focus_group_recording.mp4', 'assembly_time_study.xlsx'],
    interviewNotes: 'Manufacturing team consensus: current 45-min assembly too slow. Takt time requires <30 min. Need poka-yoke.',

    integrationStatus: 'In QFD',
    linkedQFDHows: ['H4'],
    translatedToSpec: 'Fastener count <20, Modular design',
    designImpact: 'Medium - DFM/DFA focus',
  },
  {
    id: 'VOC-005',
    sourceType: 'Customer Interview',
    collectionMethod: 'Phone Interview',
    customerProgram: 'Tesla Model Y BTMS',
    customerType: 'External',
    customerSegment: 'OEM - Premium EV',
    vocStatement: 'System must pass IP67 rating for water ingress protection',
    requirementType: 'Stated',
    importance: 5,
    tags: ['safety', 'regulatory'],
    notes: 'Regulatory requirement',
    createdDate: '2025-01-07',
    collectedBy: 'Sales Engineering',
    lastReviewedDate: '2025-01-10',

    sampleSize: 3,
    responseRate: '100%',
    confidenceLevel: 'High',
    rawDataAttachments: ['customer_spec_IP67.pdf'],
    interviewNotes: 'Mandatory per customer specification. Must validate with IPX7 water immersion test.',

    integrationStatus: 'Addressed',
    linkedQFDHows: ['H2', 'H5'],
    translatedToSpec: 'IP67 sealing per IEC 60529',
    designImpact: 'High - drives seal design and testing',
  },
  {
    id: 'VOC-006',
    sourceType: 'Dealer Meeting',
    collectionMethod: 'Dealer Feedback Session',
    customerProgram: 'Multiple OEM Programs',
    customerType: 'External',
    customerSegment: 'Distribution Partners',
    vocStatement: 'Packaging must allow stacking up to 5 units high for warehouse efficiency',
    requirementType: 'Unstated',
    importance: 3,
    tags: ['logistics', 'cost'],
    notes: 'Learned from dealer feedback about storage issues',
    createdDate: '2025-01-08',
    collectedBy: 'Sales Team',
    lastReviewedDate: '2025-01-08',

    sampleSize: 12, // Dealers at meeting
    responseRate: '100%',
    confidenceLevel: 'Medium',
    rawDataAttachments: ['dealer_meeting_notes.docx'],
    interviewNotes: 'Dealers want stackable packaging to save warehouse space. Current packaging only stacks 3 high.',

    integrationStatus: 'Pending',
    linkedQFDHows: [],
    translatedToSpec: 'TBD - Packaging design',
    designImpact: 'Low - affects packaging only',
  },
  {
    id: 'VOC-007',
    sourceType: 'Internal Team Experience',
    collectionMethod: 'Focus Group',
    customerProgram: 'N/A',
    customerType: 'Internal',
    customerSegment: 'Quality Engineering',
    vocStatement: 'Need 100% automated leak testing capability to avoid operator error',
    requirementType: 'Unstated',
    importance: 4,
    tags: ['quality', 'manufacturability'],
    notes: 'Quality team recommendation based on past issues',
    createdDate: '2025-01-09',
    collectedBy: 'Quality Engineering',
    lastReviewedDate: '2025-01-09',

    sampleSize: 5,
    responseRate: '100%',
    confidenceLevel: 'High',
    rawDataAttachments: ['quality_analysis_manual_test_errors.xlsx'],
    interviewNotes: 'Manual leak testing had 2% false reject rate and 1% false accept. Automated system will reduce to <0.1%.',

    integrationStatus: 'In QFD',
    linkedQFDHows: [],
    translatedToSpec: 'Automated helium leak test station',
    designImpact: 'Medium - process equipment investment',
  },
];

export const mockBusinessPlan = {
  targetAnnualVolume: '500,000 - 750,000 units/year',
  targetCost: '$450 - $500 per unit',
  targetSOPDate: '2026-Q3',
  customerSegment: 'Premium EV Battery Thermal Management',
  commercialConstraints: '5-year warranty, 2% annual cost-down expectation',
  packagingConstraints: 'Returnable containers, max pallet height 1.5m',
};

export const mockBenchmarkProducts = [
  {
    id: 'BM-001',
    competitorName: 'Competitor A - Valeo',
    partSystem: 'Battery Cooling Plate',
    pros: 'Excellent thermal performance, proven reliability',
    cons: 'Heavy (18kg), expensive tooling',
    metrics: [
      { name: 'Weight', value: 18, unit: 'kg', confidence: 'High' },
      { name: 'Thermal Delta', value: 3.5, unit: '°C', confidence: 'Medium' },
      { name: 'Leak Rate', value: 0.5, unit: 'cc/min', confidence: 'High' },
    ],
  },
  {
    id: 'BM-002',
    competitorName: 'Competitor B - Mahle',
    partSystem: 'Integrated BTMS Module',
    pros: 'Lightweight design, modular',
    cons: 'Complex assembly, higher leak risk',
    metrics: [
      { name: 'Weight', value: 14, unit: 'kg', confidence: 'High' },
      { name: 'Thermal Delta', value: 4.2, unit: '°C', confidence: 'Medium' },
      { name: 'Assembly Time', value: 35, unit: 'min', confidence: 'Low' },
    ],
  },
];

export const mockAssumptions = [
  {
    id: 'ASM-001',
    category: 'Manufacturing',
    statement: 'Aluminum die casting supplier can achieve Class A surface finish',
    impactIfWrong: 'High',
    owner: 'Manufacturing Engineering',
    validationPlan: 'PPAP samples by Q2 2026',
    dueDate: '2026-06-30',
    status: 'Open',
  },
  {
    id: 'ASM-002',
    category: 'Product',
    statement: 'Coolant compatibility with customer fluid spec ABC-123',
    impactIfWrong: 'High',
    owner: 'Product Engineering',
    validationPlan: 'Chemical compatibility testing',
    dueDate: '2026-03-15',
    status: 'Open',
  },
  {
    id: 'ASM-003',
    category: 'Supply Chain',
    statement: 'Electronic pressure sensors available at target cost ($12/unit)',
    impactIfWrong: 'Medium',
    owner: 'Purchasing',
    validationPlan: 'RFQ to 3 suppliers',
    dueDate: '2026-02-28',
    status: 'Validated',
  },
];

export const mockReliabilityStudies = {
  reliabilityTarget: '150,000 km or 10 years, whichever comes first',
  knownFailures: 'Gasket degradation, pressure sensor drift, coolant leaks at fittings',
  warrantyLife: '5 years / 100,000 km',
  environmentalConditions: '-40°C to +85°C operating temp, IP67 rating',
  standardsReferenced: 'ISO 16750, SAE J2464, customer-specific specs',
};

export const mockQFDData = {
  name: 'BTMS House of Quality - Level 1',
  program: 'Tesla Model Y BTMS',
  owner: 'John Smith',
  status: 'Draft',
  lastModified: '2025-01-13',

  // Customer Needs (Whats) - Linked to VOC items
  whats: [
    {
      id: 'W1',
      vocId: 'VOC-001',
      statement: 'Maintain temperature ±2°C',
      importance: 5,
      customerRating: 3.2, // Our current product rating (1-5)
      competitorRatings: [
        { name: 'Valeo', rating: 4.1 },
        { name: 'Mahle', rating: 3.5 },
      ],
    },
    {
      id: 'W2',
      vocId: 'VOC-002',
      statement: 'Reduce coolant leakage',
      importance: 5,
      customerRating: 2.8,
      competitorRatings: [
        { name: 'Valeo', rating: 4.5 },
        { name: 'Mahle', rating: 3.2 },
      ],
    },
    {
      id: 'W3',
      vocId: 'VOC-003',
      statement: 'System weight <15kg',
      importance: 4,
      customerRating: 3.8,
      competitorRatings: [
        { name: 'Valeo', rating: 2.5 },
        { name: 'Mahle', rating: 4.2 },
      ],
    },
    {
      id: 'W4',
      vocId: 'VOC-004',
      statement: 'Assembly time <30min',
      importance: 4,
      customerRating: 3.0,
      competitorRatings: [
        { name: 'Valeo', rating: 3.5 },
        { name: 'Mahle', rating: 2.8 },
      ],
    },
    {
      id: 'W5',
      vocId: 'VOC-005',
      statement: 'IP67 water protection',
      importance: 5,
      customerRating: 4.0,
      competitorRatings: [
        { name: 'Valeo', rating: 4.5 },
        { name: 'Mahle', rating: 4.0 },
      ],
    },
  ],

  // Technical Requirements (Hows)
  hows: [
    {
      id: 'H1',
      characteristic: 'Coolant Flow Rate',
      unit: 'L/min',
      target: '10',
      targetRange: '8-12',
      direction: 'target', // 'increase', 'decrease', 'target'
      difficulty: 'medium', // 'low', 'medium', 'high'
      relativeImportance: 0, // Will be auto-calculated
    },
    {
      id: 'H2',
      characteristic: 'Gasket Compression',
      unit: 'mm',
      target: '0.5',
      targetRange: '0.4-0.6',
      direction: 'target',
      difficulty: 'high',
      relativeImportance: 0,
    },
    {
      id: 'H3',
      characteristic: 'Plate Thickness',
      unit: 'mm',
      target: '3.0',
      targetRange: '<3.0',
      direction: 'decrease',
      difficulty: 'medium',
      relativeImportance: 0,
    },
    {
      id: 'H4',
      characteristic: 'Fastener Count',
      unit: 'pcs',
      target: '18',
      targetRange: '<20',
      direction: 'decrease',
      difficulty: 'low',
      relativeImportance: 0,
    },
    {
      id: 'H5',
      characteristic: 'Seal Surface Finish',
      unit: 'Ra μm',
      target: '1.2',
      targetRange: '<1.6',
      direction: 'decrease',
      difficulty: 'high',
      relativeImportance: 0,
    },
  ],

  // Relationship Matrix (What-How correlations)
  relationships: [
    { whatId: 'W1', howId: 'H1', strength: 'strong' }, // 9
    { whatId: 'W1', howId: 'H3', strength: 'weak' },   // 1
    { whatId: 'W2', howId: 'H2', strength: 'strong' },
    { whatId: 'W2', howId: 'H5', strength: 'strong' },
    { whatId: 'W3', howId: 'H3', strength: 'strong' },
    { whatId: 'W3', howId: 'H4', strength: 'moderate' }, // 3
    { whatId: 'W4', howId: 'H4', strength: 'strong' },
    { whatId: 'W5', howId: 'H2', strength: 'strong' },
    { whatId: 'W5', howId: 'H5', strength: 'moderate' },
  ],

  // Roof Correlations (How-How interactions)
  correlations: [
    { howId1: 'H1', howId2: 'H3', type: 'negative' }, // Thinner plates reduce flow
    { howId1: 'H2', howId2: 'H5', type: 'strong-positive' }, // Both improve sealing
    { howId1: 'H3', howId2: 'H4', type: 'positive' }, // Fewer fasteners if thinner
    { howId1: 'H4', howId2: 'H2', type: 'negative' }, // Fewer fasteners may affect compression
  ],
};

export const mockDesignGoals = [
  {
    id: 'DG-001',
    goalName: 'Coolant Flow Rate',
    targetValue: '8-12 L/min',
    priority: 1,
    rationale: 'Derived from VOC-001 thermal requirements',
    owner: 'Thermal Engineering',
    status: 'Draft',
  },
  {
    id: 'DG-002',
    goalName: 'Gasket Compression Set',
    targetValue: '0.5mm ±0.1mm',
    priority: 2,
    rationale: 'Critical for leak prevention (VOC-002)',
    owner: 'Sealing Engineering',
    status: 'Draft',
  },
  {
    id: 'DG-003',
    goalName: 'System Weight',
    targetValue: '<15kg',
    priority: 3,
    rationale: 'Market competitiveness (VOC-003)',
    owner: 'Product Engineering',
    status: 'Draft',
  },
];

export const mockQualityGoals = [
  {
    id: 'QG-001',
    metricName: 'Leak Rate (Helium Test)',
    targetValue: '<1.0 x 10⁻⁶ mbar·L/s',
    conditions: 'Room temp, 2 bar test pressure',
    measurementMethod: 'Helium mass spectrometer',
    owner: 'Quality Engineering',
  },
  {
    id: 'QG-002',
    metricName: 'Warranty Return Rate',
    targetValue: '<0.5% over 5 years',
    conditions: 'Normal operating conditions',
    measurementMethod: 'Field data tracking',
    owner: 'Reliability Engineering',
  },
  {
    id: 'QG-003',
    metricName: 'MTBF (Mean Time Between Failures)',
    targetValue: '>150,000 km',
    conditions: 'Customer duty cycle',
    measurementMethod: 'Accelerated life testing',
    owner: 'Reliability Engineering',
  },
];

export const mockPreliminaryBOM = [
  {
    lineNumber: '1',
    partName: 'Cooling Plate Assembly',
    partType: 'In-house',
    supplier: 'TACO Manufacturing',
    revision: 'A',
    riskFlag: false,
    notes: 'Aluminum die cast',
  },
  {
    lineNumber: '1.1',
    partName: 'Upper Cooling Plate',
    partType: 'Bought-out',
    supplier: 'Die Cast Supplier TBD',
    revision: 'Draft',
    riskFlag: true,
    notes: 'New supplier qualification needed',
  },
  {
    lineNumber: '1.2',
    partName: 'Lower Cooling Plate',
    partType: 'Bought-out',
    supplier: 'Die Cast Supplier TBD',
    revision: 'Draft',
    riskFlag: true,
    notes: 'New supplier qualification needed',
  },
  {
    lineNumber: '2',
    partName: 'Gasket Kit',
    partType: 'Bought-out',
    supplier: 'Parker Hannifin',
    revision: 'TBD',
    riskFlag: false,
    notes: 'EPDM material',
  },
  {
    lineNumber: '3',
    partName: 'Pressure Sensor',
    partType: 'Bought-out',
    supplier: 'Bosch / TE Connectivity',
    revision: 'TBD',
    riskFlag: false,
    notes: 'Industry standard part',
  },
  {
    lineNumber: '4',
    partName: 'Fastener Kit (M6x20 bolts)',
    partType: 'Bought-out',
    supplier: 'Standard Parts Catalog',
    revision: 'N/A',
    riskFlag: false,
    notes: 'Grade 8.8 min',
  },
];

export const mockProcessFlow = [
  {
    stepNumber: 1,
    stepName: 'Receive and Inspect Castings',
    inputs: 'Upper/Lower plates from supplier',
    outputs: 'Inspected plates (accept/reject)',
    keyParameters: 'Dimensional check, surface finish Ra',
    riskNotes: 'High scrap risk if casting poor',
  },
  {
    stepNumber: 2,
    stepName: 'CNC Machining - Seal Surfaces',
    inputs: 'Inspected castings',
    outputs: 'Machined seal surfaces',
    keyParameters: 'Surface finish <1.6 Ra, flatness ±0.05mm',
    riskNotes: 'Critical for leak prevention',
  },
  {
    stepNumber: 3,
    stepName: 'Gasket Assembly',
    inputs: 'Machined plates, gaskets',
    outputs: 'Plate with gasket installed',
    keyParameters: 'Gasket alignment, no damage',
    riskNotes: 'Manual assembly - poka-yoke needed',
  },
  {
    stepNumber: 4,
    stepName: 'Torque Assembly',
    inputs: 'Gasket assemblies, fasteners',
    outputs: 'Assembled BTMS unit',
    keyParameters: 'Torque 8-10 Nm, sequence per SOP',
    riskNotes: 'Over-torque can crack gasket',
  },
  {
    stepNumber: 5,
    stepName: 'Leak Test (Helium)',
    inputs: 'Assembled unit',
    outputs: 'Tested unit (pass/fail)',
    keyParameters: 'Leak rate <1.0e-6 mbar·L/s',
    riskNotes: 'False rejects possible',
  },
  {
    stepNumber: 6,
    stepName: 'Final Inspection & Packaging',
    inputs: 'Tested unit',
    outputs: 'Packaged product',
    keyParameters: 'Visual inspection, label, container',
    riskNotes: 'Shipping damage risk',
  },
];

export const mockSpecialCharacteristics = [
  {
    id: 'SC-001',
    characteristicName: 'Gasket Seal Surface Flatness',
    type: 'CTQ',
    source: 'QFD H5 / VOC-002',
    targetSpec: '±0.05mm over 300mm length',
    controlMethod: 'CMM inspection 100% (proposed)',
    owner: 'Quality Engineering',
    status: 'Draft',
  },
  {
    id: 'SC-002',
    characteristicName: 'Leak Test Result',
    type: 'Safety',
    source: 'VOC-005 / IP67 requirement',
    targetSpec: '<1.0e-6 mbar·L/s',
    controlMethod: 'Helium leak test 100%',
    owner: 'Quality Engineering',
    status: 'Draft',
  },
  {
    id: 'SC-003',
    characteristicName: 'Coolant Flow Rate',
    type: 'CTQ',
    source: 'QFD H1 / VOC-001',
    targetSpec: '8-12 L/min @ 2 bar',
    controlMethod: 'Flow bench test (sample)',
    owner: 'Test Engineering',
    status: 'Draft',
  },
  {
    id: 'SC-004',
    characteristicName: 'Fastener Torque',
    type: 'Customer Special',
    source: 'Customer specification',
    targetSpec: '8-10 Nm',
    controlMethod: 'Torque wrench with data logging',
    owner: 'Manufacturing Engineering',
    status: 'Draft',
  },
];

export const mockAssurancePlan = {
  qualityStrategy: 'Implement robust Design FMEA and Process FMEA, with focus on leak prevention and thermal performance validation. 100% leak testing at end of line.',
  keyRisks: [
    { risk: 'Gasket sealing failure', mitigation: 'Supplier PPAP + 100% leak test + poka-yoke assembly' },
    { risk: 'Thermal performance variability', mitigation: 'DVP testing across temp range + process controls on flow rate' },
    { risk: 'New supplier quality', mitigation: 'Dual sourcing strategy + PPAP requirements' },
  ],
  plannedReviews: 'Design Review 1 (DR1) - Feb 2026, Design Review 2 (DR2) - Apr 2026, Gate 1 Review - Jan 2026',
  validationApproach: 'Full DVP (Design Validation Plan) including thermal cycling, vibration, leak, pressure, environmental chamber testing per customer spec',
  supplierQuality: 'PPAP Level 3 required for all critical suppliers (castings, gaskets). Annual audits. Incoming inspection for first 6 months.',
  traceability: 'Serial number tracking for all units. Torque data logging. Leak test data stored 10 years.',
};

export const mockGate1Data = {
  deliverables: [
    { name: 'VOC Complete', status: true },
    { name: 'Requirements Baseline Created', status: true },
    { name: 'Feasibility Record Approved', status: false },
    { name: 'Timing Plan Exists', status: true },
    { name: 'Prelim BOM Exists', status: true },
    { name: 'Prelim Process Flow Exists', status: true },
    { name: 'SC List Exists', status: true },
    { name: 'Assurance Plan Exists', status: true },
  ],
  decision: 'Conditional',
  conditions: [
    { task: 'Complete feasibility cost analysis', owner: 'Finance', dueDate: '2026-02-15' },
    { task: 'Finalize die cast supplier selection', owner: 'Purchasing', dueDate: '2026-03-01' },
  ],
  approvers: [
    { role: 'Sales', name: 'Jane Doe', status: 'Approved', date: '2026-01-10' },
    { role: 'Engineering', name: 'John Smith', status: 'Approved', date: '2026-01-11' },
    { role: 'Finance', name: 'Bob Johnson', status: 'Conditional', date: '2026-01-12' },
    { role: 'Program Management', name: 'Alice Williams', status: 'Pending', date: null },
  ],
  notes: 'Strong technical foundation. Cost model needs refinement before full approval. Supplier risk manageable with dual sourcing.',
};
