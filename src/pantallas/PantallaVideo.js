import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useEvent } from 'expo';

// Las 4 fuentes: local, remota (MP4), streaming HLS y una rota para probar errores
const FUENTES = {
  Local: require('../../assets/video.mp4'),
  Remoto: 'https://www.w3schools.com/html/mov_bbb.mp4',
  HLS: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
  Roto: 'https://ejemplo.com/no-existe.mp4',
};

export default function PantallaVideo() {
  const [fuente, setFuente] = useState('Local');
  const [errorCarga, setErrorCarga] = useState(null); // error que capturamos nosotros
  const reproductor = useVideoPlayer(FUENTES.Local);

  // Eventos del reproductor: si está sonando y su estado (loading, readyToPlay, error)
  const { isPlaying } = useEvent(reproductor, 'playingChange', { isPlaying: reproductor.playing });
  const { status, error } = useEvent(reproductor, 'statusChange', { status: reproductor.status });

  // Cambia el vídeo que se reproduce, si falla guardamos el error para mostrarlo
  async function cambiarFuente(nombre) {
    setFuente(nombre);
    setErrorCarga(null);
    try {
      await reproductor.replaceAsync(FUENTES[nombre]);
      reproductor.play();
    } catch (e) {
      setErrorCarga(e.message);
    }
  }

  return (
    <View style={estilos.pantalla}>
      {/* nativeControls={false}: ocultamos los controles del sistema, usamos los nuestros */}
      <VideoView player={reproductor} nativeControls={false} style={estilos.video} />

      {/* Selector de fuente */}
      <View style={estilos.fila}>
        {Object.keys(FUENTES).map((nombre) => (
          <Pressable key={nombre} onPress={() => cambiarFuente(nombre)}
            style={[estilos.chip, fuente === nombre && estilos.chipActivo]}>
            <Text style={fuente === nombre && { color: '#fff' }}>{nombre}</Text>
          </Pressable>
        ))}
      </View>

      {/* Controles propios: -10 s, play/pausa, +10 s */}
      <View style={estilos.fila}>
        <Pressable style={estilos.control} onPress={() => reproductor.seekBy(-10)}><Text>⏪</Text></Pressable>
        <Pressable style={estilos.control} onPress={() => (isPlaying ? reproductor.pause() : reproductor.play())}>
          <Text>{isPlaying ? '⏸' : '▶'}</Text>
        </Pressable>
        <Pressable style={estilos.control} onPress={() => reproductor.seekBy(10)}><Text>⏩</Text></Pressable>
      </View>

      <Text style={estilos.estado}>Estado: {status}</Text>

      {/* Si falla: mensaje + reintentar */}
      {(status === 'error' || errorCarga) && (
        <View style={estilos.cajaError}>
          <Text style={{ color: '#e11d48' }}>No se puede reproducir: {error?.message ?? errorCarga}</Text>
          <Pressable onPress={() => cambiarFuente(fuente)}><Text style={{ fontWeight: 'bold' }}>Reintentar</Text></Pressable>
        </View>
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  pantalla: { padding: 20, gap: 14, alignItems: 'center' },
  video: { width: '100%', aspectRatio: 16 / 9, backgroundColor: '#000', borderRadius: 12 },
  fila: { flexDirection: 'row', gap: 10 },
  chip: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: 20, backgroundColor: '#eef' },
  chipActivo: { backgroundColor: '#4f46e5' },
  control: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#eef', justifyContent: 'center', alignItems: 'center' },
  estado: { color: '#444' },
  cajaError: { backgroundColor: '#fee2e2', padding: 12, borderRadius: 10, gap: 6, width: '100%' },
});