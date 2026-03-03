import { forwardRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const Dropdown = forwardRef(({
  label,
  options,
  error,
  icon: Icon,
  placeholder = 'Select an option',
  value = '',
  onChange,
  required = true,
  ...props
}, ref) => {
  const [isFocused, setIsFocused] = useState(false);

  const hasValue = Boolean(value && String(value).trim().length > 0);

  return (
    <div className="relative w-full">
      {/* Label Above Dropdown */}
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
        <select
          ref={ref}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`
            w-full px-4 py-3 rounded-lg border bg-white appearance-none cursor-pointer
            transition-all duration-200
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
            hover:border-slate-400
            ${Icon ? 'pl-12' : ''} pr-12
            ${error
              ? 'border-red-400 focus:ring-red-500 focus:border-red-500'
              : 'border-slate-300'
            }
            ${hasValue ? 'text-slate-900' : 'text-slate-400'}
            text-base font-normal
          `}
          {...props}
        >
          <option value="" disabled className="text-slate-400 bg-white">{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value} className="text-slate-900 bg-white py-2">
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className={`absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none transition-all duration-200 ${isFocused ? 'text-blue-600 rotate-180' : 'text-slate-400'}`}
          size={20}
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

Dropdown.displayName = 'Dropdown';

export default Dropdown;
