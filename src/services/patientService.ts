// typescript
// Mock Service
export interface Appointment {
    id: number;
    date: string;
    type: string;
    provider: string;
    status: 'Scheduled' | 'Completed' | 'Cancelled';
    notes?: string;
}

export interface Report {
    id: number;
    title: string;
    date: string;
    type: 'Lab' | 'Imaging' | 'Prescription' | 'Note';
    url: string;
    summary?: string;
}

// --- CLINICAL DOMAIN ---
export interface AllergyIntolerance {
    id: string;
    substance: string;
    verificationStatus: 'unconfirmed' | 'confirmed' | 'refuted' | 'entered-in-error';
    criticality: 'low' | 'high' | 'unable-to-assess';
    reaction?: {
        manifestation: string;
        severity: 'mild' | 'moderate' | 'severe';
    }[];
    recordedDate?: string;
}

export interface Condition { // Problem List
    id: string;
    clinicalStatus: 'active' | 'recurrence' | 'relapse' | 'inactive' | 'remission' | 'resolved';
    verificationStatus: 'unconfirmed' | 'provisional' | 'differential' | 'confirmed';
    code: string; // Diagnosis code/name
    onsetDateTime?: string;
    recordedDate?: string;
}

export interface Procedure {
    id: string;
    status: 'preparation' | 'in-progress' | 'not-done' | 'on-hold' | 'stopped' | 'completed' | 'entered-in-error' | 'unknown';
    code: string; // Procedure name
    performedDateTime?: string;
    performer?: string;
}

export interface FamilyMemberHistory {
    id: string;
    relationship: string;
    sex: string;
    condition: {
        code: string;
        outcome?: string;
    }[];
}

export interface RiskAssessment {
    id: string;
    status: 'registered' | 'preliminary' | 'final' | 'amended' | 'corrected' | 'cancelled';
    code: string; // Cardiovascular risk, etc.
    occurrenceDateTime?: string;
    prediction: {
        outcome: string;
        probabilityDecimal?: number;
        qualitativeRisk?: string;
    }[];
}

// --- DIAGNOSTICS DOMAIN ---
export interface Observation {
    id: string;
    status: 'registered' | 'preliminary' | 'final' | 'amended';
    category?: string; // e.g., 'vital-signs' | 'laboratory'
    code: string; // Test name
    effectiveDateTime?: string;
    valueString?: string;
    valueQuantity?: {
        value: number;
        unit: string;
    };
    referenceRange?: string;
}

export interface DiagnosticReport {
    id: string;
    status: 'registered' | 'partial' | 'preliminary' | 'final';
    title: string; // Report title (Display friendly)
    code: string; // Report code (LOINC etc)
    effectiveDateTime?: string;
    issued?: string;
    performer?: string;
    result?: Observation[]; // Linked Observations
    presentedForm?: string; // URL to PDF
}

export interface ImagingStudy {
    id: string;
    identifier: string;
    status: 'registered' | 'available' | 'cancelled' | 'entered-in-error' | 'unknown';
    modality: string | string[]; // CT, MRI, X-ray
    subject: string;
    started?: string;
    numberOfSeries?: number;
    numberOfInstances?: number;
    description?: string;
}

// --- MEDICATIONS DOMAIN ---
export interface MedicationRequest {
    id: string;
    status: 'active' | 'completed' | 'cancelled' | 'entered-in-error' | 'draft' | 'unknown';
    intent: 'order' | 'plan' | 'proposal' | 'original-order' | 'reflex-order' | 'filler-order' | 'instance-order' | 'option';
    medicationCodeableConcept: string; // Drug name
    dosageInstruction?: {
        text: string;
        timing?: string;
    }[];
    authoredOn?: string;
    requester?: string;
}

export interface MedicationAdministration {
    id: string;
    status: 'in-progress' | 'not-done' | 'on-hold' | 'completed' | 'entered-in-error' | 'stopped' | 'unknown';
    medicationCodeableConcept: string;
    effectiveDateTime: string;
    dosage?: {
        text: string;
        dose?: { value: number; unit: string };
    };
}

export interface Immunization {
    id: string;
    status: 'completed' | 'entered-in-error' | 'not-done';
    vaccineCode: string;
    occurrenceDateTime: string;
    primarySource?: boolean;
}

// --- WORKFLOW DOMAIN ---
export interface CarePlan {
    id: string;
    status: 'active' | 'completed' | 'revoked';
    intent: 'plan' | 'proposal';
    title: string;
    description?: string;
    period?: { start: string; end?: string };
    activity?: {
        detail: {
            code?: string;
            status: string;
            scheduledString?: string;
        };
    }[];
}

export interface Goal {
    id: string;
    lifecycleStatus: 'proposed' | 'planned' | 'accepted' | 'active' | 'on-hold' | 'completed' | 'cancelled' | 'entered-in-error' | 'rejected';
    description: string;
    target?: {
        dueDate?: string;
        detailString?: string;
    }[];
}

export interface ServiceRequest { // Referrals / Orders
    id: string;
    status: 'draft' | 'active' | 'on-hold' | 'revoked' | 'completed' | 'entered-in-error' | 'unknown';
    intent: 'order' | 'plan';
    code: string; // Service requested
    requester?: string;
    occurrenceDateTime?: string;
}

export interface Task {
    id: string;
    status: 'draft' | 'requested' | 'received' | 'accepted' | 'rejected' | 'ready' | 'cancelled' | 'in-progress' | 'on-hold' | 'failed' | 'completed' | 'entered-in-error';
    intent: 'order' | 'plan';
    description?: string;
    for?: string; // Patient reference
    executionPeriod?: { start?: string; end?: string };
}

// --- FINANCIAL DOMAIN ---
export interface Coverage { // Insurance
    id: string;
    status: 'active' | 'cancelled' | 'draft' | 'entered-in-error';
    subscriberId?: string;
    beneficiary: string;
    payor: string; // Insurance Company
    period?: { start: string; end?: string };
}

export interface Claim {
    id: string;
    status: 'active' | 'cancelled' | 'draft' | 'entered-in-error';
    type: string; // institutional | oral | pharmacy | professional | vision
    billablePeriod?: { start: string; end?: string };
    created: string;
    provider: string;
    total?: { value: number; currency: string };
}

export interface Invoice {
    id: string;
    status: 'draft' | 'issued' | 'balanced' | 'cancelled' | 'entered-in-error';
    date?: string;
    totalGross?: { value: number; currency: string };
    totalNet?: { value: number; currency: string };
}

export interface ClinicalData {
    allergies: AllergyIntolerance[];
    problems: Condition[];
    procedures: Procedure[];
    familyHistory: FamilyMemberHistory[];
    riskAssessments: RiskAssessment[];
}

export interface VitalsTrend {
    date: string;
    systolic: number;
    diastolic: number;
    heartRate: number;
}

export interface CareTeamMember {
    id: number;
    name: string;
    role: string;
    avatarUrl?: string;
}

export interface TimelineEvent {
    id: number;
    date: string;
    title: string;
    description: string;
    type: 'visit' | 'lab' | 'procedure' | 'medication';
}

export interface Patient {
    id: number;
    identifier: string; // MRN or other ID
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    dob: string;
    gender: 'Male' | 'Female' | 'Other';
    bloodType: string;
    avatarUrl?: string;
    lastVisit: string;
    status: 'Active' | 'Inactive';
    condition: string;

    // Demographics (FHIR)
    address?: {
        line: string;
        city: string;
        state: string;
        postalCode: string;
    };
    maritalStatus?: string;
    communication?: {
        language: string;
        preferred: boolean;
    };
    generalPractitioner?: string;
    managingOrganization?: string;

    // Clinical Domain
    clinicalData: ClinicalData;

    // Medications Domain
    medications: {
        requests: MedicationRequest[];
        administrations: MedicationAdministration[];
        immunizations: Immunization[];
    };

    // Diagnostics Domain
    diagnostics: {
        observations: Observation[];
        reports: DiagnosticReport[];
        imaging: ImagingStudy[];
    };

    // Workflow Domain
    workflow: {
        appointments: Appointment[]; // Keeping existing simple Appointment for now, could map to FHIR
        tasks: Task[];
        carePlans: CarePlan[];
        serviceRequests: ServiceRequest[];
        goals: Goal[];
    };

    // Financial Domain
    financial: {
        coverage: Coverage[];
        claims: Claim[];
        invoices: Invoice[];
    };

    // New fields for charts and timeline (Feature specific View Models, kept for UI convenience)
    vitals?: { // Snapshot for header
        bp: string;
        heartRate: string;
        temp: string;
        weight: string;
    };
    vitalsHistory?: VitalsTrend[]; // For Chart
    careTeam?: CareTeamMember[];
    timeline?: TimelineEvent[]; // For Timeline UI
}

// --- MOCK DATA GENERATION ---

// Helpers
const getRandomElement = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const getRandomSubset = <T>(arr: T[], max: number): T[] => {
    const shuffle = [...arr].sort(() => 0.5 - Math.random());
    return shuffle.slice(0, Math.floor(Math.random() * max) + 1);
};
const getRandomDate = (start: Date, end: Date) => new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime())).toISOString().split('T')[0];

const firstNames = ['James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda', 'William', 'Elizabeth', 'David', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica', 'Thomas', 'Sarah', 'Charles', 'Karen', 'Christopher', 'Lisa', 'Daniel', 'Nancy', 'Paul', 'Betty', 'Mark', 'Margaret', 'Donald', 'Sandra', 'George', 'Ashley', 'Kenneth', 'Kimberly', 'Steven', 'Emily', 'Edward', 'Donna', 'Brian', 'Michelle', 'Ronald', 'Carol', 'Anthony', 'Amanda', 'Kevin', 'Melissa', 'Jason', 'Deborah', 'Jeff', 'Stephanie'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker', 'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores', 'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell', 'Carter', 'Roberts'];
const practitioners = ['Dr. Julius Hibbert', 'Dr. Nick Riviera', 'Dr. Gregory House', 'Dr. Meredith Grey', 'Dr. John Dorian', 'Dr. Lisa Cuddy', 'Dr. Perry Cox', 'Dr. Stephen Strange', 'Dr. Leonard McCoy', 'Dr. Beverly Crusher', 'Dr. Miranda Bailey', 'Dr. Derek Shepherd'];
const organizations = ['Springfield General', 'Shelbyville Hospital', 'Capital City Medical', 'Evergreen Clinic', 'Pine Hallow Medical Center', 'Sacred Heart Hospital', 'Princeton-Plainsboro', 'Grey Sloan Memorial'];

// Correlated Medical Knowledge Base
interface ConditionProfile {
    name: string;
    meds: string[];
    labs: string[];
    procedures: string[];
}

const medicalProfiles: ConditionProfile[] = [
    {
        name: 'Essential Hypertension',
        meds: ['Lisinopril 10mg', 'Amlodipine 5mg', 'Losartan 50mg', 'Hydrochlorothiazide 12.5mg'],
        labs: ['Lipid Panel', 'Basic Metabolic Panel', 'Urinalysis'],
        procedures: ['Electrocardiogram (ECG)', 'Echocardiogram']
    },
    {
        name: 'Type 2 Diabetes Mellitus',
        meds: ['Metformin 500mg', 'Insulin Glargine', 'Glipizide 5mg', 'Semaglutide'],
        labs: ['Hemoglobin A1c', 'Comprehensive Metabolic Panel', 'Microalbumin'],
        procedures: ['Retinal Eye Exam', 'Foot Exam']
    },
    {
        name: 'Asthma',
        meds: ['Albuterol Inhaler', 'Fluticasone Propionate', 'Montelukast 10mg'],
        labs: ['Spirometry', 'Allergy Panel'],
        procedures: ['Chest X-Ray', 'Pulmonary Function Test']
    },
    {
        name: 'Hyperlipidemia',
        meds: ['Atorvastatin 20mg', 'Rosuvastatin 10mg', 'Simvastatin'],
        labs: ['Lipid Panel', 'Liver Function Tests'],
        procedures: []
    },
    {
        name: 'Osteoarthritis',
        meds: ['Naproxen 500mg', 'Celecoxib 200mg', 'Acetaminophen'],
        labs: ['Erythrocyte Sedimentation Rate (ESR)', 'C-Reactive Protein'],
        procedures: ['Joint Injection', 'Physical Therapy']
    },
    {
        name: 'Major Depressive Disorder',
        meds: ['Sertraline 50mg', 'Fluoxetine 20mg', 'Escitalopram 10mg', 'Bupropion'],
        labs: ['Thyroid Stimulating Hormone (TSH)', 'Vitamin B12'],
        procedures: ['Psychiatric Evaluation', 'CBT Therapy Session']
    },
    {
        name: 'Chronic Obstructive Pulmonary Disease',
        meds: ['Tiotropium 18mcg', 'Albuterol/Ipratropium', 'Budesonide'],
        labs: ['Arterial Blood Gas', 'Alpha-1 Antitrypsin'],
        procedures: ['Chest X-Ray', 'CT Chest']
    }
];

const commonAllergies = ['Penicillin', 'Sulfa Drugs', 'Peanuts', 'Latex', 'Shellfish', 'Eggs', 'Milk', 'Dust Mites', 'Pollen', 'Cats'];
const vaccines = ['Influenza Virus Vaccine', 'Tdap', 'MMR', 'Pneumococcal 13', 'Varicella', 'COVID-19 mRNA', 'Zoster', 'Hepatitis B'];


const generatePatients = (count: number): Patient[] => {
    return Array.from({ length: count }, (_, i) => {
        const id = i + 1;
        const firstName = getRandomElement(firstNames);
        const lastName = getRandomElement(lastNames);
        const gender = Math.random() > 0.5 ? 'Male' : 'Female';
        const dob = getRandomDate(new Date(1940, 0, 1), new Date(2005, 0, 1));
        const practitioner = getRandomElement(practitioners);
        const org = getRandomElement(organizations);

        // Assign 1-3 random conditions
        const patientConditions = getRandomSubset(medicalProfiles, 3);
        const isHealthy = patientConditions.length === 0 || Math.random() > 0.9;

        // Flattened lists based on conditions
        const activeMeds = patientConditions.flatMap(c => getRandomSubset(c.meds, 2));
        const historyLabs = patientConditions.flatMap(c => getRandomSubset(c.labs, 3));
        const historyProcs = patientConditions.flatMap(c => getRandomSubset(c.procedures, 2));

        // Generate deeply nested data
        const problems: Condition[] = patientConditions.map((c, idx) => ({
            id: `prob-${id}-${idx}`,
            clinicalStatus: 'active',
            verificationStatus: 'confirmed',
            code: c.name,
            onsetDateTime: getRandomDate(new Date(2015, 0, 1), new Date(2023, 0, 1))
        }));

        const medications: MedicationRequest[] = activeMeds.map((m, idx) => ({
            id: `med-${id}-${idx}`,
            status: 'active',
            intent: 'order',
            medicationCodeableConcept: m,
            dosageInstruction: [{ text: 'Take as directed', timing: 'Daily' }],
            authoredOn: getRandomDate(new Date(2023, 0, 1), new Date())
        }));

        const observations: Observation[] = [
            ...historyLabs.map((l, idx) => ({
                id: `obs-${id}-${idx}`,
                status: 'final' as const,
                category: 'laboratory',
                code: l,
                valueString: 'Normal', // Simplified
                effectiveDateTime: getRandomDate(new Date(2023, 0, 1), new Date())
            })),
            { id: `vs-bp-${id}`, status: 'final', category: 'vital-signs', code: 'Blood Pressure', valueString: `${Math.floor(Math.random() * (140 - 110) + 110)}/${Math.floor(Math.random() * (90 - 70) + 70)}`, effectiveDateTime: new Date().toISOString().split('T')[0] }
        ];

        // Vitals History (12 points)
        const vitalsHistory: VitalsTrend[] = Array.from({ length: 12 }, (_, month) => ({
            date: new Date(2023, month, 15).toISOString().split('T')[0],
            systolic: Math.floor(Math.random() * (140 - 110) + 110),
            diastolic: Math.floor(Math.random() * (90 - 70) + 70),
            heartRate: Math.floor(Math.random() * (90 - 60) + 60)
        }));

        // Workflow
        const appointments: Appointment[] = Math.random() > 0.3 ? [
            { id: id * 1000 + 1, date: getRandomDate(new Date(), new Date(2025, 12, 31)), type: 'Follow-up', provider: practitioner, status: 'Scheduled' }
        ] : [];

        return {
            id,
            identifier: `MRN-${String(id).padStart(6, '0')}`,
            firstName,
            lastName,
            email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${id}@example.com`,
            phone: `555-${String(Math.floor(Math.random() * 900) + 100)}-${String(Math.floor(Math.random() * 9000) + 1000)}`,
            dob,
            gender: gender as 'Male' | 'Female',
            bloodType: getRandomElement(['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-']),
            avatarUrl: Math.random() > 0.6 ? `https://i.pravatar.cc/150?u=${id}` : undefined,
            lastVisit: getRandomDate(new Date(2023, 0, 1), new Date()),
            status: 'Active',
            condition: patientConditions.length > 0 ? patientConditions[0].name : 'Healthy',
            address: {
                line: `${Math.floor(Math.random() * 9999)} ${getRandomElement(['Maple', 'Oak', 'Pine', 'Cedar', 'Elm', 'Washington', 'Lake', 'Hill'])} St`,
                city: 'Springfield',
                state: 'IL',
                postalCode: '62704'
            },
            maritalStatus: getRandomElement(['Single', 'Married', 'Divorced', 'Widowed', 'Never Married']),
            communication: { language: 'English', preferred: true },
            generalPractitioner: practitioner,
            managingOrganization: org,

            clinicalData: {
                allergies: Math.random() > 0.8 ? getRandomSubset(commonAllergies, 2).map((a, i) => ({ id: `alg-${id}-${i}`, substance: a, verificationStatus: 'confirmed', criticality: 'high' })) : [],
                problems: isHealthy ? [{ id: `prob-${id}-0`, clinicalStatus: 'active', verificationStatus: 'confirmed', code: 'Healthy / No Chronic Conditions', onsetDateTime: '2020-01-01' }] : problems,
                procedures: historyProcs.map((p, i) => ({ id: `proc-${id}-${i}`, status: 'completed', code: p, performedDateTime: getRandomDate(new Date(2018, 0, 1), new Date(2023, 0, 1)) })),
                familyHistory: Math.random() > 0.7 ? [{ id: `fam-${id}`, relationship: getRandomElement(['Father', 'Mother']), sex: 'Female', condition: [{ code: 'Diabetes' }] }] : [],
                riskAssessments: []
            },

            medications: {
                requests: medications,
                administrations: [],
                immunizations: getRandomSubset(vaccines, 4).map((v, i) => ({ id: `imm-${id}-${i}`, status: 'completed', vaccineCode: v, occurrenceDateTime: getRandomDate(new Date(2010, 0, 1), new Date(2023, 0, 1)) }))
            },

            diagnostics: {
                observations,
                reports: Math.random() > 0.6 ? [
                    { id: `rep-${id}`, status: 'final', title: 'Annual Wellness Labs', code: 'Panel', presentedForm: '#', effectiveDateTime: getRandomDate(new Date(2023, 0, 1), new Date()), issued: getRandomDate(new Date(2023, 0, 1), new Date()) }
                ] : [],
                imaging: []
            },

            workflow: {
                appointments,
                tasks: [],
                carePlans: patientConditions.map((c, i) => ({ id: `cp-${id}-${i}`, status: 'active', intent: 'plan', title: `Care Plan: ${c.name}`, description: 'Manage chronic condition through medication and lifestyle changes.', period: { start: '2023-01-01' } })),
                serviceRequests: [],
                goals: []
            },

            financial: {
                coverage: Math.random() > 0.05 ? [
                    { id: `cov-${id}`, status: 'active', beneficiary: `${firstName} ${lastName}`, payor: getRandomElement(['BlueCross', 'Aetna', 'UnitedHealth', 'Medicare', 'Cigna']), subscriberId: `INS-${id}-${Math.floor(Math.random() * 10000)}` }
                ] : [],
                claims: [],
                invoices: []
            },

            vitals: {
                bp: `${vitalsHistory[11].systolic}/${vitalsHistory[11].diastolic}`,
                heartRate: `${vitalsHistory[11].heartRate} bpm`,
                temp: '98.6°F',
                weight: `${Math.floor(Math.random() * (250 - 130) + 130)} lbs`
            },
            vitalsHistory,
            careTeam: [
                { id: 1, name: practitioner, role: 'Primary Care Specialist' }
            ],
            timeline: [
                { id: 1, date: getRandomDate(new Date(2024, 0, 1), new Date()), title: 'Office Visit', description: 'Regular follow-up.', type: 'visit' }
            ]
        };
    });
};

const mockPatients: Patient[] = generatePatients(1200);

export const getPatients = async (): Promise<Patient[]> => {
    return new Promise((resolve) => {
        setTimeout(() => resolve(mockPatients), 500);
    });
};

export const getPatientById = async (id: number): Promise<Patient | undefined> => {
    return new Promise((resolve) => {
        setTimeout(() => resolve(mockPatients.find(p => p.id === id)), 300);
    });
};

export const addPatient = async (patient: Partial<Patient>): Promise<Patient> => {
    return new Promise((resolve) => {
        const newId = Math.max(...mockPatients.map(p => p.id)) + 1;
        const newPatient: Patient = {
            id: newId,
            identifier: `MRN-${String(newId).padStart(6, '0')}`,
            firstName: patient.firstName || 'Unknown',
            lastName: patient.lastName || 'Unknown',
            email: patient.email || '',
            phone: patient.phone || '',
            dob: patient.dob || '2000-01-01',
            gender: patient.gender || 'Other',
            bloodType: 'O+',
            lastVisit: new Date().toISOString().split('T')[0],
            status: 'Active',
            condition: 'New Patient',
            address: { line: '', city: '', state: '', postalCode: '' },
            clinicalData: { allergies: [], problems: [], procedures: [], familyHistory: [], riskAssessments: [] },
            medications: { requests: [], administrations: [], immunizations: [] },
            diagnostics: { observations: [], reports: [], imaging: [] },
            workflow: { appointments: [], tasks: [], carePlans: [], serviceRequests: [], goals: [] },
            financial: { coverage: [], claims: [], invoices: [] },
            vitals: { bp: '--/--', heartRate: '--', temp: '--', weight: '--' },
            ...patient
        } as Patient;

        mockPatients.unshift(newPatient); // Add to top
        resolve(newPatient);
    });
};

export const addMedication = async (patientId: number, medication: MedicationRequest): Promise<void> => {
    const patient = mockPatients.find(p => p.id === patientId);
    if (patient) {
        patient.medications.requests.unshift(medication);
    }
};

export const addReport = async (patientId: number, report: DiagnosticReport): Promise<void> => {
    const patient = mockPatients.find(p => p.id === patientId);
    if (patient) {
        patient.diagnostics.reports.unshift(report);
    }
};

export const addCondition = async (patientId: number, condition: Condition): Promise<void> => {
    const patient = mockPatients.find(p => p.id === patientId);
    if (patient) {
        patient.clinicalData.problems.unshift(condition);
    }
};

export const addAllergy = async (patientId: number, allergy: AllergyIntolerance): Promise<void> => {
    const patient = mockPatients.find(p => p.id === patientId);
    if (patient) {
        patient.clinicalData.allergies.unshift(allergy);
    }
};
