import MovieCard from "../components/MovieCard"
import { useState } from "react";

function Home(){
    const[SearchQuery,setSearchQuery]=useState("");
    const movies=[
        {id:1,title:"John Wick",release_date:2020},
        {id:2,title:"LAF",release_date:2010},
        {id:3,title:"DIL LEGAYI KUDI",release_date:1020}
    ];
    function handleSearch(e){
        e.preventDefault()
        alert(SearchQuery)
    };
    return (
        <div className="home"> 
        <form onSubmit={handleSearch} className="search-form">
            <input 
            type="text" 
            placeholder="Search movies" 
            className="search-input"
            value={SearchQuery}
            onChange={(e)=>setSearchQuery(e.target.value)}/>
            <button type="submit" className="search-btn">Search</button>
        </form>
        <div className="movie-grid">
            {movies.map(
            (movie)=>
                movie.title.toLowerCase().startsWith(SearchQuery)&&(
                <MovieCard movie={movie} key={movie.id}></MovieCard>
            ))}
        </div>
        </div>

    );
}
export default Home