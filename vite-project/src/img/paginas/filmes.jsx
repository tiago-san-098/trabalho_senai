import { useState } from 'react';
import batmanPoster from '../VID/The_Batman_poster.jpg';


function Filmes() {
  const [pagina, setPagina] = useState('inicio');

  return (
    <>
      <header>
        <div>
          <h1>Filmes</h1>
        </div>
      </header>

      <main>
        <div>
          {pagina === 'inicio' && (
            <div className="cont">
              <nav>
                <div onClick={() => setPagina('BATMAN')}>
                 <img src={batmanPoster} alt="batman" />
                  <p>BATMAN</p>
                </div>
              </nav>
            </div>
          )}

          {pagina === 'BATMAN' && (
            <section>
              <h2>BATMAN</h2>
              <button type="button" onClick={() => setPagina('inicio')}>
                Voltar
              </button>
            </section>
          )}
        </div>
      </main>
    </>
  );
}

export default Filmes;