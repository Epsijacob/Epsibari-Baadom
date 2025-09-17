
import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="bg-white shadow-md">
            <div className="container mx-auto px-4 py-4">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center">
                    AI Virtual Try-On
                </h1>
            </div>
        </header>
    );
};

export default Header;
