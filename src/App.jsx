import './App.css';
import { Routes, Route } from 'react-router-dom';
import Layout from './Components/Layout/Layout';
import Inicio from './Components/Inicio/Inicio';
import Cart from './Components/Carrito/Cart';
import FormularioContainer from './Components/Formulario/FormularioContainer';
import ProductosFirebase from './Components/ListadoProductos/ProductosFirebase';
import ProductoDetalle from './Components/ListadoProductos/ProductoDetalle';
import TarjetaEmpleadosContainer from './Components/TarjetaEmpleados/TarjetaEmpleadosContainer';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/inicio" element={<Inicio />} />
        <Route path="/carrito" element={<Cart />} />
        <Route path="/productos" element={<ProductosFirebase />} />
        <Route path="/producto/:id" element={<ProductoDetalle />} />
        <Route path="/contacto" element={<FormularioContainer />} />
        <Route path="/equipo" element={<TarjetaEmpleadosContainer />} />
      </Route>
    </Routes>
  );
}

export default App;
