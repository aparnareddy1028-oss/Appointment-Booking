import { useParams, Link } from 'react-router-dom';
import { useQueue } from '../context/QueueContext';
import { ArrowLeft, Clock, Users, Navigation, AlertCircle } from 'lucide-react';
import { CountdownTimer } from '../components/CountdownTimer';
import { cn } from '../utils/cn';

export const QueueStatusTracker = () => {
    const { id } = useParams<{ id: string }>();
    const { getQueueStatus, bookings } = useQueue();

    const booking = bookings.find((b) => b.id === id);
    const status = id ? getQueueStatus(id) : null;

    if (!booking) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center animate-fade-in">
                <AlertCircle className="w-16 h-16 text-slate-300 dark:text-slate-600 mb-4" />
                <h2 className="text-2xl font-bold mb-2 text-slate-800 dark:text-white">Booking Not Found</h2>
                <p className="text-slate-500 mb-6">We couldn't locate this booking ID in our system.</p>
                <Link to="/dashboard" className="btn btn-primary">
                    Return to Dashboard
                </Link>
            </div>
        );
    }

    // If completed or cancelled, handle gracefully
    if (booking.status === 'completed' || booking.status === 'cancelled') {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center animate-fade-in">
                <div className={cn(
                    "w-20 h-20 rounded-full flex items-center justify-center mb-6",
                    booking.status === 'completed' ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30" : "bg-red-100 text-red-600 dark:bg-red-900/30"
                )}>
                    {booking.status === 'completed' ? <Navigation className="w-10 h-10" /> : <AlertCircle className="w-10 h-10" />}
                </div>
                <h2 className="text-3xl font-bold mb-2">
                    {booking.status === 'completed' ? 'Appointment Completed!' : 'Appointment Cancelled'}
                </h2>
                <p className="text-slate-500 mb-8 max-w-sm">
                    {booking.status === 'completed'
                        ? 'Your booking is marked as complete. Thank you for visiting!'
                        : 'Your appointment was cancelled and you are no longer in the queue.'}
                </p>
                <Link to="/dashboard" className="btn btn-secondary flex items-center">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto animate-fade-in">
            <div className="flex items-center mb-8">
                <Link to="/dashboard" className="p-2 mr-4 rounded-full text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold">Live Tracking: #{booking.id}</h1>
                    <p className="text-sm text-slate-500">{booking.service}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
                {/* Main Status Ring */}
                <div className="card md:col-span-2 flex flex-col items-center justify-center py-12 relative overflow-hidden group">

                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 to-white dark:from-slate-800 dark:to-slate-900 -z-10" />
                    <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-blue-400 to-indigo-500" />

                    <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-8 flex items-center">
                        <span className="relative flex h-3 w-3 mr-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
                        </span>
                        Live Updates
                    </p>

                    <div className="relative w-48 h-48 md:w-56 md:h-56 flex flex-col items-center justify-center rounded-full border-[6px] border-indigo-100 dark:border-indigo-900/40 shadow-xl bg-white dark:bg-slate-800">
                        {status ? (
                            <>
                                <span className="text-6xl font-extrabold text-slate-800 dark:text-white">#{status.position}</span>
                                <span className="text-sm font-medium text-slate-500 mt-2">in queue</span>
                            </>
                        ) : (
                            <span className="text-2xl font-bold animate-pulse">Calculating...</span>
                        )}
                    </div>

                    {status && (
                        <div className="mt-10 mb-4 bg-slate-50 dark:bg-slate-900/50 px-8 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 w-full max-w-sm">
                            <span className="text-sm text-center block text-slate-500 mb-1">Estimated Wait</span>
                            <CountdownTimer
                                initialMinutes={status.estimatedWaitTime}
                                className="text-3xl text-indigo-700 dark:text-indigo-400"
                            />
                        </div>
                    )}
                </div>

                {/* Stats Panel */}
                <div className="card flex items-center space-x-4">
                    <div className="p-4 rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                        <Users className="w-8 h-8" />
                    </div>
                    <div>
                        <span className="block text-sm font-medium text-slate-500 mb-1">Current Serving</span>
                        <span className="text-2xl font-bold">#{status?.currentServing || 0}</span>
                    </div>
                </div>

                <div className="card flex items-center space-x-4">
                    <div className="p-4 rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400">
                        <Clock className="w-8 h-8" />
                    </div>
                    <div>
                        <span className="block text-sm font-medium text-slate-500 mb-1">Urgency Level</span>
                        <span className={cn(
                            "text-xl font-bold",
                            booking.priority === 'Emergency' ? "text-red-500" :
                                booking.priority === 'Priority' ? "text-amber-500" : "text-indigo-500"
                        )}>
                            {booking.priority}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};
