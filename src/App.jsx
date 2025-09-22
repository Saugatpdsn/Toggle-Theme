import ThemeButton from './component/ThemeButton';
import Text from './component/Text';
import './App.css'
import { useState } from 'react';

function App() {
   
  const [theme, setTheme] =useState(false);

  const handleOnclick =() =>{
     setTheme(!theme);
     };

       const themeStyle = {
    backgroundColor: theme ? "black" : "white",
    color: theme ? "white" : "black",
    height: "100vh",
    padding: "2rem",
    transition: "0.3s ease-in-out",
  };
  
 



  return (
   
    <div style = {themeStyle}>
     <ThemeButton handleOnclick = {handleOnclick}></ThemeButton>
     <Text></Text>
     </div>
     
   
  )
}

export default App
