import { create } from "zustand";

// Representa la informacion que guardamos de un habito
export type Habit = {
  nombre: string;
  completado: boolean;
  fotoUri?: string;
  ubicacion?: {
    latitude: number;
    longitude: number;
  };
  contacto?: {
    id: string;
    nombre: string;
    telefono?: string;
  };
};

// Define el estado global y sus funciones
type HabitStore = {
  habito: Habit | null;
  agregarHabito: (habito: Habit) => void;
  actualizarHabito: (datos: Partial<Habit>) => void;
  marcarCompletado: () => void;
  eliminarHabito: () => void;
};

// Creamos el estado global con Zustand
export const useHabitStore = create<HabitStore>((set) => ({
  habito: null,

  // Guarda un habito nuevo
  agregarHabito: (habito) => set({ habito }),

  // Actualiza solo los datos recibidos
  actualizarHabito: (datos) =>
    set((state) => ({
      habito: state.habito ? { ...state.habito, ...datos } : null,
    })),

  // Marca el habito como completado
  marcarCompletado: () =>
    set((state) => ({
      habito: state.habito ? { ...state.habito, completado: true } : null,
    })),

  // Elimina el habito actual
  eliminarHabito: () => set({ habito: null }),
}));
