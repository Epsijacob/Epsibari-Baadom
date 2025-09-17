
import React from 'react';
import type { GeneratedResult } from '../types';

interface GeneratedImageProps {
    result: GeneratedResult | null;
    isLoading: boolean;
    hasInputs: boolean;
}

const SkeletonLoader: React.FC = () => (
    <div className="animate-pulse w-full max-w-lg mx-auto">
        <div className="bg-gray-300 rounded-lg h-96 w-full"></div>
        <div className="h-4 bg-gray-300 rounded w-3/4 mt-4 mx-auto"></div>
    </div>
);

const GeneratedImage: React.FC<GeneratedImageProps> = ({ result, isLoading, hasInputs }) => {
    const renderContent = () => {
        if (isLoading) {
            return (
                 <div className="text-center text-gray-600">
                    <SkeletonLoader />
                    <p className="mt-4 font-semibold">AI is working its magic...</p>
                    <p className="text-sm">This can take a moment.</p>
                </div>
            );
        }

        if (result && result.image) {
            return (
                <div className="flex flex-col items-center">
                     <img 
                        src={`data:image/png;base64,${result.image}`} 
                        alt="Generated try-on" 
                        className="rounded-lg shadow-2xl max-w-full md:max-w-lg mx-auto"
                    />
                    {result.text && <p className="mt-4 text-gray-700 text-center max-w-lg">{result.text}</p>}
                </div>
            );
        }

        if (!hasInputs) {
            return <div className="text-center text-gray-500">Upload images and click "Virtual Try-On" to see the result.</div>;
        }

        return <div className="text-center text-gray-500">Ready to generate. Click the "Virtual Try-On" button.</div>
    };

    return (
        <div className="bg-white p-6 rounded-2xl shadow-lg min-h-[24rem] flex justify-center items-center">
            {renderContent()}
        </div>
    );
};

export default GeneratedImage;
