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
  ...props 
}, ref) => {
  const [isFocused, setIsFocused] = useState(false);
  
  // Calculate if field has value (handle undefined/null/empty)
  const hasValue = Boolean(value && String(value).trim().length > 0);
  
  // Label should float when focused OR has value
  const shouldFloat = isFocused || hasValue;

  const handleFocus = () => setIsFocused(true);
  const handleBlur = () => setIsFocused(false);

  return (
    <div className="relative w-full">
      <div className="relative">
        {Icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none z-10">
            <Icon size={18} />
          </div>
        )}
        <input
          ref={ref}
          type={type}
          value={value}
          onChange={onChange}
          disabled={disabled}
          required={required}
          className={`
            input-field 
            ${Icon ? 'pl-11' : ''} 
            ${error ? 'border-red-400 focus:ring-red-500' : ''} 
            ${disabled ? 'bg-slate-50 cursor-not-allowed' : ''}
          `}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...props}
        />
        {label && (
          <label
            className={`
              absolute transition-all duration-200 pointer-events-none
              ${shouldFloat 
                ? '-top-2 left-3 text-xs bg-white px-1 text-primary-600' 
                : `top-3 ${Icon ? 'left-11' : 'left-4'} text-sm text-slate-400`
              }
              ${error && shouldFloat ? 'text-red-500' : ''}
            `}
          >
            {label}
          </label>
        )}
      </div>
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-red-500 text-xs mt-1 ml-1"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
});

InputField.displayName = 'InputField';

export default InputField;
