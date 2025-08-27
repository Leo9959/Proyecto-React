import './CompPersonaje.css'
//import personaje from './personaje1.jpg';
import personaje1 from './personaje.jpg';

function Personaje(){
    return (
        <div className='contenPersonaje'>
            <h1>Mi Personaje Favorito</h1>
            <img src={personaje1} alt="Personaje Favorito" className='contenPerson'
                style={{padding: '20px', marginRight: '25px', width: '200px', height: '200px'}}/>
            <h1>Mister Increible.. !!</h1>
            <p>
                Es un superHeroe ficticio que posee una fuerza, poderes y resistencia sobrehumana. 
                Esta casado con Elastigirl y tienen tres hijos: Dash, Violet y Jack-Jack. 
                Fue creado por el guionista y director Brad Bird.
            </p>
            <br></br>
        </div> 
    )
}

export default Personaje;
