import { getFirestore, collection, getDocs } from "firebase/firestore";
import React, {useState, useEffect} from "react";
import { db } from "../../firebase/config";
import Style from "../TarjetaEmpleados/TarjetaEmpleados.module.css"

function TarjetaEmpleados() {

    const [empleados, setEmpleados] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);
    
    useEffect(() => {
        async function obtenerEmpleados() {
            try {
                const resp = await getDocs(collection(db, "empleados"));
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
    if (cargando) return <p>Cargando empleados...</p>;
    if (error) return <p>{error}</p>;
    return(

        <div className={Style.empleadosCard}>
        {
        empleados.map((emp, index) =>
        <div key={index}>
        <img src={emp.imagen} alt="Imagen empleado" />
        <h4>Nombre: {emp.nombre}</h4>
        <p>Email: {emp.email}</p>
        <p>{emp.puesto}</p>
        </div>
             )
        }
        </div> 
     );
}

export default TarjetaEmpleados;