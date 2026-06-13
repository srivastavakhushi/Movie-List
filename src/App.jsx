import './CSS/App.css';
import MovieCard from './components/MovieCard';
import Favorites from './pages/Favorites';
import Home from './pages/Home';
import {Routes,Route} from 'react-router-dom'
import NavBar from './components/NavBar';
import { MovieProvider } from './contexts/MovieContexts';
// JSX basically means JavaScript + HTML

function App() { // App is the name of our component

  return (
    <MovieProvider>
      <NavBar/>
    <main className='main-content'>
      <Routes>
        <Route path="/" element={<Home/>}/> {/*or you can write <route/>*/}
        <Route path="favorites" element={<Favorites> </Favorites>}></Route>
      </Routes>
    </main>
    </MovieProvider>
  );
}
export default App;