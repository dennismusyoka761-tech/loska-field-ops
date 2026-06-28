# Loska Field Operations

A comprehensive field operations management system built with React and Vite.

## Features

- **Role-Based Access**: Support for multiple user roles (Agent, Supervisor, Branch Manager, Regional Manager, HOD, AHOD)
- **Barcode Scanning**: Integrated barcode scanner for field operations
- **Real-time Dashboard**: Live updates for task status and performance metrics
- **Task Management**: Complete task lifecycle management
- **Analytics**: Comprehensive reporting and analytics for different roles

## Project Structure

```
loska-field-ops/
├── src/
│   ├── components/        # React components for different roles
│   ├── stores/           # Zustand state management
│   ├── styles/           # CSS stylesheets
│   ├── App.jsx           # Main application component
│   ├── main.jsx          # Application entry point
│   ├── constants.js      # Application constants
│   └── index.css         # Global styles
├── index.html            # HTML template
├── vite.config.js        # Vite configuration
├── package.json          # Project dependencies
└── README.md             # This file
```

## Installation

1. Clone the repository:
```bash
git clone https://github.com/dennismusyoka761-tech/loska-field-ops.git
cd loska-field-ops
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## Usage

### User Roles

- **Agent**: Field operations agent with barcode scanning capabilities
- **Supervisor**: Manages team of agents and task assignments
- **Branch Manager**: Oversees branch operations and performance
- **Regional Manager**: Manages multiple branches across region
- **Head of Department (HOD)**: Department-level oversight and reporting
- **Assistant HOD (AHOD)**: Executive-level analytics and strategy

### Barcode Scanner

The application includes an integrated barcode scanner component using Quagga2. Launch the scanner from the Agent dashboard.

## Technologies

- **React 18**: UI framework
- **Vite**: Build tool and development server
- **Zustand**: State management
- **Quagga2**: Barcode scanning library
- **CSS3**: Styling

## API Integration

The application is ready for API integration. Update the `authStore.js` to connect to your backend:

```javascript
const response = await fetch(`${API_BASE_URL}/login`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password })
})
```

## Contributing

Contributions are welcome! Please follow the existing code structure and conventions.

## License

MIT License - See LICENSE file for details
