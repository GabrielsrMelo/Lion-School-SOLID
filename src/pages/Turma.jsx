import { createSignal, createResource, For, Show } from 'solid-js';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatusFilter from '../components/StatusFilter';
import { getAlunosByCursoEStatus } from '../services/api';

function Turma(props) {
  const [statusFiltro, setStatusFiltro] = createSignal('todos');

  const [alunos] = createResource(
    () => ({ cursoId: props.cursoId, status: statusFiltro() }),
    ({ cursoId, status }) => getAlunosByCursoEStatus(cursoId, status)
  );

  return (
    <>
      <Header variant="inner" onAction={() => console.log('voltar')} />

      <section id="tela-turma" class="tela">
        <h2>{props.nomeCurso}</h2>

        <div class="barra-filtros">
          <div class="legenda">
            <span class="item-legenda cursando">
              <span class="cor-indicador"></span> Cursando
            </span>
            <span class="item-legenda finalizado">
              <span class="cor-indicador"></span> Finalizado
            </span>
          </div>

          <StatusFilter status={statusFiltro} onChange={setStatusFiltro} />
        </div>

        <div class="grid-alunos">
          <Show when={!alunos.loading} fallback={<p>Carregando alunos...</p>}>
            <For each={alunos()}>
              {(aluno) => (
                <div
                  class={`card-aluno ${aluno.status?.toLowerCase() ?? ''}`}
                  onClick={() => props.onSelectAluno(aluno.id)}
                >
                  <img src={aluno.foto} alt={`Foto do aluno ${aluno.nome}`} />
                  <p>{aluno.nome}</p>
                </div>
              )}
            </For>
          </Show>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Turma;