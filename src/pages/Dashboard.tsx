import { useAuth } from '../context/AuthContext';
import { useQueue } from '../context/QueueContext';
import { Link } from 'react-router-dom';
import { Calendar, AlertCircle, Clock, FastForward, Trash2, ExternalLink } from 'lucide-react';
import { CountdownTimer } from '../components/CountdownTimer';
import { cn } from '../utils/cn';
import { format } from 'date-fns';

export const Dashboard = () => {
    const { user } = useAuth();
    const { bookings, cancelBooking, upgradePriority, getQueueStatus } = useQueue();

    const userBookings = bookings.filter(b => b.userId === user?.id).sort((a, b) => b.createdAt - a.createdAt);
    const activeBookings = userBookings.filter(b => b.status === 'waiting' || b.status === 'confirmed');
    const pastBookings = userBookings.filter(b => b.status === 'completed' || b.status === 'cancelled');

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Dashboard</h1>
                    <p className="mt-2 text-slate-600 dark:text-slate-400">Manage your appointments and view live queue status.</p>
                </div>
                <Link to="/book" className="btn btn-primary mt-4 sm:mt-0 shadow-lg shadow-indigo-500/30">
                    <Calendar className="w-5 h-5 mr-2" />
                    Book Appointment
                </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <h2 className="text-xl font-semibold flex items-center">
                        <AlertCircle className="w-5 h-5 mr-2 text-indigo-500" /> Active Appointments
                    </h2>

                    {activeBookings.length === 0 ? (
                        <div className="card text-center py-12">
                            <Calendar className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
                            <h3 className="text-lg font-medium">No active appointments</h3>
                            <p className="text-slate-500 mt-2">You're all caught up! Ready to book your next visit?</p>
                            <Link to="/book" className="btn btn-secondary mt-6">Book Now</Link>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {activeBookings.map((booking) => {
                                const qStatus = getQueueStatus(booking.id);
                                return (
                                    <div key={booking.id} className="card relative overflow-hidden group">
                                        <div className={cn(
                                            "absolute top-0 left-0 w-1 h-full",
                                            booking.priority === 'Emergency' ? "bg-red-500" :
                                                booking.priority === 'Priority' ? "bg-amber-500" : "bg-indigo-500"
                                        )} />
                                        <div className="flex flex-col md:flex-row justify-between">
                                            <div>
                                                <div className="flex items-center space-x-2 mb-2">
                                                    <span className={cn(
                                                        "px-2.5 py-0.5 rounded-full text-xs font-medium border",
                                                        booking.priority === 'Emergency' ? "bg-red-50 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-300" :
                                                            booking.priority === 'Priority' ? "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-300" :
                                                                "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-900/30 dark:text-indigo-300"
                                                    )}>
                                                        {booking.priority}
                                                    </span>
                                                    <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                                                        ID: {booking.id}
                                                    </span>
                                                </div>
                                                <h3 className="text-xl font-bold mb-1">{booking.service}</h3>
                                                <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">
                                                    {format(new Date(booking.date), 'PPPP')} at {booking.timeSlot}
                                                </p>
                                                {booking.details && (
                                                    <p className="text-sm bg-slate-50 dark:bg-slate-900/50 p-3 rounded-lg border border-slate-100 dark:border-slate-800">
                                                        {booking.details}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="mt-4 md:mt-0 flex flex-col items-start md:items-end justify-between">
                                                {qStatus && (
                                                    <div className="text-left md:text-right bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg border border-blue-100 dark:border-blue-800/50 w-full md:w-64 mb-4 relative group/status">
                                                        <Link to={`/queue-status/${booking.id}`} className="absolute top-3 right-3 p-1 rounded-md text-blue-500 hover:bg-blue-100 dark:hover:bg-blue-800 transition-colors" title="Open Tracker View">
                                                            <ExternalLink className="w-4 h-4" />
                                                        </Link>

                                                        <p className="text-xs text-blue-600/70 dark:text-blue-400 uppercase font-semibold tracking-wider mb-2">Queue Status</p>
                                                        <div className="flex justify-between items-end">
                                                            <div>
                                                                <span className="block text-3xl font-extrabold text-blue-700 dark:text-blue-300">
                                                                    #{qStatus.position}
                                                                </span>
                                                                <span className="text-xs text-blue-600 dark:text-blue-400">in line</span>
                                                            </div>
                                                            <div className="text-right">
                                                                <CountdownTimer
                                                                    initialMinutes={qStatus.estimatedWaitTime}
                                                                    className="text-lg text-blue-800 dark:text-blue-200"
                                                                />
                                                                <span className="text-xs text-blue-600 dark:text-blue-400">wait time</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}

                                                <div className="flex space-x-2 w-full md:w-auto">
                                                    {booking.priority === 'Normal' && (
                                                        <button
                                                            onClick={() => upgradePriority(booking.id)}
                                                            className="btn btn-secondary flex-1 md:flex-none py-1.5 px-3 text-sm text-amber-600 dark:text-amber-400 hover:text-amber-700 border-amber-200 hover:bg-amber-50 dark:border-amber-900/50 dark:hover:bg-amber-900/30"
                                                            title="Upgrade to Priority"
                                                        >
                                                            <FastForward className="w-4 h-4 mr-1.5" />
                                                            Upgrade
                                                        </button>
                                                    )}
                                                    <button
                                                        onClick={() => cancelBooking(booking.id)}
                                                        className="btn btn-secondary flex-1 md:flex-none py-1.5 px-3 text-sm text-red-600 dark:text-red-400 hover:text-red-700 border-red-200 hover:bg-red-50 dark:border-red-900/50 dark:hover:bg-red-900/30"
                                                    >
                                                        <Trash2 className="w-4 h-4 mr-1.5" />
                                                        Cancel
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                <div>
                    <h2 className="text-xl font-semibold mb-6 flex items-center">
                        <Clock className="w-5 h-5 mr-2 text-slate-500" /> Past Bookings
                    </h2>
                    <div className="card space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                        {pastBookings.length === 0 ? (
                            <p className="text-sm text-center py-4 text-slate-500">No history found</p>
                        ) : (
                            pastBookings.map((b) => (
                                <div key={b.id} className="pb-4 border-b border-slate-100 dark:border-slate-800 last:border-0 last:pb-0">
                                    <div className="flex justify-between items-start mb-1">
                                        <span className="font-medium text-slate-800 dark:text-slate-200">{b.service}</span>
                                        <span className={cn(
                                            "text-xs px-2 py-0.5 rounded-full font-medium",
                                            b.status === 'completed' ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" :
                                                "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400"
                                        )}>
                                            {b.status}
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-500">
                                        {format(new Date(b.date), 'MMM do, yyyy')} - {b.timeSlot}
                                    </p>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
