export type User = {
    id: string;
    name: string;
    email: string;
};

export type ServiceType = 'Consultation' | 'Follow-up' | 'Check-up' | 'Lab Test';
export type PriorityType = 'Normal' | 'Priority' | 'Emergency';
export type BookingStatus = 'waiting' | 'confirmed' | 'completed' | 'cancelled';

export interface Booking {
    id: string;
    userId: string;
    service: ServiceType;
    date: string;
    timeSlot: string;
    priority: PriorityType;
    details: string;
    status: BookingStatus;
    createdAt: number;
}

export interface QueueStatus {
    bookingId: string;
    position: number;
    estimatedWaitTime: number; // in minutes
    currentServing: number;
}
