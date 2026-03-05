import './App.css'
import { createContext, useState, useRef } from 'react';

export const UserContext = createContext()
import { About } from './pages/about';


function App() {
 const name = 'sharif'
 const user = 'amina'

  return (
   <>
   <UserContext.Provider value={{ name, user}}>
      <About />
   </UserContext.Provider>
   </>
  )

};

export default App;
