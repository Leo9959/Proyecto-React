import './CompFavorito.css';
import comida1 from './comida1.jpg';
import comida2 from './comida2.jpg';
import comida3 from './comida3.jpg';

function Favorito(){
    return (
        <div className='contenFavorit'>
            <br></br>
            <br></br>
            <hr></hr>
            <h1>Mis comidas favoritas</h1>
            <br></br>
            <img src={comida1} alt="Esta es la foto del plato del dia" className='contenComida'/>
            <img src={comida2} alt="Esta es la foto del pasta" className='contenComida'/>
            <img src={comida3} alt="Esta es la foto del pizza" className='contenComida'/>
            <br></br>
            <br></br>
            <br></br>
            <h3>Mis Comidas favoritos son: Pescado, Spaguetti y Pizza.</h3>
            <p>
                Lo que busco en comidas es mejorar la salud cardiovascular utilizando aceite de oliva y el pescado, 
                ayudar la digestión con fibra de frutas, verduras y legumbres, 
                y aportar energía con carbohidratos, y antioxidantes para proteger el cuerpo.
            </p>
            <br></br>
        </div> 
    )
}

export default Favorito;