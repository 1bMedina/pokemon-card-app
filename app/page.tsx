import Image from "next/image";
import FlipCard from "@/app/components/FlipCard";

async function getPokemon() {
    try {
    const data = await fetch('https://pokeapi.co/api/v2/pokemon?limit=21');

    if (!data.ok) {
        throw new Error(`API Error: {data.status}`);
    }

    const pokemon = await data.json();
    return pokemon.results;
} catch (error) {
    console.error(error);
    return [];
}
}


export default async function Home() {
    const pokemonList = await getPokemon();
    return (
        <main className="w-full p-8 min-h-screen pb-20">
            <h1 className="text-3xl font-extrabold text-center text-white">Pokemon Card Mini App</h1>
                <FlipCard pokemonList={pokemonList} />
        </main>
    );
}
