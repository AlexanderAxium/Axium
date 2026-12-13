# Mockups 2026-12: portadas sin IA

Alexander rechazó las portadas generadas por verse "de mala calidad, con mucha IA" (2026-12-13).
Esta serie no usa IA en ningún paso:

1. `sitios/<k>-pc.png`: captura real del sitio a 1440×900 @2x (16:10, la pantalla de la laptop).
   Esperar a que terminen las animaciones (contadores, fundidos) antes de capturar.
2. `estudio3d/laptop_cerca.py`: Blender (Cycles, Metal) renderiza la laptop de cerca e inclinada
   con la captura como pantalla, fondo transparente. Unos 20 s por portada.
3. `estudio3d/fondo_marca.py`: el fondo se dibuja con código (color de marca, patrón con significado,
   la marca enorme recortada, líneas guía) y compone la laptop encima.
4. `estudio3d/serie.sh [clave ...]`: la serie completa; colores, patrón y ubicación de la marca por cliente.

Referencia: tarjeta de Corsearch. El logo de arriba y los textos de abajo los pone el código de la web,
nunca la imagen. `marcas/<k>.png` son máscaras: solo se usa el alfa, el color sale del acento.
Rematch se hizo a mano (`rematch/rematch-pc.png`, patrón `holes`, mark-h 0.80 x 0.25 y -0.08).
