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

// DFMEA Data Structures
export interface DFMEAAction {
  id: string;
  description: string;
  owner: string;
  dueDate: string;
  actionType: 'design_change' | 'test' | 'process_control' | 'validation';
  status: 'open' | 'in_progress' | 'completed' | 'cancelled';
  evidence?: string;
  completedDate?: string;
}

export interface DFMEARow {
  id: string;
  itemFunction: string;
  failureMode: string;
  effectsOfFailure: string;
  severity: number;
  causeMechanism: string;
  occurrence: number;
  currentPreventionControls: string;
  currentDetectionControls: string;
  detection: number;
  rpn: number;
  recommendedActions: DFMEAAction[];
  postActionSeverity?: number;
  postActionOccurrence?: number;
  postActionDetection?: number;
  postActionRPN?: number;
  status: 'draft' | 'in_review' | 'approved' | 'frozen';
  waiverReason?: string;
  createdDate: string;
  modifiedDate: string;
}

export interface DFMEADocument {
  id: string;
  name: string;
  subsystem: string;
  version: string;
  status: 'draft' | 'in_review' | 'approved' | 'frozen';
  owner: string;
  team: string[];
  createdDate: string;
  modifiedDate: string;
  approvedDate?: string;
  approvedBy?: string[];
  rows: DFMEARow[];
}

export const mockDFMEADocuments: DFMEADocument[] = [
  {
    id: 'DFMEA-001',
    name: 'Chiller Assembly DFMEA',
    subsystem: 'Chiller Unit',
    version: '2.1',
    status: 'approved',
    owner: 'John Smith',
    team: ['Sarah Chen', 'Mike Johnson', 'Emily Wang'],
    createdDate: '2025-12-15',
    modifiedDate: '2026-01-12',
    approvedDate: '2026-01-12',
    approvedBy: ['John Smith', 'Quality Lead'],
    rows: [
      {
        id: 'DFMEA-001-R001',
        itemFunction: 'Gasket Seal - Prevent coolant leakage between upper and lower plates',
        failureMode: 'Gasket seal failure / coolant leak',
        effectsOfFailure: 'Coolant leakage leading to reduced thermal performance, potential customer warranty claim, safety hazard if leak contacts electrical components',
        severity: 9,
        causeMechanism: 'Gasket compression set over time, over-torque during assembly causing gasket damage, surface finish too rough (>1.6 Ra)',
        occurrence: 4,
        currentPreventionControls: 'PPAP requirements for gasket supplier, torque wrench calibration program, CMM inspection of seal surfaces',
        currentDetectionControls: '100% helium leak test at end of line, visual inspection',
        detection: 2,
        rpn: 72,
        recommendedActions: [
          {
            id: 'ACT-001-001',
            description: 'Add poka-yoke fixture to prevent over-torque (torque limiting tool)',
            owner: 'Manufacturing Engineering',
            dueDate: '2025-12-20',
            actionType: 'process_control',
            status: 'completed',
            completedDate: '2025-12-18',
            evidence: 'Poka-yoke fixture installed, validation test report uploaded'
          },
          {
            id: 'ACT-001-002',
            description: 'Upgrade to 100% automated surface finish inspection (eliminate manual CMM)',
            owner: 'Quality Engineering',
            dueDate: '2025-12-30',
            actionType: 'process_control',
            status: 'completed',
            completedDate: '2025-12-28',
            evidence: 'Vision system installed and validated'
          }
        ],
        postActionSeverity: 9,
        postActionOccurrence: 2,
        postActionDetection: 2,
        postActionRPN: 36,
        status: 'approved',
        createdDate: '2025-12-15',
        modifiedDate: '2026-01-12'
      },
      {
        id: 'DFMEA-001-R002',
        itemFunction: 'Coolant channels - Distribute coolant evenly across thermal plate',
        failureMode: 'Uneven coolant flow / hot spots',
        effectsOfFailure: 'Localized overheating, thermal performance degradation, reduced battery life, potential thermal runaway',
        severity: 8,
        causeMechanism: 'Channel blockage from manufacturing debris, casting porosity, improper channel geometry',
        occurrence: 3,
        currentPreventionControls: 'Flow simulation (CFD) during design, casting PPAP with porosity inspection, flush procedure in assembly',
        currentDetectionControls: 'Flow bench testing on sample basis (1% sampling), thermal imaging validation',
        detection: 4,
        rpn: 96,
        recommendedActions: [
          {
            id: 'ACT-001-003',
            description: 'Increase flow bench test sampling from 1% to 5% for first 6 months of production',
            owner: 'Test Engineering',
            dueDate: '2026-01-05',
            actionType: 'validation',
            status: 'completed',
            completedDate: '2026-01-04',
            evidence: 'Testing plan updated, results tracking in place'
          }
        ],
        postActionSeverity: 8,
        postActionOccurrence: 3,
        postActionDetection: 3,
        postActionRPN: 72,
        status: 'approved',
        createdDate: '2025-12-15',
        modifiedDate: '2026-01-10'
      },
      {
        id: 'DFMEA-001-R003',
        itemFunction: 'Fastener assembly - Maintain clamping force to ensure gasket compression',
        failureMode: 'Fastener loosening over time',
        effectsOfFailure: 'Loss of gasket compression leading to coolant leak, potential product recall',
        severity: 7,
        causeMechanism: 'Vibration during vehicle operation, thermal cycling causing differential expansion, inadequate thread locking',
        occurrence: 3,
        currentPreventionControls: 'Thread locking compound specification, torque sequence per SOP, vibration testing in DVP',
        currentDetectionControls: 'Torque audit during assembly (sample), end-of-line leak test',
        detection: 3,
        rpn: 63,
        recommendedActions: [],
        status: 'approved',
        waiverReason: 'Risk acceptable - extensive vibration testing completed with no failures. Thread locker proven effective in previous programs.',
        createdDate: '2025-12-16',
        modifiedDate: '2026-01-12'
      },
      {
        id: 'DFMEA-001-R004',
        itemFunction: 'Aluminum casting structure - Provide mechanical strength and pressure containment',
        failureMode: 'Casting crack / structural failure',
        effectsOfFailure: 'Catastrophic coolant leak, potential vehicle fire if coolant contacts battery, major safety hazard',
        severity: 10,
        causeMechanism: 'Casting defects (porosity, inclusions), over-pressure event, thermal cycling fatigue, corrosion',
        occurrence: 2,
        currentPreventionControls: 'Casting PPAP with X-ray inspection, pressure burst test validation, material specification (A356-T6)',
        currentDetectionControls: 'X-ray inspection 100% of critical areas, pressure test to 3x operating pressure',
        detection: 2,
        rpn: 40,
        recommendedActions: [],
        status: 'approved',
        waiverReason: 'Severity 10 accepted - detection controls (100% X-ray + pressure test) are robust. No practical design change to reduce severity without complete redesign.',
        createdDate: '2025-12-17',
        modifiedDate: '2026-01-12'
      }
    ]
  },
  {
    id: 'DFMEA-002',
    name: 'Valve Assembly DFMEA',
    subsystem: 'Control Valves',
    version: '1.0',
    status: 'draft',
    owner: 'Sarah Chen',
    team: ['David Lee', 'Tom Wilson'],
    createdDate: '2026-01-05',
    modifiedDate: '2026-01-14',
    rows: [
      {
        id: 'DFMEA-002-R001',
        itemFunction: 'Valve spool - Regulate coolant flow based on thermal demand',
        failureMode: 'Valve sticking / failure to actuate',
        effectsOfFailure: 'Inability to regulate coolant flow, overheating or overcooling, reduced thermal management effectiveness',
        severity: 8,
        causeMechanism: 'Contamination in coolant (particles), corrosion of valve spool, wear from cycling, inadequate lubrication',
        occurrence: 5,
        currentPreventionControls: 'Coolant filtration specification, material selection (stainless steel), lubrication specification',
        currentDetectionControls: 'Functional test during assembly (cycle test), none in field',
        detection: 6,
        rpn: 240,
        recommendedActions: [
          {
            id: 'ACT-002-001',
            description: 'Add position feedback sensor to detect valve sticking in real-time',
            owner: 'Controls Engineering',
            dueDate: '2026-02-15',
            actionType: 'design_change',
            status: 'in_progress',
            evidence: 'Design review scheduled for 2026-02-01'
          },
          {
            id: 'ACT-002-002',
            description: 'Increase cycle testing from 100 cycles to 1000 cycles during PPAP validation',
            owner: 'Test Engineering',
            dueDate: '2026-02-01',
            actionType: 'validation',
            status: 'open'
          }
        ],
        status: 'draft',
        createdDate: '2026-01-05',
        modifiedDate: '2026-01-14'
      },
      {
        id: 'DFMEA-002-R002',
        itemFunction: 'Valve seal - Prevent coolant bypass when valve is closed',
        failureMode: 'Valve internal leakage (bypass)',
        effectsOfFailure: 'Reduced flow control accuracy, minor thermal performance loss, potential efficiency reduction',
        severity: 5,
        causeMechanism: 'Seal wear from particles, improper seal material for coolant type, manufacturing defect in seal groove',
        occurrence: 4,
        currentPreventionControls: 'Seal material compatibility testing, supplier PPAP, dimensional inspection of seal groove',
        currentDetectionControls: 'Leak-by test during assembly (pressure decay), none in field',
        detection: 4,
        rpn: 80,
        recommendedActions: [
          {
            id: 'ACT-002-003',
            description: 'Conduct accelerated life test with customer coolant for 10,000 cycles',
            owner: 'Reliability Engineering',
            dueDate: '2026-03-01',
            actionType: 'test',
            status: 'open'
          }
        ],
        status: 'draft',
        createdDate: '2026-01-06',
        modifiedDate: '2026-01-14'
      },
      {
        id: 'DFMEA-002-R003',
        itemFunction: 'Valve actuator - Convert electrical signal to mechanical valve movement',
        failureMode: 'Actuator failure / no response',
        effectsOfFailure: 'Complete loss of flow control, potential overheating, reduced system effectiveness, customer dissatisfaction',
        severity: 7,
        causeMechanism: 'Electrical connector corrosion, solenoid coil failure, mechanical jamming, over-voltage event',
        occurrence: 3,
        currentPreventionControls: 'IP67 rated connector, solenoid supplier PPAP, voltage protection circuit',
        currentDetectionControls: 'Functional test during assembly, none in field (no feedback sensor)',
        detection: 7,
        rpn: 147,
        recommendedActions: [
          {
            id: 'ACT-002-004',
            description: 'Add actuator position feedback to ECU (linked to ACT-002-001)',
            owner: 'Controls Engineering',
            dueDate: '2026-02-15',
            actionType: 'design_change',
            status: 'in_progress',
            evidence: 'Design in progress (combined with position sensor)'
          }
        ],
        status: 'draft',
        createdDate: '2026-01-07',
        modifiedDate: '2026-01-14'
      }
    ]
  },
  {
    id: 'DFMEA-003',
    name: 'Sensor System DFMEA',
    subsystem: 'Temperature & Pressure Sensors',
    version: '1.2',
    status: 'in_review',
    owner: 'Emily Wang',
    team: ['Mike Johnson', 'Rachel Park'],
    createdDate: '2025-12-20',
    modifiedDate: '2026-01-13',
    rows: [
      {
        id: 'DFMEA-003-R001',
        itemFunction: 'Temperature sensor - Monitor coolant temperature for thermal management control',
        failureMode: 'Temperature sensor drift / inaccurate reading',
        effectsOfFailure: 'Incorrect thermal control decisions, reduced battery life, potential overheating if sensor reads low',
        severity: 7,
        causeMechanism: 'Sensor aging, thermal cycling stress, coolant contamination on sensor element, calibration shift',
        occurrence: 4,
        currentPreventionControls: 'Automotive-grade sensor specification, supplier validation testing, calibration verification at incoming',
        currentDetectionControls: 'Plausibility check in software (compare to redundant sensor), none during assembly',
        detection: 5,
        rpn: 140,
        recommendedActions: [
          {
            id: 'ACT-003-001',
            description: 'Add end-of-line calibration verification test (ice bath + hot bath)',
            owner: 'Test Engineering',
            dueDate: '2026-01-20',
            actionType: 'process_control',
            status: 'in_progress',
            evidence: 'Test equipment on order, expected delivery 2026-01-18'
          },
          {
            id: 'ACT-003-002',
            description: 'Implement dual temperature sensor redundancy (second sensor for plausibility)',
            owner: 'Design Engineering',
            dueDate: '2026-02-28',
            actionType: 'design_change',
            status: 'open'
          }
        ],
        status: 'in_review',
        createdDate: '2025-12-20',
        modifiedDate: '2026-01-13'
      },
      {
        id: 'DFMEA-003-R002',
        itemFunction: 'Pressure sensor - Monitor system pressure for leak detection and control',
        failureMode: 'Pressure sensor failure / no signal',
        effectsOfFailure: 'Loss of leak detection capability, potential undetected coolant leak, reduced safety, customer warranty claim',
        severity: 8,
        causeMechanism: 'Electrical short circuit, sensor membrane rupture, connector corrosion, over-pressure event damaging sensor',
        occurrence: 3,
        currentPreventionControls: 'Over-pressure protection (relief valve), IP67 connector, sensor rated to 2x max operating pressure',
        currentDetectionControls: 'Functional test during assembly, software diagnostic (sensor out-of-range check)',
        detection: 3,
        rpn: 72,
        recommendedActions: [
          {
            id: 'ACT-003-003',
            description: 'Add redundant pressure sensor (dual sensor architecture)',
            owner: 'Design Engineering',
            dueDate: '2026-03-15',
            actionType: 'design_change',
            status: 'open'
          }
        ],
        status: 'in_review',
        createdDate: '2025-12-21',
        modifiedDate: '2026-01-13'
      },
      {
        id: 'DFMEA-003-R003',
        itemFunction: 'Sensor wiring harness - Transmit sensor signals to ECU',
        failureMode: 'Wiring harness chafing / short circuit',
        effectsOfFailure: 'Loss of sensor signal, incorrect system operation, potential electrical short, nuisance fault codes',
        severity: 6,
        causeMechanism: 'Vibration causing wire chafing, improper routing near sharp edges, inadequate wire protection, thermal degradation',
        occurrence: 4,
        currentPreventionControls: 'Harness routing design review, vibration testing, use of protective sleeving, wire tie specifications',
        currentDetectionControls: 'Visual inspection during assembly, continuity test, none in field until failure',
        detection: 6,
        rpn: 144,
        recommendedActions: [
          {
            id: 'ACT-003-004',
            description: 'Redesign harness routing to avoid sharp edges (CAD review + mockup validation)',
            owner: 'Harness Engineering',
            dueDate: '2026-02-10',
            actionType: 'design_change',
            status: 'in_progress',
            evidence: 'CAD review completed, mockup build in progress'
          },
          {
            id: 'ACT-003-005',
            description: 'Upgrade to braided protective sleeving (higher abrasion resistance)',
            owner: 'Purchasing',
            dueDate: '2026-01-31',
            actionType: 'design_change',
            status: 'completed',
            completedDate: '2026-01-15',
            evidence: 'New sleeving supplier approved, samples validated'
          }
        ],
        postActionSeverity: 6,
        postActionOccurrence: 2,
        postActionDetection: 6,
        postActionRPN: 72,
        status: 'in_review',
        createdDate: '2025-12-22',
        modifiedDate: '2026-01-15'
      },
      {
        id: 'DFMEA-003-R004',
        itemFunction: 'Sensor mounting boss - Secure sensor in coolant path',
        failureMode: 'Sensor mounting boss crack / coolant leak',
        effectsOfFailure: 'Coolant leakage at sensor location, potential electrical short if coolant contacts wiring, warranty claim',
        severity: 8,
        causeMechanism: 'Over-torque during sensor installation, thermal stress, casting defect in boss area, corrosion',
        occurrence: 2,
        currentPreventionControls: 'Torque specification (5-7 Nm), torque wrench calibration, casting inspection, thread design per standard',
        currentDetectionControls: '100% leak test (helium) at end of line, visual inspection',
        detection: 2,
        rpn: 32,
        recommendedActions: [],
        status: 'in_review',
        waiverReason: 'Low RPN (32) - risk acceptable with current controls. 100% leak test provides robust detection.',
        createdDate: '2025-12-23',
        modifiedDate: '2026-01-13'
      }
    ]
  }
];

export const calculateRPN = (severity: number, occurrence: number, detection: number): number => {
  return severity * occurrence * detection;
};

// DFMA (Design for Manufacturing & Assembly) Data Structures
export type DFMASection =
  | 'assembly_accessibility'
  | 'fasteners_torque_access'
  | 'part_count_reduction'
  | 'standardization'
  | 'error_proofing'
  | 'serviceability'
  | 'manufacturability'
  | 'supplier_feasibility'
  | 'cost_drivers';

export type DFMARating = 'pass' | 'concern' | 'fail';

export interface DFMAChecklistItem {
  id: string;
  section: DFMASection;
  question: string;
  rating: DFMARating;
  notes: string;
  owner: string;
  dueDate?: string; // Required if rating is 'fail'
  evidenceLinks: string[]; // Links to images, CAD snapshots, etc.
  linkedDFMEARow?: string; // Optional link to DFMEA row ID
  createdDate: string;
  modifiedDate: string;
}

export interface DFMAChecklist {
  id: string;
  name: string;
  subsystem: string;
  version: string;
  status: 'draft' | 'in_review' | 'approved' | 'frozen';
  owner: string;
  team: string[];
  createdDate: string;
  modifiedDate: string;
  approvedDate?: string;
  approvedBy?: string[];
  checklistItems: DFMAChecklistItem[];
}

export interface DFMAFinding {
  id: string;
  dfmaChecklistId: string;
  checklistItemId: string;
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  owner: string;
  dueDate: string;

  // Mini-8D style tracking
  d1_team: string[];
  d2_problemDescription: string;
  d3_interimActions: string;
  d4_rootCause: string;
  d5_permanentActions: string;
  d6_implementActions: string;
  d7_preventRecurrence: string;
  d8_teamRecognition: string;

  createdDate: string;
  modifiedDate: string;
  closedDate?: string;
  evidence: string[];
  waiverReason?: string;
}

export const mockDFMAChecklists: DFMAChecklist[] = [
  {
    id: 'DFMA-001',
    name: 'Chiller Assembly DFMA Review',
    subsystem: 'Chiller Unit',
    version: '1.0',
    status: 'in_review',
    owner: 'John Smith',
    team: ['Sarah Chen', 'Mike Johnson', 'Emily Wang', 'Manufacturing Engineering'],
    createdDate: '2026-01-08',
    modifiedDate: '2026-01-15',
    checklistItems: [
      // Assembly Accessibility
      {
        id: 'DFMA-001-I001',
        section: 'assembly_accessibility',
        question: 'Can all fasteners be accessed with standard tools without disassembly of other components?',
        rating: 'concern',
        notes: 'Two M6 bolts on rear side require 45° angle adapter. May slow assembly.',
        owner: 'Manufacturing Engineering',
        dueDate: '2026-02-15',
        evidenceLinks: ['CAD_screenshot_rear_bolts.png', 'assembly_mockup_photo.jpg'],
        linkedDFMEARow: 'DFMEA-001-R003',
        createdDate: '2026-01-08',
        modifiedDate: '2026-01-15'
      },
      {
        id: 'DFMA-001-I002',
        section: 'assembly_accessibility',
        question: 'Is the assembly orientation optimal for gravity-assisted placement?',
        rating: 'pass',
        notes: 'Vertical assembly allows gasket to seat naturally with gravity. Good design.',
        owner: 'Manufacturing Engineering',
        evidenceLinks: ['assembly_sequence_video.mp4'],
        createdDate: '2026-01-08',
        modifiedDate: '2026-01-10'
      },
      {
        id: 'DFMA-001-I003',
        section: 'assembly_accessibility',
        question: 'Can assembly be performed without specialized fixtures or jigs?',
        rating: 'fail',
        notes: 'Requires custom alignment fixture to ensure gasket positioning within ±0.5mm. Fixture design not finalized. High cost impact.',
        owner: 'Manufacturing Engineering',
        dueDate: '2026-02-01',
        evidenceLinks: ['fixture_concept_sketch.pdf'],
        createdDate: '2026-01-09',
        modifiedDate: '2026-01-15'
      },

      // Fasteners/Torque Access
      {
        id: 'DFMA-001-I004',
        section: 'fasteners_torque_access',
        question: 'Are all fasteners same type and size for standardization?',
        rating: 'pass',
        notes: 'All 18 fasteners are M6x20 socket head cap screws. Excellent standardization.',
        owner: 'Design Engineering',
        evidenceLinks: ['BOM_excerpt_fasteners.xlsx'],
        createdDate: '2026-01-08',
        modifiedDate: '2026-01-10'
      },
      {
        id: 'DFMA-001-I005',
        section: 'fasteners_torque_access',
        question: 'Can torque wrenches access all fasteners perpendicular to surface?',
        rating: 'concern',
        notes: 'Same as I001 - two rear bolts require angle adapter. Torque accuracy may be reduced.',
        owner: 'Manufacturing Engineering',
        dueDate: '2026-02-15',
        evidenceLinks: ['torque_access_analysis.pdf'],
        linkedDFMEARow: 'DFMEA-001-R003',
        createdDate: '2026-01-08',
        modifiedDate: '2026-01-15'
      },

      // Part Count Reduction
      {
        id: 'DFMA-001-I006',
        section: 'part_count_reduction',
        question: 'Can any components be combined or integrated to reduce part count?',
        rating: 'concern',
        notes: 'Upper and lower plates could potentially be combined with advanced die casting (single-piece with internal channels). High tooling risk. Recommend pilot study.',
        owner: 'Product Engineering',
        dueDate: '2026-03-01',
        evidenceLinks: ['single_piece_concept_CAD.stp', 'supplier_capability_survey.xlsx'],
        createdDate: '2026-01-10',
        modifiedDate: '2026-01-15'
      },
      {
        id: 'DFMA-001-I007',
        section: 'part_count_reduction',
        question: 'Are there redundant features that can be eliminated?',
        rating: 'pass',
        notes: 'Design is lean. No obvious redundancies identified.',
        owner: 'Product Engineering',
        evidenceLinks: [],
        createdDate: '2026-01-10',
        modifiedDate: '2026-01-10'
      },

      // Standardization
      {
        id: 'DFMA-001-I008',
        section: 'standardization',
        question: 'Are materials standardized across product family?',
        rating: 'pass',
        notes: 'A356-T6 aluminum is standard for all thermal products. Gasket EPDM is also standard.',
        owner: 'Materials Engineering',
        evidenceLinks: ['material_standard_list.pdf'],
        createdDate: '2026-01-11',
        modifiedDate: '2026-01-11'
      },
      {
        id: 'DFMA-001-I009',
        section: 'standardization',
        question: 'Are manufacturing processes consistent with existing production capabilities?',
        rating: 'pass',
        notes: 'Die casting, CNC machining, and assembly processes all within current capability. No new equipment needed.',
        owner: 'Manufacturing Engineering',
        evidenceLinks: ['process_capability_matrix.xlsx'],
        createdDate: '2026-01-11',
        modifiedDate: '2026-01-11'
      },

      // Error-Proofing (Poka-Yoke)
      {
        id: 'DFMA-001-I010',
        section: 'error_proofing',
        question: 'Are components designed to prevent incorrect assembly orientation?',
        rating: 'fail',
        notes: 'Upper and lower plates are nearly symmetrical. Risk of upside-down assembly. No clear visual or mechanical poka-yoke.',
        owner: 'Design Engineering',
        dueDate: '2026-01-25',
        evidenceLinks: ['symmetry_analysis_CAD.png'],
        linkedDFMEARow: 'DFMEA-001-R001',
        createdDate: '2026-01-12',
        modifiedDate: '2026-01-15'
      },
      {
        id: 'DFMA-001-I011',
        section: 'error_proofing',
        question: 'Is there protection against over-torque or cross-threading?',
        rating: 'pass',
        notes: 'Torque limiting tools specified (per ACT-001-001 from DFMEA). Good poka-yoke.',
        owner: 'Manufacturing Engineering',
        evidenceLinks: ['torque_tool_spec.pdf'],
        linkedDFMEARow: 'DFMEA-001-R001',
        createdDate: '2026-01-12',
        modifiedDate: '2026-01-12'
      },

      // Serviceability
      {
        id: 'DFMA-001-I012',
        section: 'serviceability',
        question: 'Can the product be disassembled for field service or repair?',
        rating: 'concern',
        notes: 'Gasket is not reusable after disassembly. Requires gasket replacement kit for field service. Cost impact.',
        owner: 'Service Engineering',
        dueDate: '2026-02-28',
        evidenceLinks: ['service_procedure_draft.docx'],
        createdDate: '2026-01-13',
        modifiedDate: '2026-01-15'
      },
      {
        id: 'DFMA-001-I013',
        section: 'serviceability',
        question: 'Are wear items easily replaceable without special tools?',
        rating: 'pass',
        notes: 'Gasket replacement requires only standard hex keys. Acceptable for field service.',
        owner: 'Service Engineering',
        evidenceLinks: ['service_kit_BOM.xlsx'],
        createdDate: '2026-01-13',
        modifiedDate: '2026-01-13'
      },

      // Manufacturability
      {
        id: 'DFMA-001-I014',
        section: 'manufacturability',
        question: 'Are tolerances appropriate for manufacturing process capability?',
        rating: 'concern',
        notes: 'Seal surface flatness ±0.05mm is tight for die casting. May require 100% CMM inspection. Consider relaxing to ±0.08mm.',
        owner: 'Quality Engineering',
        dueDate: '2026-02-20',
        evidenceLinks: ['tolerance_stack_analysis.xlsx', 'process_capability_study.pdf'],
        linkedDFMEARow: 'DFMEA-001-R001',
        createdDate: '2026-01-14',
        modifiedDate: '2026-01-15'
      },
      {
        id: 'DFMA-001-I015',
        section: 'manufacturability',
        question: 'Can the design be manufactured with standard tooling and fixtures?',
        rating: 'fail',
        notes: 'CNC machining of seal surface requires custom fixture (5-axis fixturing). Long lead time for fixture (12 weeks). Cost impact $45K.',
        owner: 'Manufacturing Engineering',
        dueDate: '2026-01-30',
        evidenceLinks: ['fixture_quote_supplier_A.pdf', 'machining_setup_simulation.mp4'],
        createdDate: '2026-01-14',
        modifiedDate: '2026-01-15'
      },

      // Supplier Feasibility
      {
        id: 'DFMA-001-I016',
        section: 'supplier_feasibility',
        question: 'Have all critical suppliers confirmed capability and capacity?',
        rating: 'concern',
        notes: 'Die cast supplier A (primary) confirmed. Supplier B (backup) still evaluating. No formal commitment yet.',
        owner: 'Purchasing',
        dueDate: '2026-02-10',
        evidenceLinks: ['supplier_A_capability_report.pdf', 'supplier_B_RFQ_response.xlsx'],
        createdDate: '2026-01-15',
        modifiedDate: '2026-01-15'
      },
      {
        id: 'DFMA-001-I017',
        section: 'supplier_feasibility',
        question: 'Are lead times compatible with production ramp schedule?',
        rating: 'pass',
        notes: 'All suppliers confirmed 8-week lead time, compatible with SOP timeline Q3 2026.',
        owner: 'Purchasing',
        evidenceLinks: ['supply_chain_timeline.mpp'],
        createdDate: '2026-01-15',
        modifiedDate: '2026-01-15'
      },

      // Cost Drivers
      {
        id: 'DFMA-001-I018',
        section: 'cost_drivers',
        question: 'Have high-cost operations been minimized or eliminated?',
        rating: 'concern',
        notes: 'CNC machining of seal surface is expensive ($12/unit). Explore alternative: laser surface treatment or in-mold finish.',
        owner: 'Cost Engineering',
        dueDate: '2026-02-28',
        evidenceLinks: ['cost_breakdown_analysis.xlsx', 'alternative_process_study.pptx'],
        createdDate: '2026-01-15',
        modifiedDate: '2026-01-15'
      },
      {
        id: 'DFMA-001-I019',
        section: 'cost_drivers',
        question: 'Is the design optimized for the target production volume?',
        rating: 'pass',
        notes: 'Design is appropriate for 500K-750K units/year. Tooling amortization acceptable.',
        owner: 'Cost Engineering',
        evidenceLinks: ['volume_cost_analysis.xlsx'],
        createdDate: '2026-01-15',
        modifiedDate: '2026-01-15'
      }
    ]
  },
  {
    id: 'DFMA-002',
    name: 'Valve Assembly DFMA Review',
    subsystem: 'Control Valves',
    version: '1.0',
    status: 'draft',
    owner: 'Sarah Chen',
    team: ['David Lee', 'Tom Wilson', 'Manufacturing Engineering'],
    createdDate: '2026-01-10',
    modifiedDate: '2026-01-15',
    checklistItems: [
      {
        id: 'DFMA-002-I001',
        section: 'assembly_accessibility',
        question: 'Can all fasteners be accessed with standard tools without disassembly of other components?',
        rating: 'pass',
        notes: 'All fasteners accessible from top. Good design for assembly line.',
        owner: 'Manufacturing Engineering',
        evidenceLinks: ['valve_assembly_CAD.stp'],
        createdDate: '2026-01-10',
        modifiedDate: '2026-01-10'
      },
      {
        id: 'DFMA-002-I002',
        section: 'error_proofing',
        question: 'Are components designed to prevent incorrect assembly orientation?',
        rating: 'pass',
        notes: 'Valve spool has keyed design. Cannot be installed backwards. Excellent poka-yoke.',
        owner: 'Design Engineering',
        evidenceLinks: ['valve_spool_detail.png'],
        linkedDFMEARow: 'DFMEA-002-R001',
        createdDate: '2026-01-10',
        modifiedDate: '2026-01-10'
      },
      {
        id: 'DFMA-002-I003',
        section: 'part_count_reduction',
        question: 'Can any components be combined or integrated to reduce part count?',
        rating: 'concern',
        notes: 'Valve body and housing are separate (2 parts). Could integrate but tooling cost high. Evaluate cost trade-off.',
        owner: 'Product Engineering',
        dueDate: '2026-03-15',
        evidenceLinks: ['integrated_valve_concept.pdf'],
        createdDate: '2026-01-12',
        modifiedDate: '2026-01-15'
      },
      {
        id: 'DFMA-002-I004',
        section: 'supplier_feasibility',
        question: 'Have all critical suppliers confirmed capability and capacity?',
        rating: 'fail',
        notes: 'Solenoid supplier has not confirmed capacity for 500K/year volume. Risk to supply chain. Need backup supplier urgently.',
        owner: 'Purchasing',
        dueDate: '2026-01-31',
        evidenceLinks: ['solenoid_supplier_capacity_concern.eml'],
        createdDate: '2026-01-14',
        modifiedDate: '2026-01-15'
      },
      {
        id: 'DFMA-002-I005',
        section: 'manufacturability',
        question: 'Are tolerances appropriate for manufacturing process capability?',
        rating: 'pass',
        notes: 'All tolerances within standard machining capability. Good design.',
        owner: 'Quality Engineering',
        evidenceLinks: ['tolerance_analysis_valve.xlsx'],
        createdDate: '2026-01-15',
        modifiedDate: '2026-01-15'
      }
    ]
  }
];

export const mockDFMAFindings: DFMAFinding[] = [
  {
    id: 'FIND-001',
    dfmaChecklistId: 'DFMA-001',
    checklistItemId: 'DFMA-001-I010',
    title: 'Plate Symmetry Risk - Missing Assembly Poka-Yoke',
    description: 'Upper and lower cooling plates are nearly symmetrical, creating risk of upside-down assembly. No visual or mechanical poka-yoke currently exists.',
    severity: 'high',
    status: 'in_progress',
    owner: 'Design Engineering',
    dueDate: '2026-01-25',

    d1_team: ['John Smith - Design Lead', 'Sarah Chen - Manufacturing Eng', 'Mike Johnson - Quality'],
    d2_problemDescription: 'DFMA review identified that upper and lower plates are visually similar. Assembly operator could install plate upside-down, causing coolant flow blockage and thermal failure. High severity issue.',
    d3_interimActions: 'Added assembly work instruction with photo. Temporary warning label on plate surface. Training conducted for all assembly operators (2026-01-16).',
    d4_rootCause: 'Design did not include poka-yoke features. Both plates use same bolt pattern and similar external geometry for cost reduction (tooling reuse). Error-proofing not considered in initial design phase.',
    d5_permanentActions: 'Three options under evaluation: 1) Add asymmetric keyed feature to bolt pattern, 2) Add visual "THIS SIDE UP" permanent marking via laser etching, 3) Redesign one plate with different external shape. Option 2 selected (lowest cost, fastest implementation).',
    d6_implementActions: 'Laser etch "TOP" marking on upper plate sealing surface (non-functional area). Update drawings by 2026-01-22. Supplier to implement on all parts starting 2026-02-01.',
    d7_preventRecurrence: 'Add poka-yoke review as mandatory gate in DFMA checklist. Update design review checklist to include symmetry analysis. Training for all design engineers on poka-yoke principles (scheduled 2026-02-05).',
    d8_teamRecognition: 'Team recognized for proactive catch during DFMA review (before production). Prevented potential field failure.',

    createdDate: '2026-01-15',
    modifiedDate: '2026-01-15',
    evidence: ['8D_report_draft_FIND001.docx', 'laser_marking_sample.jpg', 'updated_drawing_preview.pdf']
  },
  {
    id: 'FIND-002',
    dfmaChecklistId: 'DFMA-001',
    checklistItemId: 'DFMA-001-I015',
    title: 'Custom CNC Fixture Required - Long Lead Time Risk',
    description: 'CNC machining of seal surface requires custom 5-axis fixture with 12-week lead time and $45K cost. Risk to production timing.',
    severity: 'critical',
    status: 'open',
    owner: 'Manufacturing Engineering',
    dueDate: '2026-01-30',

    d1_team: ['Mike Johnson - Mfg Eng Lead', 'Emily Wang - Process Eng', 'Purchasing - Fixture Supplier Liaison'],
    d2_problemDescription: 'DFMA review revealed that seal surface CNC machining requires custom 5-axis fixturing. Lead time is 12 weeks, which conflicts with SOP timeline (need fixture by 2026-04-15). Cost is $45K, not in original budget.',
    d3_interimActions: 'Expedite RFQ to 3 additional fixture suppliers. Explore rental of temporary fixture for pilot builds. Budget approval request submitted to finance.',
    d4_rootCause: 'Design finalized without manufacturing engineering input on fixturing requirements. Complex geometry assumed standard fixturing would work. Manufacturing review occurred too late in design cycle.',
    d5_permanentActions: 'TBD - team evaluating options: 1) Expedite fixture with premium cost, 2) Redesign part geometry to allow standard fixturing, 3) Use soft-jaw fixture (lower cost but slower cycle time).',
    d6_implementActions: 'Decision required by 2026-01-30 to meet SOP timeline. Cost-benefit analysis in progress.',
    d7_preventRecurrence: 'Implement Design for Manufacturing (DFM) review at concept phase (before design freeze). Manufacturing engineering to be involved in all design reviews starting Gate 1.',
    d8_teamRecognition: 'TBD',

    createdDate: '2026-01-15',
    modifiedDate: '2026-01-15',
    evidence: ['fixture_quote_supplier_A.pdf', 'timeline_impact_analysis.mpp', 'cost_impact_summary.xlsx']
  },
  {
    id: 'FIND-003',
    dfmaChecklistId: 'DFMA-002',
    checklistItemId: 'DFMA-002-I004',
    title: 'Solenoid Supplier Capacity Shortfall',
    description: 'Primary solenoid supplier cannot confirm capacity for 500K/year volume. Risk to supply chain continuity.',
    severity: 'critical',
    status: 'in_progress',
    owner: 'Purchasing',
    dueDate: '2026-01-31',

    d1_team: ['Purchasing Lead', 'Supply Chain Manager', 'Sarah Chen - Design Eng (solenoid interface)'],
    d2_problemDescription: 'DFMA supplier feasibility review identified that solenoid supplier (Supplier X) has capacity for only 300K units/year. Our target volume is 500K-750K/year. Gap of 200K+ units. High risk to production ramp.',
    d3_interimActions: 'Emergency RFQ sent to 4 backup suppliers. Temporary allocation agreement with Supplier X for first 6 months production (300K units). Expedited qualification plan for backup supplier.',
    d4_rootCause: 'Supplier capacity not validated during component selection. Volume forecast increased after supplier selection was locked. Poor communication between sales and purchasing.',
    d5_permanentActions: 'Qualify backup supplier (Supplier Y) by 2026-03-15. Dual-source strategy with 60/40 split between Supplier X and Y. Update supplier qualification process to include capacity validation at higher volumes (+50% buffer).',
    d6_implementActions: 'Supplier Y PPAP in progress. Samples received 2026-01-18. Validation testing underway. Target approval 2026-03-01.',
    d7_preventRecurrence: 'Update supplier selection checklist to require capacity validation at 1.5x forecast volume. Implement quarterly supply chain risk reviews. Early supplier involvement (ESI) required for all new programs.',
    d8_teamRecognition: 'TBD',

    createdDate: '2026-01-15',
    modifiedDate: '2026-01-15',
    evidence: ['supplier_X_capacity_letter.pdf', 'backup_supplier_RFQ.xlsx', 'dual_source_strategy_plan.pptx']
  }
];

// Design Verification (DV) / DVP&R Data Structures
export type DVTestResponsible = 'internal' | 'external_lab' | 'supplier';
export type DVTestStatus = 'planned' | 'in_progress' | 'passed' | 'failed' | 'waived';
export type DVRiskLevel = 'low' | 'medium' | 'high' | 'critical';

export interface DVTestCondition {
  parameter: string;
  value: string;
  unit?: string;
}

export interface DVTestCase {
  id: string;
  title: string;
  linkedRequirements: string[]; // IDs of linked requirements (from VOC, QFD, etc.)
  linkedDFMEARows: string[]; // IDs of linked DFMEA rows (optional)
  objective: string;
  method: string; // Test method / standard (e.g., "ISO 16750-4", "Customer spec ABC-123")
  conditions: DVTestCondition[];
  sampleSize: number;
  sampleUnits: string; // e.g., "units", "cycles", "hours"
  acceptanceCriteria: string;
  plannedStartDate: string;
  plannedEndDate: string;
  responsible: DVTestResponsible;
  riskLevel: DVRiskLevel; // Auto-populated from linked DFMEA severity
  status: DVTestStatus;
  actualStartDate?: string;
  actualEndDate?: string;
  testResult?: 'pass' | 'fail';
  measuredValues?: { parameter: string; value: string; unit?: string; passFail: 'pass' | 'fail' }[];
  evidenceLinks?: string[]; // Lab reports, test data files, photos
  notes?: string;
  failureIssueId?: string; // If test failed, link to auto-created issue
  createdDate: string;
  modifiedDate: string;
}

export interface DVPPlan {
  id: string;
  name: string;
  program: string;
  subsystem: string;
  version: string;
  status: 'draft' | 'in_review' | 'approved' | 'frozen';
  owner: string;
  team: string[];
  createdDate: string;
  modifiedDate: string;
  approvedDate?: string;
  approvedBy?: string[];
  testCases: DVTestCase[];
}

export interface DVRequirement {
  id: string;
  title: string;
  description: string;
  category: 'functional' | 'performance' | 'safety' | 'regulatory' | 'quality';
  isCritical: boolean;
  linkedTestCases: string[]; // IDs of test cases covering this requirement
}

export const mockDVRequirements: DVRequirement[] = [
  {
    id: 'REQ-001',
    title: 'Coolant Temperature Control ±2°C',
    description: 'System must maintain coolant temperature within ±2°C under all operating conditions',
    category: 'performance',
    isCritical: true,
    linkedTestCases: ['DV-001-TC001', 'DV-001-TC002']
  },
  {
    id: 'REQ-002',
    title: 'Leak Rate <1.0e-6 mbar·L/s',
    description: 'Helium leak test must show leak rate below 1.0e-6 mbar·L/s at 2 bar pressure',
    category: 'quality',
    isCritical: true,
    linkedTestCases: ['DV-001-TC003']
  },
  {
    id: 'REQ-003',
    title: 'IP67 Water Ingress Protection',
    description: 'System must pass IP67 rating per IEC 60529 (1m water depth, 30 min)',
    category: 'safety',
    isCritical: true,
    linkedTestCases: ['DV-001-TC004']
  },
  {
    id: 'REQ-004',
    title: 'Vibration Resistance per ISO 16750-3',
    description: 'System must withstand automotive vibration profile without failure',
    category: 'regulatory',
    isCritical: true,
    linkedTestCases: [] // Gap - no test case yet!
  },
  {
    id: 'REQ-005',
    title: 'System Weight <15kg',
    description: 'Total system weight must be less than 15kg for competitive advantage',
    category: 'performance',
    isCritical: false,
    linkedTestCases: ['DV-001-TC005']
  },
  {
    id: 'REQ-006',
    title: 'Assembly Time <30 minutes',
    description: 'Complete assembly must be achievable in under 30 minutes to meet takt time',
    category: 'functional',
    isCritical: false,
    linkedTestCases: []
  }
];

export const mockDVPPlans: DVPPlan[] = [
  {
    id: 'DVP-001',
    name: 'Chiller Assembly DVP&R',
    program: 'Tesla Model Y BTMS',
    subsystem: 'Chiller Unit',
    version: '1.2',
    status: 'in_review',
    owner: 'John Smith',
    team: ['Sarah Chen', 'Mike Johnson', 'Emily Wang', 'Test Engineering'],
    createdDate: '2026-01-05',
    modifiedDate: '2026-01-15',
    testCases: [
      {
        id: 'DV-001-TC001',
        title: 'Thermal Performance - Steady State',
        linkedRequirements: ['REQ-001'],
        linkedDFMEARows: ['DFMEA-001-R002'],
        objective: 'Validate coolant temperature control within ±2°C at steady state across operating range',
        method: 'Thermal test bench per customer specification TMS-TEST-001',
        conditions: [
          { parameter: 'Inlet Temperature', value: '20-60', unit: '°C' },
          { parameter: 'Flow Rate', value: '10', unit: 'L/min' },
          { parameter: 'Ambient Temperature', value: '25', unit: '°C' },
          { parameter: 'Duration', value: '2', unit: 'hours' }
        ],
        sampleSize: 5,
        sampleUnits: 'units',
        acceptanceCriteria: 'Temperature deviation ≤ ±2°C for 95% of test duration. No single excursion >±3°C.',
        plannedStartDate: '2026-02-01',
        plannedEndDate: '2026-02-15',
        responsible: 'internal',
        riskLevel: 'high',
        status: 'passed',
        actualStartDate: '2026-02-02',
        actualEndDate: '2026-02-12',
        testResult: 'pass',
        measuredValues: [
          { parameter: 'Max Temperature Deviation', value: '1.8', unit: '°C', passFail: 'pass' },
          { parameter: 'Average Temperature Deviation', value: '0.9', unit: '°C', passFail: 'pass' },
          { parameter: 'Test Duration', value: '2.0', unit: 'hours', passFail: 'pass' }
        ],
        evidenceLinks: ['thermal_test_report_20260212.pdf', 'temperature_data_log.csv', 'test_setup_photos.zip'],
        notes: 'Test passed successfully. All 5 units within spec. Unit 3 showed slightly higher deviation (1.8°C) but still acceptable.',
        createdDate: '2026-01-10',
        modifiedDate: '2026-02-12'
      },
      {
        id: 'DV-001-TC002',
        title: 'Thermal Performance - Transient Response',
        linkedRequirements: ['REQ-001'],
        linkedDFMEARows: ['DFMEA-001-R002'],
        objective: 'Validate thermal response time during rapid temperature change (worst case: cold start)',
        method: 'Transient thermal test per SAE J2464',
        conditions: [
          { parameter: 'Start Temperature', value: '-40', unit: '°C' },
          { parameter: 'Target Temperature', value: '60', unit: '°C' },
          { parameter: 'Flow Rate', value: '10', unit: 'L/min' },
          { parameter: 'Ramp Rate', value: 'Max', unit: '°C/min' }
        ],
        sampleSize: 3,
        sampleUnits: 'units',
        acceptanceCriteria: 'Reach target temperature ±2°C within 5 minutes. Overshoot <5°C.',
        plannedStartDate: '2026-02-15',
        plannedEndDate: '2026-02-25',
        responsible: 'external_lab',
        riskLevel: 'high',
        status: 'in_progress',
        actualStartDate: '2026-02-16',
        notes: 'Test in progress at external lab. Preliminary results look promising. Final report expected 2026-02-24.',
        createdDate: '2026-01-10',
        modifiedDate: '2026-02-16'
      },
      {
        id: 'DV-001-TC003',
        title: 'Leak Test - Helium Mass Spectrometry',
        linkedRequirements: ['REQ-002'],
        linkedDFMEARows: ['DFMEA-001-R001'],
        objective: 'Validate leak tightness per specification using helium mass spectrometer',
        method: 'Helium leak test per SAE J2789',
        conditions: [
          { parameter: 'Test Pressure', value: '2', unit: 'bar' },
          { parameter: 'Hold Time', value: '60', unit: 'seconds' },
          { parameter: 'Helium Concentration', value: '100', unit: '%' }
        ],
        sampleSize: 10,
        sampleUnits: 'units',
        acceptanceCriteria: 'Leak rate <1.0e-6 mbar·L/s for all 10 units. Zero rejects.',
        plannedStartDate: '2026-01-20',
        plannedEndDate: '2026-02-10',
        responsible: 'internal',
        riskLevel: 'critical',
        status: 'passed',
        actualStartDate: '2026-01-22',
        actualEndDate: '2026-02-08',
        testResult: 'pass',
        measuredValues: [
          { parameter: 'Unit 1 Leak Rate', value: '2.3e-7', unit: 'mbar·L/s', passFail: 'pass' },
          { parameter: 'Unit 2 Leak Rate', value: '3.1e-7', unit: 'mbar·L/s', passFail: 'pass' },
          { parameter: 'Unit 3 Leak Rate', value: '1.8e-7', unit: 'mbar·L/s', passFail: 'pass' },
          { parameter: 'Max Leak Rate (Unit 2)', value: '3.1e-7', unit: 'mbar·L/s', passFail: 'pass' }
        ],
        evidenceLinks: ['helium_leak_test_report.pdf', 'leak_data_all_units.xlsx'],
        notes: 'All 10 units passed leak test with significant margin. Max leak rate was 3.1e-7 (well below 1.0e-6 limit).',
        createdDate: '2026-01-08',
        modifiedDate: '2026-02-08'
      },
      {
        id: 'DV-001-TC004',
        title: 'IP67 Water Immersion Test',
        linkedRequirements: ['REQ-003'],
        linkedDFMEARows: ['DFMEA-001-R001'],
        objective: 'Validate IP67 rating per IEC 60529 (water immersion 1m depth, 30 min)',
        method: 'Water immersion test per IEC 60529 IPX7',
        conditions: [
          { parameter: 'Water Depth', value: '1', unit: 'm' },
          { parameter: 'Duration', value: '30', unit: 'minutes' },
          { parameter: 'Water Temperature', value: '15-35', unit: '°C' }
        ],
        sampleSize: 3,
        sampleUnits: 'units',
        acceptanceCriteria: 'No water ingress detected. Electrical continuity maintained. Post-test leak rate <1.0e-6 mbar·L/s.',
        plannedStartDate: '2026-02-10',
        plannedEndDate: '2026-02-20',
        responsible: 'external_lab',
        riskLevel: 'critical',
        status: 'failed',
        actualStartDate: '2026-02-11',
        actualEndDate: '2026-02-18',
        testResult: 'fail',
        measuredValues: [
          { parameter: 'Unit 1 - Water Ingress', value: 'None', passFail: 'pass' },
          { parameter: 'Unit 2 - Water Ingress', value: 'Detected', passFail: 'fail' },
          { parameter: 'Unit 3 - Water Ingress', value: 'None', passFail: 'pass' }
        ],
        evidenceLinks: ['IP67_test_report_FAIL.pdf', 'unit2_failure_photos.zip', 'teardown_analysis.pdf'],
        notes: 'Unit 2 failed - water ingress detected at connector interface. Root cause: connector seal not properly seated during assembly. Containment: 100% connector seal inspection. CAPA in progress.',
        failureIssueId: 'ISSUE-001',
        createdDate: '2026-01-12',
        modifiedDate: '2026-02-18'
      },
      {
        id: 'DV-001-TC005',
        title: 'System Weight Measurement',
        linkedRequirements: ['REQ-005'],
        linkedDFMEARows: [],
        objective: 'Verify total system weight meets <15kg target for competitive advantage',
        method: 'Calibrated scale measurement per ISO 9001',
        conditions: [
          { parameter: 'Scale Accuracy', value: '±0.1', unit: 'kg' },
          { parameter: 'Configuration', value: 'Fully assembled with all fluids', unit: '' }
        ],
        sampleSize: 5,
        sampleUnits: 'units',
        acceptanceCriteria: 'All units <15kg. Target: <14.5kg for margin.',
        plannedStartDate: '2026-02-05',
        plannedEndDate: '2026-02-10',
        responsible: 'internal',
        riskLevel: 'medium',
        status: 'passed',
        actualStartDate: '2026-02-06',
        actualEndDate: '2026-02-08',
        testResult: 'pass',
        measuredValues: [
          { parameter: 'Unit 1 Weight', value: '14.2', unit: 'kg', passFail: 'pass' },
          { parameter: 'Unit 2 Weight', value: '14.3', unit: 'kg', passFail: 'pass' },
          { parameter: 'Unit 3 Weight', value: '14.1', unit: 'kg', passFail: 'pass' },
          { parameter: 'Average Weight', value: '14.2', unit: 'kg', passFail: 'pass' }
        ],
        evidenceLinks: ['weight_measurement_data.xlsx'],
        notes: 'All units well within 15kg target. Average 14.2kg provides good margin.',
        createdDate: '2026-01-12',
        modifiedDate: '2026-02-08'
      }
    ]
  },
  {
    id: 'DVP-002',
    name: 'Valve Assembly DVP&R',
    program: 'Tesla Model Y BTMS',
    subsystem: 'Control Valves',
    version: '1.0',
    status: 'draft',
    owner: 'Sarah Chen',
    team: ['David Lee', 'Tom Wilson'],
    createdDate: '2026-01-12',
    modifiedDate: '2026-01-15',
    testCases: [
      {
        id: 'DV-002-TC001',
        title: 'Valve Cycling Endurance Test',
        linkedRequirements: [],
        linkedDFMEARows: ['DFMEA-002-R001'],
        objective: 'Validate valve can withstand 100,000 cycles without failure or degradation',
        method: 'Accelerated life test per customer spec',
        conditions: [
          { parameter: 'Cycles', value: '100000', unit: 'cycles' },
          { parameter: 'Cycle Rate', value: '10', unit: 'cycles/min' },
          { parameter: 'Fluid Temperature', value: '60', unit: '°C' },
          { parameter: 'Pressure', value: '2', unit: 'bar' }
        ],
        sampleSize: 3,
        sampleUnits: 'valves',
        acceptanceCriteria: 'No failures. Leak-by <10 cc/min at 100K cycles. Actuation force increase <20%.',
        plannedStartDate: '2026-03-01',
        plannedEndDate: '2026-03-20',
        responsible: 'supplier',
        riskLevel: 'high',
        status: 'planned',
        notes: 'Supplier to conduct test at their facility. Results expected mid-March.',
        createdDate: '2026-01-15',
        modifiedDate: '2026-01-15'
      }
    ]
  }
];
