import { forwardRef } from 'react';
import { motion } from 'framer-motion';

const Checkbox = forwardRef(({ label, error, onChange, checked, defaultChecked = false, ...props }, ref) => {
  // Use controlled value if provided, otherwise use defaultChecked
  const isChecked = checked !== undefined ? checked : defaultChecked;

  const handleChange = (e) => {
    // Call parent's onChange if provided
    if (onChange) {
      onChange(e.target.checked);
    }
  };

  return (
    <div className="w-full">
      <label className="flex items-start gap-3 cursor-pointer group">
        <div className="relative flex-shrink-0 mt-0.5">
          <input
            ref={ref}
            type="checkbox"
            className="sr-only"
            onChange={handleChange}
            checked={isChecked}
            {...props}
          />
          <div 
            className={`w-5 h-5 border-2 rounded-md transition-all duration-200 flex items-center justify-center ${
              isChecked 
                ? 'bg-purple-600 border-purple-600' 
                : 'bg-white border-slate-300 group-hover:border-purple-400'
            } ${error ? 'border-red-500' : ''}`}
          >
            {isChecked && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="text-white text-xs font-bold"
              >
                ✓
              </motion.span>
            )}
          </div>
        </div>
        <span className={`text-sm select-none ${error ? 'text-red-600' : 'text-slate-700'}`}>
          {label}
        </span>
      </label>
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-red-500 text-xs mt-1 ml-8"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
});

Checkbox.displayName = 'Checkbox';

export default Checkbox;
