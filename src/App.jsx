import {useState} from 'react';
import {Routes, Route, useNavigate} from 'react-router-dom';
import './App.css';
import CompA from './assets/ComponentA.jsx';
import CompB from './assets/ComponentB.jsx';
import CompC from './assets/ComponentC.jsx';
import './assets/ComponentA.css';
import './assets/ComponentB.css';
import './assets/ComponentC.css';
import { BrowserRouter } from 'react-router-dom';

function Navigation()
{
  const navigate = useNavigate();
  return(
    <div> 
      <button onClick={()=>navigate('/a')}>Component A</button>
      <button onClick={()=>navigate('/b')}>Component B</button>
      <button onClick={()=>navigate('/c')}>Component C</button>
    </div>
  );
}

function App()
{
  return(
    <>
      <BrowserRouter> 
        <Navigation/>
        <Routes>
          <Route path='/a' element={<CompA/>}/>
          <Route path='/b' element={<CompB/>}/>
          <Route path='/c' element={<CompC/>}/>
        </Routes>
      </BrowserRouter>
    </>
  );

}

export default App;