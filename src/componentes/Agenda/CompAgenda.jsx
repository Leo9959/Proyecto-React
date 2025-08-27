import React, {useState} from "react";

import './CompAgenda.css'

export default function ListaEventosInteractiva() {

    const [form, setForm] = useState({
        nombre: "",
        email: "",
        telefono: ""
    });

    const [eventos, setEventos] = useState([]);
    
    const addContacto = () => {
        if (form.nombre!=='') {
            const tmp = [...eventos];
            const newCont = {
                nombre: form.nombre,
                email: form.email,
                telefono: form.telefono,
            };
            tmp.push(newCont);
            //eventos.push(newCont);
            setEventos(tmp);
            //console.log(eventos);
            //console.log("el INCLUYE se ha enviado");
            limpiarCampos()
        }
    };

    const handleSummit =(e) =>{
        e.preventDefault();
    }
    
    const handleForm =(e) =>{
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    const mostrarMensaje = () => {
        alert("¡ La lista de Contactos esta VACIA !");
      };

    //EliminarEvento
    const eliminarEvento =(nombre)=>{
        setEventos(evts => evts.filter(e => e.nombre !== nombre ));
        {eventos.length === 1 ? (
            mostrarMensaje()
        ) : (
            console.log("Lista contactos LLENA.. ")
        )}
    }

    const limpiarCampos = ()=>{
        setForm({nombre: "", email:"", telefono:""});
    };

    return (
        <form onSubmit={handleSummit} className='contAgenda'>
            <input 
                name="nombre"
                type="text" 
                value={form.nombre}
                onChange={handleForm}
                //onChange={(e)=>setFiltro(e.target.value)}
                placeholder="Nombre"
            />
            <input 
                name="email"
                type="email" 
                value={form.email}
                onChange={handleForm}
                placeholder="Correo"
            />
            <input
                name="telefono"
                type="phone"
                value={form.telefono}
                onChange={handleForm}
                placeholder="Teléfono"
            />
            <button type="button" onClick={addContacto}>Incluir</button>
            <button type="button" onClick={limpiarCampos}>Limpiar</button>

            <h2>Agenda de Contactos</h2>
            <table border={1}>
            <thead>
                <tr>
                    <th>Nombre</th>
                    <th>Correo</th>
                    <th>Telefono</th>
                    <th>Accion</th>
                </tr>
            </thead>
            <tbody>
                {eventos.map(e=>(
                    <tr key={e.nombre}>
                        <td>{e.nombre}</td>
                        <td>{e.email}</td>
                        <td>{e.telefono}</td>
                        <td>
                            <button onClick={()=> eliminarEvento(e.nombre)} >Eliminar</button>
                        </td>
                    </tr>
                ))}
            </tbody>
            </table>
        </form>
    )


}
