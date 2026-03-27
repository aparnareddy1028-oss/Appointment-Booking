import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useQueue } from '../context/QueueContext';
import { Check, ChevronRight, Activity, Calendar as CalIcon, FastForward, FileText, CheckCircle, Loader2 } from 'lucide-react';
import type { ServiceType, PriorityType } from '../types';
import { format } from 'date-fns';
import { cn } from '../utils/cn';

const STEPS = [
    { id: 1, name: 'Service', icon: Activity },
    { id: 2, name: 'Date & Time', icon: CalIcon },
    { id: 3, name: 'Urgency', icon: FastForward },
    { id: 4, name: 'Details', icon: FileText },
    { id: 5, name: 'Confirm', icon: CheckCircle },
];

const SERVICES: ServiceType[] = ['Consultation', 'Follow-up', 'Check-up', 'Lab Test'];
const PRIORITIES: { type: PriorityType, desc: string, color: string }[] = [
    { type: 'Normal', desc: 'Standard queue based on arrival time.', color: 'text-indigo-600 bg-indigo-50 border-indigo-200' },
    { type: 'Priority', desc: 'Front of the queue, skips standard waits.', color: 'text-amber-600 bg-amber-50 border-amber-200' },
    { type: 'Emergency', desc: 'Immediate attention required.', color: 'text-red-600 bg-red-50 border-red-200' },
];

const TIME_SLOTS = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
    '11:00 AM', '11:30 AM', '01:00 PM', '01:30 PM',
    '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
];

export const Book = () => {
    const { user } = useAuth();
    const { addBooking } = useQueue();
    const navigate = useNavigate();

    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        service: '' as ServiceType | '',
        date: format(new Date(), 'yyyy-MM-dd'),
        timeSlot: '',
        priority: 'Normal' as PriorityType,
        details: '',
    });

    const handleNext = () => setStep(s => Math.min(s + 1, 5));
    const handlePrev = () => setStep(s => Math.max(s - 1, 1));

    const canProceed = () => {
        if (step === 1) return !!formData.service;
        if (step === 2) return !!formData.date && !!formData.timeSlot;
        if (step === 3) return !!formData.priority;
        if (step === 4) return true; // Details optional
        return true;
    };

    const submitBooking = async () => {
        if (!user) return;
        setLoading(true);
        try {
            await addBooking({
                userId: user.id,
                service: formData.service as ServiceType,
                date: formData.date,
                timeSlot: formData.timeSlot,
                priority: formData.priority,
                details: formData.details,
            });
            navigate('/dashboard');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto animate-fade-in">
            <div className="mb-10 text-center">
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Book Appointment</h1>
                <p className="text-slate-500 dark:text-slate-400">Complete the steps below to secure your spot in the queue.</p>
            </div>

            {/* Stepper */}
            <div className="mb-12">
                <div className="flex items-center justify-between relative">
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-slate-200 dark:bg-slate-700 rounded-full" />
                    <div
                        className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-indigo-600 rounded-full transition-all duration-300"
                        style={{ width: `${((step - 1) / (STEPS.length - 1)) * 100}%` }}
                    />
                    {STEPS.map((s) => (
                        <div key={s.id} className="relative flex flex-col items-center">
                            <div className={cn(
                                "w-12 h-12 rounded-full flex items-center justify-center border-4 transition-colors z-10",
                                step === s.id ? "border-indigo-100 bg-indigo-600 text-white dark:border-indigo-900/50" :
                                    step > s.id ? "border-indigo-600 bg-indigo-600 text-white" :
                                        "border-white bg-slate-100 text-slate-400 dark:border-slate-800 dark:bg-slate-800"
                            )}>
                                {step > s.id ? <Check className="w-6 h-6" /> : <s.icon className="w-5 h-5" />}
                            </div>
                            <span className={cn(
                                "absolute -bottom-6 text-xs font-semibold whitespace-nowrap",
                                step >= s.id ? "text-indigo-600 dark:text-indigo-400" : "text-slate-400 dark:text-slate-500"
                            )}>
                                {s.name}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Step Content */}
            <div className="card shadow-lg min-h-[400px] flex flex-col pt-10">
                <div className="flex-1 px-2 sm:px-6">
                    {step === 1 && (
                        <div className="animate-fade-in-up">
                            <h2 className="text-xl font-bold mb-6">What service do you need?</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {SERVICES.map(srv => (
                                    <button
                                        key={srv}
                                        onClick={() => setFormData({ ...formData, service: srv })}
                                        className={cn(
                                            "p-4 rounded-xl border-2 text-left transition-all",
                                            formData.service === srv
                                                ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20"
                                                : "border-slate-200 hover:border-indigo-300 dark:border-slate-700 dark:hover:border-indigo-500/50 hover:shadow-md"
                                        )}
                                    >
                                        <span className="font-medium text-lg block">{srv}</span>
                                        <span className="text-sm text-slate-500 mt-1 block">General diagnostic and consultation</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="animate-fade-in-up">
                            <h2 className="text-xl font-bold mb-6">Choose a date and time slot</h2>
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium mb-2">Select Date</label>
                                    <input
                                        type="date"
                                        min={format(new Date(), 'yyyy-MM-dd')}
                                        value={formData.date}
                                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                        className="input w-full max-w-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-2">Select Time</label>
                                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                                        {TIME_SLOTS.map(time => (
                                            <button
                                                key={time}
                                                onClick={() => setFormData({ ...formData, timeSlot: time })}
                                                className={cn(
                                                    "py-2 px-3 rounded-lg text-sm font-medium text-center transition-all border",
                                                    formData.timeSlot === time
                                                        ? "bg-indigo-600 text-white border-transparent shadow-md"
                                                        : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-indigo-500 text-slate-700 dark:text-slate-300 hover:shadow-sm"
                                                )}
                                            >
                                                {time}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="animate-fade-in-up">
                            <h2 className="text-xl font-bold mb-6">Select urgency level</h2>
                            <div className="space-y-4">
                                {PRIORITIES.map(pri => (
                                    <button
                                        key={pri.type}
                                        onClick={() => setFormData({ ...formData, priority: pri.type })}
                                        className={cn(
                                            "w-full p-4 rounded-xl border-2 text-left transition-all flex items-start",
                                            formData.priority === pri.type
                                                ? pri.color + " shadow-sm"
                                                : "border-slate-200 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800"
                                        )}
                                    >
                                        <div className={cn(
                                            "w-5 h-5 rounded-full border-2 mr-4 mt-0.5 flex-shrink-0 flex items-center justify-center",
                                            formData.priority === pri.type ? "border-current" : "border-slate-300"
                                        )}>
                                            {formData.priority === pri.type && <div className="w-2.5 h-2.5 rounded-full bg-current" />}
                                        </div>
                                        <div>
                                            <span className="font-bold text-lg block">{pri.type}</span>
                                            <span className="text-sm opacity-80 mt-1 block">{pri.desc}</span>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {step === 4 && (
                        <div className="animate-fade-in-up">
                            <h2 className="text-xl font-bold mb-6">Additional Details (Optional)</h2>
                            <textarea
                                rows={5}
                                className="input w-full"
                                placeholder="Briefly describe your symptoms or reason for visit..."
                                value={formData.details}
                                onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                            />
                        </div>
                    )}

                    {step === 5 && (
                        <div className="animate-fade-in-up text-center">
                            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                <CheckCircle className="w-8 h-8" />
                            </div>
                            <h2 className="text-2xl font-bold mb-2">Review your booking</h2>
                            <p className="text-slate-500 mb-8">Please check the details below before confirming.</p>

                            <div className="bg-slate-50 dark:bg-slate-900 rounded-xl p-6 text-left space-y-4 max-w-sm mx-auto border border-slate-200 dark:border-slate-800">
                                <div className="flex justify-between border-b border-slate-200 dark:border-slate-700 pb-3">
                                    <span className="text-slate-500">Service</span>
                                    <span className="font-semibold">{formData.service}</span>
                                </div>
                                <div className="flex justify-between border-b border-slate-200 dark:border-slate-700 pb-3">
                                    <span className="text-slate-500">Date</span>
                                    <span className="font-semibold">{format(new Date(formData.date), 'MMMM d, yyyy')}</span>
                                </div>
                                <div className="flex justify-between border-b border-slate-200 dark:border-slate-700 pb-3">
                                    <span className="text-slate-500">Time</span>
                                    <span className="font-semibold">{formData.timeSlot}</span>
                                </div>
                                <div className="flex justify-between pb-1">
                                    <span className="text-slate-500">Urgency</span>
                                    <span className={cn(
                                        "font-bold uppercase tracking-wide text-sm",
                                        formData.priority === 'Emergency' ? "text-red-500" :
                                            formData.priority === 'Priority' ? "text-amber-500" : "text-indigo-500"
                                    )}>{formData.priority}</span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer actions */}
                <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 flex justify-between">
                    <button
                        onClick={handlePrev}
                        disabled={step === 1 || loading}
                        className="btn btn-secondary px-6 disabled:opacity-0"
                    >
                        Back
                    </button>

                    {step < 5 ? (
                        <button
                            onClick={handleNext}
                            disabled={!canProceed()}
                            className="btn btn-primary px-8 group"
                        >
                            Continue
                            <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                        </button>
                    ) : (
                        <button
                            onClick={submitBooking}
                            disabled={loading}
                            className="btn btn-primary px-8 group bg-emerald-600 hover:bg-emerald-700 focus:ring-emerald-500 text-white"
                        >
                            {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <Check className="w-4 h-4 mr-2" />}
                            Confirm Booking
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};
