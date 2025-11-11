import React, { useState, useCallback } from 'react';
import { analyzeImageWithAI, fileToBase64 } from '../services/geminiService';
import Spinner from './Spinner';
import { UploadIcon } from './icons';

// A simple markdown renderer
const MarkdownRenderer = ({ content }: { content: string }) => {
    // Replace markdown-like syntax with HTML tags
    const formattedContent = content
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold
        .replace(/\*(.*?)\*/g, '<em>$1</em>')         // Italics
        .replace(/`([^`]+)`/g, '<code>$1</code>')     // Inline code
        .replace(/^- (.*$)/gm, '<li>$1</li>')         // List items
        .replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>')   // Wrap list items in ul
        .replace(/\n/g, '<br />');                   // Newlines

    // Clean up adjacent ul tags that might be created
    const finalHtml = formattedContent.replace(/<\/ul><br \/><ul>/g, '');

    return <div className="prose prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: finalHtml }} />;
};


const ImageAnalyzerPage: React.FC = () => {
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [analysis, setAnalysis] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);

    const handleFileChange = (file: File | null) => {
        if (file && file.type.startsWith('image/')) {
            setImageFile(file);
            const newPreviewUrl = URL.createObjectURL(file);
            setPreviewUrl(newPreviewUrl);
            setAnalysis(null);
            setError(null);
        } else {
            setError("Please select a valid image file (e.g., PNG, JPG, WEBP).");
            setImageFile(null);
            setPreviewUrl(null);
        }
    };
    
    const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };
    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };
    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation(); // Necessary to allow drop
    };
    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            handleFileChange(e.dataTransfer.files[0]);
            e.dataTransfer.clearData();
        }
    };

    const handleAnalyzeClick = useCallback(async () => {
        if (!imageFile) {
            setError("Please select an image first.");
            return;
        }
        setIsLoading(true);
        setError(null);
        setAnalysis(null);

        try {
            const base64Data = await fileToBase64(imageFile);
            const result = await analyzeImageWithAI(base64Data, imageFile.type);
            setAnalysis(result);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
            setError(`Failed to analyze image: ${errorMessage}`);
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [imageFile]);
    
    const handleRemoveImage = () => {
        // Clean up the object URL to prevent memory leaks
        if (previewUrl) {
            URL.revokeObjectURL(previewUrl);
        }
        setImageFile(null);
        setPreviewUrl(null);
        setAnalysis(null);
        setError(null);
    };

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-10">
                <h1 className="text-4xl font-extrabold text-white">Gemini Image Analyzer</h1>
                <p className="mt-2 text-lg text-gray-400">Upload a movie poster or scene and let AI tell you about it.</p>
            </div>

            <div className="max-w-6xl mx-auto">
                {!previewUrl ? (
                    <div className="max-w-2xl mx-auto">
                        <div 
                            onDragEnter={handleDragEnter}
                            onDragLeave={handleDragLeave}
                            onDragOver={handleDragOver}
                            onDrop={handleDrop}
                            className={`relative border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors
                                ${isDragging ? 'border-accent-red bg-navy-light' : 'border-gray-600 hover:border-accent-red'}`}
                        >
                            <input
                                type="file"
                                id="image-upload"
                                accept="image/*"
                                onChange={(e) => handleFileChange(e.target.files ? e.target.files[0] : null)}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                aria-label="Upload image"
                            />
                            <label htmlFor="image-upload" className="flex flex-col items-center text-gray-400 cursor-pointer">
                               <UploadIcon className="w-12 h-12 mb-4" />
                                <h3 className="text-xl font-semibold text-white">Drag & drop an image here</h3>
                                <p className="mt-1">or click to select a file</p>
                                <p className="text-xs mt-2">(PNG, JPG, WEBP, etc.)</p>
                            </label>
                        </div>
                         {error && <p className="text-red-400 text-center mt-4">{error}</p>}
                    </div>
                ) : (
                     <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                        {/* Image Preview */}
                        <div className="space-y-4">
                             <div className="relative group">
                                <img src={previewUrl} alt="Preview" className="w-full h-auto rounded-lg shadow-xl" />
                                <button onClick={handleRemoveImage} className="absolute top-3 right-3 bg-black/50 text-white rounded-full p-1.5 hover:bg-black/80 transition opacity-0 group-hover:opacity-100 focus:opacity-100" aria-label="Remove image">&times;</button>
                            </div>
                            <button
                                onClick={handleAnalyzeClick}
                                disabled={isLoading}
                                className="w-full bg-accent-red hover:bg-accent-red-hover text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center transition disabled:bg-gray-500 disabled:cursor-not-allowed"
                            >
                                {isLoading ? <Spinner size="sm" /> : 'Analyze with Gemini'}
                            </button>
                        </div>
                        
                        {/* Analysis Result */}
                        <div className="bg-dark-card p-6 rounded-lg shadow-xl min-h-[200px]">
                            <h2 className="text-2xl font-bold mb-4 text-white">AI Analysis</h2>
                             {error && <p className="text-red-400 bg-red-900/20 p-3 rounded-md">{error}</p>}
                            {isLoading && (
                                <div className="flex justify-center items-center py-10">
                                    <Spinner />
                                    <p className="ml-4 text-gray-300">Analyzing image...</p>
                                </div>
                            )}
                             {analysis && (
                                <div className="text-gray-300 leading-relaxed space-y-4">
                                    <MarkdownRenderer content={analysis} />
                                </div>
                            )}
                             {!analysis && !isLoading && !error && (
                                <p className="text-gray-400">Click "Analyze with Gemini" to see the results here.</p>
                             )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ImageAnalyzerPage;