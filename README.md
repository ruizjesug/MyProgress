<<<<<<< HEAD

# MyProgress 📱

MyProgress es una aplicacion que estoy desarrollando para el seguimiento de habitos personales.

La idea es poder crear habitos, marcar cuando los completo y guardar informacion relacionada, como fotos, ubicacion y contactos.

El proyecto esta hecho con React Native, Expo y TypeScript.

## Como iniciar el proyecto

Primero hay que instalar las dependencias:

```bash
npm install
```

Despues, para iniciar la aplicacion:

```bash
npx expo start
```

Cuando se inicia Expo, aparece un codigo QR que se puede escanear con Expo Go para probar la app en el telefono.

## Tecnologias utilizadas

- React Native
- Expo
- TypeScript
- Expo Router
- Zustand
- AsyncStorage

## Funciones de la aplicacion

- Crear y guardar habitos.
- Marcar habitos como completados.
- Guardar fotos usando la camara o la galeria.
- Obtener la ubicacion GPS.
- Seleccionar contactos del telefono.
- Crear eventos en el calendario.

## Pruebas

Para ejecutar las pruebas del proyecto:
=======
# MyProgress

MyProgress es una aplicación móvil que estoy desarrollando para la asignatura de Aplicaciones Móviles. Su objetivo es ayudar a llevar un seguimiento de hábitos y comprobar el progreso realizado.

## ¿Qué permite hacer?

- Crear un hábito y guardarlo en el dispositivo.
- Marcar un hábito como completado.
- Añadir una foto desde la galería o hacer una con la cámara.
- Guardar la ubicación actual del hábito.
- Seleccionar un contacto y asociarlo.
- Crear un evento en el calendario.
- Enviar notificaciones locales.
- Guardar los datos para que no se pierdan al cerrar la aplicación.

## Tecnologías utilizadas

Para desarrollar la aplicación he utilizado:

- React Native y Expo.
- TypeScript.
- Expo Router para la navegación.
- AsyncStorage para guardar los datos.
- Zustand para gestionar el estado global.
- Expo Image Picker, Location, Contacts, Calendar y Notifications.
- Jest para realizar pruebas.

## Instalación

Para descargar el proyecto:

```bash
git clone https://github.com/ruizjesug/MyProgress.git
```

Entrar en la carpeta:

```bash
cd MyProgress
```

Instalar las dependencias:

```bash
npm install
```

Iniciar la aplicación:

```bash
npx expo start
```

## Permisos

La aplicación solicita permisos cuando es necesario utilizar alguna función del dispositivo, como la cámara, la ubicación, los contactos, el calendario o las notificaciones.

Si el usuario deniega un permiso, la función correspondiente no podrá utilizarse.

## Estado global

He utilizado Zustand para compartir la información del hábito entre las diferentes pantallas.

Desde el estado global se puede agregar, actualizar, completar o eliminar un hábito.

También utilizo AsyncStorage para guardar la información localmente en el dispositivo.

## Pruebas

He preparado pruebas con Jest para comprobar algunas de las funciones del estado global.

Para ejecutarlas:
>>>>>>> 177b32f (Mejora de interfaz principal Se reorganiza la pantalla de inicio para mostrar el hábito y el progreso de forma más visual.)

```bash
npm test
```

<<<<<<< HEAD
## Proyecto

Este proyecto forma parte de la asignatura de Aplicaciones Moviles y se va desarrollando poco a poco, incorporando los requisitos de cada parcial.
=======
## Autor

Proyecto individual realizado para la asignatura de Aplicaciones Móviles.
>>>>>>> 177b32f (Mejora de interfaz principal Se reorganiza la pantalla de inicio para mostrar el hábito y el progreso de forma más visual.)
