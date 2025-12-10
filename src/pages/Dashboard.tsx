
import { LayoutDashboard, Users, Calendar, Activity, DollarSign, TrendingUp, Clock, UserCheck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
} from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
);
const Dashboard = () => {
    const revenueData = {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
            {
                label: 'Revenue ($)',
                data: [12000, 19000, 15000, 22000, 18000, 28000, 24000],
                borderColor: 'rgb(14, 165, 233)', // primary-500
                backgroundColor: 'rgba(14, 165, 233, 0.5)',
                tension: 0.4,
            },
        ],
    };

    const patientSatisfactionData = {
        labels: ['Very Satisfied', 'Satisfied', 'Neutral', 'Dissatisfied'],
        datasets: [
            {
                data: [65, 25, 7, 3],
                backgroundColor: [
                    'rgba(16, 185, 129, 0.8)', // emerald-500
                    'rgba(59, 130, 246, 0.8)', // blue-500
                    'rgba(245, 158, 11, 0.8)', // amber-500
                    'rgba(239, 68, 68, 0.8)',  // red-500
                ],
                borderWidth: 1,
            },
        ],
    };

    const waitingRoom = [
        { id: 1, name: 'Alice Walker', time: '10:15 AM', status: 'Checked In', type: 'Physical' },
        { id: 2, name: 'Robert Fox', time: '10:30 AM', status: 'Delayed', type: 'Virtual' },
        { id: 3, name: 'Emily Blunt', time: '10:45 AM', status: 'Checked In', type: 'Physical' },
        { id: 4, name: 'John Doe', time: '11:00 AM', status: 'Waiting', type: 'Physical' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
                    <p className="text-slate-500">Welcome back, Dr. Rajasekhar</p>
                </div>
                <div className="flex space-x-3">
                    <Button variant="outline">
                        <Clock className="w-4 h-4 mr-2" />
                        Time Log
                    </Button>
                    <Button>
                        <LayoutDashboard className="w-4 h-4 mr-2" />
                        Customize Layout
                    </Button>
                </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                    <CardContent className="p-6 flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500 font-medium">Total Patients</p>
                            <h3 className="text-2xl font-bold text-slate-800">14,203</h3>
                            <p className="text-xs text-emerald-600 flex items-center mt-1">
                                <TrendingUp className="w-3 h-3 mr-1" /> +12.5%
                            </p>
                        </div>
                        <div className="p-3 bg-blue-100 text-blue-600 rounded-full">
                            <Users className="w-6 h-6" />
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-6 flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500 font-medium">Appointments</p>
                            <h3 className="text-2xl font-bold text-slate-800">48</h3>
                            <p className="text-xs text-emerald-600 flex items-center mt-1">
                                <TrendingUp className="w-3 h-3 mr-1" /> +5.2%
                            </p>
                        </div>
                        <div className="p-3 bg-violet-100 text-violet-600 rounded-full">
                            <Calendar className="w-6 h-6" />
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-6 flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500 font-medium">Revenue</p>
                            <h3 className="text-2xl font-bold text-slate-800">$124,500</h3>
                            <p className="text-xs text-rose-600 flex items-center mt-1">
                                <TrendingUp className="w-3 h-3 mr-1" /> -2.4%
                            </p>
                        </div>
                        <div className="p-3 bg-emerald-100 text-emerald-600 rounded-full">
                            <DollarSign className="w-6 h-6" />
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-6 flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500 font-medium">Avg. Wait Time</p>
                            <h3 className="text-2xl font-bold text-slate-800">14m</h3>
                            <p className="text-xs text-emerald-600 flex items-center mt-1">
                                <TrendingUp className="w-3 h-3 mr-1" /> -1.2m
                            </p>
                        </div>
                        <div className="p-3 bg-amber-100 text-amber-600 rounded-full">
                            <Activity className="w-6 h-6" />
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Charts & Waiting Room */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Revenue Overview</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px] flex items-center justify-center">
                            <Line data={revenueData} options={{ maintainAspectRatio: false, responsive: true }} />
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Waiting Room (Live)</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {waitingRoom.map((patient) => (
                                <div key={patient.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600">
                                            {patient.name.split(' ').map(n => n[0]).join('')}
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-slate-800">{patient.name}</p>
                                            <p className="text-xs text-slate-500">{patient.time} • {patient.type}</p>
                                        </div>
                                    </div>
                                    <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded-full ${patient.status === 'Checked In' ? 'bg-emerald-100 text-emerald-700' :
                                        patient.status === 'Delayed' ? 'bg-rose-100 text-rose-700' :
                                            'bg-blue-100 text-blue-700'
                                        }`}>
                                        {patient.status}
                                    </span>
                                </div>
                            ))}
                            <Button variant="outline" className="w-full text-xs" size="sm">View All Queue</Button>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Bottom Row - Patient Satisfaction & Recent Activity */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Patient Satisfaction</CardTitle>
                    </CardHeader>
                    <CardContent className="flex justify-center">
                        <div className="h-[200px] w-[200px]">
                            <Doughnut data={patientSatisfactionData} />
                        </div>
                    </CardContent>
                </Card>
                <Card className="md:col-span-2">
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex items-start space-x-3 pb-3 border-b border-slate-100 last:border-0 last:pb-0">
                                    <div className="p-2 bg-slate-100 rounded-full text-slate-500 mt-1">
                                        <UserCheck className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-slate-800"><span className="font-bold">Dr. Sarah</span> updated <span className="font-bold">James Doe's</span> medical record.</p>
                                        <p className="text-xs text-slate-400">2 minutes ago</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default Dashboard;
