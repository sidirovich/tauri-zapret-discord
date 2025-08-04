import React from 'react';

interface PrimaryButtonProps {
    title: string;
    onClick?: () => void;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
    title,
    onClick,
}) => (
    <div className="
        flex
        items-center
        justify-center
        rounded-lg
        bg-prim
        hover:bg-prim-hov
        focus:bg-prim-sel
        transition duration-300
        p-4
        cursor-pointer
        select-none
    "
        tabIndex={ 0 }
        onClick={ () => onClick && onClick() }
    >
        { title }
    </div>
);