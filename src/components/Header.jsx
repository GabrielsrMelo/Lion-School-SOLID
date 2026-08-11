import logo from '../assets/images/logo-principal.svg'
import iconSair from '../assets/images/icon-sair.svg'

function header(props) {
    return (
        <header>
            <div class="logo">
                <img src={logo} alt="Lion School - logotipo" />
            </div>
            <button class="sair" type="button" onClick={props.onSair}>
                <img src={iconSair} alt="Ícone voltar/sair" />
                <span>Sair</span>
            </button>
        </header>
    );
}

export default header;