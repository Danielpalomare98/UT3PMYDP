import { Pressable, Text } from 'react-native';
import { tema, borde, sombra } from './tema';

export default function Boton({ title, onPress, disabled, activo = true }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      // style como función: "pressed" es true mientras lo tienes pulsado
      style={({ pressed }) => [
        borde, sombra,
        {
          backgroundColor: activo ? tema.acento : tema.tarjeta,
          paddingVertical: 10, paddingHorizontal: 14, borderRadius: 6,
          alignItems: 'center', opacity: disabled ? 0.4 : 1,
        },
        // al pulsar, el botón baja hasta donde estaba la sombra: parece que se hunde
        pressed && { transform: [{ translateX: 3 }, { translateY: 3 }], shadowOpacity: 0 },
      ]}
    >
      <Text style={{ color: activo ? '#fff' : tema.tinta, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1, fontSize: 12 }}>
        {title}
      </Text>
    </Pressable>
  );
}
