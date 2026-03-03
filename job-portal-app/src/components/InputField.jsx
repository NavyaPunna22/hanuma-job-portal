import { useState, forwardRef } from 'react';
import { motion } from 'framer-motion';

const InputField = forwardRef(({
  label,
  type = 'text',
  icon: Icon,
  error,
  value = '',
  onChange,
  disabled = false,
  required = false,
  placeholder = '',
  ...props
}, ref) => {
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = () => setIsFocused(true);
  const handleBlur = () => setIsFocused(false);

  return (
    <div className="relative w-full">
      {/* Label Above Input */}
      {label && (
        <label className="block text-sm font-medium text-slate-700 mb-2">
          {label} {required && <span className="text-red-600">*</span>}
        </label>
      )}
      
      <div className="relative group">
        {Icon && (
          <div className={`absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none z-10 transition-colors duration-200 ${isFocused ? 'text-blue-600' : 'text-slate-400'}`}>
            <Icon size={20} />
          </div>
        )}
        <input
          ref={ref}
          type={type}
          value={value}
          onChange={onChange}
          disabled={disabled}
          required={required}
          placeholder={placeholder}
          className={`
            w-full px-4 py-3 rounded-lg border bg-white
            transition-all duration-200
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
            hover:border-slate-400
            placeholder:text-slate-400 placeholder:text-sm
            ${Icon ? 'pl-12' : ''}
            ${error
              ? 'border-red-400 focus:ring-red-500 focus:border-red-500'
              : 'border-slate-300'
            }
            ${disabled ? 'bg-slate-50 cursor-not-allowed opacity-60' : ''}
            text-slate-900 text-base
          `}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...props}
        />
      </div>
      
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-red-600 text-sm mt-2 ml-1 font-medium"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
});

InputField.displayName = 'InputField';

export default InputField;
