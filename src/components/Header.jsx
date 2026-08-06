import logo from '../assets/images/logo-principal.svg'
import iconSair from '../assets/images/icon-sair.svg'

export default function Header() {
  return (
    <header className="header">
      <div className="header__logo">
        <img src={logo} alt="Lion School" />
      </div>

      <button className="header__logout">
        <img src={iconSair} alt="Sair" />
        <span>Sair</span>
      </button>
    </header>
  )
}