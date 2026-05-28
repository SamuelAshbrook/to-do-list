"use client";

type ProgressBarProps = {
    completed: number;
    total: number;
}

export default function ProgressBar({ completed, total }: ProgressBarProps) {
    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

    return (
        <div className="space-y-2">
            <div className="flex justify-between text-sm text-zinc-600">
                <span>Progress</span>
                <span>{percentage}% complete</span>
            </div>
            <div className="h-3 w-full overflow-hidden bg-zinc-200">
                <div
                className="h-full bg-blue-500 transition-all duration-300"
                style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    );
}