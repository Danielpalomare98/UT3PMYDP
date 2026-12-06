import { useState } from 'react';
import { View, Text } from 'react-native';
import Boton from '../Boton';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import { File } from 'expo-file-system';

export default function PantallaProcesar({ imagen }) {
  const [resultados, setResultados] = useState([]); // imágenes generadas
  const [error, setError] = useState(null);

  // redimenziona a 800 px, recorta (opcional) y guarda en el formato indicado
  async function procesar(formato, recortar) {
    setError(null);
    try {
      const contexto = ImageManipulator.manipulate(imagen.uri);
      contexto.resize({ width: 800 }); // el alto se calcula solo

      if (recortar) {
        // cuadrado de 400 px desde la esquina superior izquierda
        contexto.crop({ originX: 0, originY: 0, width: 400, height: 400 });
      }

      const renderizada = await contexto.renderAsync();       // aplica los cambios
      const guardada = await renderizada.saveAsync({ format: formato, compress: 0.7 });
      const kb = Math.round(new File(guardada.uri).size / 1024); // peso real del archivo

      // el resultado a la lista
      setResultados([...resultados, `${formato.toUpperCase()} · ${guardada.width}×${guardada.height} px · ${kb} KB`]);
    } catch (e) {
      setError('Error al procesar: ' + e.message);
    }
  }

  // sin imagen de F1 no hay nada que procesar
  if (!imagen) return <Text style={{ margin: 20 }}>Primero elige una imagen.</Text>;

  return (
    <View style={{ padding: 20, gap: 10 }}>
      <Text>Original: {imagen.width} × {imagen.height} px</Text>

      <Boton title="JPEG" onPress={() => procesar(SaveFormat.JPEG, false)} />
      <Boton title="PNG" onPress={() => procesar(SaveFormat.PNG, false)} />
      <Boton title="WebP" onPress={() => procesar(SaveFormat.WEBP, false)} />
      <Boton title="Recortar (WebP)" onPress={() => procesar(SaveFormat.WEBP, true)} />

      {error && <Text style={{ color: 'red' }}>{error}</Text>}

      {/* Tabla de resultados para comparar pesos */}
      {resultados.map((texto, i) => <Text key={i}>{texto}</Text>)}
    </View>
  );
}