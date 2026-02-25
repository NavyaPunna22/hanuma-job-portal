import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const Dropdown = forwardRef(({ 
  label, 
  options, 
  error, 
  icon: Icon,
  placeholder = 'Select an option',
  ...props 
}, ref) => {
  return (
    <div className="relative w-full">
      <div className="relative">
        {Icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none z-10">
            <Icon size={18} />
          </div>
        )}
        <select
          ref={ref}
          className={`
            input-field appearance-none cursor-pointer
            ${Icon ? 'pl-11' : ''} pr-10
            ${error ? 'border-red-400 focus:ring-red-500' : ''}
          `}
          {...props}
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown 
          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" 
          size={18} 
        />
        {label && (
          <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-primary-600">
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

Dropdown.displayName = 'Dropdown';

export default Dropdown;
