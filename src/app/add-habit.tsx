import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Button,
  Image,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

// Herramienta de Expo para acceder a la cámara y galería
import * as ImagePicker from "expo-image-picker";

// Importamos nuestro estado global
import { useHabitStore } from "@/habit-store";

export default function AddHabitScreen() {
  // Guardamos temporalmente el nombre que escribe el usuario
  const [nombre, setNombre] = useState("");

  // Guardamos la ruta de la foto seleccionada
  const [fotoUri, setFotoUri] = useState<string | undefined>();

  // Abrimos la galería para elegir una imagen
  const seleccionarFoto = async () => {
    // Solicitamos permiso para acceder a las fotos
    const permiso = await ImagePicker.requestMediaLibraryPermissionsAsync();

    // Comprobamos si el usuario concedió el permiso
    if (!permiso.granted) {
      Alert.alert(
        "Permiso necesario",
        "Necesitamos permiso para acceder a tus fotos.",
      );
      return;
    }

    // Abrimos la galería del teléfono
    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      quality: 0.7,
    });

    // Si el usuario eligió una foto, guardamos su ruta
    if (!resultado.canceled) {
      setFotoUri(resultado.assets[0].uri);
    }
  };

  // Abrimos la cámara para tomar una foto
  const tomarFoto = async () => {
    // Solicitamos permiso para utilizar la cámara
    const permiso = await ImagePicker.requestCameraPermissionsAsync();

    // Comprobamos si el usuario concedió el permiso
    if (!permiso.granted) {
      Alert.alert(
        "Permiso necesario",
        "Necesitamos permiso para utilizar la cámara.",
      );
      return;
    }

    // Abrimos la cámara del teléfono
    const resultado = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 0.7,
    });

    // Si se tomó una foto, guardamos su ruta
    if (!resultado.canceled) {
      setFotoUri(resultado.assets[0].uri);
    }
  };

  // Guardamos el nuevo hábito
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
      fotoUri,
    };

    // Guardamos el hábito en el almacenamiento local del teléfono
    await AsyncStorage.setItem("habito", JSON.stringify(nuevoHabito));

    // Compartimos el hábito con las demás pantallas usando Zustand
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

      {/* Botón para seleccionar una foto de la galería */}
      <View style={styles.boton}>
        <Button title="Elegir foto de galería" onPress={seleccionarFoto} />
      </View>

      {/* Botón para tomar una foto con la cámara */}
      <View style={styles.boton}>
        <Button title="Tomar foto" onPress={tomarFoto} />
      </View>

      {/* Mostramos una vista previa si se eligió una foto */}
      {fotoUri && (
        <Image
          source={{ uri: fotoUri }}
          style={styles.foto}
          resizeMode="cover"
        />
      )}

      {/* Botón para guardar el hábito */}
      <View style={styles.boton}>
        <Button title="Guardar hábito" onPress={guardarHabito} />
      </View>
    </View>
  );
}

// Estilos visuales de la pantalla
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
  boton: {
    marginTop: 12,
  },
  foto: {
    width: 180,
    height: 180,
    borderRadius: 12,
    alignSelf: "center",
    marginTop: 20,
  },
});
