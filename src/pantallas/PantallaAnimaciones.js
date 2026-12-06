import { useRef, useEffect } from 'react';
import { tema, borde, sombra } from '../tema';
import { View, Text, Animated } from 'react-native';
import Boton from '../Boton';

export default function PantallaAnimaciones() {
  const aparecer = useRef(new Animated.Value(0)).current; // animación 1: 0 → 1
  const latido = useRef(new Animated.Value(1)).current;   // animación 2: tamaño
  const bucle = useRef(null);

  // Animación 1: el cuadrado aparece y baja (una vez)
  function animarEntrada() {
    aparecer.setValue(0);
    Animated.timing(aparecer, { toValue: 1, duration: 800, useNativeDriver: true })
      .start(() => console.log('Entrada terminada')); // final
  }

  // Interpolación: el mismo valor 0→1 mueve el cuadrado de -50 a 0
  const mover = aparecer.interpolate({ inputRange: [0, 1], outputRange: [-50, 0] });

  // Animación 2: el corazón late sin parar
  function empezarLatido() {
    bucle.current = Animated.loop(Animated.sequence([
      Animated.timing(latido, { toValue: 1.3, duration: 400, useNativeDriver: true }),
      Animated.timing(latido, { toValue: 1, duration: 400, useNativeDriver: true }),
    ]));
    bucle.current.start();
  }

  function pararLatido() {
    bucle.current?.stop();
  }

  // Limpieza: al salir de la pantalla se para todo
  useEffect(() => () => bucle.current?.stop(), []);

  return (
    <View style={{ padding: 20, alignItems: 'center', gap: 20 }}>
      <Animated.View style={{ ...borde, ...sombra, width: 80, height: 80, backgroundColor: tema.acento, borderRadius: 6,
        opacity: aparecer, transform: [{ translateY: mover }] }} />
      <Boton title="Animar entrada" onPress={animarEntrada} />

      <Animated.Text style={{ fontSize: 60, transform: [{ scale: latido }] }}>🔥🎸🔥</Animated.Text>
      <Boton title="DALE 🤘" onPress={empezarLatido} />
      <Boton title="Parar" onPress={pararLatido} />
    </View>
  );
}