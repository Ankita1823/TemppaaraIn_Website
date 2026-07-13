import React, { useState, useCallback } from 'react';
import './ProductImageUpload.css';

const ProductImageUpload = ({ onImageChange, maxSizeMB = 5, allowedFormats = ['image/jpeg', 'image/png', 'image/webp'] }) => {
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  const validateFile = (file) => {
    setError('');
    if (!file) return false;

    if (!allowedFormats.includes(file.type)) {
      setError(`Invalid format. Allowed: ${allowedFormats.map(f => f.split('/')[1]).join(', ')}`);
      return false;
    }

    const maxSizeBytes = maxSizeMB * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      setError(`File too large. Max size: ${maxSizeMB}MB`);
      return false;
    }

    return true;
  };

  const handleFile = (file) => {
    if (validateFile(file)) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target.result;
        setPreview(result);
        if (onImageChange) {
          onImageChange({ file, preview: result });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const onFileInputChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleFile(file);
    }
  };

  const onDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const onDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFile(file);
    }
  }, []);

  const removeImage = () => {
    setPreview(null);
    setError('');
    if (onImageChange) {
      onImageChange(null);
    }
  };

  return (
    <div className="product-image-upload">
      {!preview ? (
        <div
          className={`upload-zone ${isDragging ? 'dragging' : ''}`}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
        >
          <div className="upload-zone-content">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
            <p className="mb-2">Drag & drop your product image here</p>
            <p className="text-muted small mb-3">or</p>
            <label className="btn btn-primary">
              Browse Files
              <input
                type="file"
                accept={allowedFormats.join(',')}
                onChange={onFileInputChange}
                className="d-none"
              />
            </label>
            <p className="text-muted small mt-3">
              Max size: {maxSizeMB}MB. Supported: {allowedFormats.map(f => f.split('/')[1]).join(', ')}
            </p>
          </div>
        </div>
      ) : (
        <div className="preview-zone">
          <img src={preview} alt="Preview" className="img-fluid" />
          <button className="btn btn-danger remove-btn" onClick={removeImage}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
            Remove
          </button>
        </div>
      )}
      {error && (
        <div className="alert alert-danger mt-3">
          {error}
        </div>
      )}
    </div>
  );
};

export default ProductImageUpload;
