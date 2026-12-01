import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";
import { router } from "expo-router";
import { useEffect } from "react";
import { Button, Image, StyleSheet, Text, View } from "react-native";

// Importamos el estado global de habitos desde src
import { useHabitStore } from "@/habit-store";

// Configuramos como se muestran las notificaciones
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export default function HomeScreen() {
  // Obtenemos el habito guardado en Zustand
  const habito = useHabitStore((state) => state.habito);

  // Obtenemos la funcion que marca el habito como completado
  const marcarHabito = useHabitStore((state) => state.marcarCompletado);

  // Al abrir la pantalla, cargamos el habito y configuramos notificaciones
  useEffect(() => {
    cargarHabito();
    configurarNotificaciones();
  }, []);

  // Recuperamos el habito que se guardo anteriormente en el telefono
  const cargarHabito = async () => {
    const habitoGuardado = await AsyncStorage.getItem("habito");

    // Comprobamos que exista un habito guardado
    if (habitoGuardado) {
      const datos = JSON.parse(habitoGuardado);

      // Guardamos los datos recuperados en el estado global
      useHabitStore.getState().agregarHabito(datos);
    }
  };

  // Solicitamos permiso para enviar notificaciones
  const configurarNotificaciones = async () => {
    await Notifications.requestPermissionsAsync();
  };

  // Marcamos el habito como completado y guardamos el cambio
  const marcarCompletado = async () => {
    if (!habito) return;

    // Actualizamos el estado global
    marcarHabito();

    // Actualizamos tambien el almacenamiento del telefono
    const habitoActualizado = {
      ...habito,
      completado: true,
    };

    await AsyncStorage.setItem("habito", JSON.stringify(habitoActualizado));
  };

  // Enviamos una notificacion local de prueba
  const enviarNotificacion = async () => {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "MyProgress",
        body: "Recuerda realizar tu rutina de hoy 💪",
      },
      trigger: null,
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mis rutinas</Text>

      {habito ? (
        <>
          <Text style={styles.habito}>🏋️ {habito.nombre}</Text>

          {/* Mostramos la foto solo si el habito tiene una */}
          {habito.fotoUri && (
            <Image
              source={{ uri: habito.fotoUri }}
              style={styles.foto}
              resizeMode="cover"
            />
          )}

          <Text style={styles.estado}>
            Estado: {habito.completado ? "Completado ✅" : "Pendiente"}
          </Text>

          {!habito.completado && (
            <Button title="Marcar como completado" onPress={marcarCompletado} />
          )}
        </>
      ) : (
        <Text style={styles.estado}>No tienes habitos registrados</Text>
      )}

      <View style={styles.boton}>
        <Button
          title="Agregar habito"
          onPress={() => router.push("/add-habit")}
        />
      </View>

      <View style={styles.boton}>
        <Button title="Probar notificacion" onPress={enviarNotificacion} />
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
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 30,
    textAlign: "center",
  },
  habito: {
    fontSize: 18,
    marginBottom: 10,
  },
  estado: {
    fontSize: 16,
    marginBottom: 25,
    textAlign: "center",
  },
  boton: {
    marginTop: 15,
  },
  foto: {
    width: 180,
    height: 180,
    borderRadius: 12,
    alignSelf: "center",
    marginBottom: 20,
  },
});
