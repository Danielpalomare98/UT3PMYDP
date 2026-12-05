import { useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { tema } from './src/tema';
import Boton from './src/Boton';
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
    <View style={{ flex: 1, paddingTop: 60, backgroundColor: tema.fondo }}>
      {/* Título tipo cartel, con el punto en naranja */}
      <Text style={{ fontSize: 36, fontWeight: '900', color: tema.tinta, paddingHorizontal: 16, letterSpacing: -1, lineHeight: 36 }}>
        ESTUDIO{'\n'}MULTIMEDIA<Text style={{ color: tema.acento }}>.</Text>
      </Text>

      {/* Pestañas en horizontal: si no caben, se deslizan */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0 }}
        contentContainerStyle={{ gap: 8, paddingHorizontal: 16, paddingVertical: 14 }}>
        <Boton title="Imágenes" activo={pantalla === 'imagenes'} onPress={() => setPantalla('imagenes')} />
        <Boton title="Procesar" activo={pantalla === 'procesar'} onPress={() => setPantalla('procesar')} />
        <Boton title="Audio" activo={pantalla === 'audio'} onPress={() => setPantalla('audio')} />
        <Boton title="Vídeo" activo={pantalla === 'video'} onPress={() => setPantalla('video')} />
        <Boton title="Animar" activo={pantalla === 'animar'} onPress={() => setPantalla('animar')} />
      </ScrollView>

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