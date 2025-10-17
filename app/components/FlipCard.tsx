'use client'

import {useState} from "react";

export default function FlipCard({pokemonList} : {pokemonList: any[]}){
    const[isFlipped, setIsFlipped] = useState<{[key: number]: boolean}>({});

    const handleClick = (index: number) => {
        setIsFlipped(prev => ({
            ...prev,
            [index]: !prev[index]
        }));
    };
    return (
        <div
            className="flex-row items-center gap-[4%] mt-[20%] ml-[10%] grid grid-cols-3 justify-center place-content-center mb-16">
            {pokemonList.map((poke: any, index: number) => (
                <div
                    key={poke.id || index}
                    className="bg-white rounded-md w-[255px] h-[305px] p-[80px] hover:scale-110 duration-500 cursor-pointer"
                    onClick={() => handleClick(index)}
                >
                    {isFlipped[index] ? (
                            <div className="w-full h-full flex items-center justify-center">
                                <h3 className="text-xl font-bold text-center text-purple-500">
                                    Height:
                                </h3>
                                <p className="text-md text-center text-blue-500">
                                    {poke.height}
                                </p>
                                <h3 className="text-xl font-bold text-center text-purple-500">
                                    Weight : {poke.weight}
                                </h3>
                                <p className="text-md text-center text-blue-500">
                                    {poke.weight}
                                </p>
                            </div>
                    ) : (
                        <div className="flex flex-col items-center">
                            <img
                                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png`}
                                alt={poke.name}
                                className="w-full h-full"
                            />
                            <h2
                                className="text-xl font-bold text-center text-purple-500">
                                {poke.name}
                            </h2>
                            <p
                                className="text-md text-center text-blue-500">
                                #{index + 1}
                            </p>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}