# MyProgress 💪

## Descripción del proyecto

MyProgress es una aplicación móvil que desarrollé para poder llevar un seguimiento de hábitos personales. La idea es que el usuario pueda registrar un hábito, consultar su progreso y añadir información relacionada con él.

En este segundo parcial agregué nuevas funcionalidades para utilizar diferentes herramientas del dispositivo, como la cámara, la galería, la ubicación, los contactos y el calendario.

## Tecnologías utilizadas

- **React Native:** para desarrollar la aplicación móvil.
- **Expo:** para facilitar el desarrollo y utilizar las funciones del dispositivo.
- **TypeScript:** para trabajar con tipos de datos.
- **Expo Router:** para gestionar la navegación entre pantallas.
- **Zustand:** para gestionar el estado de la aplicación.
- **AsyncStorage:** para guardar los datos en el dispositivo.
- **Jest:** para realizar pruebas automatizadas.

## Funcionalidades

### 1. Gestión de hábitos

La aplicación permite realizar las siguientes acciones:

- Crear un hábito.
- Consultar el hábito desde la pantalla principal.
- Editar la información de un hábito.
- Eliminar un hábito mediante una confirmación.
- Marcar un hábito como completado.
- Mantener la información guardada aunque se cierre la aplicación.

### 2. Cámara y galería

Se puede tomar una fotografía utilizando la cámara del dispositivo o seleccionar una imagen de la galería. La imagen elegida queda asociada al hábito y se muestra en la pantalla principal.

### 3. Ubicación

Utilizando Expo Location, la aplicación puede obtener la ubicación actual del dispositivo y guardar sus coordenadas junto con el hábito.

### 4. Contactos

Se puede acceder a los contactos del dispositivo, seleccionar una persona y asociarla al hábito.

### 5. Calendario

La aplicación permite crear un evento en el calendario del dispositivo relacionado con el hábito.

### 6. Notificaciones

Se agregó una opción para enviar un recordatorio desde la pantalla principal de la aplicación.

## Gestión del estado y almacenamiento

Para esta parte del proyecto utilicé Zustand, que permite gestionar la información del hábito desde diferentes pantallas.

El store tiene las siguientes acciones:

- Agregar un hábito.
- Actualizar un hábito.
- Marcar un hábito como completado.
- Eliminar un hábito.

También utilicé AsyncStorage para guardar los datos localmente. De esta manera, la información se mantiene cuando se cierra y se vuelve a abrir la aplicación.

## Pruebas automatizadas

Utilicé Jest para realizar tres pruebas sobre el funcionamiento del store:

1. Comprobar que se pueda agregar un hábito correctamente.
2. Comprobar que se pueda marcar un hábito como completado.
3. Comprobar que se pueda eliminar un hábito correctamente.

Para ejecutar las pruebas desde la terminal:

```bash
npm test
```

Las tres pruebas se ejecutaron correctamente.

## Instalación y ejecución

Para descargar y ejecutar el proyecto se deben seguir estos pasos:

**1. Clonar el repositorio**

```bash
git clone https://github.com/ruizjesug/MyProgress.git
```

**2. Entrar en la carpeta del proyecto**

```bash
cd MyProgress
```

**3. Instalar las dependencias**

```bash
npm install
```

**4. Iniciar la aplicación**

```bash
npx expo start
```

## Repositorio

El código fuente del proyecto se encuentra disponible en GitHub:

https://github.com/ruizjesug/MyProgress

## VIDEO YOUTUBE DE LA APP CORRIENDO

https://youtube.com/shorts/huNyL8UcQyM?is=T2pgPpvvlGxwVU_G
