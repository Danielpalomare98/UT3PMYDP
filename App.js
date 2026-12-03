import { useState } from 'react';
import { View, Text, Button } from 'react-native';
// Nuestra pantalla de imágenes (F1)
import PantallaImagenes from './src/pantallas/PantallaImagenes';
// Muestra pantalla procesadora de imagenes y convertidoras (F2)
import PantallaProcesar from './src/pantallas/PantallaProcesar';
//
import PantallaAudio from './src/pantallas/PantallaAudio';
//Muestra la pantalla para reproducir videos
import PantallaVideo from './src/pantallas/PantallaVideo';
//Mustra la pantalla de animaciones
import PantallaAnimaciones from './src/pantallas/PantallaAnimaciones';

export default function App() {
  // que pantallita se está mostrando ahora mismo (empieza en 'imagenes')
  const [pantalla, setPantalla] = useState('imagenes');

  // La imagen seleccionada de la F1. Se guarda aquí
  // la pantalla Procesar (F2) también la va a necesitar
  const [imagen, setImagen] = useState(null);

  return (
    <View style={{ flex: 1, paddingTop: 50 }}>

      {/* Menú de arriba: cada botón cambia la pantalla activa */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
        <Button title="Imágenes" onPress={() => setPantalla('imagenes')} />
        <Button title="Procesar" onPress={() => setPantalla('procesar')} />
        <Button title="Audio" onPress={() => setPantalla('audio')} />
        <Button title="Vídeo" onPress={() => setPantalla('video')} />
        <Button title="Animar" onPress={() => setPantalla('animar')} />
      </View>

      {/* Si la pantalla es 'imagenes', mostramos PantallaImagenes
          y le pasamos la imagen y la función para cambiarla (props) */}
      {pantalla === 'imagenes' && <PantallaImagenes imagen={imagen} setImagen={setImagen} />}
        {/* Procesar recibe la misma imagen que se eligió en F1 */}
      {pantalla === 'procesar' && <PantallaProcesar imagen={imagen} />}
      
      {pantalla === 'audio' && <PantallaAudio />}
      {/* Video recibe el video */}
      {pantalla === 'video' && <PantallaVideo />}
      {/*  */}
      {pantalla === 'animar' && <PantallaAnimaciones />}

    </View>
  );
}