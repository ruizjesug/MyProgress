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

// Herramienta de Expo para acceder a la camara y galeria
import * as ImagePicker from "expo-image-picker";

// Herramienta de Expo para obtener la ubicacion GPS
import * as Location from "expo-location";

// Importamos nuestro estado global
import { useHabitStore } from "@/habit-store";

export default function AddHabitScreen() {
  // Guardamos temporalmente el nombre que escribe el usuario
  const [nombre, setNombre] = useState("");

  // Guardamos la ruta de la foto seleccionada
  const [fotoUri, setFotoUri] = useState<string | undefined>();

  // Guardamos las coordenadas del lugar
  const [ubicacion, setUbicacion] = useState<
    { latitude: number; longitude: number } | undefined
  >();

  // Abrimos la galeria para elegir una imagen
  const seleccionarFoto = async () => {
    // Solicitamos permiso para acceder a las fotos
    const permiso = await ImagePicker.requestMediaLibraryPermissionsAsync();

    // Comprobamos si el usuario concedio el permiso
    if (!permiso.granted) {
      Alert.alert(
        "Permiso necesario",
        "Necesitamos permiso para acceder a tus fotos.",
      );
      return;
    }

    // Abrimos la galeria del telefono
    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      quality: 0.7,
    });

    // Si el usuario eligio una foto, guardamos su ruta
    if (!resultado.canceled) {
      setFotoUri(resultado.assets[0].uri);
    }
  };

  // Abrimos la camara para tomar una foto
  const tomarFoto = async () => {
    // Solicitamos permiso para utilizar la camara
    const permiso = await ImagePicker.requestCameraPermissionsAsync();

    // Comprobamos si el usuario concedio el permiso
    if (!permiso.granted) {
      Alert.alert(
        "Permiso necesario",
        "Necesitamos permiso para utilizar la camara.",
      );
      return;
    }

    // Abrimos la camara del telefono
    const resultado = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 0.7,
    });

    // Si se tomo una foto, guardamos su ruta
    if (!resultado.canceled) {
      setFotoUri(resultado.assets[0].uri);
    }
  };

  // Obtenemos la ubicacion actual del telefono
  const obtenerUbicacion = async () => {
    // Solicitamos permiso para acceder a la ubicacion
    const permiso = await Location.requestForegroundPermissionsAsync();

    // Comprobamos si el usuario concedio el permiso
    if (permiso.status !== "granted") {
      Alert.alert(
        "Permiso necesario",
        "Necesitamos permiso para obtener tu ubicacion.",
      );
      return;
    }

    // Obtenemos las coordenadas actuales
    const posicion = await Location.getCurrentPositionAsync({});

    // Guardamos la latitud y longitud
    setUbicacion({
      latitude: posicion.coords.latitude,
      longitude: posicion.coords.longitude,
    });

    Alert.alert("Ubicacion guardada", "Se guardaron las coordenadas GPS.");
  };

  // Guardamos el nuevo habito
  const guardarHabito = async () => {
    // Evitamos guardar un habito sin nombre
    if (nombre.trim() === "") {
      Alert.alert("Atencion", "Escribe el nombre del habito");
      return;
    }

    // Creamos el objeto que representa nuestro habito
    const nuevoHabito = {
      nombre: nombre.trim(),
      completado: false,
      fotoUri,
      ubicacion,
    };

    // Guardamos el habito en el almacenamiento local del telefono
    await AsyncStorage.setItem("habito", JSON.stringify(nuevoHabito));

    // Compartimos el habito con las demas pantallas usando Zustand
    useHabitStore.getState().agregarHabito(nuevoHabito);

    // Avisamos al usuario y volvemos a Inicio
    Alert.alert("Correcto", "Habito guardado", [
      {
        text: "OK",
        onPress: () => router.push("/home"),
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Agregar habito</Text>

      {/* Campo donde el usuario escribe el nombre del habito */}
      <TextInput
        style={styles.input}
        placeholder="Ej. Entrenar en el gimnasio"
        value={nombre}
        onChangeText={setNombre}
      />

      {/* Boton para seleccionar una foto de la galeria */}
      <View style={styles.boton}>
        <Button title="Elegir foto de galeria" onPress={seleccionarFoto} />
      </View>

      {/* Boton para tomar una foto con la camara */}
      <View style={styles.boton}>
        <Button title="Tomar foto" onPress={tomarFoto} />
      </View>

      {/* Mostramos una vista previa si se eligio una foto */}
      {fotoUri && (
        <Image
          source={{ uri: fotoUri }}
          style={styles.foto}
          resizeMode="cover"
        />
      )}

      {/* Boton para obtener la ubicacion GPS */}
      <View style={styles.boton}>
        <Button title="Guardar ubicacion GPS" onPress={obtenerUbicacion} />
      </View>

      {/* Mostramos las coordenadas si ya se obtuvieron */}
      {ubicacion && (
        <Text style={styles.coordenadas}>
          Latitud: {ubicacion.latitude.toFixed(5)}
          {"\n"}
          Longitud: {ubicacion.longitude.toFixed(5)}
        </Text>
      )}

      {/* Boton para guardar el habito */}
      <View style={styles.boton}>
        <Button title="Guardar habito" onPress={guardarHabito} />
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
  coordenadas: {
    fontSize: 14,
    textAlign: "center",
    marginTop: 15,
  },
});
