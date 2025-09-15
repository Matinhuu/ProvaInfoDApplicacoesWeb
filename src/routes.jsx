import { BrowserRouter, Routes, Route } from "react-router";

import Inicio from "./pages/comeco.jsx"
import Multiplicar from "./pages/multiplicar.jsx"

export default function Navegacao(){
    return(
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/multiplicar" element={<Multiplicar />} />
        </Routes>
        </BrowserRouter>
    );
}