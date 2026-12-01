import { create } from "zustand";

// Representa la información que guardamos de un hábito
export type Habit = {
  nombre: string;
  completado: boolean;

  // Guarda la dirección de la foto seleccionada o tomada
  // Es opcional porque un hábito puede no tener foto
  fotoUri?: string;
};

// Define los datos y las funciones que tendrá nuestro estado global
type HabitStore = {
  habito: Habit | null;

  // Guarda un hábito nuevo
  agregarHabito: (habito: Habit) => void;

  // Actualiza los datos de un hábito existente
  actualizarHabito: (habito: Habit) => void;

  // Marca el hábito como completado
  marcarCompletado: () => void;

  // Elimina el hábito guardado
  eliminarHabito: () => void;
};

// Creamos el estado global usando Zustand
// Así podemos compartir el hábito entre distintas pantallas
export const useHabitStore = create<HabitStore>((set) => ({
  // Al iniciar, todavía no tenemos ningún hábito
  habito: null,

  // Reemplaza el hábito actual por uno nuevo
  agregarHabito: (habito) => set({ habito }),

  // Actualiza el hábito con los nuevos datos
  actualizarHabito: (habito) => set({ habito }),

  // Cambia completado a true sin perder el resto de los datos
  marcarCompletado: () =>
    set((state) => ({
      habito: state.habito ? { ...state.habito, completado: true } : null,
    })),

  // Deja el estado vacío
  eliminarHabito: () => set({ habito: null }),
}));
