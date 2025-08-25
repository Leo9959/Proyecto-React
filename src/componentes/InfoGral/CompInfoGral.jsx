import './CompInfoGral.css'

function Saludo({nombre}){
    return (
        <div className='contenInfoGral'>
            <h1>{nombre}</h1> 
            <h2>Ingeniero en Sistemas</h2>
            <h1>Universidad Latina CR</h1>
        </div> 
    )
}

export default Saludo;
