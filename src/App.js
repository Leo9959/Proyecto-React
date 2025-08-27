import leoperfil from './leoperfil.JPG';
import './App.css';
import CompInfoGral from './componentes/InfoGral/CompInfoGral';
import './componentes/InfoGral/CompInfoGral.css';
import CompPasatiempos from './componentes/Pasatiempos/CompPasatiempos';
import './componentes/Pasatiempos/CompPasatiem.css'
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
      
      <CompPasatiempos/>
      <CompFavorito/>
      <br></br>
      <br></br>
      <hr></hr>
      <CompPersonaje/>
      <br></br>
      <hr></hr>
      <CompAgenda/>
    </div>
  );
}

export default App;
