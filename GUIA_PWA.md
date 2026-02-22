# Guia de Transformação para PWA

Para transformar este player em um aplicativo instalável (PWA), você precisa seguir 3 etapas principais com cuidado para não quebrar o layout.

## 1. Migrar do Tailwind CDN para Instalação Local (Crucial)
O maior problema que enfrentamos foi aqui. O CDN (`script src="...tailwindcss"`) não funciona bem com PWAs offline.

1.  **Instale o Tailwind:**
    ```bash
    npm install -D tailwindcss postcss autoprefixer @tailwindcss/postcss
    ```

2.  **Crie os arquivos de configuração:**
    *   `tailwind.config.js` (Use `export default` e aponte para `./src/**/*.{js,ts,jsx,tsx}`)
    *   `postcss.config.js` (Use o plugin `@tailwindcss/postcss`)

3.  **Crie o arquivo CSS principal (`src/index.css`):**
    Adicione as diretivas do Tailwind:
    ```css
    @import "tailwindcss";
    ```
    *Nota: Na versão v4 (a mais nova), o `@import "tailwindcss"` substitui os 3 `@tailwind ...` antigos.*

4.  **Atualize o `index.html`:**
    *   Remova a linha `<script src="https://cdn.tailwindcss.com"></script>`.
    *   Garanta que o HTML chame o TypeScript (`src="/index.tsx"`) e o TS chame o CSS (`import './index.css'`).

## 2. Configurar o Vite PWA
Depois que o layout estiver funcionando com o Tailwind local, adicione o PWA.

1.  **Instale o plugin:**
    ```bash
    npm install vite-plugin-pwa --save-dev
    ```

2.  **Edite o `vite.config.ts`:**
    Adicione o plugin `VitePWA` com as configurações de manifesto (nome, ícones, cores).

    ```typescript
    import { VitePWA } from 'vite-plugin-pwa';
    // ... dentro de plugins: []
    VitePWA({ 
      registerType: 'autoUpdate',
      manifest: { ... } 
    })
    ```

## 3. Ícones e Manifesto
Para ser instalável, o app precisa de:
*   Ícones nos tamanhos `192x192` e `512x512` na pasta `public`.
*   As configurações corretas de `theme_color` e `background_color` no manifesto.

---
**Dica de Ouro:** Faça um passo de cada vez! Primeiro faça o Tailwind funcionar localmente sem o PWA. Se o layout quebrar, conserte o CSS antes de tentar instalar o plugin PWA.
