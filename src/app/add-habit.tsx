import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";

// Importamos nuestro estado global
import { useHabitStore } from "@/store/habit-store";

export default function AddHabitScreen() {
  // Guardamos temporalmente el texto que escribe el usuario
  const [nombre, setNombre] = useState("");

  // Función para guardar el nuevo hábito
  const guardarHabito = async () => {
    // Evitamos guardar un hábito sin nombre
    if (nombre.trim() === "") {
      Alert.alert("Atención", "Escribe el nombre del hábito");
      return;
    }

    // Creamos el objeto que representa nuestro hábito
    const nuevoHabito = {
      nombre: nombre.trim(),
      completado: false,
    };

    // Guardamos el hábito en el almacenamiento local del teléfono
    await AsyncStorage.setItem("habito", JSON.stringify(nuevoHabito));

    // También lo guardamos en Zustand para compartirlo entre pantallas
    useHabitStore.getState().agregarHabito(nuevoHabito);

    // Avisamos al usuario y volvemos a Inicio
    Alert.alert("¡Correcto!", "Hábito guardado", [
      {
        text: "OK",
        onPress: () => router.push("/home"),
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Agregar hábito</Text>

      {/* Campo donde el usuario escribe el nombre del hábito */}
      <TextInput
        style={styles.input}
        placeholder="Ej. Entrenar en el gimnasio"
        value={nombre}
        onChangeText={setNombre}
      />

      {/* Al pulsar, ejecutamos la función para guardar */}
      <Button title="Guardar hábito" onPress={guardarHabito} />
    </View>
  );
}

// Estilos de la pantalla
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 25,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
  },
});
