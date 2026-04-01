import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.min.js'
import { BrowserRouter as Router, Routes,Route,Link } from 'react-router-dom';
import Signin from './components/Signin';
import Signup from './components/Signup';
import Getcars from './components/Getcars';
import Addcars from './components/Addcars';
import Mpesapay from './components/Mpesapay';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import reportWebVitals from './components/Reportweb';

function App() {
  return (
    <Router>
     <Navbar/>
    <div className="App">
      
      <div className='App-header'>
        <h1 className='text-warning'>Welcome to race world</h1>
      </div>
      {/* LINKING ROUTES */}
      <nav>
      <br /> <Link to="/signup" className='btn btn-outline-dark ms-2'>Sign up</Link>
        <Link to="/signin" className='btn btn-outline-dark ms-2'>Sign in</Link>
        <Link to="/addcars" className='btn btn-outline-dark ms-2'>Getcars</Link>
        <Link to="/"className='btn btn-outline-dark ms-2'>Addcars</Link>
        
      </nav>
      <Routes>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/signin' element={<Signin/>}/>
        <Route path='/addcars' element={<Addcars/>}/>
        <Route path='/' element={<Getcars/>}/>
        



      </Routes>
      <Footer/>

    </div>
    </Router>
  );
}

export default App;
