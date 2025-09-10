import React from "react";

export interface HeaderProps {
    title: string;
}

export const Header: React.FC<HeaderProps> = ({ title }) => {
    return (
        <header className="w-full py-4 bg-gray-900 text-white text-center text-xl font-bold">
            {title}
        </header>
    );
};