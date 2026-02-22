import React, { useState, useRef, useEffect } from 'react';
import { RadioPlayer } from './components/RadioPlayer';
import { InfoPanel } from './components/InfoPanel';
import { config, Theme } from './config';

const App: React.FC = () => {
    const [isPlaying, setIsPlaying] = useState<boolean>(false);
    const [volume, setVolume] = useState<number>(1);
    const [isBuffering, setIsBuffering] = useState<boolean>(false);
    const [infoVisible, setInfoVisible] = useState<boolean>(false);
    const [currentTheme, setCurrentTheme] = useState<Theme>(config.themes[config.defaultThemeIndex]);

    const audioRef = useRef<HTMLAudioElement>(null);

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = volume;
        }
    }, [volume]);

    const togglePlayPause = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play().catch(e => console.error("Error playing audio:", e));
            }
            setIsPlaying(!isPlaying);
        }
    };

    const handleVolumeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setVolume(parseFloat(event.target.value));
    };

    const toggleInfo = () => {
        setInfoVisible(!infoVisible);
    };

    const handleThemeChange = (index: number) => {
        setCurrentTheme(config.themes[index]);
    };

    return (
        <div
            className={`min-h-screen bg-gradient-to-br ${currentTheme.colors.backgroundGradient} text-white flex items-center justify-center p-4 font-sans transition-colors duration-1000 ease-in-out`}
            style={{
                '--theme-primary': currentTheme.colors.primary,
                '--theme-secondary': currentTheme.colors.secondary,
                '--theme-accent': currentTheme.colors.accent,
                '--theme-text-accent': currentTheme.colors.textSecondary,
            } as React.CSSProperties}
        >
            <main className="w-full max-w-md mx-auto relative">
                {/* Theme Switcher - Top Right */}
                <div className="absolute -top-12 right-0 flex space-x-2">
                    {config.themes.map((theme, index) => (
                        <button
                            key={theme.name}
                            onClick={() => handleThemeChange(index)}
                            className={`w-6 h-6 rounded-full border-2 transition-all duration-300 transform hover:scale-110 ${currentTheme.name === theme.name ? 'border-white scale-110' : 'border-transparent opacity-60 hover:opacity-100'}`}
                            style={{ backgroundColor: theme.colors.primary }}
                            title={theme.name}
                        />
                    ))}
                </div>

                <div className="bg-black/30 backdrop-blur-xl rounded-2xl shadow-2xl shadow-black/20 overflow-hidden ring-1 ring-white/10 transition-shadow duration-500"
                    style={{ boxShadow: `0 25px 50px -12px ${currentTheme.colors.primary}20` }}>

                    {config.program.logo && (
                        <div className="w-full h-auto max-h-48 bg-black/20 flex items-center justify-center p-4">
                            <img
                                src={config.program.logo}
                                alt={config.program.name}
                                className="max-h-40 w-auto object-contain filter drop-shadow-lg"
                                onError={(e) => {
                                    (e.target as HTMLImageElement).style.display = 'none'; // Hide if fails
                                }}
                            />
                        </div>
                    )}

                    <RadioPlayer
                        isPlaying={isPlaying}
                        isBuffering={isBuffering}
                        onPlayPause={togglePlayPause}
                        radioName={config.station.name}
                        frequency={config.station.frequency}
                        programName={config.program.name}
                        volume={volume}
                        onVolumeChange={handleVolumeChange}
                        audioRef={audioRef}
                        themeColor={currentTheme.colors.primary}
                        accentColor={currentTheme.colors.accent}
                    />
                    <div className="p-6 pt-0">
                        <button
                            onClick={toggleInfo}
                            className="w-full font-bold py-3 px-4 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2 ring-1 focus:outline-none focus:ring-2"
                            style={{
                                backgroundColor: `${currentTheme.colors.primary}80`, // 50% opacity
                                color: 'white',
                                borderColor: `${currentTheme.colors.primary}80`,
                                boxShadow: `0 4px 14px 0 ${currentTheme.colors.primary}40`
                            }}
                        >
                            <InfoIcon className="w-5 h-5" />
                            <span>{infoVisible ? 'Ocultar Informações' : 'Sobre o Programa'}</span>
                        </button>

                        <InfoPanel
                            isVisible={infoVisible}
                            info={config.program.description}
                        />
                    </div>
                </div>
                <audio
                    ref={audioRef}
                    src={config.station.streamUrl}
                    preload="none"
                    crossOrigin="anonymous"
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onWaiting={() => setIsBuffering(true)}
                    onPlaying={() => setIsBuffering(false)}
                ></audio>

                <footer className="mt-8 text-center text-white/30 text-xs">
                    <p>Criado por raphael Chaves</p>
                </footer>
            </main>
        </div>
    );
};

const InfoIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);


export default App;