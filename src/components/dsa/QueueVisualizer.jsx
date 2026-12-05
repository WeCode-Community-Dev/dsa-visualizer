import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowRight, ArrowLeft, Eye, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

// Maximum number of items allowed in the queue
const MAX_SIZE = 10;

const QueueVisualizer = ({ darkMode }) => {
    const [queue, setQueue] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const [message, setMessage] = useState('Queue is empty');
    const [isPeeking, setIsPeeking] = useState(false);
    const nextIdRef = useRef(1);

    const handleEnqueue = () => {
        const trimmed = inputValue.trim().slice(0, 4);
        if (!trimmed) {
            setMessage('Enter a value first');
            return;
        }

        if (queue.length >= MAX_SIZE) {
            setMessage(`Queue Overflow! Max size (${MAX_SIZE}) reached.`);
            return;
        }

        const newItem = { id: nextIdRef.current++, value: trimmed };
        setQueue(prev => [...prev, newItem]);
        setInputValue('');
        setIsPeeking(false);
        setMessage(`Enqueued ${trimmed} at the rear`);
    };

    const handleDequeue = () => {
        if (queue.length === 0) {
            setMessage('Queue Underflow! Queue is empty.');
            return;
        }

        const removed = queue[0];
        setQueue(prev => prev.slice(1));
        setIsPeeking(false);
        setMessage(`Dequeued ${removed.value} from the front`);
    };

    const handlePeek = () => {
        if (queue.length === 0) {
            setMessage('Queue is empty');
            setIsPeeking(false);
            return;
        }

        setIsPeeking(true);
        setMessage(`Front element is ${queue[0].value}`);
    };

    const clearQueue = () => {
        setQueue([]);
        setIsPeeking(false);
        setMessage('Queue cleared');
    };

    return (
        <div className="space-y-6">
            <div className={cn("p-4 rounded-lg border flex flex-col lg:flex-row gap-3 lg:gap-4 items-stretch lg:items-center justify-between", darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200")}>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 w-full lg:w-auto">
                    <Input
                        className="w-full sm:w-24 h-9"
                        placeholder="Value"
                        maxLength={4}
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleEnqueue()}
                    />
                    <div className="grid grid-cols-2 sm:flex sm:items-center gap-2 w-full sm:w-auto">
                        <Button size="sm" onClick={handleEnqueue} className="w-full sm:w-auto bg-purple-500 hover:bg-purple-600 text-white">
                            <ArrowRight className="w-4 h-4 mr-1" /> Enqueue
                        </Button>
                        <Button size="sm" onClick={handleDequeue} variant="destructive" className="w-full sm:w-auto">
                            <ArrowLeft className="w-4 h-4 mr-1" /> Dequeue
                        </Button>
                        <Button size="sm" variant="outline" onClick={handlePeek} className={cn("w-full sm:w-auto bg-transparent border-cyan-500 text-cyan-500", darkMode ? "hover:bg-cyan-950 hover:text-cyan-300" : "hover:bg-cyan-50 hover:text-cyan-600")}>
                            <Eye className="w-4 h-4 mr-1" /> Peek
                        </Button>
                        <Button
                            size="sm"
                            variant="outline"
                            onClick={clearQueue}
                            title="Clear Queue"
                            className={cn("w-full sm:w-auto sm:border-transparent bg-transparent text-slate-400", darkMode ? "border-slate-700 hover:bg-slate-800 hover:text-slate-200" : "border-slate-300 hover:bg-slate-100 hover:text-slate-700")}
                        >
                            <Trash2 className="w-4 h-4 sm:mr-0 mr-1" />
                            <span className="sm:hidden">Clear</span>
                        </Button>
                    </div>
                </div>
                <div className="text-sm font-bold text-slate-500 text-center lg:text-right">
                    {message}
                </div>
            </div>

            <div className={cn("flex flex-col justify-center items-center min-h-[320px] border rounded-xl p-6 md:p-8 overflow-x-auto relative", darkMode ? "bg-slate-950 border-slate-800" : "bg-slate-50 border-slate-200")}>
                <div className={cn("w-full max-w-3xl min-h-[120px] border-4 rounded-xl transition-colors duration-300 relative overflow-x-auto", darkMode ? "border-slate-700 bg-slate-900/50" : "border-slate-300 bg-white")}>
                    <div className="w-fit min-w-full min-h-[112px] flex items-start justify-center gap-2 px-4 pt-8 pb-3">
                        <AnimatePresence mode="popLayout">
                            {queue.map((item, index) => {
                                const isFront = index === 0;
                                const isRear = index === queue.length - 1;

                                return (
                                    <motion.div
                                        key={item.id}
                                        layout
                                        initial={{ opacity: 0, x: 40, scale: 0.85 }}
                                        animate={{ opacity: 1, x: 0, scale: 1 }}
                                        exit={{ opacity: 0, x: -40, scale: 0.85 }}
                                        transition={{ type: "spring", stiffness: 300, damping: 22 }}
                                        className="relative flex flex-col items-center shrink-0"
                                    >
                                        <div
                                            className={cn(
                                                "w-16 h-14 rounded-lg flex items-center justify-center font-bold text-lg shadow-sm border select-none transition-colors",
                                                isFront && isPeeking
                                                    ? "bg-amber-500 text-white border-amber-400 ring-2 ring-amber-400/50"
                                                    : isFront
                                                        ? "bg-cyan-500 text-white border-cyan-400"
                                                        : isRear
                                                            ? "bg-purple-500 text-white border-purple-400"
                                                            : (darkMode ? "bg-slate-800 text-slate-200 border-slate-700" : "bg-slate-100 text-slate-700 border-slate-200")
                                            )}
                                        >
                                            {item.value}
                                        </div>

                                        {/* Front / Rear Labels */}
                                        {(isFront || isRear) && (
                                            <span className={cn(
                                                "mt-1.5 text-[10px] font-mono font-semibold uppercase tracking-wider",
                                                isFront ? "text-cyan-400" : "text-purple-400"
                                            )}>
                                                {isFront && isRear ? "Front / Rear" : isFront ? "Front" : "Rear"}
                                            </span>
                                        )}
                                    </motion.div>
                                );
                            })}
                        </AnimatePresence>

                        {queue.length === 0 && (
                            <div className="absolute inset-0 flex items-center justify-center text-slate-500/40 text-xs uppercase font-bold pointer-events-none">
                                Empty
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="flex justify-between items-center text-xs text-slate-500 px-1">
                <span>FIFO (First-In, First-Out) Principle</span>
                <span>Size: {queue.length} / {MAX_SIZE}</span>
            </div>
        </div>
    );
};

export default QueueVisualizer;
