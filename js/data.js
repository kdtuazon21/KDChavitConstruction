/* ============================================================
   KDChavit Construction — Sample Data Module
   All currencies in Philippine Peso (₱ / PHP)
   ============================================================ */

const SampleData = {

    // ── PROJECTS ──
    projects: [
        { id: 'P-2025-001', name: 'DITO Cell Tower Network Phase 1', client: 'DITO Telecommunity Corp', location: 'Tuguegarao City, Cagayan', budget: 185000000, actual: 142500000, progress: 68, cpi: 1.05, spi: 0.97, status: 'Active', pm: 'Engr. Marco Reyes' },
        { id: 'P-2025-002', name: 'Smart 5G Fiber Backbone Installation', client: 'Smart Communications Inc', location: 'Cagayan Valley Region', budget: 320000000, actual: 198000000, progress: 52, cpi: 1.02, spi: 1.01, status: 'Active', pm: 'Engr. Sarah Villanueva' },
        { id: 'P-2024-012', name: 'Globe Telco Hub Expansion', client: 'Globe Telecom Inc', location: 'Ugac Norte, Tuguegarao', budget: 245000000, actual: 232000000, progress: 92, cpi: 1.01, spi: 1.03, status: 'Active', pm: 'Engr. Liza Santos' },
        { id: 'P-2025-004', name: 'Converge Data Center Construction', client: 'Converge ICT Solutions', location: 'Carig, Tuguegarao City', budget: 420000000, actual: 105000000, progress: 22, cpi: 1.08, spi: 1.05, status: 'Active', pm: 'Engr. Ramon Gonzales' },
        { id: 'P-2025-005', name: 'Tuguegarao Airport Access Road Widening', client: 'DPWH Cagayan District', location: 'Tuguegarao City, Cagayan', budget: 890000000, actual: 356000000, progress: 38, cpi: 0.98, spi: 0.94, status: 'Active', pm: 'Engr. Maria Lopez' },
        { id: 'P-2025-006', name: 'PLDT Fiber Optic Cable Installation', client: 'PLDT Inc', location: 'Pengue-Ruyu, Tuguegarao', budget: 275000000, actual: 41250000, progress: 12, cpi: 1.10, spi: 1.02, status: 'Active', pm: 'Engr. Carlo Aquino' },
        { id: 'P-2024-009', name: 'Cell Tower Foundation Works', client: 'Tower One Wireless Inc', location: 'Solana, Cagayan', budget: 95000000, actual: 89500000, progress: 95, cpi: 1.04, spi: 1.00, status: 'Active', pm: 'Engr. Anna Cruz' },
        { id: 'P-2025-007', name: 'Telecom Equipment Room Construction', client: 'DITO Telecommunity', location: 'Centro 10, Tuguegarao', budget: 350000000, actual: 52500000, progress: 15, cpi: 1.00, spi: 0.98, status: 'Active', pm: 'Engr. Paolo Reyes' },
        { id: 'P-2024-006', name: 'Carig Bridge Rehabilitation', client: 'LGU Tuguegarao', location: 'Carig, Tuguegarao City', budget: 180000000, actual: 175000000, progress: 97, cpi: 1.01, spi: 1.00, status: 'Closeout', pm: 'Engr. Nina Garcia' },
        { id: 'P-2025-008', name: 'Radio Base Station Civil Works', client: 'Globe Telecom Inc', location: 'Caritan Norte, Tuguegarao', budget: 1200000000, actual: 240000000, progress: 18, cpi: 0.95, spi: 0.88, status: 'Active', pm: 'Engr. Rico Mendoza' },
        { id: 'P-2025-009', name: 'Drainage System Upgrade Project', client: 'Tuguegarao Water District', location: 'Pengue-Ruyu, Tuguegarao', budget: 750000000, actual: 75000000, progress: 8, cpi: 1.02, spi: 1.00, status: 'Active', pm: 'Engr. Diana Torres' },
    ],

    // ── BIDS ──
    bids: [
        { id: 'BID-2026-001', project: 'Cagayan Provincial Road Network Upgrade', client: 'DPWH Region 02', estimated: 2500000000, bidPrice: 2750000000, margin: '10.0%', due: '03/15/2026', status: 'Submitted' },
        { id: 'BID-2026-002', project: 'Tuguegarao Government Center Expansion', client: 'LGU Tuguegarao', estimated: 450000000, bidPrice: 495000000, margin: '10.0%', due: '03/22/2026', status: 'Draft' },
        { id: 'BID-2026-003', project: 'Smart Fiber Optic Network Aparri', client: 'Smart Communications', estimated: 85000000, bidPrice: 97750000, margin: '15.0%', due: '04/01/2026', status: 'Under Review' },
        { id: 'BID-2025-045', project: 'DITO Cell Site Network Expansion', client: 'DITO Telecommunity', estimated: 620000000, bidPrice: 682000000, margin: '10.0%', due: '02/10/2026', status: 'Won' },
        { id: 'BID-2025-044', project: 'Cagayan East-West Road Project', client: 'DPWH Region 02', estimated: 340000000, bidPrice: 374000000, margin: '10.0%', due: '01/28/2026', status: 'Lost' },
    ],

    // ── QTO ──
    qto: [
        { item: 'Concrete Class A', desc: 'Tower foundation & equipment pads', unit: 'cu.m.', qty: 2500, unitCost: 8500, total: 21250000, project: 'DITO Cell Tower Network Phase 1' },
        { item: 'Steel Reinforcement Bars', desc: 'Foundation cage assembly', unit: 'kg', qty: 185000, unitCost: 62, total: 11470000, project: 'DITO Cell Tower Network Phase 1' },
        { item: 'Fiber Optic Cable', desc: 'Single mode 96-core', unit: 'km', qty: 8500, unitCost: 1200, total: 10200000, project: 'Smart 5G Fiber Backbone Installation' },
        { item: 'Steel Cable Tray', desc: 'Hot-dip galvanized ladder type', unit: 'meters', qty: 320000, unitCost: 75, total: 24000000, project: 'Converge Data Center Construction' },
        { item: 'Riprap Boulders', desc: 'River bank protection', unit: 'cu.m.', qty: 25000, unitCost: 1800, total: 45000000, project: 'Tuguegarao Airport Access Road Widening' },
    ],

    // ── QUOTES ──
    quotes: [
        { id: 'QT-2026-001', supplier: 'Holcim Philippines', category: 'Cement & Concrete', amount: 12500000, validity: '03/31/2026', status: 'Active' },
        { id: 'QT-2026-002', supplier: 'SteelAsia Manufacturing', category: 'Rebar & Steel', amount: 28750000, validity: '04/15/2026', status: 'Active' },
        { id: 'QT-2026-003', supplier: 'Eagle Cement', category: 'Cement', amount: 8900000, validity: '03/20/2026', status: 'Pending' },
        { id: 'QT-2026-004', supplier: 'Republic Cement', category: 'Ready-Mix Concrete', amount: 15200000, validity: '04/30/2026', status: 'Active' },
        { id: 'QT-2025-089', supplier: 'Pag-asa Steel Works', category: 'Structural Steel', amount: 42000000, validity: '02/28/2026', status: 'Expired' },
    ],

    // ── TENDERS ──
    tenders: [
        { id: 'TND-2026-001', project: 'DITO Cell Tower Network Phase 1', scope: 'Tower Steel Fabrication', issued: '02/01/2026', closes: '03/15/2026', proposals: 4, status: 'Open' },
        { id: 'TND-2026-002', project: 'Smart 5G Fiber Backbone Installation', scope: 'Fiber Optic Cable Supply', issued: '02/10/2026', closes: '03/25/2026', proposals: 2, status: 'Open' },
        { id: 'TND-2025-045', project: 'Tuguegarao Airport Access Road Widening', scope: 'Road Marking & Signage', issued: '01/15/2026', closes: '02/15/2026', proposals: 6, status: 'Closed' },
    ],

    // ── TASKS / WBS ──
    tasks: [
        { wbs: '1.1', name: 'Site Survey & Permits', start: '2025-06-01', end: '2025-07-15', duration: '45d', progress: 100, resources: 'Crew A', status: 'Complete', project: 'DITO Cell Tower Network Phase 1', color: '#27ae60' },
        { wbs: '1.2', name: 'Tower Foundation Works', start: '2025-07-16', end: '2025-10-30', duration: '107d', progress: 100, resources: 'Crew A, B', status: 'Complete', project: 'DITO Cell Tower Network Phase 1', color: '#27ae60' },
        { wbs: '1.3', name: 'Tower Erection & Installation', start: '2025-11-01', end: '2026-04-30', duration: '181d', progress: 65, resources: 'Crew A, B, C', status: 'In Progress', project: 'DITO Cell Tower Network Phase 1', color: '#3498db' },
        { wbs: '1.4', name: 'Equipment Installation', start: '2026-05-01', end: '2026-10-31', duration: '184d', progress: 0, resources: 'Crew B, C', status: 'Not Started', project: 'DITO Cell Tower Network Phase 1', color: '#95a5a6' },
        { wbs: '1.5', name: 'Power & Transmission Setup', start: '2026-03-01', end: '2026-09-30', duration: '214d', progress: 10, resources: 'Electrical Team', status: 'In Progress', project: 'DITO Cell Tower Network Phase 1', color: '#f39c12' },
        { wbs: '1.6', name: 'Testing & Commissioning', start: '2026-06-01', end: '2026-12-31', duration: '214d', progress: 0, resources: 'Tech Team', status: 'Not Started', project: 'DITO Cell Tower Network Phase 1', color: '#95a5a6' },
        { wbs: '2.1', name: 'Underground Trenching', start: '2025-09-01', end: '2025-12-15', duration: '106d', progress: 100, resources: 'Heavy Equip Team', status: 'Complete', project: 'Smart 5G Fiber Backbone Installation', color: '#27ae60' },
        { wbs: '2.2', name: 'Fiber Cable Laying', start: '2025-12-16', end: '2026-03-30', duration: '105d', progress: 72, resources: 'Fiber Crew', status: 'In Progress', project: 'Smart 5G Fiber Backbone Installation', color: '#3498db' },
        { wbs: '3.1', name: 'Road Base Preparation', start: '2025-03-01', end: '2025-08-31', duration: '184d', progress: 100, resources: 'Road Team A', status: 'Complete', project: 'Tuguegarao Airport Access Road Widening', color: '#27ae60' },
        { wbs: '3.2', name: 'Asphalt Paving & Finishing', start: '2025-09-01', end: '2026-02-28', duration: '181d', progress: 88, resources: 'Road Team A, B', status: 'In Progress', project: 'Tuguegarao Airport Access Road Widening', color: '#e74c3c' },
    ],

    // ── CHANGE ORDERS ──
    changeOrders: [
        { id: 'CO-001', project: 'DITO Cell Tower Network Phase 1', desc: 'Add 2 additional cell sites per owner request', cost: 18500000, schedule: '+30 days', requestedBy: 'DITO Telecommunity', status: 'Approved' },
        { id: 'CO-002', project: 'Tuguegarao Airport Access Road Widening', desc: 'Upgrade drainage system due to flood risk assessment', cost: 35000000, schedule: '+45 days', requestedBy: 'DPWH', status: 'Pending' },
        { id: 'CO-003', project: 'Smart 5G Fiber Backbone Installation', desc: 'Add redundant fiber route for reliability', cost: 42000000, schedule: '+60 days', requestedBy: 'Smart Communications', status: 'Under Review' },
        { id: 'CO-004', project: 'Converge Data Center Construction', desc: 'Additional backup generator installation', cost: 28000000, schedule: '+40 days', requestedBy: 'Converge ICT', status: 'Draft' },
    ],

    // ── TIMESHEETS ──
    timesheets: [
        { employee: 'Juan dela Cruz', project: 'DITO Cell Tower Network Phase 1', date: '02/23/2026', hours: 8, costCode: '03-300', ot: 2, supervisor: 'Engr. Reyes', status: 'Approved' },
        { employee: 'Pedro Santos', project: 'DITO Cell Tower Network Phase 1', date: '02/23/2026', hours: 8, costCode: '03-300', ot: 0, supervisor: 'Engr. Reyes', status: 'Approved' },
        { employee: 'Maria Garcia', project: 'Smart 5G Fiber Backbone Installation', date: '02/23/2026', hours: 8, costCode: '02-200', ot: 1, supervisor: 'Engr. Villanueva', status: 'Pending' },
        { employee: 'Roberto Ramos', project: 'Tuguegarao Airport Access Road Widening', date: '02/23/2026', hours: 10, costCode: '31-100', ot: 2, supervisor: 'Engr. Lopez', status: 'Approved' },
        { employee: 'Carlos Mendoza', project: 'Tuguegarao Airport Access Road Widening', date: '02/23/2026', hours: 8, costCode: '31-200', ot: 0, supervisor: 'Engr. Lopez', status: 'Pending' },
        { employee: 'Elena Torres', project: 'Converge Data Center Construction', date: '02/23/2026', hours: 8, costCode: '03-100', ot: 3, supervisor: 'Engr. Gonzales', status: 'Approved' },
        { employee: 'Miguel Aquino', project: 'PLDT Fiber Optic Cable Installation', date: '02/23/2026', hours: 9, costCode: '31-100', ot: 1, supervisor: 'Engr. Aquino', status: 'Approved' },
    ],

    // ── INSPECTIONS ──
    inspections: [
        { id: 'INS-2026-101', type: 'Concrete Foundation Test', project: 'DITO Cell Tower Network Phase 1', date: '02/22/2026', inspector: 'Engr. David Lim', result: 'Pass' },
        { id: 'INS-2026-102', type: 'Tower Steel Inspection', project: 'DITO Cell Tower Network Phase 1', date: '02/21/2026', inspector: 'Safety Off. Ramos', result: 'Conditional' },
        { id: 'INS-2026-103', type: 'Fiber Splice Test', project: 'Smart 5G Fiber Backbone Installation', date: '02/23/2026', inspector: 'Engr. Ana Reyes', result: 'Pass' },
        { id: 'INS-2026-104', type: 'Road Compaction Test', project: 'Tuguegarao Airport Access Road Widening', date: '02/20/2026', inspector: 'QA Lab', result: 'Fail' },
    ],

    // ── INCIDENTS ──
    incidents: [
        { id: 'INC-2026-005', project: 'DITO Cell Tower Network Phase 1', date: '02/18/2026', type: 'Near Miss', severity: 'Medium', status: 'Closed' },
        { id: 'INC-2026-006', project: 'Tuguegarao Airport Access Road Widening', date: '02/20/2026', type: 'First Aid', severity: 'Low', status: 'Under Investigation' },
    ],

    // ── SAFETY OBSERVATIONS ──
    safetyObs: [
        { id: 'SO-081', project: 'DITO Cell Tower Network Phase 1', hazard: 'Unsecured safety harness at tower', reportedBy: 'Foreman Cruz', date: '02/22/2026', action: 'Install additional anchor points', assignedTo: 'Safety Team', due: '02/23/2026', status: 'Completed' },
        { id: 'SO-082', project: 'Smart 5G Fiber Backbone Installation', hazard: 'Improper PPE usage near excavation', reportedBy: 'Engr. Villanueva', date: '02/23/2026', action: 'Toolbox talk & PPE enforcement', assignedTo: 'Site Supervisor', due: '02/24/2026', status: 'Open' },
        { id: 'SO-083', project: 'Tuguegarao Airport Access Road Widening', hazard: 'Unprotected trench crossing', reportedBy: 'Safety Off. Ramos', date: '02/21/2026', action: 'Install steel plates & barriers', assignedTo: 'Engr. Lopez', due: '02/22/2026', status: 'Overdue' },
    ],

    // ── RFIs ──
    rfis: [
        { id: 'RFI-2026-031', project: 'DITO Cell Tower Network Phase 1', subject: 'Clarification on tower foundation rebar spacing', from: 'Engr. Reyes', to: 'Structural Engr', sent: '02/18/2026', due: '02/25/2026', status: 'Open' },
        { id: 'RFI-2026-032', project: 'Smart 5G Fiber Backbone Installation', subject: 'Fiber route conflict with existing utilities', from: 'Fiber Coord', to: 'DPWH', sent: '02/20/2026', due: '02/27/2026', status: 'Open' },
        { id: 'RFI-2026-030', project: 'Tuguegarao Airport Access Road Widening', subject: 'Drainage pipe material substitution approval', from: 'Engr. Lopez', to: 'DPWH Design Team', sent: '02/10/2026', due: '02/17/2026', status: 'Overdue' },
        { id: 'RFI-2025-189', project: 'Globe Telco Hub Expansion', subject: 'Equipment room HVAC requirements', from: 'MEP Contractor', to: 'Globe Telecom', sent: '01/28/2026', due: '02/04/2026', status: 'Closed' },
    ],

    // ── SUBMITTALS ──
  submittals: [
        { id: 'SUB-2026-015', project: 'DITO Cell Tower Network Phase 1', desc: 'Tower structural drawings', spec: '05 12 00', submitted: '02/15/2026', reviewer: 'Structural Consultant', version: 'Rev 2', status: 'Approved' },
        { id: 'SUB-2026-016', project: 'Smart 5G Fiber Backbone Installation', desc: 'Fiber optic cable specifications', spec: '27 05 26', submitted: '02/20/2026', reviewer: 'Smart Tech Team', version: 'Rev 0', status: 'Under Review' },
        { id: 'SUB-2026-017', project: 'Converge Data Center Construction', desc: 'Fire alarm system layout', spec: '28 31 00', submitted: '02/22/2026', reviewer: 'Fire Marshall', version: 'Rev 1', status: 'Submitted' },
    ],

    // ── PRIME CONTRACTS ──
    primeContracts: [
        { id: 'PC-2025-001', project: 'DITO Cell Tower Network Phase 1', owner: 'DITO Telecommunity Corp', amount: 210000000, billed: 138000000, retainage: 13800000, status: 'Active' },
        { id: 'PC-2025-002', project: 'Smart 5G Fiber Backbone Installation', owner: 'Smart Communications Inc', amount: 365000000, billed: 182000000, retainage: 18200000, status: 'Active' },
        { id: 'PC-2024-003', project: 'Tuguegarao Airport Access Road Widening', owner: 'DPWH Region 02', amount: 625000000, billed: 530000000, retainage: 53000000, status: 'Active' },
        { id: 'PC-2025-004', project: 'Converge Data Center Construction', owner: 'Converge ICT Solutions', amount: 480000000, billed: 96000000, retainage: 9600000, status: 'Active' },
    ],

    // ── SUBCONTRACTS ──
    subContracts: [
        { id: 'SC-2025-011', subcontractor: 'PhilSteel Tower Erectors Inc', scope: 'Cell Tower Steel Erection', amount: 45000000, paid: 28000000, insurance: 'Valid to 12/2026', status: 'Active' },
        { id: 'SC-2025-012', subcontractor: 'FiberLink Installation Co', scope: 'Fiber Optic Cable Laying', amount: 18500000, paid: 9200000, insurance: 'Valid to 06/2026', status: 'Active' },
        { id: 'SC-2025-013', subcontractor: 'PowerGrid Electrical', scope: 'Telco Power Systems', amount: 32000000, paid: 8000000, insurance: 'Valid to 09/2026', status: 'Active' },
        { id: 'SC-2025-014', subcontractor: 'CagayanPave Inc', scope: 'Asphalt Paving', amount: 65000000, paid: 55000000, insurance: 'Valid to 03/2026', status: 'Expiring Soon' },
    ],

    // ── RECEIVABLES ──
    receivables: [
        { id: 'PA-2026-012', project: 'DITO Cell Tower Network Phase 1', period: 'Jan 2026', amount: 15500000, retainage: 1550000, net: 13950000, status: 'Submitted' },
        { id: 'PA-2026-013', project: 'Smart 5G Fiber Backbone Installation', period: 'Jan 2026', amount: 22000000, retainage: 2200000, net: 19800000, status: 'Approved' },
        { id: 'PA-2026-014', project: 'Tuguegarao Airport Access Road Widening', period: 'Jan 2026', amount: 45000000, retainage: 4500000, net: 40500000, status: 'Paid' },
        { id: 'PA-2026-015', project: 'Converge Data Center Construction', period: 'Jan 2026', amount: 12000000, retainage: 1200000, net: 10800000, status: 'Overdue' },
    ],

    // ── PAYABLES ──
    payables: [
        { id: 'VP-2026-034', subcontractor: 'PhilSteel Tower Erectors Inc', project: 'DITO Cell Tower Network Phase 1', amount: 8500000, due: '03/05/2026', lienWaiver: 'Received', status: 'Approved' },
        { id: 'VP-2026-035', subcontractor: 'FiberLink Installation Co', project: 'Smart 5G Fiber Backbone Installation', amount: 3200000, due: '03/10/2026', lienWaiver: 'Pending', status: 'Pending' },
        { id: 'VP-2026-036', subcontractor: 'CagayanPave Inc', project: 'Tuguegarao Airport Access Road Widening', amount: 12000000, due: '02/28/2026', lienWaiver: 'Received', status: 'Overdue' },
    ],

    // ── RISK REGISTER ──
    risks: [
        { id: 'RSK-001', project: 'Tuguegarao Airport Access Road Widening', category: 'Schedule', desc: 'Typhoon season delays (June-Nov)', probability: 'High', impact: 'High', score: 9, mitigation: 'Accelerate earthworks before June; maintain weather contingency budget', owner: 'Engr. dela Cruz', status: 'Active' },
        { id: 'RSK-002', project: 'Radio Base Station Civil Works', category: 'Financial', desc: 'Steel price volatility exceeding escalation clause', probability: 'Medium', impact: 'High', score: 6, mitigation: 'Lock in prices via forward contracts with SteelAsia', owner: 'Procurement Mgr', status: 'Active' },
        { id: 'RSK-003', project: 'DITO Cell Tower Network Phase 1', category: 'Technical', desc: 'Soil bearing capacity lower than design assumptions', probability: 'Low', impact: 'Critical', score: 4, mitigation: 'Additional geotechnical tests; redesign tower foundation if needed', owner: 'Geotech Engr', status: 'Mitigated' },
        { id: 'RSK-004', project: 'Drainage System Upgrade Project', category: 'Environmental', desc: 'ECC renewal delay from DENR', probability: 'Medium', impact: 'Medium', score: 4, mitigation: 'Early filing; engage DENR liaison officer', owner: 'Compliance Team', status: 'Active' },
        { id: 'RSK-005', project: 'Converge Data Center Construction', category: 'Political', desc: 'LGU permit opposition from local community', probability: 'High', impact: 'Critical', score: 12, mitigation: 'Community engagement program; CSR initiatives', owner: 'External Affairs', status: 'Active' },
    ],

    // ── DOCUMENTS ──
    documents: [
        { id: 'DOC-4521', title: 'Tower Structural Plans - DITO Network', category: 'Drawings', project: 'DITO Cell Tower Network Phase 1', rev: 'Rev 5', uploadedBy: 'Engr. Reyes', date: '02/20/2026', size: '45.2 MB' },
        { id: 'DOC-4522', title: 'Geotechnical Report - Fiber Route', category: 'Reports', project: 'Smart 5G Fiber Backbone Installation', rev: 'Rev 1', uploadedBy: 'Geotech Lab', date: '02/18/2026', size: '12.8 MB' },
        { id: 'DOC-4523', title: 'Environmental Compliance Certificate', category: 'Permits', project: 'Drainage System Upgrade Project', rev: 'Original', uploadedBy: 'Compliance', date: '01/15/2026', size: '2.1 MB' },
        { id: 'DOC-4524', title: 'Telco Equipment Room MEP Drawings', category: 'Drawings', project: 'Globe Telco Hub Expansion', rev: 'Rev 3', uploadedBy: 'MEP Coordinator', date: '02/22/2026', size: '38.5 MB' },
        { id: 'DOC-4525', title: 'Daily Progress Photos - Feb 2026', category: 'Photos', project: 'Tuguegarao Airport Access Road Widening', rev: '-', uploadedBy: 'Field Engineer', date: '02/23/2026', size: '156 MB' },
        { id: 'DOC-4526', title: 'Cell Tower Permit No. BP-2025-1234', category: 'Permits', project: 'DITO Cell Tower Network Phase 1', rev: 'Original', uploadedBy: 'Admin', date: '06/01/2025', size: '1.5 MB' },
    ],

    // ── TRANSMITTALS ──
    transmittals: [
        { id: 'TRN-2026-045', to: 'DITO Telecommunity Corp', project: 'DITO Cell Tower Network Phase 1', desc: 'Monthly Progress Report - January 2026', docs: 3, sent: '02/05/2026', ack: 'Yes' },
        { id: 'TRN-2026-046', to: 'DPWH Cagayan District', project: 'Tuguegarao Airport Access Road Widening', desc: 'Variation Order Supporting Documents', docs: 8, sent: '02/15/2026', ack: 'Pending' },
        { id: 'TRN-2026-047', to: 'Smart Communications Inc', project: 'Smart 5G Fiber Backbone Installation', desc: 'Revised Fiber Route Drawings', docs: 12, sent: '02/20/2026', ack: 'No' },
    ],

    // ── CLASHES ──
    clashes: [
        { id: 'CLH-001', discA: 'Structural', discB: 'HVAC', type: 'Hard Clash', location: 'Floor 8, Grid C-D/3-4', severity: 'High', assignedTo: 'MEP Coordinator', status: 'Open' },
        { id: 'CLH-002', discA: 'Plumbing', discB: 'Electrical', type: 'Hard Clash', location: 'Floor 3, Grid A-B/7', severity: 'Medium', assignedTo: 'MEP Coordinator', status: 'Resolved' },
        { id: 'CLH-003', discA: 'Structural', discB: 'Fire Protection', type: 'Clearance', location: 'Basement 1, Grid E/2-3', severity: 'Low', assignedTo: 'Fire Protection Eng', status: 'Open' },
    ],

    // ── BIM ELEMENTS ──
    bimElements: [
        { id: 'ELM-001', category: 'Column', level: 'Floor 15', material: 'Concrete C40', wbs: '1.3', cost: 285000, status: 'In Progress' },
        { id: 'ELM-002', category: 'Beam', level: 'Floor 14', material: 'Concrete C40', wbs: '1.3', cost: 192000, status: 'Completed' },
        { id: 'ELM-003', category: 'Slab', level: 'Floor 14', material: 'Concrete C30', wbs: '1.3', cost: 450000, status: 'Completed' },
        { id: 'ELM-004', category: 'Wall', level: 'Floor 10', material: 'CMU Block', wbs: '1.3', cost: 125000, status: 'Completed' },
        { id: 'ELM-005', category: 'HVAC Duct', level: 'Floor 8', material: 'Galvanized Steel', wbs: '1.5', cost: 380000, status: 'In Progress' },
        { id: 'ELM-006', category: 'Pipe', level: 'Floor 5', material: 'PVC Schedule 40', wbs: '1.5', cost: 95000, status: 'Completed' },
        { id: 'ELM-007', category: 'Curtain Wall', level: 'Floor 1-5', material: 'Aluminum/Glass', wbs: '1.6', cost: 1250000, status: 'Not Started' },
        { id: 'ELM-008', category: 'Foundation', level: 'Basement 2', material: 'Concrete C50', wbs: '1.2', cost: 890000, status: 'Completed' },
    ],

    // ── EQUIPMENT ──
    equipment: [
        { id: 'EQ-001', type: 'Excavator', make: 'Komatsu PC200-10', location: 'DITO Cell Tower Network Phase 1', hours: 4520, gps: 'Online', nextPM: '03/01/2026', status: 'In Service' },
        { id: 'EQ-002', type: 'Tower Crane', make: 'Liebherr 280 EC-H', location: 'DITO Cell Tower Network Phase 1', hours: 3200, gps: 'Online', nextPM: '03/15/2026', status: 'In Service' },
        { id: 'EQ-003', type: 'Dump Truck', make: 'Hino 700 Series', location: 'Tuguegarao Airport Access Road Widening', hours: 6100, gps: 'Online', nextPM: '02/28/2026', status: 'In Service' },
        { id: 'EQ-004', type: 'Concrete Mixer', make: 'Isuzu 6-Wheeler', location: 'Smart 5G Fiber Backbone Installation', hours: 2800, gps: 'Online', nextPM: '04/01/2026', status: 'In Service' },
        { id: 'EQ-005', type: 'Bulldozer', make: 'Caterpillar D6T', location: 'Drainage System Upgrade Project', hours: 5400, gps: 'Online', nextPM: '03/10/2026', status: 'In Service' },
        { id: 'EQ-006', type: 'Crane', make: 'Tadano GR-300EX', location: 'Yard - Valenzuela', hours: 7200, gps: 'Offline', nextPM: '02/25/2026', status: 'Under Maintenance' },
        { id: 'EQ-007', type: 'Generator', make: 'Denyo DCA-600SPK', location: 'Globe Telco Hub Expansion', hours: 1500, gps: 'Online', nextPM: '05/01/2026', status: 'In Service' },
        { id: 'EQ-008', type: 'Compactor', make: 'Sakai SV520D', location: 'Tuguegarao Airport Access Road Widening', hours: 3800, gps: 'Online', nextPM: '03/05/2026', status: 'In Service' },
        { id: 'EQ-009', type: 'Backhoe Loader', make: 'JCB 3CX', location: 'Yard - Valenzuela', hours: 4900, gps: 'Offline', nextPM: 'Overdue', status: 'Under Maintenance' },
    ],

    // ── MAINTENANCE ──
    maintenance: [
        { id: 'WO-2026-101', equipment: 'Tadano GR-300EX (EQ-006)', type: 'Preventive', desc: 'Hydraulic oil change & filter replacement', scheduled: '02/24/2026', tech: 'Mech. Santos', cost: 45000, status: 'In Progress' },
        { id: 'WO-2026-102', equipment: 'JCB 3CX (EQ-009)', type: 'Corrective', desc: 'Transmission repair - gear linkage', scheduled: '02/23/2026', tech: 'Mech. Ramos', cost: 125000, status: 'In Progress' },
        { id: 'WO-2026-100', equipment: 'Hino 700 (EQ-003)', type: 'Preventive', desc: 'Engine oil change, tire rotation', scheduled: '02/28/2026', tech: 'Mech. Cruz', cost: 32000, status: 'Scheduled' },
        { id: 'WO-2026-098', equipment: 'Komatsu PC200 (EQ-001)', type: 'Preventive', desc: 'Track tension adjustment & greasing', scheduled: '03/01/2026', tech: 'Mech. Santos', cost: 18000, status: 'Scheduled' },
    ],

    // ── RESERVATIONS ──
    reservations: [
        { id: 'RES-001', equipment: 'Tadano GR-300EX', project: 'Globe Telco Hub Expansion', from: '03/01/2026', to: '03/30/2026', requestedBy: 'Engr. Gonzales', status: 'Confirmed' },
        { id: 'RES-002', equipment: 'Caterpillar D6T', project: 'Converge Data Center Construction', from: '04/01/2026', to: '06/30/2026', requestedBy: 'Engr. Torres', status: 'Pending' },
        { id: 'RES-003', equipment: 'Komatsu PC200-10', project: 'Radio Base Station Civil Works', from: '05/01/2026', to: '07/31/2026', requestedBy: 'Engr. P. Reyes', status: 'Pending' },
    ],

    // ── USERS ──
    users: [
        { id: 'U-001', name: 'Admin KDChavit', email: 'admin@kdchavit.com.ph', role: 'System Administrator', dept: 'IT', projects: 'All', lastLogin: '02/23/2026 08:15', status: 'Active' },
        { id: 'U-002', name: 'Engr. Marco Reyes', email: 'marco.reyes@kdchavit.com.ph', role: 'Project Manager', dept: 'Engineering', projects: 'Skyline Tower', lastLogin: '02/23/2026 07:30', status: 'Active' },
        { id: 'U-003', name: 'Engr. Sarah Villanueva', email: 'sarah.v@kdchavit.com.ph', role: 'Project Manager', dept: 'Engineering', projects: 'BGC Residences', lastLogin: '02/23/2026 07:45', status: 'Active' },
        { id: 'U-004', name: 'Engr. James dela Cruz', email: 'james.dc@kdchavit.com.ph', role: 'Project Manager', dept: 'Operations', projects: 'NLEX Extension', lastLogin: '02/22/2026 18:20', status: 'Active' },
        { id: 'U-005', name: 'Maria Santos', email: 'maria.santos@kdchavit.com.ph', role: 'Accountant', dept: 'Finance', projects: 'All', lastLogin: '02/23/2026 08:00', status: 'Active' },
        { id: 'U-006', name: 'Roberto Ramos', email: 'r.ramos@kdchavit.com.ph', role: 'Safety Officer', dept: 'Safety', projects: 'NLEX, Skyline', lastLogin: '02/22/2026 16:00', status: 'Active' },
        { id: 'U-007', name: 'Foreman Juan Cruz', email: 'j.cruz@kdchavit.com.ph', role: 'Foreman', dept: 'Operations', projects: 'Skyline Tower', lastLogin: '02/23/2026 06:00', status: 'Active' },
        { id: 'U-008', name: 'CFO Ricardo Tan', email: 'r.tan@kdchavit.com.ph', role: 'CFO', dept: 'Executive', projects: 'All', lastLogin: '02/21/2026 14:30', status: 'Active' },
    ],

    // ── COMPLIANCE ──
    compliance: [
        { item: 'PCAB License (AAA)', type: 'License', expiry: '12/31/2026', status: 'Valid' },
        { item: 'Contractor\'s All Risk Insurance', type: 'Insurance', expiry: '06/30/2026', status: 'Valid' },
        { item: 'ECC - Davao Coastal Road', type: 'Permit', expiry: '03/15/2026', status: 'Expiring Soon' },
        { item: 'DOLE Safety Permit - Skyline Tower', type: 'Permit', expiry: '05/01/2026', status: 'Valid' },
        { item: 'BIR Tax Clearance', type: 'Tax', expiry: '04/15/2026', status: 'Valid' },
        { item: 'Heavy Equipment Registration', type: 'Registration', expiry: '02/28/2026', status: 'Expiring Soon' },
        { item: 'PhilHealth Employer Registration', type: 'Compliance', expiry: '12/31/2026', status: 'Valid' },
    ],

    // ── AUDIT LOG ──
    auditLog: [
        { timestamp: '02/23/2026 08:15:22', user: 'Admin KDChavit', action: 'Login', module: 'Authentication', details: 'Successful login', ip: '192.168.1.10' },
        { timestamp: '02/23/2026 08:20:45', user: 'Engr. Marco Reyes', action: 'Update', module: 'Daily Report', details: 'Submitted daily report for Skyline Tower', ip: '10.0.5.22' },
        { timestamp: '02/23/2026 07:55:11', user: 'Maria Santos', action: 'Create', module: 'Pay Application', details: 'Generated PA-2026-016 for BGC Residences', ip: '192.168.1.45' },
        { timestamp: '02/22/2026 16:30:00', user: 'Engr. James dela Cruz', action: 'Approve', module: 'Change Order', details: 'Recommended CO-002 for DPWH review', ip: '10.0.8.15' },
        { timestamp: '02/22/2026 14:12:33', user: 'Roberto Ramos', action: 'Create', module: 'Safety Observation', details: 'Logged SO-083 unprotected trench', ip: '10.0.5.30' },
        { timestamp: '02/22/2026 10:00:00', user: 'CFO Ricardo Tan', action: 'Export', module: 'Financial Reports', details: 'Exported Q4 2025 financial summary', ip: '192.168.1.8' },
    ],

    // ── INTEGRATIONS ──
    integrations: [
        { name: 'Microsoft Project', desc: 'CPM scheduling data sync', icon: 'fas fa-calendar-alt', color: '#217346', status: 'Connected' },
        { name: 'AutoDesk BIM 360', desc: '3D model & clash detection', icon: 'fas fa-cube', color: '#0696D7', status: 'Connected' },
        { name: 'SAP Business One', desc: 'ERP financial data exchange', icon: 'fas fa-database', color: '#008FD3', status: 'Connected' },
        { name: 'QuickBooks PH', desc: 'Accounting & payroll integration', icon: 'fas fa-file-invoice-dollar', color: '#2CA01C', status: 'Disconnected' },
        { name: 'GPS Fleet Tracker', desc: 'Real-time equipment telematics', icon: 'fas fa-satellite-dish', color: '#e74c3c', status: 'Connected' },
        { name: 'BIR eFPS', desc: 'Electronic tax filing', icon: 'fas fa-landmark', color: '#1a5276', status: 'Connected' },
        { name: 'PhilGEPS', desc: 'Government procurement portal', icon: 'fas fa-gavel', color: '#8e44ad', status: 'Connected' },
        { name: 'Google Workspace', desc: 'Email, Drive & Calendar sync', icon: 'fab fa-google', color: '#4285F4', status: 'Connected' },
    ],

    // ── SAFETY HEATMAP ──
    safetyHeatmap: [
        { site: 'DITO Cell Tower Network Phase 1', incidents: 2, level: 'yellow' },
        { site: 'Smart 5G Fiber Backbone Installation', incidents: 0, level: 'green' },
        { site: 'Tuguegarao Airport Access Road Widening', incidents: 3, level: 'orange' },
        { site: 'Converge Data Center Construction', incidents: 0, level: 'green' },
        { site: 'Globe Telco Hub Expansion', incidents: 1, level: 'yellow' },
        { site: 'Drainage System Upgrade Project', incidents: 0, level: 'green' },
        { site: 'Cell Tower Foundation Works', incidents: 0, level: 'green' },
        { site: 'Radio Base Station Civil Works', incidents: 4, level: 'red' },
    ],

    // ── AT-RISK PROJECTS ──
    riskProjects: [
        { project: 'Tuguegarao Airport Access Road Widening', location: 'Tuguegarao City, Cagayan', budget: '₱890M', cpi: 0.98, spi: 0.89, risk: 'High', recommendation: 'Deploy additional crews; request 45-day extension' },
        { project: 'Radio Base Station Civil Works', location: 'Caritan Norte, Tuguegarao', budget: '₱1.2B', cpi: 0.95, spi: 0.88, risk: 'High', recommendation: 'Escalate equipment delivery delays to Globe Telecom' },
        { project: 'Drainage System Upgrade Project', location: 'Pengue-Ruyu, Tuguegarao', budget: '₱750M', cpi: 1.02, spi: 0.94, risk: 'Medium', recommendation: 'Accelerate excavation material procurement' },
    ],

    // ── CHART DATA ──
    chartData: {
        projectStatus: {
            labels: ['On Track', 'At Risk', 'Delayed', 'Closeout'],
            data: [7, 2, 2, 1],
            colors: ['#27ae60', '#f39c12', '#e74c3c', '#3498db']
        },
        monthlyRevenue: {
            labels: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'],
            revenue: [38.5, 42.1, 45.8, 39.2, 48.3, 44.6],
            expenses: [32.1, 35.4, 38.2, 33.8, 40.1, 37.5]
        },
        budgetActual: {
            labels: ['DITO Tower', 'Smart Fiber', 'Airport Rd', 'Converge DC', 'Globe Hub', 'Drainage'],
            budget: [185, 320, 890, 420, 245, 750],
            actual: [125.8, 166.4, 338.2, 92.4, 225.4, 60]
        },
        evm: {
            labels: ['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'],
            pv: [120, 180, 260, 350, 440, 530, 620],
            ev: [115, 175, 250, 340, 425, 510, 598],
            ac: [118, 178, 258, 345, 432, 520, 608]
        }
    },

    // ── NOTIFICATIONS ──
    notifications: [
        { id: 1, type: 'approval', title: 'Change Order Approval Required', msg: 'CO-2026-012 for DITO Cell Tower Network Phase 1 needs your approval', project: 'DITO Cell Tower Network Phase 1', time: '10 minutes ago', read: false, priority: 'high' },
        { id: 2, type: 'alert', title: 'Safety Incident Reported', msg: 'Minor incident at Smart Fiber project - report filed', project: 'Smart 5G Fiber Backbone Installation', time: '2 hours ago', read: false, priority: 'high' },
        { id: 3, type: 'update', title: 'Project Milestone Completed', msg: 'Telco hub expansion completed ahead of schedule', project: 'Globe Telco Hub Expansion', time: '5 hours ago', read: false, priority: 'normal' },
        { id: 4, type: 'document', title: 'New Documents Uploaded', msg: '8 new shop drawings uploaded for review', project: 'Tuguegarao Airport Access Road Widening', time: '1 day ago', read: true, priority: 'normal' },
        { id: 5, type: 'system', title: 'Weekly Report Generated', msg: 'Week 8 consolidated report is ready for review', project: 'All Projects', time: '2 days ago', read: true, priority: 'low' },
        { id: 6, type: 'approval', title: 'RFI Response Needed', msg: 'RFI-2026-034 awaiting your technical response', project: 'Drainage System Upgrade Project', time: '3 days ago', read: true, priority: 'normal' },
        { id: 7, type: 'alert', title: 'Budget Threshold Alert', msg: 'Project approaching 80% budget utilization', project: 'Converge Data Center Construction', time: '4 days ago', read: true, priority: 'high' },
    ],

    // ── MESSAGES ──
    messages: [
        { id: 1, from: 'Engr. Marco Reyes', subject: 'Urgent: Material Delivery Delay', body: 'Hi, the concrete delivery for tomorrow has been postponed to Wednesday due to supplier issues. We need to adjust the pour schedule accordingly. Can we meet this afternoon to discuss the revised timeline?', time: '30 minutes ago', read: false, priority: true },
        { id: 2, from: 'Engr. Sarah Villanueva', subject: 'Smart Fiber - Weekly Progress Update', body: 'Good morning! Attached is the weekly progress report for Smart 5G Fiber Backbone Installation. We\'ve completed 12% this week, maintaining our schedule. Please review and let me know if you need any clarifications.', time: '2 hours ago', read: false, priority: false },
        { id: 3, from: 'Admin Team', subject: 'Reminder: Monthly Safety Training', body: 'This is a reminder that the monthly safety training is scheduled for Friday, February 28 at 2:00 PM. All site supervisors and project managers must attend. Location: Main Office Conference Room.', time: '1 day ago', read: false, priority: false },
        { id: 4, from: 'Engr. James dela Cruz', subject: 'Airport Road - QA Inspection Results', body: 'The QA inspection for the airport access road has been completed. Overall results are satisfactory with minor observations on joint sealing. Full report will be uploaded to the document management system by EOD.', time: '2 days ago', read: true, priority: false },
        { id: 5, from: 'Engr. Liza Santos', subject: 'Globe Hub - Punch List Items', body: 'We\'re down to 23 punch list items. Targeting completion by March 5. MEP team is working on final fixes. Will send updated list tomorrow morning.', time: '3 days ago', read: true, priority: false },
        { id: 6, from: 'Engr. Ramon Gonzales', subject: 'Converge DC - Equipment Rental Quote', body: 'Received three quotes for the tower crane rental. Best offer is from Pacific Equipment at ₱850K/month. Need approval to proceed. Quote valid until February 28.', time: '4 days ago', read: true, priority: false },
    ]
};
