import { useEffect, useState } from "react";
import {PokemonCards} from './PokemonCards'

export const Pokemon = () => {

    const [pokemon , setPokemon] =useState([]);
    const [loading, setLoading] =useState(true);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState("");

    const API ="https://pokeapi.co/api/v2/pokemon?limit=1000";

    const fetchPokemon = async () => {

        try {
            const res = await fetch(API);
            const data = await res.json();
            // console.log(data);

            const detailedPokemonData = data.results.map( async (curPokemon) => {
                const res = await fetch(curPokemon.url);
                const data = await res.json();
                return data;
            });

            const detailedResponses =await Promise.all(detailedPokemonData);
            console.log(detailedResponses);
            setPokemon(detailedResponses);
            setLoading(false);
            


        } catch (error) {
            console.log(error);
             setLoading(false);
             setError(error);
            
        }
        
    };

    useEffect( () => {
        fetchPokemon();
    } ,[]);

    //search functionality

    const serachData = pokemon.filter((curPokemon) => curPokemon.name.toLowerCase().includes(search.toLowerCase())
    );

     

    if(loading) {return(
        <div>
            <h1>Loading...</h1>
        </div>
    );}

    if(error) {
        return(
            <div>
                <h1>Error: {error.message} </h1>
            </div>
        );
    }

    return (
        <>
        <meta charset="UTF-8" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <section className="container">
            <header>
                <h1>Lets Catch Pokemon </h1>
            </header>
            <div className="pokemon-search">
                <input 
                  type="text" 
                  placeholder="search Pokemon"  
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
            </div>
            <div>
                <ul className="cards">
                    {
                        // pokemon.map( (curPokemon)  => {
                        serachData.map((curPokemon) => {
                            return (
                                <PokemonCards key={curPokemon.id} pokemonData={curPokemon} />
                            );
                        } )
                    }
                </ul>
            </div>
          </section>
        </>
     );



}