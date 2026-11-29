<p align="center">
  <img src="./static/img/QueVerHoy.svg" alt="Logo de QueVerHoy" width="120" />
</p>

<h1 align="center">QueVerHoy</h1>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
</p>

QueVerHoy es un sitio web estático que organiza enlaces a páginas externas relacionadas con películas, series y anime. Su propósito es servir como directorio; no es una plataforma de streaming.

## Aviso importante

- QueVerHoy no aloja, almacena, reproduce, transmite ni distribuye películas, series o episodios.
- Los enlaces llevan a sitios de terceros. QueVerHoy no los administra, no está afiliado con ellos y no puede garantizar su disponibilidad, seguridad, legalidad o licencias.
- Algunos sitios enlazados pueden no ser oficiales. Su inclusión en el catálogo no implica que QueVerHoy los recomiende ni que haya verificado todo su contenido.
- Al abrir un enlace, sales de QueVerHoy y quedas sujeto a las condiciones y prácticas del sitio externo. Navega con precaución y consulta las leyes aplicables en tu región.
- Los dominios, redirecciones y registros DNS de sitios externos pueden cambiar sin aviso. Un enlace que antes llevaba a una página conocida podría terminar en otro sitio, incluso uno engañoso o inseguro. Comprueba cuidadosamente la dirección antes de continuar.
- Evita descargar archivos desconocidos o proporcionar datos personales, contraseñas o información de pago si no has verificado el sitio y su legitimidad.

QueVerHoy no controla los sitios enlazados ni puede garantizar que el contenido, la dirección o el comportamiento de esos sitios permanezcan iguales. Si un enlace deja de funcionar o parece inseguro, no lo abras.

## Cómo funciona

Es un sitio estático construido con HTML, CSS y JavaScript. No requiere una base de datos ni un servidor propio para mostrar el catálogo. Las tarjetas y sus enlaces se mantienen manualmente en `static/js/catalog.js`.

Para añadir o quitar una tarjeta, edita la lista `platforms` en ese archivo. Cada entrada define un nombre, una o ambas categorías (`movies` y `anime`), una URL y una descripción.

Puedes abrir `index.html` directamente en un navegador o servir la carpeta con cualquier servidor web estático.

## Estructura

- `index.html`: contenido y estructura de la página.
- `static/js/catalog.js`: catálogo manual y generación de tarjetas.
- `static/js/index.js`: interacciones de navegación y página.
- `static/style/variables.css`: colores, tipografía y otros valores compartidos.
- `static/style/index.css`: estilos generales y de estructura.
- `static/style/main.css`: estilos del contenido principal y catálogo.
- `static/img/`: logotipo e iconos.
