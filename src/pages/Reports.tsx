import { useState } from 'react';
import { FileText, Upload, CheckCircle, AlertTriangle, Eye, Download, BrainCircuit } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/Table';
import { Modal } from '../components/ui/Modal';
import { Input } from '../components/ui/Input';

const Reports = () => {
    const [isUploadOpen, setIsUploadOpen] = useState(false);
    const [isTrainingOpen, setIsTrainingOpen] = useState(false);

    // Mock Reports
    const reports = [
        { id: 1, patient: 'Sarah Connor', title: 'MRI Scan - Brain', date: '2024-03-15', status: 'Validated', aiScore: 98, type: 'Radiology' },
        { id: 2, patient: 'James Cameron', title: 'Blood Work - Complete', date: '2024-03-14', status: 'Pending Review', aiScore: 85, type: 'Lab' },
        { id: 3, patient: 'Ellen Ripley', title: 'Chest X-Ray', date: '2024-03-10', status: 'Anomaly Detected', aiScore: 45, type: 'Radiology' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Medical Reports</h1>
                    <p className="text-slate-500">Manage patient records and AI validation.</p>
                </div>
                <div className="flex space-x-3">
                    <Button variant="outline" onClick={() => setIsTrainingOpen(true)}>
                        <BrainCircuit className="w-4 h-4 mr-2" />
                        AI Training Session
                    </Button>
                    <Button onClick={() => setIsUploadOpen(true)}>
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Report
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Stats */}
                <Card>
                    <CardContent className="p-6 flex items-center space-x-4">
                        <div className="p-3 bg-blue-100 text-blue-600 rounded-full">
                            <FileText className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm text-slate-500 font-medium">Total Reports</p>
                            <h3 className="text-2xl font-bold text-slate-800">1,248</h3>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-6 flex items-center space-x-4">
                        <div className="p-3 bg-emerald-100 text-emerald-600 rounded-full">
                            <CheckCircle className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm text-slate-500 font-medium">AI Validated</p>
                            <h3 className="text-2xl font-bold text-slate-800">1,180</h3>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-6 flex items-center space-x-4">
                        <div className="p-3 bg-amber-100 text-amber-600 rounded-full">
                            <AlertTriangle className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm text-slate-500 font-medium">Anomalies Found</p>
                            <h3 className="text-2xl font-bold text-slate-800">68</h3>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Recent Reports</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Report Name</TableHead>
                                <TableHead>Patient</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead>AI Analysis</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {reports.map((report) => (
                                <TableRow key={report.id}>
                                    <TableCell>
                                        <div className="flex items-center space-x-3">
                                            <div className="p-2 bg-slate-100 rounded text-slate-500">
                                                <FileText className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <p className="font-medium text-slate-800">{report.title}</p>
                                                <p className="text-xs text-slate-500">{report.type}</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="font-medium text-slate-600">{report.patient}</TableCell>
                                    <TableCell>{report.date}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center space-x-2">
                                            <div className="w-full max-w-[100px] h-2 bg-slate-100 rounded-full overflow-hidden">
                                                <div
                                                    className={`h-full rounded-full ${report.aiScore > 90 ? 'bg-emerald-500' : report.aiScore > 70 ? 'bg-blue-500' : 'bg-rose-500'}`}
                                                    style={{ width: `${report.aiScore}%` }}
                                                />
                                            </div>
                                            <span className="text-xs font-medium text-slate-600">{report.aiScore}%</span>
                                        </div>
                                        <span className={`text-[10px] ${report.status === 'Anomaly Detected' ? 'text-rose-500 font-bold' : 'text-slate-400'}`}>
                                            {report.status}
                                        </span>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex items-center justify-end space-x-2">
                                            <Button variant="ghost" size="sm"><Eye className="w-4 h-4" /></Button>
                                            <Button variant="ghost" size="sm"><Download className="w-4 h-4" /></Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            <Modal isOpen={isUploadOpen} onClose={() => setIsUploadOpen(false)} title="Upload Medical Report">
                <div className="space-y-6">
                    <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:bg-slate-50 transition-colors cursor-pointer">
                        <Upload className="w-10 h-10 text-slate-400 mb-4" />
                        <p className="text-sm font-medium text-slate-700">Click to upload or drag and drop</p>
                        <p className="text-xs text-slate-500 mt-1">PDF, JPG, PNG (Max 10MB)</p>
                    </div>
                    <form className="space-y-4">
                        <Input label="Patient Name" placeholder="Select patient..." />
                        <Input label="Report Title" placeholder="e.g. Blood Test Results" />
                        <div className="flex justify-end space-x-2 pt-2">
                            <Button type="button" variant="ghost" onClick={() => setIsUploadOpen(false)}>Cancel</Button>
                            <Button type="submit">Upload & Analyze</Button>
                        </div>
                    </form>
                </div>
            </Modal>

            <Modal isOpen={isTrainingOpen} onClose={() => setIsTrainingOpen(false)} title="AI Training Session">
                <div className="space-y-4">
                    <div className="bg-slate-900 text-slate-300 p-4 rounded-lg font-mono text-xs h-64 overflow-y-auto">
                        <p>{'>'} Initializing Training Sequence...</p>
                        <p>{'>'} Loading dataset: [Radiology_Batch_2024.v2]</p>
                        <p className="text-emerald-400">{'>'} Dataset Verified (14,203 samples)</p>
                        <p>{'>'} Configuring Neural Network Layers...</p>
                        <p>{'>'} Starting Epoch 1/100...</p>
                        <p>... Accuracy: 0.4532 | Loss: 2.341</p>
                        <p>... Accuracy: 0.5120 | Loss: 2.105</p>
                        <p className="animate-pulse">_</p>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-500">Status: <span className="text-emerald-600 font-semibold">Running</span></span>
                        <Button variant="danger" size="sm" onClick={() => setIsTrainingOpen(false)}>Stop Session</Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default Reports;
