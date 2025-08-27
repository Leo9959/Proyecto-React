import dibujar from './dibujar.jpg';
import ciclismo from './ciclismo.jpeg';
import nadar from './nadar.jpeg';

function Pasatiem(){
    return (
        <div>
            <br></br>
            <br></br>
            <hr></hr>
            <h1>Mis Pasatiempos</h1>
            <br></br>
            <img src={ciclismo} alt="Esta es la foto del ciclismo" className='contenPasati'/>
            <img src={dibujar} alt="Esta es la foto del ciclismo" className='contenPasati'/>
            <img src={nadar} alt="Esta es la foto del ciclismo" className='contenPasati'/>
            <br></br>
            <br></br>
            <br></br>
            <h3>Mis pasatiempos favoritos son: Dibujar, Ciclismo y Natacion.</h3>
            <p>
                Lo anterior, para controlar el peso, la reducción del riesgo de enfermedades crónicas 
                como enfermedades cardíacas y diabetes, el fortalecimiento de huesos y músculos, 
                la mejora del estado de ánimo, y la disminución del estrés y la ansiedad.
            </p>
            <br></br>
        </div> 
    )
}

export default Pasatiem;
