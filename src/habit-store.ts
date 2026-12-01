import { create } from "zustand";

// Representa la informacion que guardamos de un habito
export type Habit = {
  nombre: string;
  completado: boolean;

  // Guarda la direccion de la foto seleccionada o tomada
  // Es opcional porque un habito puede no tener foto
  fotoUri?: string;

  // Guarda las coordenadas del lugar donde se realiza el habito
  // Es opcional porque no siempre queremos guardar una ubicacion
  ubicacion?: {
    latitude: number;
    longitude: number;
  };
};

// Define los datos y las funciones que tendra nuestro estado global
type HabitStore = {
  habito: Habit | null;

  // Guarda un habito nuevo
  agregarHabito: (habito: Habit) => void;

  // Actualiza los datos de un habito existente
  actualizarHabito: (habito: Habit) => void;

  // Marca el habito como completado
  marcarCompletado: () => void;

  // Elimina el habito guardado
  eliminarHabito: () => void;
};

// Creamos el estado global usando Zustand
// Asi podemos compartir el habito entre distintas pantallas
export const useHabitStore = create<HabitStore>((set) => ({
  // Al iniciar, todavia no tenemos ningun habito
  habito: null,

  // Reemplaza el habito actual por uno nuevo
  agregarHabito: (habito) => set({ habito }),

  // Actualiza el habito con los nuevos datos
  actualizarHabito: (habito) => set({ habito }),

  // Cambia completado a true sin perder el resto de los datos
  marcarCompletado: () =>
    set((state) => ({
      habito: state.habito ? { ...state.habito, completado: true } : null,
    })),

  // Deja el estado vacio
  eliminarHabito: () => set({ habito: null }),
}));
