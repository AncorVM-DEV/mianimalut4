import { useState } from 'react'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Avatar from '@mui/material/Avatar'
import Button from '@mui/material/Button'

// Ahora la Ficha recibe sus datos desde fuera mediante props
function Ficha({ animal, atribute, imageUrl, imageSize, description }) {
  // Cada ficha tiene su propio contador de rascaditas independiente
  const [rascaditas, setRascaditas] = useState(0)

  const handleRascadita = () => {
    setRascaditas(rascaditas + 1)
  }

  return (
    <Stack
      direction='column'
      spacing={2}
      alignItems='center'
      justifyContent='center'
      sx={{ padding: 3 }}
    >
      {/* Texto que combina el animal y su atributo, viene de las props */}
      <Typography variant='h5' sx={{ color: 'orange' }}>
        Soy un {animal} y soy {atribute}
      </Typography>

      {/* Imagen del animal con el tamaño definido por la prop imageSize */}
      <Avatar
        src={imageUrl}
        alt={animal}
        sx={{ width: imageSize, height: imageSize }}
      />

      {/* Descripción adicional del animal */}
      <Typography variant='body1'>
        {description}
      </Typography>

      <Button
        variant='contained'
        onClick={handleRascadita}
        sx={{ backgroundColor: 'orange' }}
      >
        Me has hecho {rascaditas} rascaditas
      </Button>
    </Stack>
  )
}

export default Ficha