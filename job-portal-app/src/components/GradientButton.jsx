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
    primary: 'bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-700 hover:to-primary-600',
    secondary: 'bg-gradient-to-r from-slate-600 to-slate-500 hover:from-slate-700 hover:to-slate-600',
    success: 'bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600',
  };

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        ${fullWidth ? 'w-full' : ''} 
        px-6 py-3 rounded-xl font-medium text-white
        ${variants[variant]}
        transition-all duration-200 shadow-lg shadow-primary-500/30
        focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
      `}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default GradientButton;
