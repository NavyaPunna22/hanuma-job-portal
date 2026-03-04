import { useState, useRef, useEffect } from 'react';
import { X, Plus, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import technologies from '../data/technologies';

const SkillSelector = ({ 
  value = [], 
  onChange, 
  error, 
  required = false,
  label = 'Skills' 
}) => {
  const [inputValue, setInputValue] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const inputRef = useRef(null);
  const suggestionsRef = useRef(null);

  // Filter suggestions based on input
  useEffect(() => {
    if (inputValue.trim().length > 0) {
      const filtered = technologies.filter(tech => 
        tech.toLowerCase().includes(inputValue.toLowerCase()) &&
        !value.includes(tech)
      ).slice(0, 10); // Limit to 10 suggestions
      setSuggestions(filtered);
      setShowSuggestions(filtered.length > 0);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
    setFocusedIndex(-1);
  }, [inputValue, value]);

  // Handle input change
  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  // Add skill
  const addSkill = (skill) => {
    if (skill && !value.includes(skill)) {
      onChange([...value, skill]);
      setInputValue('');
      setShowSuggestions(false);
      inputRef.current?.focus();
    }
  };

  // Remove skill
  const removeSkill = (skillToRemove) => {
    onChange(value.filter(skill => skill !== skillToRemove));
  };

  // Handle suggestion click
  const handleSuggestionClick = (skill) => {
    addSkill(skill);
  };

  // Handle keyboard navigation
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setFocusedIndex(prev => 
        prev < suggestions.length - 1 ? prev + 1 : prev
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setFocusedIndex(prev => prev > 0 ? prev - 1 : -1);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (focusedIndex >= 0 && suggestions[focusedIndex]) {
        addSkill(suggestions[focusedIndex]);
      } else if (inputValue.trim() && suggestions.length > 0) {
        addSkill(suggestions[0]);
      }
    } else if (e.key === 'Escape') {
      setShowSuggestions(false);
      setFocusedIndex(-1);
    }
  };

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        suggestionsRef.current &&
        !suggestionsRef.current.contains(event.target) &&
        !inputRef.current?.contains(event.target)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="space-y-3">
      {/* Label */}
      <label className="block text-sm font-medium text-slate-700">
        {label}
        {required && <span className="text-red-600 ml-1">*</span>}
      </label>

      {/* Input Container */}
      <div className="relative">
        <div className={`
          relative flex items-center gap-2 px-4 py-3
          bg-white/80 backdrop-blur-sm
          border-2 rounded-xl
          transition-all duration-200
          ${error 
            ? 'border-red-400 focus-within:border-red-500' 
            : 'border-slate-200 focus-within:border-indigo-400 focus-within:shadow-lg focus-within:shadow-indigo-100'
          }
        `}>
          <Search className="w-5 h-5 text-slate-400 flex-shrink-0" />
          
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            onFocus={() => inputValue && setShowSuggestions(suggestions.length > 0)}
            placeholder="Type to search technologies (e.g., React, Java, Docker)..."
            className="flex-1 bg-transparent outline-none text-slate-700 placeholder-slate-400"
          />

          {inputValue && (
            <button
              type="button"
              onClick={() => {
                setInputValue('');
                inputRef.current?.focus();
              }}
              className="p-1 hover:bg-slate-100 rounded-full transition-colors"
            >
              <X className="w-4 h-4 text-slate-400" />
            </button>
          )}
        </div>

        {/* Suggestions Dropdown */}
        <AnimatePresence>
          {showSuggestions && suggestions.length > 0 && (
            <motion.div
              ref={suggestionsRef}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute z-50 w-full mt-2 bg-white border-2 border-slate-200 rounded-xl shadow-xl overflow-hidden"
            >
              <div className="max-h-64 overflow-y-auto">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => handleSuggestionClick(suggestion)}
                    className={`
                      w-full px-4 py-3 text-left flex items-center gap-2
                      transition-colors cursor-pointer
                      ${index === focusedIndex 
                        ? 'bg-indigo-50 text-indigo-700' 
                        : 'text-slate-700 hover:bg-slate-50'
                      }
                      ${index > 0 ? 'border-t border-slate-100' : ''}
                    `}
                  >
                    <Plus className="w-4 h-4 flex-shrink-0" />
                    <span className="font-medium">{suggestion}</span>
                  </button>
                ))}
              </div>
              
              <div className="px-4 py-2 bg-slate-50 border-t border-slate-200 text-xs text-slate-500">
                Press Enter to select • ↑↓ to navigate • Esc to close
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Selected Skills */}
      {value.length > 0 && (
        <div className="space-y-2">
          <div className="text-sm font-medium text-slate-600">
            Selected Skills ({value.length})
          </div>
          <div className="flex flex-wrap gap-2">
            <AnimatePresence>
              {value.map((skill) => (
                <motion.div
                  key={skill}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="group inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg text-sm font-medium shadow-md hover:shadow-lg transition-all"
                >
                  <span>{skill}</span>
                  <button
                    type="button"
                    onClick={() => removeSkill(skill)}
                    className="p-0.5 hover:bg-white/20 rounded-full transition-colors"
                    aria-label={`Remove ${skill}`}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm text-red-600 flex items-center gap-1"
        >
          <span>⚠️</span> {error}
        </motion.p>
      )}
    </div>
  );
};

export default SkillSelector;
