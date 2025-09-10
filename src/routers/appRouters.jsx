import {Routes, Route } from "react-router-dom";
import Pag1 from "../pages/pag1/pag1";
import Pag2 from "../pages/pag2/pag2";
import Pag3 from "../pages/pag3/pag3";


const AppRouter = () => {
  return (
    <>

        <Routes>
            <Route path="/" element={<Pag1/>}/>
            <Route path="/comentario" element={<Pag2/>}/>
            <Route path="/formulario" element={<Pag3/>}/>
        </Routes>
    </>
  )
}

export default AppRouter;
//AppRouter hay que importarlo en App.jsx