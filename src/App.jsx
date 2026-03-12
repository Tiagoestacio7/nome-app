import './App.css'
import Saudaçao from './components/Saudaçao'

const nome = "Tiago"
const logado = false

function App() {

  return (
    <>
      <h1>Meu App React</h1>
      <p className='paragrafo'>Utilizando o Vite</p>

      <h3>Olá, meu nome é {nome}</h3>
      <h3>Idade: {20 + 5}</h3>

      <Saudaçao
        logado={logado}
      />
    </>
  )
}

export default App
