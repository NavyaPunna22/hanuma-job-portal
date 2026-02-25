import { forwardRef, useState } from 'react';
import { motion } from 'framer-motion';

const TextAreaField = forwardRef(({ 
  label, 
  icon: Icon, 
  error, 
  value = '',
  onChange,
  rows = 4,
  ...props 
}, ref) => {
  const [isFocused, setIsFocused] = useState(false);

  const hasValue = Boolean(value && String(value).trim().length > 0);
  const shouldFloat = isFocused || hasValue;

  return (
    <div className="w-full">
      <div className="relative">
        {Icon && (
          <div className={`
            absolute left-4 transition-all duration-200 z-10
            ${shouldFloat ? 'top-4' : 'top-4'}
          `}>
            <Icon 
              size={20} 
              className={isFocused ? 'text-primary-500' : 'text-slate-400'}
            />
          </div>
        )}
        
        <textarea
          ref={ref}
          rows={rows}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`
            w-full pt-3 pr-4 pb-3 ${Icon ? 'pl-11' : 'pl-4'}
            bg-white/70 backdrop-blur-sm
            border-2 rounded-xl
            transition-all duration-200
            resize-none
            ${error 
              ? 'border-red-400 focus:border-red-500' 
              : isFocused 
                ? 'border-primary-500 ring-4 ring-primary-100' 
                : 'border-slate-200 hover:border-primary-300'
            }
            text-slate-900 placeholder-transparent
            focus:outline-none
          `}
          placeholder={label}
          {...props}
        />

        <label 
          className={`
            absolute left-3 pointer-events-none
            transition-all duration-200 font-medium
            ${shouldFloat 
              ? '-top-2 text-xs bg-white px-1 text-primary-600' 
              : `top-3 ${Icon ? 'left-11' : 'left-4'} text-sm text-slate-400`
            }
          `}
        >
          {label}
        </label>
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

TextAreaField.displayName = 'TextAreaField';

export default TextAreaField;
