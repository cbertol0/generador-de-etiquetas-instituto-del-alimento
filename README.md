# Generador de etiquetas alimentarias

Micrositio estatico listo para publicar en GitHub Pages. Permite confeccionar e imprimir etiquetas alimentarias de frente y dorso en cualquier medida.

## Medidas

El usuario carga, en centimetros, las medidas del envase:

- Envase plano: ancho y alto del frente. Superficie = ancho x alto.
- Envase cilindrico o conico: diametro o contorno a media altura (al cargar uno se completa el otro) y alto. Superficie = contorno / 2 x alto.

Con esos datos el sitio calcula la superficie de la cara principal, el tamano y la ubicacion de los octogonos y la etiqueta mas chica en la que entra todo legible (de a 0,5 cm). Con "La elijo yo" se puede cargar otra medida de etiqueta: ancho de 4 a 18 y alto de 4 a 26. El logo y los textos se adaptan a la etiqueta, sin bajar de un tamano minimo; si no entran, avisa y no deja imprimir.

Los archivos `.json` guardados con los formatos fijos anteriores a la version 3.0 se pueden abrir: se cargan la medida de la etiqueta y el tipo de envase, y falta completar las medidas del envase.

## Funcionalidades

- Frente del producto con octogonos, logo o imagen de marca, marca, rubro, descripcion, peso, tenor graso, industria y redes.
- Dorso con ingredientes, alergenos, informacion nutricional, datos del fabricante, GIP, conservacion, fechas y leyenda comercial.
- Campo de alergenos separado de ingredientes, obligatorio, convertido automaticamente a mayusculas e impreso en negrita.
- Fechas de elaboracion y vencimiento opcionales para permitir sello manual posterior.
- Validacion opcional de fechas si el usuario las completa.
- Validacion del GIP con formato `1267/2025-01`.
- Exportacion e importacion de datos completos en JSON para reutilizar productos, fabricantes y configuraciones.
- Boton "Calcular kJ y %VD": calcula kJ (1 kcal = 4,2 kJ) y el %VD sobre una dieta de 2.000 kcal (energia 2000 kcal, carbohidratos 300 g, proteinas 75 g, grasas totales 55 g, grasas saturadas 22 g, fibra 25 g, sodio 2400 mg). Respeta las filas marcadas "Sin %VD".
- Aviso si el frente o el dorso no tienen lugar suficiente (por ejemplo, octogonos normativos grandes en una etiqueta chica).
- Impresion siempre de frente y dorso. El PDF se genera desde el dialogo de impresion ("Guardar como PDF").
- Octogonos oficiales en PNG dentro de `assets/`.

## Cargar desde el formulario PDF

El boton "Elegir PDF" lee el formulario del Instituto (folio con los datos del rotulo y folio con la informacion nutricional, Modelo vertical A) y completa todos los campos. Se pueden elegir uno o varios PDF; cada folio de datos se carga como un producto.

- Con varios PDF, los productos se ordenan por nombre de archivo (conviene nombrarlos "1 - ...", "2 - ..."). El final del GIP se numera solo en ese orden (-01, -02, -03...), por separado para cada elaborador. El campo "N.º del primer producto" permite empezar desde otro numero.
- Despues de importar falta cargar las medidas, subir el logo (se comparte entre todos los productos) y tildar los octogonos.
- El PDF tiene que tener texto (generado desde Excel); un PDF escaneado no se puede leer.
- La lectura usa pdf.js (Mozilla, Apache 2.0), incluido en `assets/vendor/pdfjs/`. Todo se procesa en el navegador: el PDF no se sube a ningun servidor.

## Octogonos

El tamano sale de la Tabla I del Anexo II (IF-2022-24456831-APN-DNAIENT#MS), segun la superficie de la cara principal del envase, no de la etiqueta. Con dos o mas sellos (contando octogonos y leyendas precautorias) y desde 20 cm2 se usa el ADS (65 % de la cara principal, con tope en 300 cm2) del manual de ANMAT. Con un solo sello y mas de 300 cm2, el sello ocupa el 5 % de la cara principal. Los envases de hasta 10 cm2 llevan microsello, que el generador no arma.

Disposicion segun el Anexo II (IF-2022-24456831-APN-DNAIENT#MS): margen superior derecho, o superior central en envases cilindricos y conicos; en una sola fila y, solo si no entran, en 2+1, 2+2, 3+2 o 2+2+1, y por ultimo en columna.

Las leyendas de edulcorantes y cafeina (Tabla II) van debajo de los octogonos, separadas por el ancho del borde blanco.

La medida de los octogonos se ve en la vista previa, pero no sale impresa ni en el PDF.

## Publicacion en GitHub Pages

1. Crear o abrir el repositorio en GitHub.
2. Subir el contenido completo de esta carpeta.
3. En GitHub, entrar a `Settings > Pages`.
4. Elegir `Deploy from a branch`, rama `main`, carpeta `/root`.
5. Abrir la URL publicada por GitHub Pages.

No requiere login, servidor, base de datos ni instalacion de dependencias.

## Autor

Diseño y desarrollo: Claudio Bertolin (Instituto del Alimento, Rosario).

Licencia: Creative Commons BY-NC-ND 4.0 (ver archivo `license`).
