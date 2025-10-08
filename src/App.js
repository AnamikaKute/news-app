import logo from './logo.svg';
import './App.css';
import { BrowserRouter as Routes,Route, Router } from 'react-router-dom';
import Dashboard from './Components/Dashboard/Dashboard';

function App() {
  return (
    <div>
      <Router>
        <Header/>
        <Routes>
          <Route path='/' element={<Dashboard/>}/>
          <Route path='/header' element={<Header/>}/>

        </Routes>
      </Router>
    </div>
  );
}

export default App;
