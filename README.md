# EMR Appointment Management System

A modern Electronic Medical Records (EMR) appointment management application built with React, TypeScript, and Tailwind CSS.

## 🚀 Live Demo

[Deployment Link - To be added after deployment to Vercel]

## 📋 Overview

This application demonstrates a full-stack EMR appointment scheduling and queue management system with:
- **Frontend**: React + TypeScript + Vite + Tailwind CSS v4 + shadcn/ui
- **State Management**: Zustand
- **Backend Simulation**: Python service layer (appointment_service.py)
- **Design**: Modern, responsive UI with calendar integration

## 🏗️ Architecture

### Frontend Architecture

The application follows a clean, modular architecture:

```
src/
├── components/
│   ├── AppointmentCard.tsx          # Individual appointment display
│   ├── AppointmentManagementView.tsx # Main dashboard view
│   └── ui/                           # shadcn/ui components
├── services/
│   └── appointmentService.ts         # API service layer
├── store/
│   └── appointmentStore.ts           # Zustand state management
├── types/
│   └── appointment.ts                # TypeScript type definitions
└── App.tsx                           # Root component
```

### Backend Architecture (Python)

The `appointment_service.py` file simulates a production-ready backend with:
- Mock data representing Aurora PostgreSQL database
- GraphQL-style query and mutation functions
- AppSync subscription simulation for real-time updates

## 🔧 GraphQL Query Structure

### Query: getAppointments

The `getAppointments` function implements a flexible filtering system:

```graphql
query GetAppointments($date: String, $status: AppointmentStatus, $doctor: String) {
  getAppointments(date: $date, status: $status, doctor: $doctor) {
    id
    name
    date
    time
    duration
    doctorName
    status
    mode
    reason
    notes
    email
    phone
  }
}
```

**Implementation Details:**
- **Date Filter**: Filters appointments by exact date match (YYYY-MM-DD format)
- **Status Filter**: Filters by appointment status (Confirmed, Scheduled, Upcoming, Cancelled)
- **Doctor Filter**: Case-insensitive search by doctor name
- **Multiple Filters**: Supports combining multiple filters (AND operation)

**Example Usage:**
```typescript
// Get all appointments for a specific date
const appointments = await getAppointments({ date: "2025-11-06" });

// Get all confirmed appointments
const confirmed = await getAppointments({ status: "Confirmed" });

// Get appointments for a specific doctor on a specific date
const filtered = await getAppointments({ 
  date: "2025-11-06", 
  doctor: "Dr. Rajesh Kumar" 
});
```

### Mutation: updateAppointmentStatus

The `updateAppointmentStatus` mutation ensures data consistency through:

```graphql
mutation UpdateAppointmentStatus($id: ID!, $status: AppointmentStatus!) {
  updateAppointmentStatus(id: $id, status: $status) {
    id
    status
    updatedAt
  }
}
```

**Data Consistency Mechanisms:**

1. **Validation**: 
   - Validates appointment ID exists
   - Validates status is a valid enum value
   - Returns error if validation fails

2. **Transactional Updates** (Production):
   - Would execute atomic UPDATE in Aurora PostgreSQL
   - Uses transactions to ensure ACID properties
   - Prevents race conditions with row-level locking

3. **Real-time Synchronization**:
   - Triggers AppSync subscription on successful update
   - Publishes `onAppointmentStatusChanged` event
   - All connected clients receive instant updates

4. **Audit Trail** (Production):
   - Logs all status changes to audit table
   - Tracks user, timestamp, old/new values
   - Maintains compliance and traceability

**Example Subscription:**
```graphql
subscription OnAppointmentStatusChanged($id: ID!) {
  onAppointmentStatusChanged(id: $id) {
    id
    status
    updatedAt
  }
}
```

## 🎯 Features Implemented

### ✅ Task 1: Backend Service (Python)

- [x] Mock data with 10+ appointments
- [x] `get_appointments(filters)` query function
- [x] `update_appointment_status(id, new_status)` mutation function
- [x] Comprehensive documentation and comments
- [x] GraphQL schema reference

### ✅ Task 2: Frontend Integration

- [x] Data fetching with React hooks (useEffect, useState)
- [x] Calendar widget with date filtering
- [x] Tab-based filtering (Upcoming, Today, Past, All)
- [x] Status update functionality
- [x] Real-time UI updates via Zustand store
- [x] Search functionality
- [x] Responsive design

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS v4** - Styling
- **shadcn/ui** - Component library
- **Zustand** - State management
- **Lucide React** - Icons

### Backend Simulation
- **Python 3.12** - Backend logic
- **Type hints** - Type safety
- **Enums** - Status/mode validation

## 📦 Installation & Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎨 UI Features

### Dashboard Components

1. **Statistics Cards**
   - Today's Appointments
   - Confirmed Appointments
   - Upcoming Appointments
   - Telemedicine Sessions

2. **Calendar Widget**
   - Date selection
   - Visual status indicators
   - Legend for appointment types

3. **Appointment List**
   - Search functionality
   - Tab-based filtering
   - Status badges
   - Action menu for status updates

4. **Appointment Cards**
   - Patient information
   - Doctor details
   - Appointment time and duration
   - Mode indicator (In-Person/Video Call)
   - Contact information
   - Quick actions dropdown

## 🔄 State Management

The application uses Zustand for efficient state management:

```typescript
interface AppointmentStore {
  appointments: Appointment[];
  loading: boolean;
  error: string | null;
  selectedDate: Date | undefined;
  selectedTab: 'upcoming' | 'today' | 'past' | 'all';
  
  fetchAppointments: (filters?) => Promise<void>;
  updateStatus: (id, status) => Promise<void>;
  setSelectedDate: (date) => void;
  setSelectedTab: (tab) => void;
}
```

**Benefits:**
- Centralized state management
- Automatic re-renders on state changes
- Type-safe actions and selectors
- Minimal boilerplate

## 🔐 Data Consistency Strategy

### Frontend
1. **Optimistic Updates**: UI updates immediately for better UX
2. **Error Handling**: Rollback on failure with error notifications
3. **Loading States**: Visual feedback during async operations

### Backend (Production Implementation)
1. **Database Transactions**: ACID compliance for all mutations
2. **Row-level Locking**: Prevents concurrent modification issues
3. **Audit Logging**: Complete change history
4. **Real-time Sync**: AppSync subscriptions for instant updates across clients

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Adaptive layouts for all screen sizes
- Touch-friendly UI elements

## 🚀 Deployment

The application is configured for deployment on Vercel:

1. Connect GitHub repository to Vercel
2. Configure build settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. Deploy automatically on push to main branch

## 📄 License

This project is created as a hiring assignment demonstration.

## 👨‍💻 Author

[Your Name]

---

**Note**: This is a demonstration project showcasing frontend-backend integration for an EMR system. In production, the Python backend would be deployed as AWS Lambda functions with AppSync GraphQL API and Aurora PostgreSQL database.