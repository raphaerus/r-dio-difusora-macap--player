import React, { useEffect, useRef } from 'react';

interface VisualizerProps {
    isPlaying: boolean;
    audioRef: React.RefObject<HTMLAudioElement | null>;
    themeColor?: string;
    accentColor?: string;
}

export const Visualizer: React.FC<VisualizerProps> = ({ isPlaying, audioRef, themeColor = '#a855f7', accentColor = '#d8b4fe' }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const animationRef = useRef<number>(0);
    const audioContextRef = useRef<AudioContext | null>(null);
    const analyserRef = useRef<AnalyserNode | null>(null);
    const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);

    useEffect(() => {
        if (!audioRef.current) return;

        // Initialize Audio Context only once generally
        const initAudio = () => {
            if (!audioContextRef.current) {
                const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
                if (!AudioContext) return;

                audioContextRef.current = new AudioContext();
                analyserRef.current = audioContextRef.current.createAnalyser();
                analyserRef.current.fftSize = 256;

                try {
                    if (!sourceRef.current && audioRef.current) {
                        sourceRef.current = audioContextRef.current.createMediaElementSource(audioRef.current);
                        sourceRef.current.connect(analyserRef.current);
                        analyserRef.current.connect(audioContextRef.current.destination);
                    }
                } catch (e) {
                    console.error("Error connecting audio source:", e);
                }
            }
        };

        if (isPlaying) {
            initAudio();
            if (audioContextRef.current?.state === 'suspended') {
                audioContextRef.current.resume();
            }
            draw();
        } else {
            cancelAnimationFrame(animationRef.current);
            const canvas = canvasRef.current;
            const ctx = canvas?.getContext('2d');
            if (canvas && ctx) {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
        }

        return () => {
            cancelAnimationFrame(animationRef.current);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isPlaying, audioRef]);

    // Redraw when colors change
    useEffect(() => {
        if (isPlaying) draw();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [themeColor, accentColor, isPlaying]);

    const draw = () => {
        if (!canvasRef.current || !analyserRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const bufferLength = analyserRef.current.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);

        const renderFrame = () => {
            animationRef.current = requestAnimationFrame(renderFrame);
            analyserRef.current!.getByteFrequencyData(dataArray);

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const barWidth = (canvas.width / bufferLength) * 2.5;
            let barHeight;
            let x = 0;

            // Gradient for bars
            const gradient = ctx.createLinearGradient(0, canvas.height, 0, 0);
            gradient.addColorStop(0, themeColor);
            gradient.addColorStop(1, accentColor);

            ctx.fillStyle = gradient;

            // We only draw roughly half the frequencies (lower half usually has more activity for music)
            // or we use the full range. Let's use a subset to make bars wider/nicer.
            // Actually fftSize 256 gives 128 bins. That's a lot for a small visualizer.
            // Let's iterate and skip or average, or just draw first N.

            // Center the visualization? Or standard left-to-right.
            // Let's do a mirrored view from center for "cool factor".

            // Standard left-to-right for now, simple & robust.

            for (let i = 0; i < bufferLength; i++) {
                barHeight = (dataArray[i] / 255) * canvas.height;

                // Make bars rounded tops?
                // ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);

                // Draw rounded rect manually or simpe rect
                ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);

                x += barWidth + 1;
            }
        };

        renderFrame();
    };

    return (
        <canvas
            ref={canvasRef}
            className="w-full h-full"
            width={300}
            height={64}
        />
    );
};
