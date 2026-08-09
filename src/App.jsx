import Turma from './pages/Turma';

function App() {
  return (
    <main>
      <Turma
        cursoId={1}
        nomeCurso="Desenvolvimento de Sistemas"
        onSelectAluno={(id) => console.log('aluno', id)}
      />
    </main>
  );
}

export default App;