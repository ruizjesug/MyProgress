import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";
import { router } from "expo-router";
import { useEffect } from "react";
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useHabitStore } from "@/habit-store";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export default function HomeScreen() {
  const habito = useHabitStore((state) => state.habito);
  const marcarHabito = useHabitStore((state) => state.marcarCompletado);

  // Mostrar opciones para gestionar el hábito
  const mostrarOpcionesHabito = () => {
    Alert.alert("Gestionar hábito", "¿Qué deseas hacer?", [
      {
        text: "Editar",
        onPress: () =>
          router.push({
            pathname: "/add-habit",
            params: { modo: "editar" },
          }),
      },
      {
        text: "Eliminar",
        style: "destructive",
        onPress: confirmarEliminacion,
      },
      {
        text: "Cancelar",
        style: "cancel",
      },
    ]);
  };

  // Confirmar y eliminar el hábito
  const confirmarEliminacion = () => {
    Alert.alert(
      "Eliminar hábito",
      "¿Seguro que quieres eliminar este hábito? Esta acción no se puede deshacer.",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Eliminar",
          style: "destructive",
          onPress: async () => {
            try {
              await AsyncStorage.removeItem("habito");
              useHabitStore.getState().eliminarHabito();
            } catch {
              Alert.alert("Error", "No se pudo eliminar el hábito.");
            }
          },
        },
      ],
    );
  };

  useEffect(() => {
    cargarHabito();
    configurarNotificaciones();
  }, []);

  const cargarHabito = async () => {
    try {
      const guardado = await AsyncStorage.getItem("habito");

      if (guardado) {
        useHabitStore.getState().agregarHabito(JSON.parse(guardado));
      }
    } catch (error) {
      Alert.alert("Error", "No se pudo cargar el hábito guardado.");
    }
  };

  const configurarNotificaciones = async () => {
    try {
      const permisos = await Notifications.getPermissionsAsync();

      if (!permisos.granted) {
        await Notifications.requestPermissionsAsync();
      }
    } catch (error) {
      console.log("No se pudieron configurar las notificaciones");
    }
  };

  const marcarCompletado = async () => {
    if (!habito || habito.completado) return;

    const actualizado = {
      ...habito,
      completado: true,
    };

    try {
      await AsyncStorage.setItem("habito", JSON.stringify(actualizado));
      marcarHabito();
    } catch (error) {
      Alert.alert("Error", "No se pudo guardar el progreso.");
    }
  };

  const enviarNotificacion = async () => {
    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: "MyProgress 💪",
          body: "¡Es momento de cumplir tu entrenamiento!",
        },
        trigger: null,
      });
    } catch (error) {
      Alert.alert("Notificación", "No se pudo enviar la notificación.");
    }
  };

  const fecha = new Date().toLocaleDateString("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={styles.contenido}
        showsVerticalScrollIndicator={false}
      >
        {/* Encabezado */}
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>MyProgress</Text>
            <Text style={styles.subtitulo}>TU PROGRESO, DÍA A DÍA</Text>
          </View>

          <View style={styles.iconoHeader}>
            <Text style={styles.iconoHeaderTexto}>💪</Text>
          </View>
        </View>

        <Text style={styles.fecha}>{fecha}</Text>

        <Text style={styles.titulo}>
          Hoy es un buen día{"\n"}para entrenar.
        </Text>

        <Text style={styles.descripcion}>
          Mantén la constancia y sigue avanzando hacia tus objetivos.
        </Text>

        {/* Tarjeta principal */}
        <View style={styles.tarjetaPrincipal}>
          <View style={styles.etiqueta}>
            <View style={styles.puntoVerde} />
            <Text style={styles.etiquetaTexto}>
              {habito ? "TU HÁBITO ACTIVO" : "EMPIEZA HOY"}
            </Text>
          </View>

          {/* Nombre del hábito y botón de opciones */}
          <View style={styles.filaNombreHabito}>
            <Text style={styles.nombreHabito}>
              {habito ? habito.nombre : "Entrenar"}
            </Text>

            {habito && (
              <Pressable
                style={styles.botonOpciones}
                onPress={mostrarOpcionesHabito}
                accessibilityLabel="Gestionar hábito"
              >
                <Text style={styles.botonOpcionesTexto}>⋯</Text>
              </Pressable>
            )}
          </View>

          <Text style={styles.textoTarjeta}>
            {habito?.completado
              ? "¡Buen trabajo! Has completado tu objetivo."
              : "Un pequeño paso cada día marca la diferencia."}
          </Text>

          {habito?.fotoUri ? (
            <Image
              source={{ uri: habito.fotoUri }}
              style={styles.foto}
              resizeMode="cover"
            />
          ) : (
            <View style={styles.ilustracion}>
              <Text style={styles.ilustracionEmoji}>🏋️</Text>
              <Text style={styles.ilustracionTexto}>
                Tu entrenamiento comienza aquí
              </Text>
            </View>
          )}

          {habito ? (
            <View
              style={[
                styles.estado,
                habito.completado && styles.estadoCompletado,
              ]}
            >
              <Text style={styles.estadoTexto}>
                {habito.completado
                  ? "ENTRENAMIENTO COMPLETADO ✓"
                  : "ENTRENAMIENTO PENDIENTE"}
              </Text>
            </View>
          ) : null}

          {!habito ? (
            <Pressable
              style={styles.botonPrincipal}
              onPress={() => router.push("/add-habit")}
            >
              <Text style={styles.botonPrincipalTexto}>Crear mi hábito</Text>
            </Pressable>
          ) : !habito.completado ? (
            <Pressable style={styles.botonPrincipal} onPress={marcarCompletado}>
              <Text style={styles.botonPrincipalTexto}>
                Marcar entrenamiento como completado
              </Text>
            </Pressable>
          ) : null}
        </View>

        {/* Información del hábito */}
        <Text style={styles.seccionTitulo}>Tu actividad</Text>

        <View style={styles.tarjetasInfo}>
          <Pressable
            style={styles.tarjetaInfo}
            onPress={() => router.push("/add-habit?modo=editar")}
          >
            <Text style={styles.infoEmoji}>📸</Text>
            <Text style={styles.infoTitulo}>Foto</Text>
            <Text style={styles.infoTexto}>
              {habito?.fotoUri ? "Añadida" : "Sin foto"}
            </Text>
          </Pressable>

          <Pressable
            style={styles.tarjetaInfo}
            onPress={() => router.push("/add-habit?modo=editar")}
          >
            <Text style={styles.infoEmoji}>📍</Text>
            <Text style={styles.infoTitulo}>Ubicación</Text>
            <Text style={styles.infoTexto}>
              {habito?.ubicacion ? "Guardada" : "Sin ubicación"}
            </Text>
          </Pressable>

          <Pressable
            style={styles.tarjetaInfo}
            onPress={() => router.push("/add-habit?modo=editar")}
          >
            <Text style={styles.infoEmoji}>👤</Text>
            <Text style={styles.infoTitulo}>Contacto</Text>
            <Text style={styles.infoTexto}>
              {habito?.contacto ? "Añadido" : "Sin contacto"}
            </Text>
          </Pressable>
        </View>

        {/* Acciones */}
        <Pressable
          style={styles.botonSecundario}
          onPress={() => router.push("/add-habit")}
        >
          <Text style={styles.botonSecundarioTexto}>
            {habito ? "Añadir otro hábito" : "Crear hábito"}
          </Text>
        </Pressable>

        <Pressable
          style={styles.botonNotificacion}
          onPress={enviarNotificacion}
        >
          <Text style={styles.botonNotificacionTexto}>Enviar recordatorio</Text>
        </Pressable>

        <Text style={styles.pie}>Cada día cuenta. Sigue adelante.</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
  },

  contenido: {
    paddingHorizontal: 22,
    paddingTop: 24,
    paddingBottom: 40,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 28,
  },

  logo: {
    fontSize: 26,
    fontWeight: "800",
    color: "#172033",
  },

  subtitulo: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 2,
    color: "#7A8495",
    marginTop: 5,
  },

  iconoHeader: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: "#E0EAFE",
    alignItems: "center",
    justifyContent: "center",
  },

  iconoHeaderTexto: {
    fontSize: 25,
  },

  fecha: {
    fontSize: 14,
    color: "#778196",
    textTransform: "capitalize",
    marginBottom: 12,
  },

  titulo: {
    fontSize: 30,
    fontWeight: "800",
    lineHeight: 36,
    color: "#172033",
  },

  descripcion: {
    fontSize: 15,
    lineHeight: 22,
    color: "#778196",
    marginTop: 10,
    marginBottom: 24,
  },

  tarjetaPrincipal: {
    backgroundColor: "#172033",
    borderRadius: 26,
    padding: 20,
    marginBottom: 28,
  },

  etiqueta: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },

  puntoVerde: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#72E6A1",
    marginRight: 8,
  },

  etiquetaTexto: {
    color: "#AEB8CB",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.5,
  },

  filaNombreHabito: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },

  nombreHabito: {
    flex: 1,
    fontSize: 26,
    fontWeight: "800",
    color: "#FFFFFF",
    marginRight: 10,
  },

  botonOpciones: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#26344D",
    alignItems: "center",
    justifyContent: "center",
  },

  botonOpcionesTexto: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "700",
    lineHeight: 30,
  },

  textoTarjeta: {
    fontSize: 14,
    lineHeight: 21,
    color: "#B7C1D3",
    marginBottom: 18,
  },

  foto: {
    width: "100%",
    height: 170,
    borderRadius: 18,
    marginBottom: 16,
  },

  ilustracion: {
    height: 150,
    borderRadius: 18,
    backgroundColor: "#26344D",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },

  ilustracionEmoji: {
    fontSize: 55,
    marginBottom: 10,
  },

  ilustracionTexto: {
    color: "#C8D2E4",
    fontSize: 13,
  },

  estado: {
    backgroundColor: "#344158",
    borderRadius: 10,
    paddingVertical: 11,
    paddingHorizontal: 12,
    marginBottom: 16,
  },

  estadoCompletado: {
    backgroundColor: "#214B3A",
  },

  estadoTexto: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "700",
    textAlign: "center",
    letterSpacing: 0.5,
  },

  botonPrincipal: {
    backgroundColor: "#72E6A1",
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 12,
    alignItems: "center",
  },

  botonPrincipalTexto: {
    color: "#172033",
    fontSize: 14,
    fontWeight: "800",
    textAlign: "center",
  },

  seccionTitulo: {
    fontSize: 20,
    fontWeight: "800",
    color: "#172033",
    marginBottom: 16,
  },

  tarjetasInfo: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 24,
  },

  tarjetaInfo: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 12,
    minHeight: 115,
  },

  infoEmoji: {
    fontSize: 22,
    marginBottom: 10,
  },

  infoTitulo: {
    fontSize: 13,
    fontWeight: "700",
    color: "#172033",
  },

  infoTexto: {
    fontSize: 11,
    color: "#778196",
    marginTop: 5,
  },

  botonSecundario: {
    backgroundColor: "#E0EAFE",
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center",
    marginBottom: 12,
  },

  botonSecundarioTexto: {
    color: "#2457C5",
    fontSize: 15,
    fontWeight: "700",
  },

  botonNotificacion: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#DCE2EB",
    paddingVertical: 15,
    alignItems: "center",
  },

  botonNotificacionTexto: {
    color: "#647086",
    fontSize: 14,
    fontWeight: "600",
  },

  pie: {
    textAlign: "center",
    color: "#9AA3B2",
    fontSize: 12,
    marginTop: 28,
  },
});
