//Acá se borra toda la función App(){} que viene por defecto y todo lo importado y creamos la constante APP

import AppRouter from "./routers/appRouters";

// FRAGMENTO <> </>

const App = () => {

  return(
    <>
      <AppRouter/>
    </>

  )
}

export default App;

