
import React from 'react';

interface InfoPanelProps {
    isVisible: boolean;
    info: string;
}

export const InfoPanel: React.FC<InfoPanelProps> = ({
    isVisible,
    info
}) => {
    if (!isVisible) {
        return null;
    }

    return (
        <div className="mt-4 p-4 bg-black/20 rounded-lg ring-1 ring-white/10 transition-all duration-300">
            <div className="space-y-4">
                <p className="text-gray-200 whitespace-pre-wrap leading-relaxed">{info}</p>
            </div>
        </div>
    );
};
