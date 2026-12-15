import { beforeEach, expect, test } from "@jest/globals";
import { useHabitStore } from "./habit-store";

// Antes de cada prueba, dejamos el estado limpio
// Así una prueba no afecta el resultado de otra
beforeEach(() => {
  useHabitStore.setState({
    habito: null,
  });
});

// Prueba 1: comprobar que podemos agregar un hábito
test("agrega un hábito correctamente", () => {
  const nuevoHabito = {
    nombre: "Leer 10 páginas",
    completado: false,
  };

  // Ejecutamos la acción de agregar
  useHabitStore.getState().agregarHabito(nuevoHabito);

  // Comprobamos que el hábito se haya guardado en el estado
  expect(useHabitStore.getState().habito).toEqual(nuevoHabito);
});

// Prueba 2: comprobar que podemos marcarlo como completado
test("marca el hábito como completado", () => {
  const nuevoHabito = {
    nombre: "Entrenar",
    completado: false,
  };

  // Primero agregamos el hábito
  useHabitStore.getState().agregarHabito(nuevoHabito);

  // Después lo marcamos como completado
  useHabitStore.getState().marcarCompletado();

  // Comprobamos que el estado cambió a true
  expect(useHabitStore.getState().habito?.completado).toBe(true);
});

// Prueba 3: comprobar que podemos eliminar el hábito
test("elimina el hábito correctamente", () => {
  const nuevoHabito = {
    nombre: "Estudiar",
    completado: false,
  };

  // Agregamos el hábito antes de eliminarlo
  useHabitStore.getState().agregarHabito(nuevoHabito);

  // Ejecutamos la acción de eliminar
  useHabitStore.getState().eliminarHabito();

  // Comprobamos que ya no exista ningún hábito
  expect(useHabitStore.getState().habito).toBeNull();
});
