type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: 'primary' | 'secondary';
};

export default function Button({
    variant = 'primary',
    className = '',
    children,
    ...rest
}: Props) {
    const base = 'px-4 py-2 rounded cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';
    const variants = {
        primary: 'bg-red-600 text-white hover:bg-red-700',
        secondary: 'border hover:bg-gray-50',
    };

    return (
        <button className={`${base} ${variants[variant]} ${className}`} {...rest}>
            {children}
        </button>
    );
}