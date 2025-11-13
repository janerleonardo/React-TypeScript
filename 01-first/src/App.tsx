import './App.css'
import Card from './02-componentes/Card';

function App() {
  const items: string[] = ['React','JavaScript', 'Vite', 'TypeScript'];

  return (
    <>
      <div>
        <h1>!Hola mundo</h1>
        <ul>
          {
            items.map((item, index)=> (
              <li key={index}>{item}</li>
            ))
          }
          <Card title="Card" description=" des" />
          <Card title="Pruebas" description=" Janer" />

        </ul>
      </div>
    </>
  )
}

export default App
