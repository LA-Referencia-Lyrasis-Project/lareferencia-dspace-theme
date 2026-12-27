# Un tema propio para evolucionar la personalización de DSpace

**Propuesta para el equipo de LA Referencia**

---

## El punto de partida

- Agustín Alfieri propuso un generador de YAML y una aplicación para aplicar la configuración en Docker.
- La propuesta aborda una necesidad compartida: una personalización accesible y repetible.
- El tema propio continúa esa búsqueda y organiza las personalizaciones en un repositorio Git.

---

## La propuesta

- Crear un tema específico para **DSpace Angular 10**.
- Simplificar la instalación, el mantenimiento y la evolución.
- Seguir la estructura de temas de la documentación oficial de DSpace.
- Mantener componentes, estilos, recursos y traducciones juntos.
- Aplicar el mismo tema en DSpace Angular independiente o mediante Docker.

---

## ¿Qué personaliza el tema?

- Cabecera, logotipo y navegación.
- Pie de página y favicon.
- Sección de noticias de la página de inicio.
- Colores y algunas insignias.
- Textos de inicio en español, inglés y portugués.

---

## Un tema, dos caminos de aplicación

```mermaid
flowchart TD
    Git["Repositorio Git<br/>lareferencia-dspace-theme"]
    Git --> Standalone["DSpace Angular independiente<br/>Clonar en src/themes/"]
    Standalone --> Installer["Ejecutar ./install.sh<br/>Registrar tema y traducciones"]
    Installer --> Dev["Pruebas<br/>npm run start:dev"]
    Installer --> Build["Compilación para producción<br/>npm run build:prod"]
    Build --> Prod["Despliegue en el entorno elegido"]
    Git --> Docker["Docker<br/>Configurar URL en .env"]
    Docker --> Apply["./dspace.sh apply-theme"]
    Apply --> Local["Tema en el frontend local"]
    Local --> Rebuild["./dspace.sh rebuild frontend"]
    Rebuild --> TestDocker["Entorno Docker de pruebas"]
    Rebuild --> ProdDocker["Entorno Docker de producción"]
    Local -.->|"Trasladar cambios y versionarlos"| Git
```

---

## Instalación independiente

Desde la raíz de DSpace Angular:

```bash
npm ci
cd src/themes
git clone https://github.com/LA-Referencia-Lyrasis-Project/lareferencia-dspace-theme.git
cd lareferencia-dspace-theme
./install.sh
```

- El instalador registra componentes, estilos, favicon y traducciones.
- Configura el tema en los archivos YAML de `config/`.

---

## Instalación con Docker

Configurar el repositorio del tema en `.env`:

```bash
DSPACE_FRONTEND_THEME_REPO=https://github.com/LA-Referencia-Lyrasis-Project/lareferencia-dspace-theme.git
```

Desde la raíz del proyecto Docker:

```bash
./dspace.sh apply-theme
./dspace.sh rebuild frontend
```

---

## ¿Qué sucede en Docker?

- `apply-theme` descarga, copia y registra el tema en el frontend local.
- `rebuild frontend` compila la copia local y recrea el contenedor.
- El flujo sirve para entornos de pruebas y de producción con sus propias configuraciones.
- Una ejecución posterior de `apply-theme` informa que el tema ya está instalado; no descarga automáticamente nuevas versiones remotas.

---

## Evolución y versionamiento

- Esta estructura facilita mantener versiones del tema compatibles con distintas versiones de DSpace Angular.
- Podemos crear etiquetas Git para identificar la versión de DSpace Angular compatible.
- Acordar la revisión y la identificación de versiones para cada entorno.
- Mantener pruebas visuales y funcionales de navegación, idiomas y accesibilidad.
- Contar con una revisión de Juan (UX) para mejorar los aspectos visuales y la distribución de la interfaz.

---

## Uso por las instituciones

- **Recomendado:** crear un fork del tema, personalizarlo y aplicarlo en DSpace siguiendo uno de los flujos del diagrama.
- Otra opción: aplicar directamente el lareferencia-dspace-theme y después personalizar la copia instalada dentro de su propio dspace-angular.
- **Personalizaciones obligatorias:** adaptar el título, el subtítulo, el logotipo y el favicon a la institución.
- **Personalizaciones opcionales:** cambiar los colores, la tipografía y otros elementos.
- Compilar y probar la versión personalizada antes de desplegarla.
- Actualizar el repositorio Git de dspace-angular de la institución con el tema personalizado.

---

## Referencias

- [Repositorio del tema LA Referencia](https://github.com/LA-Referencia-Lyrasis-Project/lareferencia-dspace-theme)
- [Propuesta de generador YAML](https://github.com/LA-Referencia-Lyrasis-Project/lareferencia-dspace-docker-yml-generator)
- [Propuesta de customizer](https://github.com/LA-Referencia-Lyrasis-Project/lareferencia-dspace-docker-customizer)
- [Documentación oficial de personalización de DSpace 10](https://wiki.lyrasis.org/spaces/DSDOC10x/pages/408944957/User+Interface+Customization)

La descripción de la propuesta inicial se basa en la información compartida para esta presentación. Los repositorios del generador y del customizer no estuvieron accesibles durante la revisión.
