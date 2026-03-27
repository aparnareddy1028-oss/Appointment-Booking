import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { Booking, QueueStatus, PriorityType } from '../types';
import toast from 'react-hot-toast';

interface QueueContextType {
    bookings: Booking[];
    addBooking: (booking: Omit<Booking, 'id' | 'status' | 'createdAt'>) => Promise<Booking>;
    cancelBooking: (id: string) => void;
    upgradePriority: (id: string) => void;
    getQueueStatus: (bookingId: string) => QueueStatus | null;
}

const QueueContext = createContext<QueueContextType | undefined>(undefined);

// Helper to simulate time and dynamic queue
const ESTIMATED_TIME_PER_PATIENT = 15; // 15 mins

export function QueueProvider({ children }: { children: React.ReactNode }) {
    const [bookings, setBookings] = useState<Booking[]>(() => {
        const saved = localStorage.getItem('bookings');
        return saved ? JSON.parse(saved) : [];
    });

    const [currentServingIndex] = useState(0);

    // Sort bookings based on priority and time
    const sortQueue = useCallback((list: Booking[]) => {
        return [...list].sort((a, b) => {
            // First sort by status (waiting comes first)
            if (a.status === 'completed' && b.status !== 'completed') return 1;
            if (a.status !== 'completed' && b.status === 'completed') return -1;

            const priorityWeight = { 'Emergency': 3, 'Priority': 2, 'Normal': 1 };
            if (priorityWeight[b.priority] !== priorityWeight[a.priority]) {
                return priorityWeight[b.priority] - priorityWeight[a.priority];
            }
            return a.createdAt - b.createdAt;
        });
    }, []);

    // Update localStorage when orders change
    useEffect(() => {
        localStorage.setItem('bookings', JSON.stringify(bookings));
    }, [bookings]);

    // Simulate queue moving every 60 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setBookings(prev => {
                const sorted = sortQueue(prev);
                const nextWaitingIndex = sorted.findIndex(b => b.status === 'waiting' || b.status === 'confirmed');
                if (nextWaitingIndex !== -1 && prev.length > 0) {
                    // just mock someone getting completed with a chance
                    if (Math.random() > 0.7) {
                        const newBookings = [...sorted];
                        newBookings[nextWaitingIndex] = { ...newBookings[nextWaitingIndex], status: 'completed' };
                        toast.success(`Booking ${newBookings[nextWaitingIndex].id} has been completed!`);
                        return newBookings;
                    }
                }
                return prev;
            });
        }, 60000); // Check every minute
        return () => clearInterval(interval);
    }, [sortQueue]);

    const addBooking = async (bData: Omit<Booking, 'id' | 'status' | 'createdAt'>): Promise<Booking> => {
        // Simulate API Delay
        await new Promise(res => setTimeout(res, 1000));

        const newBooking: Booking = {
            ...bData,
            id: Math.random().toString(36).substr(2, 9).toUpperCase(),
            status: 'confirmed',
            createdAt: Date.now(),
        };

        setBookings(prev => {
            const updated = sortQueue([...prev, newBooking]);
            return updated;
        });

        return newBooking;
    };

    const cancelBooking = (id: string) => {
        setBookings(prev => prev.map(b => b.id === id ? { ...b, status: 'cancelled' } : b));
        toast.success('Booking cancelled successfully.');
    };

    const upgradePriority = (id: string) => {
        setBookings(prev => {
            const updated = prev.map(b => b.id === id ? { ...b, priority: 'Priority' as PriorityType } : b);
            return sortQueue(updated);
        });
        toast.success('Successfully upgraded to Priority.');
    };

    const getQueueStatus = (bookingId: string): QueueStatus | null => {
        const activeBookings = bookings.filter(b => b.status === 'waiting' || b.status === 'confirmed');
        const sortedActive = sortQueue(activeBookings);
        const pos = sortedActive.findIndex(b => b.id === bookingId);

        if (pos === -1) return null;

        return {
            bookingId,
            position: pos + 1,
            estimatedWaitTime: (pos + 1) * ESTIMATED_TIME_PER_PATIENT,
            currentServing: currentServingIndex + 1,
        };
    };

    return (
        <QueueContext.Provider value={{ bookings, addBooking, cancelBooking, upgradePriority, getQueueStatus }}>
            {children}
        </QueueContext.Provider>
    );
}

export const useQueue = () => {
    const context = useContext(QueueContext);
    if (!context) throw new Error('useQueue must be used within QueueProvider');
    return context;
};
