import leoperfil from './leoperfil.JPG';
import dibujar from './dibujar.jpg';
import ciclismo from './ciclismo.jpeg';
import nadar from './nadar.jpeg';
import comida1 from './comida1.jpg';
import comida2 from './comida2.jpg';
import comida3 from './comida3.jpg';
import personaje from './personaje1.jpg';
import './App.css';
import CompInfoGral from './componentes/InfoGral/CompInfoGral';
import './componentes/InfoGral/CompInfoGral.css';
import CompPasatiempos from './componentes/Pasatiempos/CompPasatiempos';
import './componentes/Pasatiempos/CompPasatiem.css';
import CompFavorito from './componentes/Favoritos/CompFavorito';
import './componentes/Favoritos/CompFavorito.css';
import CompPersonaje from './componentes/Personaje/CompPersonaje';
import './componentes/Personaje/CompPersonaje.css';
import CompAgenda from './componentes/Agenda/CompAgenda';
import './componentes/Agenda/CompAgenda';

function App() {

  return (
    <div className='contenedor'>
      <br></br>
      <hr></hr>
      <CompInfoGral nombre='Leonardo Bermudez Murillo'/>

      <img src={leoperfil} alt="Esta es la foto del perfil" className='contenPasatiem' contenPasatiem
                  style={{ width: '250px', height: '300px'}}></img>
      <br></br>
      <br></br>
      <hr></hr>
      <CompPasatiempos/>
      <img src={dibujar} alt="Esta es la foto del ciclismo" className='contenPasatiem'
      style={{padding: '20px', marginRight: '25px', width: '200px', height: '200px'}}/>
      <img src={ciclismo} alt="Esta es la foto del ciclismo" className='contenPasatiem'
      style={{padding: '20px', marginRight: '25px', width: '200px', height: '200px'}}/>
      <img src={nadar} alt="Esta es la foto del ciclismo" className='contenPasatiem'
      style={{padding: '20px', marginRight: '25px', width: '200px', height: '200px'}}/>
      <br></br>
      <br></br>
      <hr></hr>
      <CompFavorito/>
      <img src={comida1} alt="Esta es la foto del plato del dia" className='contenPasatiem'
      style={{padding: '20px', marginRight: '25px', width: '200px', height: '200px'}}/>
      <img src={comida2} alt="Esta es la foto del pasta" className='contenPasatiem'
      style={{padding: '20px', marginRight: '25px', width: '200px', height: '200px'}}/>
      <img src={comida3} alt="Esta es la foto del pizza" className='contenPasatiem'
      style={{padding: '20px', marginRight: '25px', width: '200px', height: '200px'}}/>
      <br></br>
      <br></br>
      <hr></hr>
      <CompPersonaje/>
      <img src={personaje} alt="Personaje Favorito" className='contenPasatiem'
      style={{padding: '20px', marginRight: '25px', width: '200px', height: '200px'}}/>
      <br></br>
      <br></br>
      <hr></hr>
      <CompAgenda/>
    </div>
  );
}

export default App;
