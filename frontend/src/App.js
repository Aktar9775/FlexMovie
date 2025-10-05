
import  Rout  from './components/Rout';
import './App.css';
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import MovieDetails from './pages/MovieDetails';



function App() {
   
  return (
    <div className="App"  style={{
    minHeight: "600vh",
    color: "white",
    background: "linear-gradient(to right, #020711 0%, #051c3bff 50%, #020711 100%)",
  }}>
     
      
      <Router>
        <Routes>
          <Route path="/" element={<Rout/>}/>
          <Route path="/movieDetails/:id" element={<MovieDetails/>}/>
        </Routes>
      </Router>
    </div>
  );
}

export default App;
