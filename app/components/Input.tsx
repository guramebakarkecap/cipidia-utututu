type Props = React.InputHTMLAttributes<HTMLInputElement> & {
    label?: string;
};

export default function Input({ label, className = '', id, ...rest }: Props) {
    return (
        <div>
            {label && (
                <label htmlFor={id} className="block mb-1 font-medium">
                    {label}
                </label>
            )}
            <input
                id={id}
                className={`border rounded px-3 py-2 w-full ${className}`}
                {...rest}
            />
        </div>
    );
}