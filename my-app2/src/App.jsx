import { useState } from 'react'
import './App.css'
import Greeting from './Greeting'
import Message from './Message'
import Button from './Button'

function App() {
  const [count, setCount] = useState(0);
  const handleClick = () => {
    console.log("Кнопку натиснуто!");
  };
  return (
    <>
      <div>
        <Greeting name="Іван" />
        <Message text="Ласкаво просимо до мого React-проєкту!" />
        <Button onClick={handleClick} />
      </div>
    </>
  )
}

export default App
