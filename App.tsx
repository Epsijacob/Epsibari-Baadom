
import React, { useState, useCallback } from 'react';
import { UploadedImage, GeneratedResult } from './types';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import GeneratedImage from './components/GeneratedImage';
import { generateTryOnImage } from './services/geminiService';

const PersonIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
    </svg>
);

const ClothingIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l-1.586-1.586a2 2 0 00-2.828 0L6 18m6 2h.01M6 20h12a2 2 0 002-2V8a2 2 0 00-2-2H6a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);


const App: React.FC = () => {
    const [personImage, setPersonImage] = useState<UploadedImage | null>(null);
    const [clothingImage, setClothingImage] = useState<UploadedImage | null>(null);
    const [generatedResult, setGeneratedResult] = useState<GeneratedResult | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleTryOn = useCallback(async () => {
        if (!personImage || !clothingImage) {
            setError("Please upload both a person and a clothing item.");
            return;
        }
        setIsLoading(true);
        setError(null);
        setGeneratedResult(null);

        try {
            const result = await generateTryOnImage(personImage, clothingImage);
            setGeneratedResult(result);
        } catch (e: unknown) {
            const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
            setError(`Failed to generate image. ${errorMessage}. Please try again.`);
            console.error(e);
        } finally {
            setIsLoading(false);
        }
    }, [personImage, clothingImage]);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Header />
            <main className="flex-grow container mx-auto p-4 md:p-8">
                <div className="max-w-6xl mx-auto">
                    <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
                        Welcome to the AI Virtual Try-On. Upload a photo of yourself and an image of a clothing item to see how it looks.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                        <ImageUploader 
                            onImageUpload={setPersonImage} 
                            title="Upload Your Photo"
                            icon={<PersonIcon />}
                        />
                        <ImageUploader 
                            onImageUpload={setClothingImage} 
                            title="Upload Clothing Item"
                            icon={<ClothingIcon />}
                        />
                    </div>
                    
                    {error && (
                        <div className="text-center mb-6 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative" role="alert">
                            <strong className="font-bold">Error: </strong>
                            <span className="block sm:inline">{error}</span>
                        </div>
                    )}

                    <div className="text-center mb-8">
                        <button
                            onClick={handleTryOn}
                            disabled={isLoading || !personImage || !clothingImage}
                            className="bg-indigo-600 text-white font-bold py-3 px-10 rounded-lg shadow-lg hover:bg-indigo-700 transition-all duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed disabled:shadow-none focus:outline-none focus:ring-4 focus:ring-indigo-300"
                        >
                            {isLoading ? (
                                <div className="flex items-center justify-center">
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Generating...
                                </div>
                            ) : "Virtual Try-On"}
                        </button>
                    </div>

                    <GeneratedImage
                        result={generatedResult}
                        isLoading={isLoading}
                        hasInputs={!!personImage && !!clothingImage}
                    />
                </div>
            </main>
            <footer className="text-center p-4 text-gray-500 text-sm">
                Powered by Google Gemini
            </footer>
        </div>
    );
};

export default App;
