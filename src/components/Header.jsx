import logo from '../assets/images/logo-principal.svg';
import iconSair from '../assets/images/icon-sair.svg';
import './Header.css';

// variant="home"  -> mostra "Sair"   (tela de escolha de curso)
// variant="inner" -> mostra "Voltar" (Turma / StudentDetail)
// O ícone do botão é o mesmo nos dois casos (icon-sair.svg), só o texto muda.

function Header(props) {
  const label = () => (props.variant === 'home' ? 'Sair' : 'Voltar');

  return (
    <header class="header">
      <div class="header-marca">
        <img class="header-logo" src={logo} alt="Lion School" />
        <span class="header-nome">
          <span>Lion</span>
          <span>School</span>
        </span>
      </div>

      <button class="header-acao" type="button" onClick={props.onAction}>
        <span class="header-acao-texto">{label()}</span>
        <img class="header-acao-icone" src={iconSair} alt="" />
      </button>
    </header>
  );
}

export default Header;