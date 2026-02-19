# Rádio Difusora Macapá Player

Este projeto é um web player moderno e customizável para rádio online, construído com React, Vite e Tailwind CSS.

## 🚀 Como Rodar

### Pré-requisitos
*   Node.js instalado.

### Passo a Passo

1.  **Instale as dependências:**
    ```bash
    npm install
    ```

2.  **Inicie o servidor de desenvolvimento:**
    ```bash
    npm run dev
    ```
    O player estará disponível em `http://localhost:5173`.

3.  **Para gerar a versão de produção:**
    ```bash
    npm run build
    ```

## ☁️ Deploy no Vercel

1.  Crie um novo projeto no [Vercel](https://vercel.com).
2.  Importe seu repositório do GitHub.
3.  O Vercel detectará automaticamente que é um projeto **Vite**.
4.  As configurações de Build (`npm run build`) e Output (`dist`) já estarão corretas.
5.  Clique em **Deploy**.

## ⚙️ Configuração

Toda a configuração do player está centralizada no arquivo `config.ts`. Você não precisa mexer no código complexo para alterar textos, cores ou links.

### Como editar o `config.ts`:

1.  Abra o arquivo [`config.ts`](config.ts) na raiz do projeto.
2.  Você verá uma estrutura como esta:

    ```typescript
    export const config: AppConfig = {
        station: {
            name: "Difusora Macapá", // Nome da Rádio
            frequency: "630 AM",     // Frequência
            streamUrl: "..."         // Link do áudio mp3
        },
        program: {
            name: "A Noite é Nossa", // Nome do Programa
            description: "...",      // Descrição que aparece no botão 'Sobre'
            logo: "..."              // URL da imagem (Recomendado: PNG Transparente. Altura: ~320px)
        },
        // ... temas
    };
    ```

### Personalizando Temas

O player vem com 5 temas pré-configurados:
*   🔥 **Inferno** (Vermelho)
*   🌅 **Sunset** (Laranja)
*   🌿 **Forest** (Verde)
*   🌊 **Ocean** (Azul)
*   🌌 **Galaxy** (Roxo)

Para alterar as cores de um tema, basta editar os códigos hexadecimais (ex: `#ef4444`) dentro do array `themes` no arquivo de configuração.

## 🎨 Funcionalidades

*   **Visualizador de Áudio Real**: Barras animadas que reagem à música (Web Audio API).
*   **Temas Dinâmicos**: Troque a aparência do player instantaneamente.
*   **Logo do Programa**: Exibição destacada da marca.
*   **Responsivo**: Funciona bem em computadores e celulares.

---
Criado com ❤️ usando React + TailwindCSS.
