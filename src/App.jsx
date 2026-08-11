import Header from './components/Header';
import Footer from './components/Footer';
import Turma from './pages/Turma';
import './App.css';

function App() {
  return (
    <>
      <Header onSair={() => console.log('sair')} />

      <main>
        <Turma
          cursoId={1}
          nomeCurso="Desenvolvimento de Sistemas"
          onSelectAluno={(id) => console.log('aluno', id)}
        />
      </main>

      <Footer />
    </>
  );
}

export default App;