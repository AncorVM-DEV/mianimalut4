import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'

function Appgrid() {
  return (
    <>
      {/* Bloque de prueba con Stack responsive */}
      <Stack
        // En móvil los items van apilados en columna, en tablet+ pasan a fila
        direction={{ xs: 'column', sm: 'row' }}
        // El espaciado también cambia según el tamaño de pantalla
        spacing={{ xs: 1, sm: 2, md: 4 }}
        sx={{ marginBottom: 4 }}
      >
        <Button variant='outlined'>Stack A</Button>
        <Button variant='outlined'>Stack B</Button>
        <Button variant='outlined'>Stack C</Button>
      </Stack>
      <Grid container spacing={2}>

        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Button variant='contained' fullWidth>1</Button>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Button variant='contained' fullWidth>2</Button>
        </Grid>

        <Grid size={{ xs: 12, sm: 12, md: 4 }}>
          <Button variant='contained' fullWidth>3</Button>
        </Grid>

      </Grid>
    </>
  )
}

export default Appgrid