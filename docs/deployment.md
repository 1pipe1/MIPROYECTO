# Despliegue

Recomendación inicial para despliegue (Fase 3):

- Usar Firebase Hosting para despliegue rápido de la PWA.
- Configurar `firebase.json` con rewrites a `index.html` para SPA.
- CI (opcional): job que construya la app y la despliegue a Firebase Hosting.

Instrucciones rápidas:

1. `npm run build`
2. `firebase deploy --only hosting`

(Agregar configuración de CI más adelante)
