
import React, { useState, useCallback } from 'react';
import type { UploadedImage } from '../types';

interface ImageUploaderProps {
    onImageUpload: (image: UploadedImage | null) => void;
    title: string;
    icon: React.ReactNode;
}

const fileToBase64 = (file: File): Promise<{ base64: string; mimeType: string; previewUrl: string }> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            const result = reader.result as string;
            if (!result) {
                return reject(new Error("FileReader returned null"));
            }
            const base64 = result.split(',')[1];
            resolve({ base64, mimeType: file.type, previewUrl: result });
        };
        reader.onerror = (error) => reject(error);
    });
};

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload, title, icon }) => {
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);

    const handleFileChange = useCallback(async (file: File | null) => {
        if (file && file.type.startsWith('image/')) {
            try {
                const imageData = await fileToBase64(file);
                setImagePreview(imageData.previewUrl);
                onImageUpload(imageData);
            } catch (error) {
                console.error("Error converting file to base64:", error);
                setImagePreview(null);
                onImageUpload(null);
            }
        } else {
            setImagePreview(null);
            onImageUpload(null);
        }
    }, [onImageUpload]);

    const handleDragEnter = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };
    const handleDragLeave = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };
    const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
    };
    const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFileChange(e.dataTransfer.files[0]);
        }
    };

    const handleRemoveImage = () => {
        setImagePreview(null);
        onImageUpload(null);
    };

    return (
        <div className="bg-white p-6 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl">
            <h2 className="text-xl font-semibold text-gray-700 text-center mb-4">{title}</h2>
            <div className="relative">
                <input
                    type="file"
                    id={`file-upload-${title.replace(/\s+/g, '-')}`}
                    className="hidden"
                    accept="image/*"
                    onChange={(e) => handleFileChange(e.target.files ? e.target.files[0] : null)}
                />
                <label
                    htmlFor={`file-upload-${title.replace(/\s+/g, '-')}`}
                    onDragEnter={handleDragEnter}
                    onDragLeave={handleDragLeave}
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                    className={`flex justify-center items-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer transition-colors duration-300 ${isDragging ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300 bg-gray-50 hover:bg-gray-100'}`}
                >
                    {!imagePreview && (
                        <div className="text-center">
                            {icon}
                            <p className="mt-2 text-sm text-gray-500">
                                <span className="font-semibold text-indigo-600">Click to upload</span> or drag and drop
                            </p>
                            <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                        </div>
                    )}
                </label>
                {imagePreview && (
                    <div className="absolute inset-0 flex justify-center items-center rounded-lg overflow-hidden">
                        <img src={imagePreview} alt="Preview" className="h-full w-full object-cover" />
                        <button
                            onClick={handleRemoveImage}
                            className="absolute top-2 right-2 bg-black bg-opacity-50 text-white rounded-full p-1.5 hover:bg-opacity-75 transition-opacity"
                            aria-label="Remove image"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ImageUploader;
