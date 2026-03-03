import { motion } from 'framer-motion';

const GradientButton = ({
  children,
  onClick,
  type = 'button',
  disabled = false,
  fullWidth = false,
  variant = 'primary',
  ...props
}) => {
  const variants = {
    primary: 'bg-gradient-to-r from-primary-600 via-primary-500 to-indigo-500 hover:from-primary-700 hover:via-primary-600 hover:to-indigo-600',
    secondary: 'bg-gradient-to-r from-slate-600 to-slate-500 hover:from-slate-700 hover:to-slate-600',
    success: 'bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600',
  };

  return (
    <motion.button
      whileHover={{
        scale: disabled ? 1 : 1.02,
        boxShadow: disabled ? undefined : '0 20px 40px rgba(99, 102, 241, 0.3)'
      }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        ${fullWidth ? 'w-full' : ''}
        px-6 py-3.5 rounded-xl font-semibold text-white
        ${variants[variant]}
        transition-all duration-300 ease-out
        shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/35
        focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none
        relative overflow-hidden group
      `}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-out" />
    </motion.button>
  );
};

export default GradientButton;
