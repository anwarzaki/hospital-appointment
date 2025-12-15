import { create } from 'zustand';
import type { Appointment, AppointmentStatus } from '../types/appointment';
import { getAppointments, updateAppointmentStatus, createAppointment } from '../services/appointmentService';

interface AppointmentStore {
  appointments: Appointment[];
  loading: boolean;
  error: string | null;
  selectedDate: Date | undefined;
  selectedTab: 'upcoming' | 'today' | 'past' | 'all';
  
  fetchAppointments: (filters?: { date?: string; status?: AppointmentStatus }) => Promise<void>;
  updateStatus: (id: string, status: AppointmentStatus) => Promise<void>;
  createAppointment: (data: Omit<Appointment, 'id' | 'status'>) => Promise<void>;
  setSelectedDate: (date: Date | undefined) => void;
  setSelectedTab: (tab: 'upcoming' | 'today' | 'past' | 'all') => void;
}

export const useAppointmentStore = create<AppointmentStore>((set, get) => ({
  appointments: [],
  loading: false,
  error: null,
  selectedDate: undefined,
  selectedTab: 'all',

  fetchAppointments: async (filters) => {
    set({ loading: true, error: null });
    try {
      const data = await getAppointments(filters);
      set({ appointments: data, loading: false });
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to fetch appointments',
        loading: false 
      });
    }
  },

  updateStatus: async (id, status) => {
    set({ loading: true, error: null });
    try {
      const updated = await updateAppointmentStatus(id, status);
      set(state => ({
        appointments: state.appointments.map(apt => 
          apt.id === id ? updated : apt
        ),
        loading: false
      }));
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to update appointment',
        loading: false 
      });
    }
  },

  createAppointment: async (data) => {
    set({ loading: true, error: null });
    try {
      const newAppointment = await createAppointment(data);
      set(state => ({
        appointments: [...state.appointments, newAppointment],
        loading: false
      }));
      // Refresh appointments to ensure consistency
      get().fetchAppointments();
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to create appointment',
        loading: false 
      });
      throw error;
    }
  },

  setSelectedDate: (date) => {
    set({ selectedDate: date });
    if (date) {
      const dateStr = date.toISOString().split('T')[0];
      get().fetchAppointments({ date: dateStr });
    } else {
      get().fetchAppointments();
    }
  },

  setSelectedTab: (tab) => {
    set({ selectedTab: tab, selectedDate: undefined });
  },
}));