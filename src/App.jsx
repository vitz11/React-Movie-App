import Home from './pages/home'
import Favorites from './pages/favorites'
import {Routes,Route} from "react-router-dom"
import './css/App.css'
import NavBar from './components/navbar'
import MovieCard from './components/MovieCard'
import { MovieProvider } from './contexts/MovieContext'

function App() {
  return (
    <MovieProvider>
      <NavBar />
      <main>
        <Routes>
          <Route path='/' element={<Home />}/>
          <Route path='/favorites' element={<Favorites />}/>
          
        </Routes>
      </main>
    </MovieProvider>
  );
}


export default App
