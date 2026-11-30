import React from 'react';
import { cn } from '../../lib/utils';
import { ArrowRight } from 'lucide-react';

const Button = React.forwardRef(({
    className,
    variant = 'primary',
    size = 'default',
    children,
    icon: Icon,
    ...props
}, ref) => {
    const variants = {
        primary: 'bg-primary-600 text-white hover:bg-primary-700 shadow-md',
        secondary: 'bg-secondary-500 text-slate-900 hover:bg-secondary-600 shadow-sm',
        outline: 'border-2 border-primary-600 text-primary-600 hover:bg-primary-50',
        ghost: 'text-slate-600 hover:text-primary-600 hover:bg-slate-50',
        white: 'bg-white text-primary-700 hover:bg-slate-50 shadow-md',
    };

    const sizes = {
        sm: 'px-3 py-1.5 text-sm',
        default: 'px-5 py-2.5 text-base',
        lg: 'px-7 py-3 text-lg',
    };

    return (
        <button
            ref={ref}
            className={cn(
                'inline-flex items-center justify-center rounded-full font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 disabled:opacity-50 disabled:pointer-events-none',
                variants[variant],
                sizes[size],
                className
            )}
            {...props}
        >
            {children}
            {Icon && <Icon className="ml-2 h-4 w-4" />}
        </button>
    );
});

Button.displayName = 'Button';

export default Button;
