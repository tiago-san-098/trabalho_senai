import { useState } from 'react';
import seriePoster from '../images (2).jpg';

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
                <div onClick={() => setPagina('THE_WALKING_DEAD')}>
                  <img src={seriePoster} alt="The Walking Dead" />
                  <p>THE WALKING DEAD</p>
                </div>
              </nav>
            </div>
          )}

          {pagina === 'THE_WALKING_DEAD' && (
            <section>
              <h2>THE WALKING DEAD</h2>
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