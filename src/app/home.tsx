import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";
import { router } from "expo-router";
import { useEffect } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

// Importamos nuestro estado global de hábitos
import { useHabitStore } from "@/store/habit-store";

// Configuramos cómo se muestran las notificaciones
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export default function HomeScreen() {
  // Obtenemos el hábito guardado en Zustand
  const habito = useHabitStore((state) => state.habito);

  // Obtenemos la función que marca el hábito como completado
  const marcarHabito = useHabitStore((state) => state.marcarCompletado);

  // Al abrir la pantalla, cargamos el hábito y configuramos notificaciones
  useEffect(() => {
    cargarHabito();
    configurarNotificaciones();
  }, []);

  // Recuperamos el hábito que se guardó anteriormente en el teléfono
  const cargarHabito = async () => {
    const habitoGuardado = await AsyncStorage.getItem("habito");

    // Comprobamos que exista un hábito guardado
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

  // Marcamos el hábito como completado y guardamos el cambio
  const marcarCompletado = async () => {
    if (!habito) return;

    // Actualizamos el estado global
    marcarHabito();

    // Actualizamos también el almacenamiento del teléfono
    const habitoActualizado = {
      ...habito,
      completado: true,
    };

    await AsyncStorage.setItem("habito", JSON.stringify(habitoActualizado));
  };

  // Enviamos una notificación local de prueba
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

          <Text style={styles.estado}>
            Estado: {habito.completado ? "Completado ✅" : "Pendiente"}
          </Text>

          {!habito.completado && (
            <Button title="Marcar como completado" onPress={marcarCompletado} />
          )}
        </>
      ) : (
        <Text style={styles.estado}>No tienes hábitos registrados</Text>
      )}

      <View style={styles.boton}>
        <Button
          title="Agregar hábito"
          onPress={() => router.push("/add-habit")}
        />
      </View>

      <View style={styles.boton}>
        <Button title="Probar notificación" onPress={enviarNotificacion} />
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
});
