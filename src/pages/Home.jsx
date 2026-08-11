// pages/Home.jsx
import { createResource, For } from 'solid-js';
import CourseCard from '../components/CourseCard';
import { getCursos } from '../services/api';

import ilustracaoDevices from '../assets/images/computador.svg';
import ilustracaoEstudante from '../assets/images/estudante.svg';

function Home(props) {
  const [cursos] = createResource(getCursos);

  return (
    <section id="tela-inicio" class="tela">
      <div class="conteudo-inicio">
        <h2>
          Escolha um <span>curso</span> para gerenciar
        </h2>
        <img src={ilustracaoDevices} alt="Ilustração de computadores" class="ilustracao" />
      </div>

      <img src={ilustracaoEstudante} alt="Ilustração de estudante" class="estudante" />

      <div class="botoes-cursos">
        <For each={cursos()}>
          {(curso) => (
            <CourseCard curso={curso} onClick={() => props.onSelectCurso(curso)} />
          )}
        </For>
      </div>
    </section>
  );
}

export default Home;