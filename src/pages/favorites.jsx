import { useMovieContext } from '../contexts/MovieContext'
import MovieCard from '../components/MovieCard'
import '../css/Favorites.css'
function Favorites(){

    const {favorites} = useMovieContext();

    if(favorites.length > 0){
        return (<div className='favourites'>
                <h2>Your Favorites</h2>
            <div className="movies-grid">
                    {favorites.map(
                        (movie) => (
                                <MovieCard movie={movie} id = {movie.id} />
                        )
                    )}
                </div>
        </div>)
    }
    return <div className="favorites-empty">
        <h2>no Favorite Movies yet</h2>
        <p>start adding movies to your favorites and they will appear here</p>
    </div>
    
}
export default Favorites