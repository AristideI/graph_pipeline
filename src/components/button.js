export const Button = ({ children, onClick, icon, className = '', ...props }) => {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-2 px-5 py-2 rounded-md font-semibold text-sm text-white bg-[#fe9800] hover:brightness-110 transition-all cursor-pointer border-none ${className}`}
      {...props}
    >
      {icon && <span className="w-4 h-4">{icon}</span>}
      {children}
    </button>
  );
};
