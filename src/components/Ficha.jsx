import { useState } from 'react'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Avatar from '@mui/material/Avatar'
import Button from '@mui/material/Button'

function Ficha() {
  // Datos del animal que se mostrará en la ficha
  const datos = {
    animal: 'capibara',
    imageUrl: '/capibara.jpg',
    imageSize: 150,
  }

  // Contador de rascaditas que se actualiza cada vez que pulsamos el botón
  const [rascaditas, setRascaditas] = useState(0)

  // Esta función se ejecuta al hacer click en el botón y suma 1 al contador
  const handleRascadita = () => {
    setRascaditas(rascaditas + 1)
  }

  return (
    // Stack vertical con todo centrado y un poco de espacio entre items
    <Stack
      direction='column'
      spacing={2}
      alignItems='center'
      justifyContent='center'
      sx={{ padding: 3 }}
    >
      {/* Texto descriptivo arriba de la imagen */}
      <Typography variant='h5' sx={{ color: 'orange' }}>
        Soy un {datos.animal} y vivo feliz
      </Typography>

      {/* Imagen circular del animal usando Avatar de MUI */}
      <Avatar
        src={datos.imageUrl}
        alt={datos.animal}
        sx={{ width: datos.imageSize, height: datos.imageSize }}
      />

      {/* Botón que muestra cuántas rascaditas lleva el animal */}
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