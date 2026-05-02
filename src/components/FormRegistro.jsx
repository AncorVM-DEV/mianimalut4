import { useState } from 'react'
import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Container from '@mui/material/Container'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'

function FormRegistro() {
  // Guardamos los datos del formulario en un único objeto del useState
  const [data, setData] = useState({
    name: '',
    breed: '',
  })

  // Cuando el usuario escribe en el TextField del nombre, actualizamos solo ese campo
  const handleNameChange = (event) => {
    setData({
      ...data,
      name: event.target.value,
    })
  }

  // Lo mismo para la raza, mantenemos el resto del objeto y solo cambiamos breed
  const handleBreedChange = (event) => {
    setData({
      ...data,
      breed: event.target.value,
    })
  }

  // Al pulsar registrar mostramos los datos por consola para verificar que se guardan bien
  const handleRegistrar = () => {
    console.log('Mascota registrada:', data)
    alert(`Mascota registrada: ${data.name} (${data.breed})`)
  }

  return (
    // Container nos centra horizontalmente el contenido
    <Container maxWidth='md' sx={{ marginTop: 3 }}>
      {/* Paper da el efecto de tarjeta con elevación */}
      <Paper elevation={3}>
        {/* Box es como un div pero con superpoderes de MUI */}
        <Box sx={{ padding: 2 }}>
          <Typography
            variant='h6'
            align='center'
            sx={{ color: 'orange', marginBottom: 2 }}
          >
            Registra tu mascota
          </Typography>

          {/* Grid responsive: en móvil cada campo ocupa toda la fila, en tablet+ van en pareja */}
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                label='Nombre Mascota'
                required
                fullWidth
                value={data.name}
                onChange={handleNameChange}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                label='Raza'
                fullWidth
                value={data.breed}
                onChange={handleBreedChange}
              />
            </Grid>

            {/* Botón de registrar que ocupa toda la fila */}
            <Grid size={{ xs: 12 }}>
              <Button
                variant='text'
                fullWidth
                onClick={handleRegistrar}
              >
                Registrar
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Paper>
    </Container>
  )
}

export default FormRegistro