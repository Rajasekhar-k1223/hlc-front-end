import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Filter, LayoutGrid, List, MapPin, User, Languages, Building2, Heart, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/Table';
import { addPatient, getPatients, type Patient } from '../services/patientService';

const Patients = () => {
    const navigate = useNavigate();
    const [patients, setPatients] = useState<Patient[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [viewMode, setViewMode] = useState<'list' | 'grid'>('grid');
    const [currentPage, setCurrentPage] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');
    const itemsPerPage = 24;

    const [newPatient, setNewPatient] = useState({ firstName: '', lastName: '', email: '', phone: '' });

    // Filter patients based on search query
    const filteredPatients = patients.filter(patient =>
        patient.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        patient.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        patient.identifier.toLowerCase().includes(searchQuery.toLowerCase()) ||
        patient.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentPatients = filteredPatients.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(filteredPatients.length / itemsPerPage);

    const handlePageChange = (pageNumber: number) => {
        setCurrentPage(pageNumber);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const fetchPatients = async () => {
        setIsLoading(true);
        const data = await getPatients();
        setPatients(data);
        setIsLoading(false);
    };

    useEffect(() => {
        fetchPatients();
    }, []);

    const handleCreatePatient = async (e: React.FormEvent) => {
        e.preventDefault();
        await addPatient(newPatient);
        setIsModalOpen(false);
        setNewPatient({ firstName: '', lastName: '', email: '', phone: '' });
        await fetchPatients();
        // Go to first page to see new patient (since we unshift)
        setCurrentPage(1);
        setSearchQuery(''); // Clear search on new add
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Patients</h1>
                    <p className="text-slate-500">Manage patient records and admit new patients.</p>
                </div>
                <Button onClick={() => setIsModalOpen(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Patient
                </Button>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Patient">
                <form className="space-y-4" onSubmit={handleCreatePatient}>
                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            label="First Name"
                            placeholder="Jane"
                            value={newPatient.firstName}
                            onChange={(e) => setNewPatient({ ...newPatient, firstName: e.target.value })}
                            required
                        />
                        <Input
                            label="Last Name"
                            placeholder="Doe"
                            value={newPatient.lastName}
                            onChange={(e) => setNewPatient({ ...newPatient, lastName: e.target.value })}
                            required
                        />
                    </div>
                    <Input
                        type="email"
                        label="Email"
                        placeholder="jane@example.com"
                        value={newPatient.email}
                        onChange={(e) => setNewPatient({ ...newPatient, email: e.target.value })}
                    />
                    <Input
                        type="tel"
                        label="Phone Number"
                        placeholder="+1 (555) 000-0000"
                        value={newPatient.phone}
                        onChange={(e) => setNewPatient({ ...newPatient, phone: e.target.value })}
                    />
                    <div className="flex justify-end space-x-2 pt-4">
                        <Button type="button" variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                        <Button type="submit">Create Record</Button>
                    </div>
                </form>
            </Modal>

            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="relative w-full sm:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input
                        placeholder="Search patients..."
                        className="pl-9"
                        value={searchQuery}
                        onChange={(e) => {
                            setSearchQuery(e.target.value);
                            setCurrentPage(1); // Reset to first page on search
                        }}
                    />
                </div>
                {isLoading && <span className="text-sm text-slate-400">Loading...</span>}
                <div className="flex items-center space-x-2 w-full sm:w-auto">
                    <Button variant="outline" size="sm" onClick={() => setViewMode('list')} className={viewMode === 'list' ? 'bg-slate-100' : ''}>
                        <List className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setViewMode('grid')} className={viewMode === 'grid' ? 'bg-slate-100' : ''}>
                        <LayoutGrid className="w-4 h-4" />
                    </Button>
                    <div className="h-6 w-px bg-slate-200 mx-2"></div>
                    <Button variant="outline" size="sm">
                        <Filter className="w-4 h-4 mr-2" /> Filter
                    </Button>
                </div>
            </div>

            {viewMode === 'list' ? (
                <Card>
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Contact</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Last Visit</TableHead>
                                    <TableHead>Condition</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {currentPatients.map((patient) => (
                                    <TableRow key={patient.id} className="hover:bg-slate-50">
                                        <TableCell>
                                            <div className="flex items-center space-x-3">
                                                <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden">
                                                    {patient.avatarUrl ? <img src={patient.avatarUrl} alt="" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center font-bold text-slate-500">{patient.firstName[0]}</div>}
                                                </div>
                                                <div>
                                                    <p className="font-medium text-slate-900">{patient.firstName} {patient.lastName}</p>
                                                    <p className="text-xs text-slate-500">{patient.dob}</p>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>{patient.email}</TableCell> {/* Placeholder for Contact */}
                                        <TableCell>Active</TableCell> {/* Placeholder for Status */}
                                        <TableCell>2023-10-26</TableCell> {/* Placeholder for Last Visit */}
                                        <TableCell>Stable</TableCell> {/* Placeholder for Condition */}
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="sm" onClick={() => navigate(`/patients/${patient.id}`)}>View</Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            ) : (
                <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
                    {currentPatients.map((patient) => (
                        <div key={patient.id} className="break-inside-avoid-column mb-4">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center space-x-3">
                                        <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden">
                                            {patient.avatarUrl ? <img src={patient.avatarUrl} alt="" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center font-bold text-slate-500">{patient.firstName[0]}</div>}
                                        </div>
                                        <span>{patient.firstName} {patient.lastName}</span>
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3 text-sm text-slate-600">
                                    <div className="flex justify-between items-center pb-2 border-b border-slate-100 mb-2">
                                        <span className="text-xs font-mono text-slate-500 bg-slate-100 px-2 py-1 rounded">{patient.identifier}</span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-2">
                                        <div>
                                            <p className="text-xs text-slate-400 uppercase">DOB</p>
                                            <p className="font-medium">{patient.dob}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-400 uppercase">Gender</p>
                                            <p className="font-medium">{patient.gender}</p>
                                        </div>
                                    </div>

                                    <div className="pt-2 border-t border-slate-100 space-y-2">
                                        {patient.address && (
                                            <div className="flex items-start space-x-2">
                                                <MapPin className="w-4 h-4 text-slate-400 mt-0.5" />
                                                <span>{patient.address.city}, {patient.address.state}</span>
                                            </div>
                                        )}
                                        {patient.maritalStatus && (
                                            <div className="flex items-center space-x-2">
                                                <Heart className="w-4 h-4 text-slate-400" />
                                                <span>{patient.maritalStatus}</span>
                                            </div>
                                        )}
                                        {patient.communication && (
                                            <div className="flex items-center space-x-2">
                                                <Languages className="w-4 h-4 text-slate-400" />
                                                <span>{patient.communication.language}</span>
                                            </div>
                                        )}
                                        {patient.generalPractitioner && (
                                            <div className="flex items-center space-x-2">
                                                <User className="w-4 h-4 text-slate-400" />
                                                <span className="truncate" title={patient.generalPractitioner}>{patient.generalPractitioner}</span>
                                            </div>
                                        )}
                                        {patient.managingOrganization && (
                                            <div className="flex items-center space-x-2">
                                                <Building2 className="w-4 h-4 text-slate-400" />
                                                <span className="truncate" title={patient.managingOrganization}>{patient.managingOrganization}</span>
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex justify-end pt-2">
                                        <Button variant="outline" size="sm" onClick={() => navigate(`/patients/${patient.id}`)}>View Details</Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    ))}
                </div>
            )}

            {/* Pagination Controls */}
            {patients.length > 0 && (
                <div className="flex justify-center items-center space-x-2 mt-8 pb-8">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                    >
                        <ChevronLeft className="w-4 h-4 mr-1" /> Previous
                    </Button>
                    <span className="text-sm text-slate-600">
                        Page {currentPage} of {totalPages}
                    </span>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                    >
                        Next <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                </div>
            )}
        </div>
    );
};

export default Patients;
