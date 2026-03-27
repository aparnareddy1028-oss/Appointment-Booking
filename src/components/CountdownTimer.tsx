import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';
import { cn } from '../utils/cn';

interface CountdownTimerProps {
    initialMinutes: number;
    className?: string;
}

export const CountdownTimer = ({ initialMinutes, className }: CountdownTimerProps) => {
    // Convert minutes to seconds
    const [timeLeft, setTimeLeft] = useState(initialMinutes * 60);

    useEffect(() => {
        // If the estimate updates from outside context, reset the timer
        setTimeLeft(initialMinutes * 60);
    }, [initialMinutes]);

    useEffect(() => {
        if (timeLeft <= 0) return;

        const intervalId = setInterval(() => {
            setTimeLeft(prev => Math.max(0, prev - 1));
        }, 1000);

        return () => clearInterval(intervalId);
    }, [timeLeft]);

    const hours = Math.floor(timeLeft / 3600);
    const minutes = Math.floor((timeLeft % 3600) / 60);
    const seconds = timeLeft % 60;

    const formatTime = (time: number) => time.toString().padStart(2, '0');

    return (
        <div className={cn("flex flex-col items-center justify-center font-mono", className)}>
            <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4 mr-1 opacity-70" />
                {hours > 0 && (
                    <>
                        <span className="text-xl font-bold">{formatTime(hours)}</span>
                        <span className="text-sm opacity-70">:</span>
                    </>
                )}
                <span className="text-xl font-bold">{formatTime(minutes)}</span>
                <span className="text-sm opacity-70">:</span>
                <span className="text-xl font-bold">{formatTime(seconds)}</span>
            </div>
        </div>
    );
};
