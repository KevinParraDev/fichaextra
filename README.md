# Ficha Extra

Sitio estático de Ficha Extra, publicado en https://fichaextra.kevinparra.dev (Vercel).

- `/` portada del estudio
- `/reboing` página del juego
- `/reboing/privacy` política de privacidad (la URL que va en Google Play, la App Store y el juego)
- `/app-ads.txt` línea de AdMob (la misma está en `portfolio/public/app-ads.txt` para kevinparra.dev)

No hay paso de build: Vercel sirve los archivos tal cual (`vercel.json` quita el `.html` y la barra final).

Para probarlo en local:

    python3 -m http.server 3300

Al cambiar la política, actualiza la fecha de "última actualización" en las dos versiones.
