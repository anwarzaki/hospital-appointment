export type AppointmentStatus = "Confirmed" | "Scheduled" | "Upcoming" | "Cancelled";
export type AppointmentMode = "In-Person" | "Video Call" | "Telemedicine";

export interface Appointment {
  id: string;
  name: string;
  date: string;
  time: string;
  duration: string;
  doctorName: string;
  status: AppointmentStatus;
  mode: AppointmentMode;
  reason: string;
  notes: string;
  email: string;
  phone: string;
}

export interface AppointmentFilters {
  date?: string;
  status?: AppointmentStatus;
  doctor?: string;
}