
import React from 'react';
import { Visualizer } from './Visualizer';

interface RadioPlayerProps {
    isPlaying: boolean;
    isBuffering: boolean;
    onPlayPause: () => void;
    radioName: string;
    frequency: string;
    programName: string;
    volume: number;
    onVolumeChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    audioRef: React.RefObject<HTMLAudioElement | null>;
    themeColor: string;
    accentColor: string;
}

export const RadioPlayer: React.FC<RadioPlayerProps> = ({
    isPlaying,
    isBuffering,
    onPlayPause,
    radioName,
    frequency,
    programName,
    volume,
    onVolumeChange,
    audioRef,
    themeColor,
    accentColor
}) => {
    return (
        <div className="p-6 md:p-8 text-center flex flex-col items-center">
            <div className="mb-4">
                <h1 className="text-3xl font-bold tracking-wider" style={{ color: accentColor }}>{radioName}</h1>
                <p className="font-mono opacity-80" style={{ color: `var(--theme-text-accent)` }}>{frequency}</p>
            </div>

            <div
                className="my-6 w-48 h-48 rounded-full flex items-center justify-center ring-4 shadow-lg transition-all duration-500"
                style={{
                    background: `linear-gradient(135deg, ${themeColor}66, ${themeColor}33)`, // 40% to 20% opacity
                    boxShadow: `0 0 40px ${themeColor}40`,
                    borderColor: `${themeColor}33`
                }}
            >
                {isBuffering ? (
                    <LoadingSpinner color={accentColor} />
                ) : (
                    <button
                        onClick={onPlayPause}
                        aria-label={isPlaying ? 'Pause' : 'Play'}
                        className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-sm text-white flex items-center justify-center transition-all duration-300 hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white"
                        style={{ '--tw-ring-color': themeColor } as React.CSSProperties}
                    >
                        {isPlaying ? <PauseIcon className="w-12 h-12" /> : <PlayIcon className="w-12 h-12" />}
                    </button>
                )}
            </div>

            <div className="h-16 flex items-center justify-center w-full">
                <Visualizer isPlaying={isPlaying && !isBuffering} audioRef={audioRef} themeColor={themeColor} accentColor={accentColor} />
            </div>

            <div className="mt-4">
                <p className="text-gray-400 text-sm">NO AR</p>
                <h2 className="text-2xl font-semibold tracking-wide text-white">{programName}</h2>
            </div>

            <div className="mt-6 w-full max-w-xs">
                <div className="flex items-center space-x-3">
                    <VolumeIcon volume={volume} />
                    <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.01"
                        value={volume}
                        onChange={onVolumeChange}
                        className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                        style={{ accentColor: themeColor }}
                        aria-label="Volume"
                    />
                </div>
            </div>
        </div>
    );
};

const LoadingSpinner: React.FC<{ color: string }> = ({ color }) => (
    <div className="w-24 h-24 flex items-center justify-center">
        <div
            className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2"
            style={{ borderColor: color }}
        ></div>
    </div>
);

const VolumeIcon: React.FC<{ volume: number; className?: string }> = ({ volume, className = "h-6 w-6 text-gray-400" }) => {
    if (volume === 0) {
        return (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 9.75 19.5 12m0 0 2.25 2.25M19.5 12l2.25-2.25M19.5 12l-2.25 2.25m-10.5-3.09a5.25 5.25 0 0 0-3.142 4.962 5.25 5.25 0 0 0 9.536-2.14l-2.25-2.25m-2.25 2.25-2.25-2.25M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z" />
            </svg>
        );
    }
    return (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 0 1 0 12.728M16.463 8.288a5.25 5.25 0 0 1 0 7.424M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z" />
        </svg>
    );
};

const PlayIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.647c1.295.742 1.295 2.545 0 3.286L7.279 20.99c-1.25.717-2.779-.217-2.779-1.643V5.653z" clipRule="evenodd" />
    </svg>
);

const PauseIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path fillRule="evenodd" d="M6.75 5.25a.75.75 0 00-.75.75v12a.75.75 0 00.75.75h3a.75.75 0 00.75-.75v-12a.75.75 0 00-.75-.75h-3zm7.5 0a.75.75 0 00-.75.75v12a.75.75 0 00.75.75h3a.75.75 0 00.75-.75v-12a.75.75 0 00-.75-.75h-3z" clipRule="evenodd" />
    </svg>
);
