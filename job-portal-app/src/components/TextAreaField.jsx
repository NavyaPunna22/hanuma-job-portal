import { forwardRef, useState } from 'react';
import { motion } from 'framer-motion';

const TextAreaField = forwardRef(({
  label,
  icon: Icon,
  error,
  value = '',
  onChange,
  rows = 4,
  placeholder = '',
  required = false,
  ...props
}, ref) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="w-full">
      {/* Label Above TextArea */}
      {label && (
        <label className="block text-sm font-medium text-slate-700 mb-2">
          {label} {required && <span className="text-red-600">*</span>}
        </label>
      )}
      
      <div className="relative group">
        {Icon && (
          <div className={`
            absolute left-4 transition-all duration-200 z-10 top-4
          `}>
            <Icon
              size={20}
              className={`transition-colors duration-200 ${isFocused ? 'text-blue-600' : 'text-slate-400'}`}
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
          placeholder={placeholder}
          className={`
            w-full pt-3 pr-4 pb-3 ${Icon ? 'pl-12' : 'pl-4'}
            bg-white
            border rounded-lg
            transition-all duration-200
            resize-none
            hover:border-slate-400
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
            placeholder:text-slate-400 placeholder:text-sm
            ${error
              ? 'border-red-400 focus:ring-red-500 focus:border-red-500'
              : 'border-slate-300'
            }
            text-slate-900 text-base
          `}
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

TextAreaField.displayName = 'TextAreaField';

export default TextAreaField;
