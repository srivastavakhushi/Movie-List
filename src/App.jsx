import './App.css';
import MovieCard from './components/MovieCard';
import Favorites from './pages/Favorites';
import Home from './pages/Home';
import {Routes,Route} from 'react-router-dom'
import NavBar from './components/NavBar';
// JSX basically means JavaScript + HTML

function App() { // App is the name of our component

  return (
    <div>
      <NavBar/>
    <main className='main-content'>
      <Routes>
        <Route path="/" element={<Home/>}/> {/*or you can write <route/>*/}
        <Route path="favorites" element={<Favorites> </Favorites>}></Route>
      </Routes>
    </main>
    </div>
  );
}
export default App;