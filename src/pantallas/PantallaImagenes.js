import { useState } from 'react';
import { View, Text, Image } from 'react-native';
import Boton from '../Boton';
import * as ImagePicker from 'expo-image-picker';

export default function PantallaImagenes({ imagen, setImagen }) {
  // Mensaje de error que se muestra en pantalla (null = no hay error)
  const [error, setError] = useState(null);
  // Guarda la función que falló, para que el botón "Reintentar" la vuelva a ejecutar
  const [reintentar, setReintentar] = useState(null);

  async function abrirGaleria() {
    setError(null); // limpiamos cualquier error anterior

    //  permiso para acceder a la galería
    const permiso = await ImagePicker.requestMediaLibraryPermissionsAsync();

    // si el usuario dice que no, mostramos el error y paramos aquí
    if (!permiso.granted) {
      setError('Permiso de galería denegado');
      // guardamos la función con una flecha () => para que NO se ejecute ahora, solo se guarde (si no, useState la ejecutaría directamente)
      setReintentar(() => abrirGaleria);
      return;
    }

    // abrimos la galería (solo imágenes)
    const resultado = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'] });

    // si el usuario no ha cancelado, guardamos la primera imagen elegida -- assets[0] trae: uri, width, height, mimeType, fileSize...
    if (!resultado.canceled) setImagen(resultado.assets[0]);
  }

  async function abrirCamara() {
    setError(null);

    // laa cámara siempre necesita permiso
    const permiso = await ImagePicker.requestCameraPermissionsAsync();
    if (!permiso.granted) {
      setError('Permiso de cámara denegado');
      setReintentar(() => abrirCamara);
      return;
    }

    // try/catch porque la cámara puede fallar 
    try {
      // quality: 0.8 → comprime un poco la foto (1 = máxima calidad)
      const resultado = await ImagePicker.launchCameraAsync({ quality: 0.8 });
      if (!resultado.canceled) setImagen(resultado.assets[0]);
    } catch (e) {
      // Si falla, mostramos el error y dejamos reintentar
      setError('Error de cámara: ' + e.message);
      setReintentar(() => abrirCamara);
    }
  }

  return (
    <View style={{ padding: 20, gap: 10 }}>
      <Boton title="Elegir de la galería" onPress={abrirGaleria} />
      <Boton title="Hacer foto" onPress={abrirCamara} />

      {/* Solo se muestra si hay un error */}
      {error && (
        <View>
          <Text style={{ color: 'red' }}>{error}</Text>
          {/* Vuelve a ejecutar la función que falló */}
          <Boton title="Reintentar" onPress={reintentar} />
        </View>
      )}

      {/* Si hay imagen → mostramos imagen + ficha. Si no → mensaje */}
      {imagen ? (
        <View>
          {/* contain: la imagen se ve entera sin recortarse */}
          <Image source={{ uri: imagen.uri }} style={{ width: '100%', height: 250 }} resizeMode="contain" />

          {/* Ficha con los datos de la imagen */}
          <Text>Tamaño: {imagen.width} × {imagen.height} px</Text>
          <Text>Tipo: {imagen.mimeType}</Text>
          {/* fileSize viene en bytes → /1024 para pasarlo a KB.
              A veces no viene, por eso ponemos 'desconocido' */}
          <Text>Peso: {imagen.fileSize ? Math.round(imagen.fileSize / 1024) + ' KB' : 'desconocido'}</Text>
        </View>
      ) : (
        <Text>Ninguna imagen seleccionada</Text>
      )}
    </View>
  );
}