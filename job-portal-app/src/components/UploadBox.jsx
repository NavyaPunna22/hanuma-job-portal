import { useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, X, FileText } from 'lucide-react';
import { validateFile, formatFileSize } from '../utils/validation';

const UploadBox = ({ onFileSelect, error, accept = '.pdf,.doc,.docx' }) => {
  const [file, setFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDragIn = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
      setIsDragging(true);
    }
  }, []);

  const handleDragOut = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleFile = (selectedFile) => {
    setUploadError('');
    const validation = validateFile(selectedFile);
    
    if (!validation.valid) {
      setUploadError(validation.message);
      return;
    }

    setFile(selectedFile);
    onFileSelect(selectedFile);
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const removeFile = () => {
    setFile(null);
    setUploadError('');
    onFileSelect(null);
  };

  return (
    <div className="w-full">
      <div
        onDragEnter={handleDragIn}
        onDragLeave={handleDragOut}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`
          relative border-2 border-dashed rounded-lg p-8 text-center
          transition-all duration-200 cursor-pointer
          ${isDragging 
            ? 'border-blue-500 bg-blue-50 shadow-lg' 
            : file 
            ? 'border-green-500 bg-green-50 shadow-md'
            : 'border-slate-300 bg-slate-50 hover:border-blue-500 hover:bg-blue-50'
          }
          ${(error || uploadError) ? 'border-red-500 bg-red-50' : ''}
        `}
      >
        <input
          type="file"
          accept={accept}
          onChange={handleFileInput}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        
        <AnimatePresence mode="wait">
          {file ? (
            <motion.div
              key="file"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="p-3 bg-green-100 rounded-lg">
                  <FileText className="text-green-600" size={24} />
                </div>
                <div className="text-left">
                  <p className="font-medium text-slate-900">{file.name}</p>
                  <p className="text-sm text-slate-600 mt-0.5">{formatFileSize(file.size)}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  removeFile();
                }}
                className="p-2 hover:bg-red-100 rounded-lg transition-all duration-200"
              >
                <X className="text-red-600" size={20} />
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="upload"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
            >
              <div className="mx-auto w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4 transition-all duration-200">
                <Upload className="text-blue-600" size={28} />
              </div>
              <h3 className="text-base font-semibold text-slate-900 mb-1">
                Drop your resume here
              </h3>
              <p className="text-sm text-slate-600 mb-1">
                or <span className="text-blue-600 font-medium">click to browse</span>
              </p>
              <p className="text-xs text-slate-500 mt-2">
                PDF, DOC, DOCX • Max 5MB
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      {(error || uploadError) && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-red-600 text-sm mt-2 ml-1"
        >
          {error || uploadError}
        </motion.p>
      )}
    </div>
  );
};

export default UploadBox;
