import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Form from './form'
import Coment  from './coment'
import Show from './commentShow'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Show  />
    </>
  )
}

export default App
