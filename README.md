# Lab09 - Desarrollo Web
Next.js app que demuestra SSR, CSR y más usando APIs externas.

## 🚀 Cómo desplegarlo localmente

### Requisitos
- Node.js 18 o superior
- npm

### Pasos

1. **Clona el repositorio**
   ```bash
   git clone https://github.com/VictorVAO/Lab09_DesarrolloWeb.git
   cd Lab09_DesarrolloWeb
   ```

2. **Instala las dependencias**
   ```bash
   npm install
   ```

3. **Inicia el servidor de desarrollo**
   ```bash
   npm run dev
   ```

4. **Abre en el navegador**
   ```
   http://localhost:3000
   ```

## 📄 Páginas disponibles

| Ruta | Descripción | Tipo |
|------|-------------|------|
| `/movies` | Buscador de películas con OMDb API | SSR + CSR |
| `/pokemon-ssr` | Lista de Pokémon | SSR |
| `/pokemon-csr` | Lista de Pokémon | CSR |
| `/weather` | Widget del clima | CSR |
