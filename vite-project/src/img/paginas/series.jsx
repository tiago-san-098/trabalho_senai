import { useState } from 'react';
import twdPoster from '../VID/images (2).jpg';

function Series() {
  const [pagina, setPagina] = useState('inicio');

  return (
    <>
      <header>
        <div>
          <h1>Séries</h1>
        </div>
      </header>

      <main>
        <div>
          {pagina === 'inicio' && (
            <div className="cont">
              <nav>
                <button
                  type="button"
                  onClick={() => setPagina('The Walking Dead')}
                  style={{ cursor: 'pointer', background: 'none', border: 'none' }}
                >
                  <p>The Walking Dead</p>
                </button>
              </nav>
            </div>
          )}

          {pagina === 'The Walking Dead' && (
            <section>
              <h2>The Walking Dead</h2>
                <img src="images(2)" alt="#" />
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

export default Series;