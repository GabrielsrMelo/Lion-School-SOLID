import { For } from 'solid-js';

function corPorNota(valor) {
  const nota = Number(valor);
  if (nota >= 70) return 'aprovado';
  if (nota >= 50) return 'exame';
  return 'reprovado';
}

function PerformanceChart(props) {
  return (
    <div class="materias-aluno">
      <For each={props.desempenho}>
        {(item) => (
          <div class="linha-materia">
            <div class="info-materia">
              <span>{item.categoria}</span>
              <span>{item.valor}</span>
            </div>
            <div class="barra-container">
              <div
                class={`barra-progresso ${corPorNota(item.valor)}`}
                style={{ width: `${item.valor}%` }}
              />
            </div>
          </div>
        )}
      </For>
    </div>
  );
}

export default PerformanceChart;