import Display from './components/Display'
import ButtonsContainer from './components/ButtonsContainer'
import styles from './App.module.css'
import {useState} from "react"

function App() {
let [calVal,setCalVal]=useState("459");  
let onButtonClick=(buttonText)=>{
  if(buttonText==='C'){
    setCalVal("");
  }
  else if(buttonText==='='){
    const result=eval(calVal);
    setCalVal(result);
  }else{
    const newDisplayVal=calVal+buttonText;
    setCalVal(newDisplayVal);
  }
}
  return (
  <div className={styles.calculator}>
    <Display displayVal={calVal}></Display>
    <ButtonsContainer
     onButtonClick={onButtonClick}>
     </ButtonsContainer>
    
  </div>
  )
}

export default App
