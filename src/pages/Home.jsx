import Header from '../components/Header';
import Footer from '../components/Footer';

function Home(props) {
  return (
    <>
      <Header variant="home" onAction={() => console.log('sair')} />

      {/* Conteúdo da tela (escolha de curso) fica por conta de quem for
          implementar a Home — aqui só entram Header e Footer. */}

      <Footer />
    </>
  );
}

export default Home;