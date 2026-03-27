import { Link } from 'react-router-dom';
import { Clock, ArrowRight, Zap, Shield, Users } from 'lucide-react';

export const Home = () => {
    return (
        <div className="flex flex-col items-center justify-center pt-10 pb-20">
            <div className="text-center max-w-3xl mb-16 animate-fade-in-up">
                <div className="inline-flex items-center space-x-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full text-sm font-medium mb-6">
                    <Zap className="w-4 h-4" />
                    <span>Next-Gen Booking System</span>
                </div>
                <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight mb-6 text-slate-900 dark:text-white leading-tight">
                    Smarter queues for an <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">impatient world.</span>
                </h1>
                <p className="text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto">
                    Experience real-time queue tracking, priority bookings, and intelligent waiting time estimations directly from your dashboard.
                </p>
                <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                    <Link to="/signup" className="btn btn-primary text-lg px-8 py-4 group">
                        Get Started Free
                        <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <Link to="/login" className="btn btn-secondary text-lg px-8 py-4">
                        Sign In to Dashboard
                    </Link>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl mt-8">
                {[
                    {
                        icon: Clock,
                        title: 'Live Queue Tracking',
                        desc: 'See exactly where you stand in line and get accurate estimated wait times using our dynamic timing algorithm.',
                        color: 'text-blue-500',
                        bg: 'bg-blue-100 dark:bg-blue-900/40'
                    },
                    {
                        icon: Shield,
                        title: 'Priority Upgrades',
                        desc: 'Emergency or priority? Upgrade your status to immediately jump ahead in the queue with real-time recalculations.',
                        color: 'text-amber-500',
                        bg: 'bg-amber-100 dark:bg-amber-900/40'
                    },
                    {
                        icon: Users,
                        title: 'Seamless Management',
                        desc: 'Easily book, reschedule, or cancel your appointments directly from your personalized dashboard.',
                        color: 'text-emerald-500',
                        bg: 'bg-emerald-100 dark:bg-emerald-900/40'
                    }
                ].map((feature, idx) => (
                    <div key={idx} className="card p-8 flex flex-col items-start hover:-translate-y-1 transition-transform duration-300">
                        <div className={`p-3 rounded-lg ${feature.bg} mb-4`}>
                            <feature.icon className={`w-6 h-6 ${feature.color}`} />
                        </div>
                        <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                            {feature.desc}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};
