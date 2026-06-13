import "../CSS/Favorites.css"
import { useMovieContext } from "../contexts/MovieContexts";
import MovieCard from "../components/MovieCard";
function Favorites() {
    const { favorites } = useMovieContext();
    if (favorites) {
        return (
            <div className="favorites">
                <h2>Your Favorites</h2>
                <div className="movie-grid">
                    {favorites.map((movie) => (
                        <MovieCard movie={movie} key={movie.id} />
                    ))}
                </div>
            </div>
        )
    }
    return (
        <div className="favorites-empty">
            <h2>No Favorites Yet. Your added Favorites will appear here</h2>
        </div>
    );
}
export default Favorites