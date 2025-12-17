import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export type UserRole = 'admin' | 'volunteer';

export interface Volunteer {
  id: string;
  name: string;
  email: string;
  phone: string;
  skills: string[];
  location: [number, number]; // lat, lng
  verified: boolean;
  status: 'idle' | 'assigned' | 'busy';
  alerts: Alert[];
}

export interface Disaster {
  id: string;
  type: string;
  name: string;
  location: [number, number];
  radius: number; // meters
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'active' | 'contained' | 'resolved';
}

export interface Alert {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  severity: 'info' | 'warning' | 'critical';
  read: boolean;
}

interface AppState {
  volunteers: Volunteer[];
  disasters: Disaster[];
  currentUser: Volunteer | null; // For simulation purposes
  
  // Actions
  addVolunteer: (volunteer: Omit<Volunteer, 'id' | 'verified' | 'status' | 'alerts'>) => void;
  verifyVolunteer: (id: string) => void;
  addDisaster: (disaster: Omit<Disaster, 'id' | 'status'>) => void;
  sendAlert: (disasterId: string, message: string) => void;
  setCurrentUser: (email: string) => void;
  resetStore: () => void;
}

// Haversine formula to calculate distance in km
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371; // Radius of the earth in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * 
    Math.sin(dLon / 2) * Math.sin(dLon / 2); 
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)); 
  return R * c; // Distance in km
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      volunteers: [
        {
          id: '1',
          name: 'Sarah Connor',
          email: 'sarah@example.com',
          phone: '+1234567890',
          skills: ['Medical Aid', 'Rescue'],
          location: [28.6139, 77.2090], // Delhi
          verified: true,
          status: 'idle',
          alerts: []
        },
        {
          id: '2',
          name: 'Mike Ross',
          email: 'mike@example.com',
          phone: '+1987654321',
          skills: ['Logistics'],
          location: [28.6200, 77.2100], // Near Delhi
          verified: false,
          status: 'idle',
          alerts: []
        }
      ],
      disasters: [],
      currentUser: null,

      addVolunteer: (data) => set((state) => ({
        volunteers: [...state.volunteers, {
          ...data,
          id: Math.random().toString(36).substr(2, 9),
          verified: false,
          status: 'idle',
          alerts: []
        }]
      })),

      verifyVolunteer: (id) => set((state) => ({
        volunteers: state.volunteers.map(v => v.id === id ? { ...v, verified: true } : v)
      })),

      addDisaster: (data) => set((state) => ({
        disasters: [...state.disasters, {
          ...data,
          id: Math.random().toString(36).substr(2, 9),
          status: 'active'
        }]
      })),

      sendAlert: (disasterId, message) => set((state) => {
        const disaster = state.disasters.find(d => d.id === disasterId);
        if (!disaster) return state;

        const affectedVolunteers = state.volunteers.map(vol => {
          const distance = calculateDistance(
            vol.location[0], vol.location[1],
            disaster.location[0], disaster.location[1]
          );
          
          // Alert if within 50km (mock radius logic)
          if (distance <= 50) {
            return {
              ...vol,
              alerts: [
                {
                  id: Math.random().toString(36).substr(2, 9),
                  title: `Emergency Alert: ${disaster.type}`,
                  message: message,
                  timestamp: new Date().toISOString(),
                  severity: 'critical' as const,
                  read: false
                },
                ...vol.alerts
              ]
            };
          }
          return vol;
        });

        return { volunteers: affectedVolunteers };
      }),

      setCurrentUser: (email) => set((state) => ({
        currentUser: state.volunteers.find(v => v.email === email) || null
      })),

      resetStore: () => set({ volunteers: [], disasters: [], currentUser: null })
    }),
    {
      name: 'resqconnect-storage', // unique name
      storage: createJSONStorage(() => localStorage), // (optional) by default, 'localStorage' is used
    }
  )
);
