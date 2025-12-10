import { type HTMLAttributes } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export const Card = ({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) => {
    return (
        <div
            className={cn('bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden', className)}
            {...props}
        >
            {children}
        </div>
    );
};

export const CardHeader = ({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) => {
    return (
        <div className={cn('px-6 py-4 border-b border-slate-100', className)} {...props}>
            {children}
        </div>
    );
};

export const CardTitle = ({ className, children, ...props }: HTMLAttributes<HTMLHeadingElement>) => {
    return (
        <h3 className={cn('text-lg font-semibold text-slate-800', className)} {...props}>
            {children}
        </h3>
    );
};

export const CardContent = ({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) => {
    return (
        <div className={cn('p-6', className)} {...props}>
            {children}
        </div>
    );
};
