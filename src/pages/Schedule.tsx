import { useState } from 'react';
import { ChevronLeft, ChevronRight, Video, MapPin, Plus } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Modal } from '../components/ui/Modal';
import { Input } from '../components/ui/Input';

const Schedule = () => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [isBookingOpen, setIsBookingOpen] = useState(false);

    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const timeSlots = ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'];

    // Mock Appointments
    const appointments = [
        { id: 1, patient: 'Sarah Connor', time: '10:00 AM', type: 'Virtual', status: 'Confirmed' },
        { id: 2, patient: 'James Cameron', time: '02:00 PM', type: 'In-Person', status: 'Pending' },
    ];

    const handlePrevDay = () => {
        const newDate = new Date(currentDate);
        newDate.setDate(currentDate.getDate() - 1);
        setCurrentDate(newDate);
    };

    const handleNextDay = () => {
        const newDate = new Date(currentDate);
        newDate.setDate(currentDate.getDate() + 1);
        setCurrentDate(newDate);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Schedule</h1>
                    <p className="text-slate-500">Manage appointments and availability.</p>
                </div>
                <Button onClick={() => setIsBookingOpen(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    New Appointment
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Calendar / Date Picker (Simplified for UI) */}
                <Card className="lg:col-span-1 h-fit">
                    <CardHeader>
                        <CardTitle>Calendar</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex justify-between items-center mb-4">
                            <span className="font-semibold text-slate-700">
                                {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                            </span>
                            <div className="flex space-x-1">
                                <button onClick={handlePrevDay} className="p-1 hover:bg-slate-100 rounded">
                                    <ChevronLeft className="w-5 h-5 text-slate-500" />
                                </button>
                                <button onClick={handleNextDay} className="p-1 hover:bg-slate-100 rounded">
                                    <ChevronRight className="w-5 h-5 text-slate-500" />
                                </button>
                            </div>
                        </div>
                        {/* Simple Date Grid Placeholder */}
                        <div className="grid grid-cols-7 gap-1 text-center text-sm mb-2">
                            {days.map(d => <div key={d} className="text-slate-400 font-medium py-1">{d}</div>)}
                        </div>
                        <div className="grid grid-cols-7 gap-1 text-center text-sm">
                            {Array.from({ length: 30 }).map((_, i) => (
                                <button key={i} className={`py-2 rounded-full hover:bg-primary-50 hover:text-primary-600 transition-colors ${i + 1 === currentDate.getDate() ? 'bg-primary-600 text-white hover:bg-primary-700 hover:text-white' : 'text-slate-700'}`}>
                                    {i + 1}
                                </button>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Day View */}
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle className="flex items-center justify-between">
                            <span>{currentDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
                            <span className="text-sm font-normal text-slate-500">2 Appointments</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {timeSlots.map(slot => {
                            const appt = appointments.find(a => a.time === slot);
                            return (
                                <div key={slot} className="flex group">
                                    <div className="w-20 text-sm font-medium text-slate-500 pt-3">{slot}</div>
                                    <div className={`flex-1 p-3 rounded-lg border ml-4 transition-all ${appt ? 'bg-white border-slate-200 shadow-sm hover:border-primary-200' : 'bg-slate-50 border-transparent border-dashed'}`}>
                                        {appt ? (
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h4 className="font-semibold text-slate-800">{appt.patient}</h4>
                                                    <div className="flex items-center text-xs text-slate-500 mt-1 space-x-3">
                                                        <span className="flex items-center">
                                                            {appt.type === 'Virtual' ? <Video className="w-3 h-3 mr-1" /> : <MapPin className="w-3 h-3 mr-1" />}
                                                            {appt.type}
                                                        </span>
                                                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${appt.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                                                            {appt.status}
                                                        </span>
                                                    </div>
                                                </div>
                                                <Button size="sm" variant="ghost">Details</Button>
                                            </div>
                                        ) : (
                                            <div className="h-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Button size="sm" variant="outline" className="h-6 text-xs">Book Slot</Button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </CardContent>
                </Card>
            </div>

            <Modal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} title="Book Appointment">
                <form className="space-y-4">
                    <Input label="Patient Name" placeholder="Search patient..." />
                    <div className="grid grid-cols-2 gap-4">
                        <Input type="date" label="Date" />
                        <Input type="time" label="Time" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Type</label>
                        <div className="flex space-x-4">
                            <label className="flex items-center space-x-2">
                                <input type="radio" name="type" value="virtual" className="text-primary-600 focus:ring-primary-500" />
                                <span className="text-sm text-slate-700">Virtual (Video)</span>
                            </label>
                            <label className="flex items-center space-x-2">
                                <input type="radio" name="type" value="physical" className="text-primary-600 focus:ring-primary-500" />
                                <span className="text-sm text-slate-700">In-Person</span>
                            </label>
                        </div>
                    </div>
                    <div className="flex justify-end space-x-2 pt-4">
                        <Button type="button" variant="ghost" onClick={() => setIsBookingOpen(false)}>Cancel</Button>
                        <Button type="submit">Confirm Booking</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default Schedule;
