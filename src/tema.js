// Paleta de la app: cambiando esto cambia toda la app
export const tema = {
  fondo: '#F6F1E7',  // crema, tipo papel
  tinta: '#1C1917',  // casi negro
  acento: '#E4572E', // naranja
  tarjeta: '#FFFFFF',
};

// Borde negro gordo
export const borde = { borderWidth: 2, borderColor: tema.tinta };

// Sombra "dura": desplazada y sin difuminar (shadowRadius: 0)
export const sombra = {
  shadowColor: tema.tinta, shadowOffset: { width: 3, height: 3 },
  shadowOpacity: 1, shadowRadius: 0, elevation: 3,
};
