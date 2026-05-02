import Ficha from './components/Ficha'
// import FormRegistro from './components/FormRegistro'

function App() {
  // Array de objetos con los datos de cada animal que vamos a mostrar
  const animals = [
    {
      id: 0,
      animal: 'capibara',
      atribute: 'tranquilo',
      imageUrl: '/capibara.jpg',
      imageSize: 150,
      description: 'El roedor más zen del planeta',
    },
    {
      id: 1,
      animal: 'gato',
      atribute: 'feliz',
      imageUrl: '/cat-4189697_640.jpg',
      imageSize: 150,
      description: 'Gato común y curioso',
    },
    {
      id: 2,
      animal: 'perro',
      atribute: 'bello',
      imageUrl: '/dog.jpg',
      imageSize: 150,
      description: 'Perro callejero',
    },
    {
      id: 3,
      animal: 'loro',
      atribute: 'hablador',
      imageUrl: '/bird.jpg',
      imageSize: 150,
      description: 'Loro de la jungla',
    },
    {
      id: 4,
      animal: 'tortuga',
      atribute: 'perezosa',
      imageUrl: '/turtle.jpg',
      imageSize: 150,
      description: 'Tortuga sabia',
    },
  ]

  return (
    <>
      {/* Recorremos el array y renderizamos una Ficha por cada animal.
          La key debe ser única para que React identifique cada ficha. */}
      {animals.map((item) => (
        <Ficha
          key={item.id}
          animal={item.animal}
          atribute={item.atribute}
          imageUrl={item.imageUrl}
          imageSize={item.imageSize}
          description={item.description}
        />
      ))}

      {/* <FormRegistro /> */}
    </>
  )
}

export default App