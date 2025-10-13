import './App.css';
import Spinner from './Components/Spinner/Spinner';
import HomeScreen from './Components/HomeScreen/HomeScreen';  
import Header from './Components/Header/Header';
import Login from './Components/Login/Login';
import CreateNews from './Components/CreateNews/CreateNews';
import { BrowserRouter as Router,Routes, Route } from 'react-router-dom';
// import Header from '.Components/Header/Header';
function App() {
  return (
    <div>
      <Router>
        <Header/>
        <Routes>
          <Route path='/' element={<Spinner/>} />
            {/* <FadeLoader  loading={true}/> */}

          <Route path='/header' element={<Header/>} />
          <Route path='/homescreen' element={<HomeScreen/>}/>
          < Route path='/login'  element={<Login/>}/>
          <Route path='/createnews' element={<CreateNews/>}/>
          
        </Routes>
      </Router>
    </div>
  );
}

export default App;
