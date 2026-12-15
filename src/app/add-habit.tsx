import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  Button,
  FlatList,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

// Herramientas para acceder a los recursos del telefono
import * as Calendar from "expo-calendar/legacy";
import * as Contacts from "expo-contacts/legacy";
import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";

// Estado global
import { useHabitStore } from "@/habit-store";

type ContactoSeleccionado = {
  id: string;
  nombre: string;
  telefono?: string;
};

type ContactoLista = {
  id: string;
  nombre: string;
  telefono?: string;
};

export default function AddHabitScreen() {
  const { modo } = useLocalSearchParams<{ modo?: string }>();
  const esEdicion = modo === "editar";

  const [nombre, setNombre] = useState("");
  const [fotoUri, setFotoUri] = useState<string | undefined>();
  const [ubicacion, setUbicacion] = useState<
    { latitude: number; longitude: number } | undefined
  >();
  const [contacto, setContacto] = useState<ContactoSeleccionado | undefined>();

  const [contactos, setContactos] = useState<ContactoLista[]>([]);
  const [mostrarContactos, setMostrarContactos] = useState(false);

  const [estadoCalendario, setEstadoCalendario] = useState("Pendiente");

  // Cargar los datos del habito cuando estamos editando
  useEffect(() => {
    if (!esEdicion) return;

    const habitoActual = useHabitStore.getState().habito;

    if (habitoActual) {
      setNombre(habitoActual.nombre);
      setFotoUri(habitoActual.fotoUri);
      setUbicacion(habitoActual.ubicacion);
      setContacto(habitoActual.contacto);
    }
  }, [esEdicion]);

  // Elegir una foto de la galeria
  const seleccionarFoto = async () => {
    const permiso = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permiso.granted) {
      Alert.alert(
        "Permiso necesario",
        "Necesitamos permiso para acceder a tus fotos.",
      );
      return;
    }

    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      quality: 0.7,
    });

    if (!resultado.canceled) {
      setFotoUri(resultado.assets[0].uri);
    }
  };

  // Tomar una foto con la camara
  const tomarFoto = async () => {
    const permiso = await ImagePicker.requestCameraPermissionsAsync();

    if (!permiso.granted) {
      Alert.alert(
        "Permiso necesario",
        "Necesitamos permiso para utilizar la camara.",
      );
      return;
    }

    const resultado = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 0.7,
    });

    if (!resultado.canceled) {
      setFotoUri(resultado.assets[0].uri);
    }
  };

  // Obtener la ubicacion GPS
  const obtenerUbicacion = async () => {
    const permiso = await Location.requestForegroundPermissionsAsync();

    if (permiso.status !== "granted") {
      Alert.alert(
        "Permiso necesario",
        "Necesitamos permiso para obtener tu ubicacion.",
      );
      return;
    }

    const posicion = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
    });

    setUbicacion({
      latitude: posicion.coords.latitude,
      longitude: posicion.coords.longitude,
    });

    Alert.alert("Ubicacion guardada", "Se guardaron las coordenadas GPS.");
  };

  // Acceder a los contactos
  const abrirContactos = async () => {
    const permiso = await Contacts.requestPermissionsAsync();

    if (permiso.status !== "granted") {
      Alert.alert(
        "Permiso necesario",
        "Necesitamos permiso para acceder a tus contactos.",
      );
      return;
    }

    const resultado = await Contacts.getContactsAsync({
      fields: [Contacts.Fields.Name, Contacts.Fields.PhoneNumbers],
    });

    const listaContactos = resultado.data
      .filter((persona) => persona.name)
      .map((persona, index) => ({
        id: persona.id ?? String(index),
        nombre: persona.name ?? "Contacto",
        telefono: persona.phoneNumbers?.[0]?.number,
      }));

    setContactos(listaContactos);
    setMostrarContactos(true);
  };

  // Elegir un contacto
  const seleccionarContacto = (persona: ContactoLista) => {
    setContacto({
      id: persona.id,
      nombre: persona.nombre,
      telefono: persona.telefono,
    });

    setMostrarContactos(false);
  };

  // Crear un evento en el calendario
  const guardarEnCalendario = async () => {
    if (nombre.trim() === "") {
      Alert.alert("Atencion", "Escribe el nombre del habito primero.");
      return;
    }

    try {
      setEstadoCalendario("Solicitando permiso");

      const permisoActual = await Calendar.getCalendarPermissionsAsync();

      const permiso = permisoActual.granted
        ? permisoActual
        : await Calendar.requestCalendarPermissionsAsync();

      if (!permiso.granted) {
        setEstadoCalendario("Denegado");

        Alert.alert(
          "Permiso denegado",
          "No se puede crear el evento sin acceso al calendario.",
        );
        return;
      }

      setEstadoCalendario("Concedido");

      const calendarios = await Calendar.getCalendarsAsync(
        Calendar.EntityTypes.EVENT,
      );

      const calendario =
        calendarios.find(
          (item) => item.isPrimary && item.allowsModifications,
        ) ?? calendarios.find((item) => item.allowsModifications);

      if (!calendario) {
        Alert.alert(
          "Error",
          "No se encontro un calendario donde guardar el evento.",
        );
        return;
      }

      const fechaInicio = new Date();
      fechaInicio.setMinutes(0, 0, 0);
      fechaInicio.setHours(fechaInicio.getHours() + 1);

      const fechaFin = new Date(fechaInicio.getTime() + 30 * 60 * 1000);

      await Calendar.createEventAsync(calendario.id, {
        title: `MyProgress - ${nombre.trim()}`,
        startDate: fechaInicio,
        endDate: fechaFin,
        notes: `Evento vinculado al habito: ${nombre.trim()}`,
      });

      Alert.alert("Correcto", "Evento creado en el calendario.");
    } catch {
      setEstadoCalendario("Error");

      Alert.alert("Error", "No se pudo crear el evento en el calendario.");
    }
  };

  // Guardar o actualizar el habito
  const guardarHabito = async () => {
    if (nombre.trim() === "") {
      Alert.alert("Atencion", "Escribe el nombre del habito.");
      return;
    }

    try {
      const habitoActual = useHabitStore.getState().habito;

      const nuevoHabito = {
        nombre: nombre.trim(),
        completado: esEdicion ? (habitoActual?.completado ?? false) : false,
        fotoUri,
        ubicacion,
        contacto,
      };

      await AsyncStorage.setItem("habito", JSON.stringify(nuevoHabito));

      if (esEdicion) {
        useHabitStore.getState().actualizarHabito(nuevoHabito);
      } else {
        useHabitStore.getState().agregarHabito(nuevoHabito);
      }

      Alert.alert(
        "Correcto",
        esEdicion ? "Habito actualizado" : "Habito guardado",
        [
          {
            text: "OK",
            onPress: () => router.replace("/home"),
          },
        ],
      );
    } catch {
      Alert.alert("Error", "No se pudo guardar el habito.");
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>
        {esEdicion ? "Editar habito" : "Agregar habito"}
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Ej. Entrenar en el gimnasio"
        value={nombre}
        onChangeText={setNombre}
      />

      <View style={styles.boton}>
        <Button title="Elegir foto de galeria" onPress={seleccionarFoto} />
      </View>

      <View style={styles.boton}>
        <Button title="Tomar foto" onPress={tomarFoto} />
      </View>

      {fotoUri && (
        <Image
          source={{ uri: fotoUri }}
          style={styles.foto}
          resizeMode="cover"
        />
      )}

      <View style={styles.boton}>
        <Button title="Guardar ubicacion GPS" onPress={obtenerUbicacion} />
      </View>

      {ubicacion && (
        <Text style={styles.coordenadas}>
          Latitud: {ubicacion.latitude.toFixed(5)}
          {"\n"}
          Longitud: {ubicacion.longitude.toFixed(5)}
        </Text>
      )}

      <View style={styles.boton}>
        <Button title="Elegir contacto" onPress={abrirContactos} />
      </View>

      {contacto && (
        <View style={styles.contacto}>
          <Text style={styles.textoContacto}>Contacto: {contacto.nombre}</Text>

          {contacto.telefono && (
            <Text style={styles.textoContacto}>
              Telefono: {contacto.telefono}
            </Text>
          )}

          <Button
            title="Quitar contacto"
            onPress={() => setContacto(undefined)}
          />
        </View>
      )}

      <View style={styles.seccionCalendario}>
        <Text style={styles.subtitulo}>Calendario</Text>

        <Text style={styles.estado}>Permiso: {estadoCalendario}</Text>

        <View style={styles.boton}>
          <Button title="Agregar al calendario" onPress={guardarEnCalendario} />
        </View>
      </View>

      <View style={styles.boton}>
        <Button
          title={esEdicion ? "Guardar cambios" : "Guardar habito"}
          onPress={guardarHabito}
        />
      </View>

      <Modal
        visible={mostrarContactos}
        animationType="slide"
        onRequestClose={() => setMostrarContactos(false)}
      >
        <View style={styles.modalContainer}>
          <Text style={styles.title}>Seleccionar contacto</Text>

          <FlatList
            data={contactos}
            keyExtractor={(item) => item.id}
            ListEmptyComponent={
              <Text style={styles.estado}>No hay contactos disponibles</Text>
            }
            renderItem={({ item }) => (
              <Pressable
                style={styles.contactoFila}
                onPress={() => seleccionarContacto(item)}
              >
                <Text style={styles.nombreContacto}>{item.nombre}</Text>

                {item.telefono && (
                  <Text style={styles.telefonoContacto}>{item.telefono}</Text>
                )}
              </Pressable>
            )}
          />

          <Button title="Cancelar" onPress={() => setMostrarContactos(false)} />
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 35,
    paddingBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 25,
    textAlign: "center",
  },
  subtitulo: {
    fontSize: 18,
    fontWeight: "bold",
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
  contacto: {
    marginTop: 15,
    alignItems: "center",
  },
  textoContacto: {
    fontSize: 14,
    textAlign: "center",
    marginBottom: 5,
  },
  seccionCalendario: {
    marginTop: 25,
    padding: 15,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
  },
  modalContainer: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
  },
  contactoFila: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  nombreContacto: {
    fontSize: 16,
    fontWeight: "bold",
  },
  telefonoContacto: {
    fontSize: 14,
    marginTop: 4,
  },
  estado: {
    textAlign: "center",
    marginTop: 10,
  },
});
