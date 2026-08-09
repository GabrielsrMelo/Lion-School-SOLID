import Header from '../components/Header';
import Footer from '../components/Footer';

function StudentDetail(props) {
  return (
    <>
      <Header variant="inner" onAction={() => console.log('voltar')} />

      {/* Conteúdo da tela (perfil do aluno + gráfico de desempenho) fica
          por conta de quem for implementar essa tela — aqui só entram
          Header e Footer. */}

      <Footer />
    </>
  );
}

export default StudentDetail;