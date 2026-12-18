
import { useState } from 'react';
import './App.css';
import img1 from './img/images.jpg';
import img2 from './img/images (1).jpg';
import Filmes from './img/paginas/filmes.jsx';
import Series from './img/paginas/series.jsx';

function App() {

  const [pagina, setPagina] = useState('inicio');

  return (
    <>
      <header>
        <div className="containe">
          <h1>PIRATA FILMES</h1>

          <nav>
              <ol>
                  <li>
                    <a href="#" onClick={(e) => {
                      e.preventDefault();
                      setPagina('inicio');
                    }}>
                      Menu
                    </a>
                  </li>

                  <li>
                    <a href="form.html">Usuário</a>
                  </li>
              </ol>
            {/* <button onClick={(enviar)}>Enviar</button> */}
          </nav>
        </div>
      </header>

      <main>
        {pagina === 'inicio' && (
          <div className="cont">
            <nav>
              <div onClick={() => setPagina('filmes')}>
                <img src={img1} alt="Filmes" />
                <p>Filmes</p>
              </div>

              <div onClick={() => setPagina('series')}>
                <img src={img2} alt="Séries" />
                <p>Séries</p>
              </div>
            </nav>
          </div>
        )}

        {pagina === 'filmes' && <Filmes />}
        {pagina === 'series' && <Series />}
      </main>

      <footer>
        <div>
          <ul>
            <li>Tiago Santos Simões</li>
            <li>tiago34682@gmail.com</li>
          </ul>
        </div>
      </footer>
    </>
  );
}

export default App;
