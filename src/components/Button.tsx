import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
};

function Button({
    children,
    className = 'btn btn-warning',
    type = 'button',
    ...props
}: ButtonProps) {
    return (
        <button type={type} className={className} {...props}>
            {children}
        </button>
    );
};

export default Button;