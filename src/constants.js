// API Configuration
export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api'
export const API_TIMEOUT = 30000

// User Roles
export const USER_ROLES = {
  AGENT: 'agent',
  SUPERVISOR: 'supervisor',
  BRANCH_MANAGER: 'branch_manager',
  REGIONAL_MANAGER: 'regional_manager',
  HOD: 'hod',
  AHOD: 'ahod'
}

// Barcode Scanner Configuration
export const BARCODE_CONFIG = {
  fps: 10,
  bbox: [0, 0, 100, 100],
  multiple: false,
  readers: ['ean_reader']
}

// Task Status
export const TASK_STATUS = {
  PENDING: 'pending',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  FAILED: 'failed'
}

// Field Operation Types
export const OPERATION_TYPES = {
  DELIVERY: 'delivery',
  PICKUP: 'pickup',
  INSPECTION: 'inspection',
  MAINTENANCE: 'maintenance'
}

// Notification Types
export const NOTIFICATION_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info'
}
