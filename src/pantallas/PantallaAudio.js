import { useState, useEffect } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useAudioRecorder, useAudioRecorderState, useAudioPlayer, useAudioPlayerStatus,
  RecordingPresets, requestRecordingPermissionsAsync, setAudioModeAsync } from 'expo-audio';

export default function PantallaAudio() {
  const grabadora = useAudioRecorder(RecordingPresets.HIGH_QUALITY); // graba en .m4a
  const estadoGrabadora = useAudioRecorderState(grabadora);          // isRecording, durationMillis
  const reproductor = useAudioPlayer(null);                         // empieza sin audio
  const estadoReproductor = useAudioPlayerStatus(reproductor);       // playing, currentTime...
  const [notas, setNotas] = useState([]);
  const [permiso, setPermiso] = useState(false);

  // Al abrir la pantalla: pedir micrófono y activar modo grabación
  useEffect(() => {
    requestRecordingPermissionsAsync().then((p) => {
      setPermiso(p.granted);
      if (p.granted) setAudioModeAsync({ playsInSilentMode: true, allowsRecording: true });
    });
  }, []);

  async function grabarOParar() {
    if (estadoGrabadora.isRecording) {
      await grabadora.stop(); // al parar, grabadora.uri tiene el archivo
      setNotas([...notas, grabadora.uri]);
    } else {
      await grabadora.prepareToRecordAsync();
      grabadora.record();
    }
  }

  function reproducir(uri) {
    reproductor.replace({ uri }); // cambiamos el audio
    reproductor.play();
  }

  const segundos = Math.round(estadoGrabadora.durationMillis / 1000);

  return (
    <View style={estilos.pantalla}>
      {!permiso && <Text style={estilos.error}>Sin permiso de micrófono no se puede grabar</Text>}

      {/* Botón redondo: rojo si graba, morado si no */}
      <Pressable
        onPress={grabarOParar}
        disabled={!permiso}
        style={[estilos.botonGrabar, estadoGrabadora.isRecording && { backgroundColor: '#e11d48' }]}
      >
        <Text style={estilos.textoBoton}>{estadoGrabadora.isRecording ? '■' : '●'}</Text>
      </Pressable>

      {/* Estados */}
      <Text style={estilos.estado}>{estadoGrabadora.isRecording ? `Grabando ${segundos} s` : 'Pulsa para grabar'}</Text>
      {estadoReproductor.playing && <Text style={estilos.estado}>▶ {estadoReproductor.currentTime.toFixed(1)} s</Text>}

      {/* Lista de notas */}
      {notas.map((uri, i) => (
        <Pressable key={i} style={estilos.nota} onPress={() => reproducir(uri)}>
          <Text>🎙 Nota {i + 1}</Text>
          <Text>▶</Text>
        </Pressable>
      ))}
    </View>
  );
}

const estilos = StyleSheet.create({
  pantalla: { padding: 20, alignItems: 'center', gap: 12 },
  botonGrabar: { width: 90, height: 90, borderRadius: 45, backgroundColor: '#4f46e5', justifyContent: 'center', alignItems: 'center' },
  textoBoton: { color: '#fff', fontSize: 32 },
  estado: { fontSize: 16, color: '#444' },
  error: { color: '#e11d48' },
  nota: { width: '100%', flexDirection: 'row', justifyContent: 'space-between', padding: 14, backgroundColor: '#eef', borderRadius: 10 },
});