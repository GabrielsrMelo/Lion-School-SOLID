import iconTelefone from '../assets/images/icon-telefone.svg'
import iconEmail from '../assets/images/icon-email.svg'
import iconLocalizacao from '../assets/images/icon-localizacao.svg'

import iconYoutube from '../assets/images/icon-youtube.svg'
import iconTwitter from '../assets/images/icon-twitter.svg'
import iconInstagram from '../assets/images/icon-instagram.svg'
import iconFacebook from '../assets/images/icon-facebook.svg'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__info">
        <div className="footer__item">
          <img src={iconTelefone} alt="Telefone" />
          <span>(11) 4002-8922</span>
        </div>

        <div className="footer__item">
          <img src={iconEmail} alt="Email" />
          <span>lionschool@gmail.com</span>
        </div>

        <div className="footer__item">
          <img src={iconLocalizacao} alt="Endereço" />
          <span>Rua tcc, 211, Centro, Jandira</span>
        </div>
      </div>

      <div className="footer__copyright">
        Copyright © 2026 | Circos
      </div>

      <div className="footer__social">
        <a href="#"><img src={iconYoutube} alt="Youtube" /></a>
        <a href="#"><img src={iconTwitter} alt="Twitter" /></a>
        <a href="#"><img src={iconInstagram} alt="Instagram" /></a>
        <a href="#"><img src={iconFacebook} alt="Facebook" /></a>
      </div>
    </footer>
  )
}