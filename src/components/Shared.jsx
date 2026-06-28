import React from 'react'
import '../styles/Shared.css'

// Button Component
export const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  disabled = false, 
  className = '' 
}) => (
  <button 
    className={`btn btn-${variant} ${className}`}
    onClick={onClick}
    disabled={disabled}
  >
    {children}
  </button>
)

// Card Component
export const Card = ({ children, className = '' }) => (
  <div className={`card ${className}`}>
    {children}
  </div>
)

// Modal Component
export const Modal = ({ 
  isOpen, 
  onClose, 
  title, 
  children,
  footer = null
}) => {
  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{title}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          {children}
        </div>
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </div>
  )
}

// Loading Spinner Component
export const Spinner = ({ size = 'medium' }) => (
  <div className={`spinner spinner-${size}`}>
    <div className="spinner-inner"></div>
  </div>
)

// Alert Component
export const Alert = ({ 
  type = 'info', 
  message, 
  onClose,
  dismissible = true
}) => (
  <div className={`alert alert-${type}`}>
    <div className="alert-content">{message}</div>
    {dismissible && (
      <button className="alert-close" onClick={onClose}>×</button>
    )}
  </div>
)

// Input Field Component
export const Input = ({ 
  label, 
  type = 'text', 
  value, 
  onChange, 
  placeholder = '',
  error = '',
  required = false,
  ...props
}) => (
  <div className="form-group">
    {label && <label>{label}{required && <span className="required">*</span>}</label>}
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`form-control ${error ? 'is-invalid' : ''}`}
      {...props}
    />
    {error && <div className="form-error">{error}</div>}
  </div>
)

// Select Component
export const Select = ({ 
  label, 
  value, 
  onChange, 
  options = [],
  error = '',
  required = false,
  ...props
}) => (
  <div className="form-group">
    {label && <label>{label}{required && <span className="required">*</span>}</label>}
    <select
      value={value}
      onChange={onChange}
      className={`form-control ${error ? 'is-invalid' : ''}`}
      {...props}
    >
      <option value="">Select an option</option>
      {options.map(opt => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
    {error && <div className="form-error">{error}</div>}
  </div>
)

// Header Component
export const Header = ({ title, subtitle = '', onBack = null }) => (
  <div className="header">
    {onBack && <button className="back-btn" onClick={onBack}>← Back</button>}
    <div className="header-content">
      <h1>{title}</h1>
      {subtitle && <p className="subtitle">{subtitle}</p>}
    </div>
  </div>
)

// Footer Component
export const Footer = ({ children }) => (
  <div className="footer">
    {children}
  </div>
)
