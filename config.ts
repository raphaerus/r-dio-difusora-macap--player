
export interface Theme {
    name: string;
    colors: {
        primary: string;
        secondary: string;
        accent: string;
        backgroundGradient: string;
        text: string;
        textSecondary: string;
    }
}

export interface ProgramConfig {
    name: string;
    description: string;
    logo?: string; // URL or path to image
}

export interface StationConfig {
    name: string;
    frequency: string;
    streamUrl: string;
}

export interface AppConfig {
    station: StationConfig;
    program: ProgramConfig;
    themes: Theme[];
    defaultThemeIndex: number;
}

export const config: AppConfig = {
    station: {
        name: "Difusora Macapá",
        frequency: "630 AM",
        /*streamUrl: "https://webradio.amsolution.com.br/radio/8100/radio.mp3?1770820637896"*/
        streamUrl: "https://secure.live-streams.nl/flac.flac"
    },
    program: {
        name: "A Noite é Nossa - Das 20h às 22h",
        description: `A Rádio Difusora de Macapá (630 AM) é a emissora pioneira do Amapá, levando informação, cultura e entretenimento para todo o estado.\n\n"A Noite é Nossa" é o seu companheiro nas noites amapaenses, trazendo uma seleção musical especial, notícias locais e participação dos ouvintes pedindo suas músicas. Sintonize para fechar o seu dia com a melhor companhia do rádio, Apresentação Costa Chaves.`,
        logo: "/logo.png" // Arquivo local em public/logo.png
    },
    defaultThemeIndex: 4, // Galaxy (Roxo) como padrão
    themes: [
        {
            name: "Inferno", // Quente (Vermelho/Laranja)
            colors: {
                primary: "#ef4444", // red-500
                secondary: "#b91c1c", // red-700
                accent: "#fca5a5", // red-300
                backgroundGradient: "from-[#1a0505] via-[#450a0a] to-[#1a0505]",
                text: "#ffffff",
                textSecondary: "#fecaca" // red-200
            }
        },
        {
            name: "Sunset", // Quente (Laranja/Amarelo)
            colors: {
                primary: "#f97316", // orange-500
                secondary: "#c2410c", // orange-700
                accent: "#fdba74", // orange-300
                backgroundGradient: "from-[#1a0c05] via-[#431407] to-[#1a0c05]",
                text: "#ffffff",
                textSecondary: "#fed7aa" // orange-200
            }
        },
        {
            name: "Forest", // Neutro (Verde)
            colors: {
                primary: "#10b981", // emerald-500
                secondary: "#047857", // emerald-700
                accent: "#6ee7b7", // emerald-300
                backgroundGradient: "from-[#022c22] via-[#064e3b] to-[#022c22]",
                text: "#ffffff",
                textSecondary: "#a7f3d0" // emerald-200
            }
        },
        {
            name: "Ocean", // Frio (Azul/Ciano)
            colors: {
                primary: "#06b6d4", // cyan-500
                secondary: "#0e7490", // cyan-700
                accent: "#67e8f9", // cyan-300
                backgroundGradient: "from-[#083344] via-[#164e63] to-[#083344]",
                text: "#ffffff",
                textSecondary: "#a5f3fc" // cyan-200
            }
        },
        {
            name: "Galaxy", // Frio (Roxo/Indigo) - Padrão Anterior
            colors: {
                primary: "#a855f7", // purple-500
                secondary: "#7e22ce", // purple-700
                accent: "#d8b4fe", // purple-300
                backgroundGradient: "from-[#0a001a] via-[#1a0033] to-[#0a001a]",
                text: "#ffffff",
                textSecondary: "#e9d5ff" // purple-200
            }
        }
    ]
};
