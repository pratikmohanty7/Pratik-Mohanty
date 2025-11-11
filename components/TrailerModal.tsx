import React, { useEffect } from 'react';

interface TrailerModalProps {
    isOpen: boolean;
    onClose: () => void;
    trailerUrl: string;
}

const getYouTubeEmbedUrl = (url: string): string | null => {
    if (!url) return null;
    try {
        const urlObj = new URL(url);
        // Standard youtube.com/watch?v=... links
        if (urlObj.hostname === 'www.youtube.com' && urlObj.pathname === '/watch') {
            const videoId = urlObj.searchParams.get('v');
            if (videoId) {
                return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
            }
        }
        // Shortened youtu.be/... links
        if (urlObj.hostname === 'youtu.be') {
            const videoId = urlObj.pathname.slice(1);
            if (videoId) {
                return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
            }
        }
    } catch (error) {
        console.error("Invalid trailer URL:", url, error);
    }
    return null;
};


const TrailerModal: React.FC<TrailerModalProps> = ({ isOpen, onClose, trailerUrl }) => {
    
    useEffect(() => {
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        if (isOpen) {
            document.body.style.overflow = 'hidden';
            window.addEventListener('keydown', handleEscape);
        }

        return () => {
            document.body.style.overflow = 'auto';
            window.removeEventListener('keydown', handleEscape);
        };
    }, [isOpen, onClose]);

    if (!isOpen) {
        return null;
    }
    
    const embedUrl = getYouTubeEmbedUrl(trailerUrl);

    return (
        <div 
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 transition-opacity duration-300"
            onClick={onClose}
            aria-modal="true"
            role="dialog"
        >
            <div 
                className="bg-black rounded-lg shadow-xl relative w-full max-w-4xl mx-4 transform transition-transform duration-300 scale-95"
                onClick={(e) => e.stopPropagation()} // Prevent closing modal when clicking inside
                style={{ animation: 'scaleUp 0.3s forwards' }}
            >
                <button 
                    onClick={onClose} 
                    className="absolute -top-3 -right-3 bg-accent-red text-white rounded-full w-8 h-8 flex items-center justify-center text-2xl font-bold hover:bg-accent-red-hover transition-transform duration-200 hover:scale-110 z-10"
                    aria-label="Close trailer"
                >
                   &times;
                </button>
                <div className="relative w-full" style={{ paddingTop: '56.25%' }}> {/* 16:9 Aspect Ratio */}
                    {embedUrl ? (
                         <iframe 
                            src={embedUrl}
                            className="absolute top-0 left-0 w-full h-full rounded-lg"
                            title="Movie Trailer"
                            frameBorder="0" 
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                            allowFullScreen
                        ></iframe>
                    ) : (
                        <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center bg-dark-card rounded-lg">
                            <p className="text-gray-400 text-xl">Sorry, the trailer is not available.</p>
                        </div>
                    )}
                </div>
            </div>
            {/* Simple keyframes for animation */}
            <style>
            {`
                @keyframes scaleUp {
                    from { transform: scale(0.95); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }
            `}
            </style>
        </div>
    );
};

export default TrailerModal;
