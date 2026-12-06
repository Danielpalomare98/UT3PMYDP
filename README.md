# Estudio Multimedia

Práctica final · UT3/RA3 · PMDM · Gianpiero Daniel Palomares · 2º DAM

## Qué hace la app

Estudio Multimedia es una app hecha con React Native y Expo que junta en un mismo sitio imágenes, audio, vídeo y animaciones. Permite:

- **Elegir** una imagen de la galería o **hacer una foto**, y ver su ficha (resolución, tipo y peso).
- **Procesar** esa imagen: redimensionarla, **recortarla** y **convertirla** a JPEG, PNG y WebP para comparar cuánto pesa cada una.
- **Grabar notas de voz**, tenerlas en una lista y **reproducirlas** cuando quieras.
- **Ver vídeos** locales, remotos y en streaming **HLS** con controles hechos a mano.
- Jugar con dos **animaciones**: una de entrada y otra en bucle que se puede parar.

Todo con un estilo visual propio tipo cartel: fondo crema, bordes negros, sombras duras y naranja de acento.

## Requisitos

- Node.js y npm.
- Un móvil (iPhone o Android) con **Expo Go** instalado, o Android Studio con un emulador Android.
- Opcional: VS Code o IntelliJ para editar el código.

## Instalación

Clona el repositorio, entra en la carpeta e instala las dependencias (la carpeta `node_modules` no se sube al repositorio):

```bash
git clone <URL_DEL_REPOSITORIO>
cd trabajo3
npm install
```

## Ejecución

### En el móvil

```bash
npx expo start
```

Se abre un código QR en la consola. En iPhone se escanea con la **Cámara** y en Android desde la propia app de Expo Go; en los dos casos se abre solo en Expo Go. El móvil y el ordenador tienen que estar en la misma WiFi; si no conecta (por ejemplo en la red del instituto), se arranca en modo túnel:

```bash
npx expo start --tunnel
```

### En el emulador

Primero se lanza el móvil virtual desde el *Device Manager* de Android Studio (en mi caso un **Pixel 10a**) y, con el emulador ya encendido:

```bash
npx expo start --android
```

También vale arrancar con `npx expo start` y pulsar `a` en la consola.

### Si algo va raro

Si aparecen errores raros de caché (después de instalar una librería, crear archivos nuevos o mover cosas), se arranca limpiando la caché:

```bash
npx expo start -c
```

## Versiones

| Librería | Versión | Para qué |
|----------|---------|----------|
| `expo` | ~58.1.1 (SDK 58) | Base del proyecto |
| `react-native` | 0.88.1 | |
| `react` | 19.3.0 | |
| `expo-image-picker` | ~58.0.10 | Galería y cámara |
| `expo-image-manipulator` | ~58.0.16 | Redimensionar, recortar y convertir |
| `expo-file-system` | ~58.0.16 | Leer el peso real de los archivos |
| `expo-audio` | ~58.0.12 | Grabar y reproducir audio |
| `expo-video` | ~58.0.14 | Reproductor de vídeo |
| `expo-asset` | ~58.0.21 | Cargar el vídeo local de `assets/` |

## Estructura

```
trabajo3/
├── App.js                          Título, pestañas y cambio entre pantallas
├── src/
│   ├── tema.js                     Paleta de colores, borde y sombra de toda la app
│   ├── Boton.js                    Botón propio reutilizable
│   └── pantallas/
│       ├── PantallaImagenes.js     F1 · Galería, cámara, permisos y ficha
│       ├── PantallaProcesar.js     F2 · Redimensionar, recortar y convertir
│       ├── PantallaAudio.js        F3 · Notas de voz
│       ├── PantallaVideo.js        F4 · Vídeo local, remoto y HLS
│       └── PantallaAnimaciones.js  F5 · Las dos animaciones
├── assets/
│   └── video.mp4                   Vídeo local de prueba
├── capturas/                       Capturas de pantalla para este README
├── app.json                        Configuración de Expo (plugins)
├── package.json                    Dependencias y scripts
└── README.md
```

### Navegación

No se usa ninguna librería de navegación. `App.js` guarda en un `useState` qué pantalla está activa y la cambia con las cinco pestañas de arriba (**Imágenes · Procesar · Audio · Vídeo · Animar**). Las pestañas van dentro de un `ScrollView` horizontal, así que si no caben en pantallas pequeñas se pueden deslizar. La pestaña activa sale en naranja y las demás en blanco, gracias a la prop `activo` del botón.

La imagen elegida en F1 también se guarda en `App.js` y se pasa por props a las dos primeras pantallas, porque Procesar (F2) trabaja sobre esa misma imagen.

## Estilo visual

La app tiene un estilo propio tipo cartel (neobrutalista), para no quedarse con el aspecto por defecto:

| Elemento | Valor |
|----------|-------|
| Fondo | Crema `#F6F1E7` |
| Texto y bordes | Casi negro `#1C1917` |
| Acento | Naranja `#E4572E` |
| Tarjetas | Blanco `#FFFFFF` |

- **`src/tema.js`** guarda la paleta y dos estilos reutilizables: `borde` (borde negro de 2 px) y `sombra` (una sombra desplazada y sin difuminar, con `shadowRadius: 0`). Si se cambia el color de `acento`, cambia en toda la app.
- **`src/Boton.js`** es un botón propio hecho con `Pressable`. Hace falta porque en iOS el `Button` de React Native es solo texto azul, sin fondo ni borde. Usa `style={({ pressed }) => ...}`: mientras está pulsado, el botón se desplaza hasta donde estaba la sombra y parece que **se hunde**.
- Los estilos se reutilizan con el operador spread (`...borde, ...sombra`) dentro de cada `StyleSheet`.

## Entorno de desarrollo

| | Expo Go | Development build |
|---|---|---|
| **Qué es** | Una app ya compilada que trae los módulos de Expo | Tu propia app compilada con su código nativo |
| **Ventaja** | Escaneas el QR y listo | Puedes poner tus textos de permiso en `app.json` y usar audio en segundo plano |
| **Pega** | No se pueden personalizar los permisos ni usar segundo plano | En iOS hace falta un Mac o una cuenta de Apple Developer |

Todo el proyecto se ha probado con **Expo Go**, porque todas las librerías que usa (`expo-image-picker`, `expo-image-manipulator`, `expo-audio` y `expo-video`) vienen incluidas. Se ha usado en dos sitios:

- **iPhone (dispositivo físico)**: para la cámara y el micrófono, que en el emulador solo están simulados.
- **Emulador Android (Pixel 10a)**: para probar cómodamente desde el ordenador y ver la app en Android.

## F1 · Imágenes

- **Elegir de la galería**: pide permiso con `requestMediaLibraryPermissionsAsync` y abre el selector con `launchImageLibraryAsync`.
- **Hacer foto**: pide permiso con `requestCameraPermissionsAsync` y abre la cámara con `launchCameraAsync` (calidad 0.8). Va dentro de un `try/catch` porque la cámara puede fallar.
- La **ficha** enseña la resolución (`width × height`), el tipo (`mimeType`) y el peso (`fileSize` pasado a KB). Si `fileSize` no viene, sale «desconocido».
- Si se **cancela** el selector no pasa nada y se queda «Ninguna imagen seleccionada».
- Si se **deniega** un permiso sale el mensaje en rojo y un botón **Reintentar**, que vuelve a lanzar la función que falló (se guarda con `setReintentar(() => abrirGaleria)`).

## F2 · Procesar

Todo pasa por una sola función, `procesar(formato, recortar)`, que sigue los cuatro pasos de `expo-image-manipulator`:

1. `ImageManipulator.manipulate(uri)` crea el contexto.
2. `resize({ width: 800 })` redimensiona (el alto se calcula solo) y, si toca, `crop()` recorta un cuadrado de 400 px.
3. `renderAsync()` aplica los cambios.
4. `saveAsync({ format, compress: 0.7 })` guarda el archivo en el formato elegido.

Después se lee el peso real con `new File(uri).size` de `expo-file-system`, y cada resultado se añade a la lista con su formato, resolución y KB. El botón **Recortar (WebP)** encadena dos transformaciones: primero redimensiona y después recorta.

### Comparativa de formatos

Una foto, redimensionada a 1247 px x 1370 px formato jpeg de peso 84 KB:

| Formato | Resolución | Peso |
|---------|------------|------|
| JPEG (0.7) | 800 × 879 px | 60 KB |
| PNG | 800 × 879 px | 291 KB |
| WebP (0.7) | 800 × 879 px | 15 KB |
| WebP Rcort | 400 × 400 px | 3 KB |

**Conclusión:** para fotos, **WebP** es el que menos pesa con una calidad parecida. **JPEG** es el más compatible. **PNG** es el que más ocupa porque no tiene pérdida, así que solo compensa si hace falta transparencia o calidad perfecta.

## F3 · Audio

- Al abrir la pantalla se pide el micrófono con `requestRecordingPermissionsAsync` y se activa el modo grabación con `setAudioModeAsync`.
- La grabadora es `useAudioRecorder(RecordingPresets.HIGH_QUALITY)`, que graba en AAC dentro de un `.m4a`.
- Un solo **botón redondo** sirve para grabar y parar: `prepareToRecordAsync()` + `record()` para empezar, `stop()` para acabar. Al parar, `grabadora.uri` tiene el archivo y se mete en la lista.
- El estado sale en tiempo real gracias a `useAudioRecorderState` («Grabando X s», con el botón cambiando de color) y a `useAudioPlayerStatus` («▶ X s» mientras suena).
- Al tocar una nota de la lista, se cambia el audio con `replace()` y se reproduce con `play()`.
- **Sin permiso**: el botón se queda desactivado y sale el aviso «Sin permiso de micrófono no se puede grabar».

## F4 · Vídeo

El reproductor se crea con `useVideoPlayer` y se pinta con `VideoView` con `nativeControls={false}`, así que **los controles son propios**:

- **<< / >>**: retroceder o avanzar 10 segundos con `seekBy(±10)`.
- **▶ / ⏸**: play o pausa según el estado.

Hay cuatro fuentes y se cambia entre ellas con `replaceAsync()`. La que está sonando se marca en naranja:

| Fuente | Qué es |
|--------|--------|
| **Local** | `assets/video.mp4`, cargado con `require` |
| **Remoto** | Un MP4 descargado por HTTP |
| **HLS** | Un `.m3u8`, streaming adaptativo por trozos |
| **Roto** | Una URL que no existe, para probar los errores |

Los eventos se escuchan con `useEvent`: `playingChange` dice si está sonando y `statusChange` da el estado (`loading`, `readyToPlay` o `error`), que se muestra debajo del vídeo. Si algo falla, sale una caja con el motivo y un botón **Reintentar**. El error se recoge por dos lados, por el evento `statusChange` y por el `try/catch` de `replaceAsync`, porque en iOS no siempre llega por el evento.

## F5 · Animaciones

| Animación | Cómo funciona | Inicio | Final |
|-----------|---------------|--------|-------|
| **Entrada** | Un `Animated.Value` va de 0 a 1 en 800 ms con `timing`. Ese mismo valor controla la opacidad y, con `interpolate`, mueve el cuadrado naranja de -50 a 0 px | Botón «Animar entrada» | El callback de `start()` escribe «Entrada terminada» en la consola |
| **Guitarras 🔥🎸🔥** | `Animated.loop` + `Animated.sequence`: la escala sube a 1.3 y vuelve a 1, sin parar | Botón «DALE 🤘» | Botón «Parar» (`stop()`) |

**Limpieza:** el `return` del `useEffect` para el bucle al salir de la pantalla, así la animación no se queda funcionando por detrás.

## Permisos

| Permiso | Dónde | Por qué | Si se deniega |
|---------|-------|---------|---------------|
| Galería | F1 | Elegir una imagen que ya tienes | Mensaje en rojo + Reintentar |
| Cámara | F1 | Hacer una foto | Mensaje en rojo + Reintentar |
| Micrófono | F3 | Grabar notas de voz | Botón de grabar desactivado + aviso |

Los permisos se piden **cuando hacen falta** (al pulsar Galería o Cámara, o al entrar en Audio) y nunca bloquean la app.

## Pruebas

Probado con Expo Go en **iPhone** (dispositivo físico) y en el **emulador Android Pixel 10a**.

| # | Prueba | Pasos | Resultado esperado | Emulador | iPhone | Observaciones |
|---|--------|-------|--------------------|----------|--------|---------------|
| 1 | Galería | Imágenes → Elegir de la galería → elegir foto | Sale la imagen con su ficha | | | |
| 2 | Cancelar | Abrir la galería y cancelar | «Ninguna imagen seleccionada», la app no peta | | | |
| 3 | Cámara | Imágenes → Hacer foto | Sale la foto con su ficha | | | En el emulador la cámara es simulada |
| 4 | Permiso cámara denegado | Hacer foto → No permitir | Mensaje en rojo y botón Reintentar | | | |
| 5 | Formatos | Procesar → JPEG, PNG y WebP | Tres resultados con resolución y KB | | | |
| 6 | Recorte | Procesar → Recortar (WebP) | Imagen de 400 × 400 px | | | |
| 7 | Error de procesado | Cambiar el recorte a `width: 2000` | Mensaje «Error al procesar» | | | |
| 8 | Nota de voz | Audio → grabar → parar → tocar la nota | Se oye la grabación y sale el tiempo | | | |
| 9 | Permiso micrófono denegado | Entrar en Audio → No permitir | Botón desactivado y aviso | | | |
| 10 | Vídeo local | Vídeo → Local | Se reproduce `video.mp4` | | | |
| 11 | Vídeo remoto | Vídeo → Remoto | Se reproduce el MP4 de internet | | | |
| 12 | HLS | Vídeo → HLS | Se reproduce el streaming | | | |
| 13 | Vídeo roto | Vídeo → Roto | Caja de error y Reintentar | | | |
| 14 | Controles | Probar << ▶/⏸ >> | Retrocede, pausa y avanza | | | |
| 15 | Animación de entrada | Animar → Animar entrada | El cuadrado aparece bajando | | | |
| 16 | Bucle | DALE 🤘 → Parar | Las guitarras laten y se paran | | | |
| 17 | Limpieza | Dejar el bucle activo y cambiar de pantalla | Sin avisos ni errores en la consola | | | |
| 18 | Botón propio | Mantener pulsado cualquier botón | El botón se hunde sobre su sombra | | | |

### Problemas detectados y corregidos

| Problema | Causa | Solución |
|----------|-------|----------|
| *Element type is invalid… got: object* al abrir Audio | El componente no llegaba bien a `App.js` (archivo sin guardar o import que no coincidía) | Guardar `PantallaAudio.js` con `export default` y el mismo nombre exacto en el import |
| *Unable to resolve module ../../assets/video.mp4* | El vídeo local no estaba en la carpeta `assets` | Meter el vídeo en `assets/` con el nombre exacto `video.mp4` |
| El vídeo **Remoto** no cargaba | El enlace de prueba de Google ya no era público | Cambiarlo por otro MP4 de prueba (`mov_bbb.mp4` de w3schools) |
| Con el vídeo **Roto** no salía el error en pantalla en iOS | `replaceAsync` lanzaba el error y no siempre llegaba por `statusChange` | Meter `replaceAsync` en un `try/catch` y guardar el error en `errorCarga` |
| En el iPhone los botones salían como texto azul, sin fondo | En iOS el `Button` de React Native es solo texto | Crear un botón propio (`Boton.js`) con `Pressable` y usarlo en todas las pantallas |
| *Cannot read property 'acento' of undefined* | `tema.js` y `Boton.js` se crearon vacíos (sin guardar), así que `tema` no existía | Guardar el contenido de los dos archivos |
| *Property 'Boton' doesn't exist* | Se usaba `<Boton>` en `App.js` sin importarlo | Añadir `import Boton from './src/Boton';` |
| `npx expo start --c` no limpiaba la caché | La opción corta va con un solo guion | Usar `npx expo start -c` (o `--clear`) |

## Capturas

| Imagen y ficha | Permiso denegado | Formatos |
|----------------|------------------|----------|
| ![Ficha](capturas/01-ficha.png) | ![Permiso](capturas/02-permiso-denegado.png) | ![Formatos](capturas/03-formatos.png) |

| Grabando | Lista de notas | Vídeo HLS |
|----------|----------------|-----------|
| ![Grabando](capturas/04-grabando.png) | ![Notas](capturas/05-notas.png) | ![HLS](capturas/06-hls.png) |

| Vídeo roto | Animaciones |
|------------|-------------|
| ![Error vídeo](capturas/07-video-roto.png) | ![Animaciones](capturas/08-animaciones.png) |

## Limitaciones

- Solo probado con **Expo Go** (iPhone y emulador Android). No se ha generado **APK** ni *development build*.
- Al usar Expo Go, los textos de los permisos son los de Expo Go y no los de la app.
- En el emulador, la **cámara** y el **micrófono** son simulados, así que esas pruebas valen más en el iPhone.
- Las **notas de voz** solo existen mientras la app está abierta: no se guardan en AsyncStorage, así que al cerrarla se pierden.
- Las imágenes elegidas se quedan en la **caché**, que el sistema puede vaciar.
- El **recorte** siempre sale desde la esquina de arriba a la izquierda y con un tamaño fijo; no se puede elegir la zona.
- Las notas de voz no se pueden **borrar** ni cambiar de velocidad.
- Los vídeos **Remoto** y **HLS** necesitan internet, y dependen de que esos enlaces de prueba sigan funcionando.
- La **sombra dura** del estilo se ve perfecta en iPhone; en Android la sombra depende de `elevation` y sale más suave.

## Fuentes y licencias

| Recurso | Fuente | Licencia |
|---------|--------|----------|
| `assets/video.mp4` | Vídeo propio, grabado en clase | Propio (autor del proyecto) |
| Vídeo remoto | `mov_bbb.mp4` de w3schools.com · *Big Buck Bunny*, Blender Foundation | CC BY 3.0 |
| Stream HLS | test-streams.mux.dev (stream de prueba de Mux) · *Big Buck Bunny* | CC BY 3.0 |
| Iconos de la app | Plantilla de Expo | MIT |

## Uso de IA

Se ha usado IA generativa como apoyo para resolver dudas, entender las librerías, corregir errores y proponer el estilo visual.
