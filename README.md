# La Aventura de Editof

Proyecto frontend vanilla para GitHub Pages.

## Cómo probar

Abre `index.html` en el navegador. También puedes usar una extensión tipo Live Server.

## Archivos principales

- `index.html`: aventura principal.
- `styles.css`: estilos generales, visual novel, combate y final.
- `script.js`: motor de escenas.
- `audio.js`: control global de música, mute y volumen.
- `battle.js`: motor reusable de combate/rescate.
- `data/scenes.js`: flujo narrativo de la aventura.
- `data/battles.js`: configuración de Rubén, Tanooki, Yukki y Senku.
- `album.html`: álbum separado, listo para completar al final.
- `album.css`: estilos base del álbum.

## Flujo incluido

Menú → intro → aparición de Darth Papyrus → 4 rescates → trampa final → bad ending o final bueno → objeto secreto → escena secreta → álbum.

## Mecánica de combate

- Corazón controlado con flechas o WASD.
- Proyectiles circulares con borde mágico oscuro e imagen dentro.
- Hitbox circular genérica.
- 20 HP.
- Si el daño bajaría la vida de 1, la vida se divide entre 2 para nunca llegar a 0.
- Al recibir daño, el corazón parpadea y tiene inmunidad temporal.
- Cada rescate requiere presionar SALVAR 3 veces después de sobrevivir a ataques.
- Al liberar a alguien, la vida vuelve a 20.

## Imágenes importantes a reemplazar

### Cinemáticas

- `assets/images/cinematics/intro-search.png`
- `assets/images/cinematics/intro-fall.png`
- `assets/images/cinematics/darth-papyrus-reveal.png`

### Personajes

- `assets/images/characters/ruben.png`
- `assets/images/characters/tanooki.png`
- `assets/images/characters/yukki.png`
- `assets/images/characters/senku.png`

### Objetos de batalla

- `assets/images/battle/ruben-object-1.png`
- `assets/images/battle/ruben-object-2.png`
- `assets/images/battle/ruben-object-3.png`
- `assets/images/battle/tanooki-object-1.png`
- `assets/images/battle/tanooki-object-2.png`
- `assets/images/battle/tanooki-object-3.png`
- `assets/images/battle/yukki-object-1.png`
- `assets/images/battle/yukki-object-2.png`
- `assets/images/battle/yukki-object-3.png`
- `assets/images/battle/senku-object-1.png`
- `assets/images/battle/senku-object-2.png`
- `assets/images/battle/senku-object-3.png`

### Final

- `assets/images/final/papyrus-captures-friends.png`
- `assets/images/final/darth-papyrus-offer.png`
- `assets/images/final/editof-hidden-power.png`
- `assets/images/final/papyrus-freed.png`
- `assets/images/final/friends-leaving-castle.png`
- `assets/images/final/secret-object.png`
- `assets/images/final/secret-scene.png`

## Audio esperado

Puedes agregar estos archivos después. Si no existen, el juego sigue funcionando sin música.

- `assets/audio/menu.mp3`
- `assets/audio/intro.mp3`
- `assets/audio/papyrus-theme.mp3`
- `assets/audio/battle-ruben.mp3`
- `assets/audio/battle-tanooki.mp3`
- `assets/audio/battle-yukki.mp3`
- `assets/audio/battle-senku.mp3`
- `assets/audio/final-trap.mp3`
- `assets/audio/bad-ending.mp3`
- `assets/audio/hidden-power.mp3`
- `assets/audio/good-ending.mp3`
- `assets/audio/secret-scene.mp3`
- `assets/audio/hit.mp3`
- `assets/audio/save.mp3`

## Dónde editar textos

- Textos de historia y final: `data/scenes.js`.
- Recuerdos y mensajes de cada amigo: `data/battles.js`.

## Publicación en GitHub Pages

Sube todos los archivos al repositorio y activa GitHub Pages desde la rama principal. No requiere backend ni build.
