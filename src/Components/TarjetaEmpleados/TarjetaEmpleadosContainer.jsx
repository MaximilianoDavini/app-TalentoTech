import { collection, getDocs } from "firebase/firestore";
import React, {useState, useEffect} from "react";
import { db } from "../../firebase/config";
import TarjetaEmpleados from "./TarjetaEmpleados";
import Style from "../TarjetaEmpleados/TarjetaEmpleados.module.css"

function TarjetaEmpleadosContainer() {

    const [empleados, setEmpleados] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);
    
    useEffect(() => {
        async function obtenerEmpleados() {
            try {
                const resp = await getDocs(collection(db, "equipo"));
                setEmpleados(resp.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
            } catch (err) {
                console.log("Error al traer los empleados:", err);
                setError("No se pudieron cargar los empleados.");
            } finally {
                setCargando(false);
            }
        }
    
        obtenerEmpleados();
    }, []);
    if (cargando) return <p className="estado">Cargando empleados...</p>;
    if (error) return <p className="estado">{error}</p>;


return (
    <div className={Style.moduloCard}>
        <h1>Nuestro equipo</h1> <hr />
        <p>En <b>Mundo Impresoras</b> nos especializamos en la venta de impresoras, insumos y accesorios, ofreciendo soluciones para satisfacer las necesidades de hogares, profesionales y empresas. Trabajamos con productos de calidad, buscando brindar variedad, precios competitivos y una atención personalizada. Nuestro compromiso es ofrecer confianza, asesoramiento y soluciones prácticas para que imprimir sea más fácil.</p> <hr />
        {
            empleados.map(
                (Lista,index) => ( 
                <TarjetaEmpleados 
                key={index}
                nombre={Lista.nombre}
                email={Lista.email}
                puesto={Lista.puesto}
                imagen={Lista.imagen}
                />
                )
            )
        }
    </div>
);
    }   

export default TarjetaEmpleadosContainer;