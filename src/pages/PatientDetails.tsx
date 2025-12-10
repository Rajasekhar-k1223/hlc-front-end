import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Phone, Mail, Clock, Activity, FileText, Pill, Syringe, History, AlertTriangle, Users, Stethoscope, Wallet, Microscope, CheckSquare, Shield, Plus } from 'lucide-react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { getPatientById, addMedication, addReport, addCondition, addAllergy, type Patient } from '../services/patientService';

// Register ChartJS components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const PatientDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [patient, setPatient] = useState<Patient | null>(null);
    const [activeSection, setActiveSection] = useState('Patient');

    // Sidebar Menu Items
    const menuItems = [
        { id: 'Patient', label: 'Patient', icon: Users },
        { id: 'Encounter', label: 'Encounter', icon: Clock }, // Placeholder
        { id: 'Condition', label: 'Condition', icon: Stethoscope }, // Problem List
        { id: 'Observation', label: 'Observation (labs)', icon: Microscope }, // Vitals/Labs
        { id: 'DiagnosticReport', label: 'DiagnosticReport', icon: FileText },
        { id: 'MedicationRequest', label: 'MedicationRequest', icon: Pill },
        { id: 'MedicationDispense', label: 'MedicationDispense', icon: Syringe }, // Placeholder
        { id: 'AllergyIntolerance', label: 'AllergyIntolerance', icon: AlertTriangle },
        { id: 'Procedure', label: 'Procedure', icon: Activity },
        { id: 'CarePlan', label: 'CarePlan', icon: CheckSquare },
        { id: 'Immunization', label: 'Immunization', icon: Syringe },
        { id: 'DocumentReference', label: 'DocumentReference', icon: FileText },
        { id: 'Coverage', label: 'Coverage', icon: Shield },
        { id: 'Appointment', label: 'Appointment', icon: Calendar }
    ];

    // ... (fetchPatient and handlers remain the same) ...


    // Modal State
    const [isMedModalOpen, setIsMedModalOpen] = useState(false);
    const [isReportModalOpen, setIsReportModalOpen] = useState(false);
    const [isConditionModalOpen, setIsConditionModalOpen] = useState(false);
    const [isAllergyModalOpen, setIsAllergyModalOpen] = useState(false);

    // Form State
    const [newMed, setNewMed] = useState({ name: '', dosage: '' });
    const [newReport, setNewReport] = useState({ title: '', code: '' });
    const [newCondition, setNewCondition] = useState({ code: '', status: 'active' });
    const [newAllergy, setNewAllergy] = useState({ substance: '', reaction: '', criticality: 'low' });

    const fetchPatient = () => {
        if (id) {
            getPatientById(Number(id)).then(p => {
                if (p) setPatient({ ...p }); // Clone to trigger re-render
            });
        }
    };

    useEffect(() => {
        fetchPatient();
    }, [id]);

    const handleAddMedication = async (e: React.FormEvent) => {
        e.preventDefault();
        if (patient) {
            await addMedication(patient.id, {
                id: `new-med-${Date.now()}`,
                status: 'active',
                intent: 'order',
                medicationCodeableConcept: newMed.name,
                dosageInstruction: [{ text: newMed.dosage }],
                authoredOn: new Date().toISOString().split('T')[0]
            });
            setIsMedModalOpen(false);
            setNewMed({ name: '', dosage: '' });
            fetchPatient();
        }
    };

    const handleAddReport = async (e: React.FormEvent) => {
        e.preventDefault();
        if (patient) {
            await addReport(patient.id, {
                id: `new-rep-${Date.now()}`,
                status: 'final',
                title: newReport.title,
                code: newReport.code,
                effectiveDateTime: new Date().toISOString().split('T')[0],
                issued: new Date().toISOString().split('T')[0],
                presentedForm: '#'
            });
            setIsReportModalOpen(false);
            setNewReport({ title: '', code: '' });
            fetchPatient();
        }
    };

    const handleAddCondition = async (e: React.FormEvent) => {
        e.preventDefault();
        if (patient) {
            await addCondition(patient.id, {
                id: `new-cond-${Date.now()}`,
                clinicalStatus: newCondition.status as any,
                verificationStatus: 'confirmed',
                code: newCondition.code,
                onsetDateTime: new Date().toISOString().split('T')[0]
            });
            setIsConditionModalOpen(false);
            setNewCondition({ code: '', status: 'active' });
            fetchPatient();
        }
    };

    const handleAddAllergy = async (e: React.FormEvent) => {
        e.preventDefault();
        if (patient) {
            await addAllergy(patient.id, {
                id: `new-alg-${Date.now()}`,
                verificationStatus: 'confirmed',
                criticality: newAllergy.criticality as any,
                substance: newAllergy.substance,
                reaction: [{ manifestation: newAllergy.reaction, severity: 'mild' }],
                recordedDate: new Date().toISOString().split('T')[0]
            });
            setIsAllergyModalOpen(false);
            setNewAllergy({ substance: '', reaction: '', criticality: 'low' });
            fetchPatient();
        }
    };

    if (!patient) return <div className="p-10 text-center text-slate-500">Loading patient details...</div>;

    // Chart Data Configuration
    const vitalsChartData = {
        labels: patient.vitalsHistory?.map(v => v.date) || [],
        datasets: [
            {
                label: 'Systolic',
                data: patient.vitalsHistory?.map(v => v.systolic) || [],
                borderColor: 'rgb(239, 68, 68)',
                backgroundColor: 'rgba(239, 68, 68, 0.5)',
                tension: 0.3
            },
            {
                label: 'Diastolic',
                data: patient.vitalsHistory?.map(v => v.diastolic) || [],
                borderColor: 'rgb(59, 130, 246)',
                backgroundColor: 'rgba(59, 130, 246, 0.5)',
                tension: 0.3
            }
        ]
    };

    const chartOptions = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top' as const,
            },
            title: {
                display: false,
            },
        },
        scales: {
            y: {
                beginAtZero: false,
                suggestedMin: 60,
                suggestedMax: 160
            }
        },
        maintainAspectRatio: false
    };

    return (
        <div className="space-y-4">
            <Button variant="ghost" onClick={() => navigate('/patients')} className="pl-0 hover:bg-transparent hover:text-primary-600 h-auto py-0 text-sm">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Patients
            </Button>

            {/* Compact Header / Profile Card */}
            <Card className="overflow-hidden border-none shadow-sm bg-gradient-to-br from-white to-slate-50">
                <div className="h-24 bg-primary-600/10"></div>
                <div className="px-6 pb-6">
                    <div className="relative flex justify-between items-end -mt-10 mb-4">
                        <div className="flex items-end">
                            <div className="w-20 h-20 rounded-xl bg-white p-1 shadow-sm mr-4">
                                <div className="w-full h-full rounded-lg bg-slate-200 overflow-hidden">
                                    {patient.avatarUrl
                                        ? <img src={patient.avatarUrl} alt="" className="w-full h-full object-cover" />
                                        : <div className="w-full h-full flex items-center justify-center text-2xl font-bold text-slate-400">{patient.firstName[0]}</div>
                                    }
                                </div>
                            </div>
                            <div className="mb-1">
                                <div className="flex items-center space-x-2 mb-1">
                                    <h1 className="text-2xl font-bold text-slate-800">{patient.firstName} {patient.lastName}</h1>
                                    <span className="bg-slate-100 text-slate-500 text-xs font-mono px-1.5 py-0.5 rounded border border-slate-200">{patient.identifier}</span>
                                    <span className="bg-amber-100 text-amber-700 text-xs font-medium px-2 py-0.5 rounded-full border border-amber-200">{patient.condition}</span>
                                </div>
                                <div className="flex items-center text-slate-500 text-xs font-medium">
                                    <span className="flex items-center mr-3"><Calendar className="w-3 h-3 mr-1" /> {patient.dob}</span>
                                    <span className="flex items-center"><Shield className="w-3 h-3 mr-1" /> BlueCross</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex space-x-2 mb-1">
                            <Button size="sm">Book Appt</Button>
                            <Button size="sm" variant="outline">Message</Button>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-slate-200 pt-4">
                        {[
                            { icon: Phone, label: 'Phone', value: patient.phone, color: 'text-blue-600', bg: 'bg-blue-50' },
                            { icon: Mail, label: 'Email', value: patient.email, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                            { icon: Activity, label: 'Blood Type', value: patient.bloodType, color: 'text-violet-600', bg: 'bg-violet-50' },
                            { icon: Clock, label: 'Last Visit', value: patient.lastVisit, color: 'text-amber-600', bg: 'bg-amber-50' }
                        ].map((item, idx) => (
                            <div key={idx} className="flex items-center text-slate-600">
                                <div className={`w-8 h-8 rounded-full ${item.bg} flex items-center justify-center ${item.color} mr-3`}>
                                    <item.icon className="w-4 h-4" />
                                </div>
                                <div className="truncate">
                                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{item.label}</p>
                                    <p className="text-sm font-semibold truncate" title={item.value}>{item.value}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </Card>

            {/* Main Content Layout */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* Left Sidebar Menu */}
                <div className="md:col-span-1 space-y-1">
                    {menuItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveSection(item.id)}
                            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeSection === item.id
                                    ? 'bg-primary-50 text-primary-700'
                                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                                }`}
                        >
                            <item.icon className={`w-4 h-4 ${activeSection === item.id ? 'text-primary-600' : 'text-slate-400'}`} />
                            <span>{item.label}</span>
                        </button>
                    ))}
                </div>

                {/* Right Content Area */}
                <div className="md:col-span-3">
                    {/* Patient Overview */}
                    {activeSection === 'Patient' && (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                            <Card>
                                <CardHeader className="pb-2">
                                    <div className="flex items-center justify-between">
                                        <CardTitle className="text-base flex items-center gap-2">
                                            <Activity className="w-4 h-4 text-slate-500" />
                                            Vitals Trends (Recent)
                                        </CardTitle>
                                        <div className="flex gap-4 text-sm">
                                            <span className="font-semibold text-slate-700">BP: {patient.vitals?.bp}</span>
                                            <span className="font-semibold text-slate-700">HR: {patient.vitals?.heartRate}</span>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="h-48 mt-2">
                                        {patient.vitalsHistory && patient.vitalsHistory.length > 0 ? (
                                            <Line options={chartOptions} data={vitalsChartData} />
                                        ) : (
                                            <div className="h-full flex items-center justify-center text-slate-400 text-sm">No historical data available</div>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-base flex items-center gap-2">
                                        <History className="w-4 h-4 text-slate-500" />
                                        Recent Activity
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="relative pl-4 border-l-2 border-slate-100 space-y-4 my-2">
                                        {patient.timeline?.slice(0, 3).map((event) => (
                                            <div key={event.id} className="relative">
                                                <div className={`absolute -left-[21px] top-1 w-3 h-3 rounded-full border-2 border-white box-content ${event.type === 'visit' ? 'bg-primary-500' : event.type === 'lab' ? 'bg-rose-500' : 'bg-slate-400'}`}></div>
                                                <div>
                                                    <h4 className="text-sm font-semibold text-slate-800">{event.title}</h4>
                                                    <p className="text-xs text-slate-500">{event.description}</p>
                                                    <span className="text-[10px] text-slate-400">{event.date}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    )}

                    {/* Placeholder for New Sections */}
                    {['Encounter', 'MedicationDispense', 'DocumentReference'].includes(activeSection) && (
                        <div className="p-8 text-center border-2 border-dashed border-slate-200 rounded-xl">
                            <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3">
                                <FileText className="w-6 h-6 text-slate-300" />
                            </div>
                            <h3 className="text-lg font-medium text-slate-900">No Data Available</h3>
                            <p className="text-slate-500 mt-1">There are no {activeSection} records for this patient.</p>
                            <Button variant="outline" className="mt-4" size="sm">Add Record</Button>
                        </div>
                    )}

                    {/* Condition (Problem List) */}
                    {activeSection === 'Condition' && (
                        <Card>
                            <CardHeader className="pb-2 flex flex-row items-center justify-between">
                                <CardTitle className="text-base flex items-center gap-2"><Stethoscope className="w-4 h-4 text-blue-500" /> Condition (Problem List)</CardTitle>
                                <Button size="sm" variant="outline" onClick={() => setIsConditionModalOpen(true)}><Plus className="w-3 h-3 mr-1" /> Add</Button>
                            </CardHeader>
                            <CardContent>
                                {patient.clinicalData.problems.length > 0 ? (
                                    <div className="space-y-2">
                                        {patient.clinicalData.problems.map(prob => (
                                            <div key={prob.id} className="p-3 border border-slate-100 rounded-lg hover:bg-slate-50 transition-colors">
                                                <div className="flex justify-between items-start">
                                                    <div>
                                                        <p className="font-semibold text-slate-800 text-sm">{prob.code}</p>
                                                        <p className="text-xs text-slate-500 mt-1">Onset: {prob.onsetDateTime}</p>
                                                    </div>
                                                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${prob.clinicalStatus === 'active' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'}`}>
                                                        {prob.clinicalStatus}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : <p className="text-sm text-slate-400">No active problems.</p>}
                            </CardContent>
                        </Card>
                    )}

                    {/* Observation (Labs) */}
                    {activeSection === 'Observation' && (
                        <Card>
                            <CardHeader className="pb-2"><CardTitle className="text-base flex items-center gap-2"><Microscope className="w-4 h-4 text-indigo-500" /> Observation (Labs & Vitals)</CardTitle></CardHeader>
                            <CardContent>
                                {patient.diagnostics.observations.length > 0 ? (
                                    <div className="space-y-0divide-y divide-slate-100">
                                        {patient.diagnostics.observations.map(obs => (
                                            <div key={obs.id} className="flex justify-between items-center p-3 hover:bg-slate-50 rounded-lg transition-colors">
                                                <div>
                                                    <p className="text-sm font-semibold text-slate-700">{obs.code}</p>
                                                    <div className="flex items-center gap-2 mt-1">
                                                        <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider bg-slate-100 px-1 rounded">{obs.category || 'General'}</span>
                                                        <p className="text-[10px] text-slate-400">{obs.effectiveDateTime}</p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-sm font-bold text-slate-800">{obs.valueQuantity ? `${obs.valueQuantity.value} ${obs.valueQuantity.unit}` : obs.valueString}</p>
                                                    {obs.referenceRange && <p className="text-[10px] text-slate-400">Ref: {obs.referenceRange}</p>}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : <p className="text-sm text-slate-400">No observations found.</p>}
                            </CardContent>
                        </Card>
                    )}

                    {/* DiagnosticReport */}
                    {activeSection === 'DiagnosticReport' && (
                        <Card>
                            <CardHeader className="pb-2 flex flex-row items-center justify-between">
                                <CardTitle className="text-base flex items-center gap-2"><FileText className="w-4 h-4 text-slate-500" /> Diagnostic Reports</CardTitle>
                                <Button size="sm" variant="outline" onClick={() => setIsReportModalOpen(true)}><Plus className="w-3 h-3 mr-1" /> Add</Button>
                            </CardHeader>
                            <CardContent>
                                {patient.diagnostics.reports.length > 0 ? (
                                    <div className="space-y-3">
                                        {patient.diagnostics.reports.map(rep => (
                                            <div key={rep.id} className="flex items-center justify-between p-3 border border-slate-100 rounded-lg hover:border-primary-200 hover:bg-primary-50/30 transition-all cursor-pointer group">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-500">
                                                        <FileText className="w-5 h-5" />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-medium text-slate-800">{rep.title}</p>
                                                        <p className="text-xs text-slate-500 mt-0.5 uppercase tracking-wide">{rep.code}</p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <span className="text-xs font-mono text-slate-500 bg-slate-100 px-2 py-1 rounded">{rep.effectiveDateTime}</span>
                                                    <p className="text-[10px] text-slate-400 mt-1 capitalize">{rep.status}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : <p className="text-sm text-slate-400">No reports available.</p>}
                            </CardContent>
                        </Card>
                    )}

                    {/* MedicationRequest */}
                    {activeSection === 'MedicationRequest' && (
                        <Card>
                            <CardHeader className="pb-2 flex flex-row items-center justify-between">
                                <CardTitle className="text-base flex items-center gap-2"><Pill className="w-4 h-4 text-emerald-500" /> Medication Request</CardTitle>
                                <Button size="sm" variant="outline" onClick={() => setIsMedModalOpen(true)}><Plus className="w-3 h-3 mr-1" /> Add</Button>
                            </CardHeader>
                            <CardContent>
                                {patient.medications.requests.length > 0 ? (
                                    <div className="space-y-3">
                                        {patient.medications.requests.map(med => (
                                            <div key={med.id} className="flex items-center p-4 border border-slate-200 rounded-xl hover:shadow-md transition-shadow bg-white">
                                                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 shadow-sm mr-4 shrink-0">
                                                    <Pill className="w-5 h-5" />
                                                </div>
                                                <div className="flex-1">
                                                    <div className="flex justify-between items-start">
                                                        <h4 className="font-bold text-slate-800">{med.medicationCodeableConcept}</h4>
                                                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${med.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                                                            {med.status}
                                                        </span>
                                                    </div>
                                                    {med.dosageInstruction && (
                                                        <p className="text-sm text-slate-600 mt-1">{med.dosageInstruction[0].text}</p>
                                                    )}
                                                    <div className="flex items-center gap-4 mt-2 text-xs text-slate-400">
                                                        <span>Authored: {med.authoredOn}</span>
                                                        <span>Intent: {med.intent}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : <p className="text-sm text-slate-400">No active prescriptions.</p>}
                            </CardContent>
                        </Card>
                    )}

                    {/* AllergyIntolerance */}
                    {activeSection === 'AllergyIntolerance' && (
                        <Card>
                            <CardHeader className="pb-2 flex flex-row items-center justify-between">
                                <CardTitle className="text-base flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-rose-500" /> Allergy Intolerance</CardTitle>
                                <Button size="sm" variant="outline" onClick={() => setIsAllergyModalOpen(true)}><Plus className="w-3 h-3 mr-1" /> Add</Button>
                            </CardHeader>
                            <CardContent>
                                {patient.clinicalData.allergies.length > 0 ? (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {patient.clinicalData.allergies.map(alg => (
                                            <div key={alg.id} className="flex flex-col p-4 bg-rose-50/50 rounded-xl border border-rose-100">
                                                <div className="flex justify-between items-start mb-2">
                                                    <span className="font-bold text-rose-900">{alg.substance}</span>
                                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${alg.criticality === 'high' ? 'bg-rose-200 text-rose-800' :
                                                            alg.criticality === 'low' ? 'bg-green-100 text-green-800' : 'bg-slate-200 text-slate-700'
                                                        }`}>
                                                        {alg.criticality}
                                                    </span>
                                                </div>
                                                <div className="text-sm text-rose-800">
                                                    <span className="font-medium">Reaction:</span> {alg.reaction?.[0].manifestation}
                                                </div>
                                                <div className="mt-2 pt-2 border-t border-rose-200/50 flex justify-between text-xs text-rose-600">
                                                    <span>Status: {alg.verificationStatus}</span>
                                                    <span>Recorded: {alg.recordedDate}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : <p className="text-sm text-slate-400">No known allergies.</p>}
                            </CardContent>
                        </Card>
                    )}

                    {/* Procedure */}
                    {activeSection === 'Procedure' && (
                        <Card>
                            <CardHeader className="pb-2"><CardTitle className="text-base flex items-center gap-2"><Activity className="w-4 h-4 text-violet-500" /> Procedures</CardTitle></CardHeader>
                            <CardContent>
                                {patient.clinicalData.procedures.length > 0 ? (
                                    <div className="space-y-3">
                                        {patient.clinicalData.procedures.map(proc => (
                                            <div key={proc.id} className="flex justify-between items-center p-3 border border-slate-100 rounded-lg">
                                                <div className="flex items-center gap-3">
                                                    <div className="p-2 bg-violet-50 rounded-lg text-violet-600">
                                                        <Activity className="w-4 h-4" />
                                                    </div>
                                                    <div>
                                                        <span className="text-sm font-semibold text-slate-800 block">{proc.code}</span>
                                                        <span className="text-xs text-slate-500">Performed {proc.performedDateTime}</span>
                                                    </div>
                                                </div>
                                                <span className="text-xs font-medium px-2 py-1 bg-violet-100 text-violet-700 rounded-full capitalize">{proc.status}</span>
                                            </div>
                                        ))}
                                    </div>
                                ) : <p className="text-sm text-slate-400">No procedures recorded.</p>}
                            </CardContent>
                        </Card>
                    )}

                    {/* CarePlan */}
                    {activeSection === 'CarePlan' && (
                        <div className="space-y-4">
                            <Card>
                                <CardHeader className="pb-2"><CardTitle className="text-base">Active Care Plans</CardTitle></CardHeader>
                                <CardContent>
                                    {patient.workflow.carePlans.length > 0 ? (
                                        <div className="space-y-3">
                                            {patient.workflow.carePlans.map(plan => (
                                                <div key={plan.id} className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl relative overflow-hidden">
                                                    <div className="absolute top-0 right-0 p-4 opacity-10">
                                                        <CheckSquare className="w-16 h-16 text-emerald-900" />
                                                    </div>
                                                    <h4 className="font-bold text-emerald-900 text-lg relative z-10">{plan.title}</h4>
                                                    <p className="text-sm text-emerald-700 mt-1 relative z-10">{plan.description}</p>
                                                    <div className="flex gap-3 mt-3 relative z-10">
                                                        <span className="text-[10px] font-bold px-2 py-1 bg-white/50 rounded uppercase text-emerald-800">Status: {plan.status}</span>
                                                        <span className="text-[10px] font-bold px-2 py-1 bg-white/50 rounded uppercase text-emerald-800">Intent: {plan.intent}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : <p className="text-sm text-slate-400">No active care plans.</p>}
                                </CardContent>
                            </Card>
                            <Card>
                                <CardHeader className="pb-2"><CardTitle className="text-base">Goals</CardTitle></CardHeader>
                                <CardContent>
                                    {patient.workflow.goals.length > 0 ? (
                                        <ul className="space-y-2">
                                            {patient.workflow.goals.map(goal => (
                                                <li key={goal.id} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                                                    <div className="mt-0.5">
                                                        <div className="w-5 h-5 rounded-full border-2 border-teal-500 flex items-center justify-center">
                                                            <div className="w-2.5 h-2.5 rounded-full bg-teal-500" />
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-medium text-slate-800">{goal.description}</p>
                                                        {goal.target && <p className="text-xs text-slate-500 mt-1">Target Date: {goal.target[0].dueDate}</p>}
                                                    </div>
                                                </li>
                                            ))}
                                        </ul>
                                    ) : <p className="text-sm text-slate-400">No goals set.</p>}
                                </CardContent>
                            </Card>
                        </div>
                    )}

                    {/* Immunization */}
                    {activeSection === 'Immunization' && (
                        <Card>
                            <CardHeader className="pb-2"><CardTitle className="text-base flex items-center gap-2"><Syringe className="w-4 h-4 text-blue-500" /> Immunization</CardTitle></CardHeader>
                            <CardContent>
                                {patient.medications.immunizations.length > 0 ? (
                                    <div className="space-y-3">
                                        {patient.medications.immunizations.map(imm => (
                                            <div key={imm.id} className="flex justify-between items-center p-3 rounded-lg border border-slate-100 hover:bg-slate-50 transition-colors">
                                                <div className="flex items-center gap-3">
                                                    <div className="p-2 bg-blue-50 rounded text-blue-600">
                                                        <Syringe className="w-4 h-4" />
                                                    </div>
                                                    <span className="text-slate-800 font-medium text-sm">{imm.vaccineCode}</span>
                                                </div>
                                                <span className="text-xs text-slate-500 font-mono bg-slate-100 px-2 py-1 rounded">{imm.occurrenceDateTime}</span>
                                            </div>
                                        ))}
                                    </div>
                                ) : <p className="text-sm text-slate-400">No immunizations found.</p>}
                            </CardContent>
                        </Card>
                    )}

                    {/* Coverage */}
                    {activeSection === 'Coverage' && (
                        <div className="space-y-4">
                            <Card>
                                <CardHeader className="pb-2"><CardTitle className="text-base flex items-center gap-2"><Shield className="w-4 h-4 text-blue-600" /> Coverage</CardTitle></CardHeader>
                                <CardContent>
                                    {patient.financial.coverage.length > 0 ? (
                                        <div className="space-y-3">
                                            {patient.financial.coverage.map(cov => (
                                                <div key={cov.id} className="p-4 bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl text-white shadow-lg">
                                                    <div className="flex justify-between items-start">
                                                        <div>
                                                            <p className="text-blue-100 text-xs uppercase tracking-wider font-semibold">Payor</p>
                                                            <p className="font-bold text-lg">{cov.payor}</p>
                                                        </div>
                                                        <Shield className="w-6 h-6 text-blue-300" />
                                                    </div>
                                                    <div className="mt-6">
                                                        <p className="text-blue-200 text-xs uppercase tracking-wider font-semibold">Subscriber ID</p>
                                                        <p className="font-mono text-xl tracking-widest">{cov.subscriberId}</p>
                                                    </div>
                                                    <div className="mt-4 flex justify-between items-center">
                                                        <span className="bg-white/20 px-2 py-1 rounded text-xs font-bold uppercase">{cov.status}</span>
                                                        <span className="text-xs text-blue-200">Beneficiary: {cov.beneficiary}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : <p className="text-sm text-slate-400">No active coverage.</p>}
                                </CardContent>
                            </Card>
                            <Card>
                                <CardHeader className="pb-2"><CardTitle className="text-base flex items-center gap-2"><Wallet className="w-4 h-4 text-emerald-600" /> Claims</CardTitle></CardHeader>
                                <CardContent>
                                    {patient.financial.claims.length > 0 ? (
                                        <div className="space-y-2">
                                            {patient.financial.claims.map(claim => (
                                                <div key={claim.id} className="flex justify-between items-center p-3 border border-slate-100 rounded-lg">
                                                    <div>
                                                        <p className="text-sm font-semibold text-slate-800">Claim #{claim.id}</p>
                                                        <p className="text-[10px] text-slate-500 uppercase">{claim.type} • {claim.created}</p>
                                                    </div>
                                                    <span className="text-sm font-bold text-slate-900 bg-emerald-50 text-emerald-700 px-2 py-1 rounded border border-emerald-100">{claim.total?.value} {claim.total?.currency}</span>
                                                </div>
                                            ))}
                                        </div>
                                    ) : <p className="text-sm text-slate-400">No claims history.</p>}
                                </CardContent>
                            </Card>
                        </div>
                    )}

                    {/* Appointment */}
                    {activeSection === 'Appointment' && (
                        <Card>
                            <CardHeader className="pb-2"><CardTitle className="text-base flex items-center gap-2"><Calendar className="w-4 h-4 text-slate-500" /> Appointments</CardTitle></CardHeader>
                            <CardContent>
                                {patient.workflow.appointments.length > 0 ? (
                                    <div className="space-y-3">
                                        {patient.workflow.appointments.map(apt => (
                                            <div key={apt.id} className="flex items-center gap-4 p-4 border-l-4 border-blue-500 bg-slate-50 rounded-r-lg">
                                                <div className="flex flex-col items-center justify-center w-12 h-12 bg-white rounded-lg shadow-sm">
                                                    <span className="text-xs font-bold text-slate-500 uppercase">{new Date(apt.date).toLocaleString('default', { month: 'short' })}</span>
                                                    <span className="text-lg font-bold text-slate-800">{new Date(apt.date).getDate()}</span>
                                                </div>
                                                <div className="flex-1">
                                                    <p className="font-bold text-slate-800">{apt.type}</p>
                                                    <p className="text-sm text-slate-500">{apt.provider}</p>
                                                </div>
                                                <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase ${apt.status === 'Scheduled' ? 'bg-blue-100 text-blue-700' : 'bg-slate-200 text-slate-600'}`}>{apt.status}</span>
                                            </div>
                                        ))}
                                    </div>
                                ) : <p className="text-sm text-slate-400">No appointments found.</p>}
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>
            {/* Modals */}
            <Modal isOpen={isMedModalOpen} onClose={() => setIsMedModalOpen(false)} title="Add Medication">
                <form className="space-y-4" onSubmit={handleAddMedication}>
                    <Input label="Medication Name" placeholder="e.g. Lisinopril" value={newMed.name} onChange={e => setNewMed({ ...newMed, name: e.target.value })} required />
                    <Input label="Dosage Instructions" placeholder="e.g. 10mg once daily" value={newMed.dosage} onChange={e => setNewMed({ ...newMed, dosage: e.target.value })} required />
                    <div className="flex justify-end space-x-2 pt-4">
                        <Button type="button" variant="ghost" onClick={() => setIsMedModalOpen(false)}>Cancel</Button>
                        <Button type="submit">Prescribe</Button>
                    </div>
                </form>
            </Modal>

            <Modal isOpen={isReportModalOpen} onClose={() => setIsReportModalOpen(false)} title="Add Diagnostic Report">
                <form className="space-y-4" onSubmit={handleAddReport}>
                    <Input label="Report Title" placeholder="e.g. Chest X-Ray" value={newReport.title} onChange={e => setNewReport({ ...newReport, title: e.target.value })} required />
                    <Input label="Code / Type" placeholder="e.g. Radiology" value={newReport.code} onChange={e => setNewReport({ ...newReport, code: e.target.value })} required />
                    <div className="flex justify-end space-x-2 pt-4">
                        <Button type="button" variant="ghost" onClick={() => setIsReportModalOpen(false)}>Cancel</Button>
                        <Button type="submit">Add Report</Button>
                    </div>
                </form>
            </Modal>

            <Modal isOpen={isConditionModalOpen} onClose={() => setIsConditionModalOpen(false)} title="Add Condition">
                <form className="space-y-4" onSubmit={handleAddCondition}>
                    <Input label="Condition Name" placeholder="e.g. Hypertension" value={newCondition.code} onChange={e => setNewCondition({ ...newCondition, code: e.target.value })} required />
                    <div className="flex flex-col space-y-1">
                        <label className="text-sm font-medium text-slate-700">Clinical Status</label>
                        <select className="w-full rounded-md border border-slate-300 p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" value={newCondition.status} onChange={e => setNewCondition({ ...newCondition, status: e.target.value })}>
                            <option value="active">Active</option>
                            <option value="recurrence">Recurrence</option>
                            <option value="relapse">Relapse</option>
                            <option value="inactive">Inactive</option>
                            <option value="remission">Remission</option>
                            <option value="resolved">Resolved</option>
                        </select>
                    </div>
                    <div className="flex justify-end space-x-2 pt-4">
                        <Button type="button" variant="ghost" onClick={() => setIsConditionModalOpen(false)}>Cancel</Button>
                        <Button type="submit">Add Condition</Button>
                    </div>
                </form>
            </Modal>

            <Modal isOpen={isAllergyModalOpen} onClose={() => setIsAllergyModalOpen(false)} title="Add Allergy">
                <form className="space-y-4" onSubmit={handleAddAllergy}>
                    <Input label="Substance" placeholder="e.g. Peanuts" value={newAllergy.substance} onChange={e => setNewAllergy({ ...newAllergy, substance: e.target.value })} required />
                    <Input label="Reaction" placeholder="e.g. Hives" value={newAllergy.reaction} onChange={e => setNewAllergy({ ...newAllergy, reaction: e.target.value })} required />
                    <div className="flex flex-col space-y-1">
                        <label className="text-sm font-medium text-slate-700">Criticality</label>
                        <select className="w-full rounded-md border border-slate-300 p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" value={newAllergy.criticality} onChange={e => setNewAllergy({ ...newAllergy, criticality: e.target.value })}>
                            <option value="low">Low</option>
                            <option value="high">High</option>
                            <option value="unable-to-assess">Unable to Assess</option>
                        </select>
                    </div>
                    <div className="flex justify-end space-x-2 pt-4">
                        <Button type="button" variant="ghost" onClick={() => setIsAllergyModalOpen(false)}>Cancel</Button>
                        <Button type="submit">Add Allergy</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default PatientDetails;
