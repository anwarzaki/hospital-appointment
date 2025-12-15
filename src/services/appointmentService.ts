import type { Appointment, AppointmentStatus } from '../types/appointment';

// Mock appointments data (simulating Python backend response)
const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    date: "2025-11-06",
    time: "09:00 AM",
    duration: "30 min",
    doctorName: "Dr. Rajesh Kumar",
    status: "Confirmed",
    mode: "In-Person",
    reason: "Diabetes Management Review",
    notes: "Patient needs prescription refill",
    email: "sarah.j@email.com",
    phone: "+1 555 123 4567"
  },
  {
    id: "2",
    name: "Michael Chen",
    date: "2025-11-06",
    time: "10:00 AM",
    duration: "45 min",
    doctorName: "Dr. Priya Sharma",
    status: "Scheduled",
    mode: "Video Call",
    reason: "Consultation",
    notes: "Annual Physical",
    email: "m.chen@email.com",
    phone: "+1 555 234 5678"
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    date: "2025-11-06",
    time: "11:30 AM",
    duration: "30 min",
    doctorName: "Dr. Rajesh Kumar",
    status: "Confirmed",
    mode: "Video Call",
    reason: "Cold and Flu Symptoms",
    notes: "Symptoms started 3 days ago",
    email: "emily.r@email.com",
    phone: "+1 555 345 6789"
  },
  {
    id: "4",
    name: "James Wilson",
    date: "2025-11-07",
    time: "02:00 PM",
    duration: "60 min",
    doctorName: "Dr. Sarah Lee",
    status: "Upcoming",
    mode: "In-Person",
    reason: "Follow-up Consultation",
    notes: "Post-surgery checkup",
    email: "j.wilson@email.com",
    phone: "+1 555 456 7890"
  },
  {
    id: "5",
    name: "Lisa Anderson",
    date: "2025-11-05",
    time: "03:30 PM",
    duration: "30 min",
    doctorName: "Dr. Rajesh Kumar",
    status: "Cancelled",
    mode: "In-Person",
    reason: "General Checkup",
    notes: "Patient requested cancellation",
    email: "l.anderson@email.com",
    phone: "+1 555 567 8901"
  },
  {
    id: "6",
    name: "David Martinez",
    date: "2025-11-08",
    time: "09:30 AM",
    duration: "45 min",
    doctorName: "Dr. Priya Sharma",
    status: "Scheduled",
    mode: "Telemedicine",
    reason: "Medication Review",
    notes: "Blood pressure monitoring",
    email: "d.martinez@email.com",
    phone: "+1 555 678 9012"
  },
  {
    id: "7",
    name: "Jennifer Taylor",
    date: "2025-11-06",
    time: "01:00 PM",
    duration: "30 min",
    doctorName: "Dr. Sarah Lee",
    status: "Confirmed",
    mode: "In-Person",
    reason: "Vaccination",
    notes: "Annual flu shot",
    email: "j.taylor@email.com",
    phone: "+1 555 789 0123"
  },
  {
    id: "8",
    name: "Robert Brown",
    date: "2025-11-09",
    time: "10:30 AM",
    duration: "60 min",
    doctorName: "Dr. Rajesh Kumar",
    status: "Upcoming",
    mode: "Video Call",
    reason: "Mental Health Consultation",
    notes: "First-time patient",
    email: "r.brown@email.com",
    phone: "+1 555 890 1234"
  },
  {
    id: "9",
    name: "Amanda White",
    date: "2025-11-04",
    time: "11:00 AM",
    duration: "30 min",
    doctorName: "Dr. Priya Sharma",
    status: "Confirmed",
    mode: "In-Person",
    reason: "Skin Rash Examination",
    notes: "Allergic reaction suspected",
    email: "a.white@email.com",
    phone: "+1 555 901 2345"
  },
  {
    id: "10",
    name: "Christopher Davis",
    date: "2025-11-10",
    time: "02:30 PM",
    duration: "45 min",
    doctorName: "Dr. Sarah Lee",
    status: "Scheduled",
    mode: "In-Person",
    reason: "Physical Therapy Session",
    notes: "Knee injury recovery",
    email: "c.davis@email.com",
    phone: "+1 555 012 3456"
  }
];

/**
 * Simulates the Python backend get_appointments() function
 * In production, this would call the GraphQL API endpoint
 */
export const getAppointments = (filters?: {
  date?: string;
  status?: AppointmentStatus;
  doctor?: string;
}): Promise<Appointment[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...MOCK_APPOINTMENTS];

      if (filters?.date) {
        filtered = filtered.filter(apt => apt.date === filters.date);
      }

      if (filters?.status) {
        filtered = filtered.filter(apt => apt.status === filters.status);
      }

      if (filters?.doctor) {
        filtered = filtered.filter(apt => 
          apt.doctorName.toLowerCase().includes(filters.doctor!.toLowerCase())
        );
      }

      resolve(filtered);
    }, 300); // Simulate network delay
  });
};

/**
 * Simulates the Python backend update_appointment_status() function
 * In production, this would trigger an AppSync mutation
 */
export const updateAppointmentStatus = (
  id: string,
  newStatus: AppointmentStatus
): Promise<Appointment> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const appointment = MOCK_APPOINTMENTS.find(apt => apt.id === id);
      
      if (!appointment) {
        reject(new Error(`Appointment with id ${id} not found`));
        return;
      }

      appointment.status = newStatus;
      
      // In production, this would:
      // 1. Trigger AppSync mutation
      // 2. Update Aurora PostgreSQL
      // 3. Publish subscription event for real-time updates
      
      resolve({ ...appointment });
    }, 300);
  });
};

/**
 * Get appointments for today
 */
export const getTodayAppointments = (): Promise<Appointment[]> => {
  const today = new Date().toISOString().split('T')[0];
  return getAppointments({ date: today });
};

/**
 * Get upcoming appointments (future dates)
 */
export const getUpcomingAppointments = (): Promise<Appointment[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const today = new Date();
      const upcoming = MOCK_APPOINTMENTS.filter(apt => {
        const aptDate = new Date(apt.date);
        return aptDate > today;
      });
      resolve(upcoming);
    }, 300);
  });
};

/**
 * Get past appointments
 */
export const getPastAppointments = (): Promise<Appointment[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const today = new Date();
      const past = MOCK_APPOINTMENTS.filter(apt => {
        const aptDate = new Date(apt.date);
        return aptDate < today;
      });
      resolve(past);
    }, 300);
  });
};

/**
 * Create a new appointment
 * Simulates the Python backend create_appointment() function
 */
export const createAppointment = (
  appointmentData: Omit<Appointment, 'id' | 'status'>
): Promise<Appointment> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Generate new ID
      const maxId = Math.max(...MOCK_APPOINTMENTS.map(apt => parseInt(apt.id)));
      const newId = (maxId + 1).toString();
      
      const newAppointment: Appointment = {
        ...appointmentData,
        id: newId,
        status: 'Scheduled', // Default status for new appointments
      };
      
      // In production, this would:
      // 1. Trigger AppSync mutation
      // 2. Insert into Aurora PostgreSQL
      // 3. Publish subscription event for real-time updates
      // 4. Send confirmation email/SMS
      
      MOCK_APPOINTMENTS.push(newAppointment);
      
      resolve(newAppointment);
    }, 300);
  });
};