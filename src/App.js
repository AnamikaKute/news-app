import logo from './logo.svg';
import './App.css';
// import Dashboard from './Components/Dashboard/Dashboard';
// import Header from './Components/Header/Header';
import Login from './Components/Login/Login';
import { BrowserRouter as Router,Routes, Route } from 'react-router-dom';
// import Header from '.Components/Header/Header';
// import CreateNews from './Components/CreateNews/CreateNews';
function App() {
  return (
    <div>
      <Router>
        {/* <Header/> */}
        <Routes>
          {/* <Route path='/' element={<Dashboard/>}/> */}
          < Route path='/login'  element={<Login/>}/>
          {/* <Route path='/createnews' element={<CreateNews/>}/> */}
          
        </Routes>
      </Router>
    </div>
  );
}

export default App;
