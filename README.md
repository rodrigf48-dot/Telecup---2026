# TELECUP 2026 🏆

Plataforma integral para la gestión del torneo deportivo TELECUP 2026. Permite gestionar múltiples deportes, calendarios, resultados en tiempo real y tablón de anuncios.

![Status](https://img.shields.io/badge/Status-En_Desarrollo-blue)
![Tech](https://img.shields.io/badge/Stack-React_Vite_Tailwind-38bdf8)

## ✨ Características

- **Multideporte**: Soporte para Fútbol 7, Sala, Tenis, Pádel, Voley, Basket, etc.
- **Resultados en Vivo**: Actualización de marcadores y estados de partidos.
- **Cuadros de Torneo**: Visualización automática de brackets (Cuartos, Semis, Final).
- **IA Integration**: Generación de noticias y resúmenes automáticos con Google Gemini.
- **Modo Admin**: Panel protegido para actualizar resultados y gestionar avisos.
- **Diseño Mobile-First**: Optimizado para cualquier dispositivo.

## 🚀 Instalación Local

1.  Clonar el repositorio:
    ```bash
    git clone https://github.com/TU_USUARIO/telecup-2026.git
    ```

2.  Instalar dependencias:
    ```bash
    npm install
    ```

3.  Configurar variables de entorno:
    Crear un archivo `.env` en la raíz con:
    ```env
    API_KEY=tu_api_key_de_gemini
    ADMIN_EMAIL=rodri.gf48@gmail.com
    ADMIN_PASSWORD=TELECUP12342026
    ```

4.  Iniciar servidor de desarrollo:
    ```bash
    npm run dev
    ```

## 🛠️ Despliegue

Este proyecto está configurado para desplegarse fácilmente en **Vercel**.
Asegúrate de configurar las variables de entorno en el panel de Vercel (Settings > Environment Variables).