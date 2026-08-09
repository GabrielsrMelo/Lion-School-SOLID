import iconTelefone from '../assets/images/icon-telefone.svg';
import iconEmail from '../assets/images/icon-email.svg';
import iconLocalizacao from '../assets/images/icon-localizacao.svg';
import iconYoutube from '../assets/images/icon-youtube.svg';
import iconTwitter from '../assets/images/icon-twitter.svg';
import iconInstagram from '../assets/images/icon-instagram.svg';
import iconFacebook from '../assets/images/icon-facebook.svg';
import './Footer.css';

function Footer() {
  return (
    <footer class="footer">
      <div class="footer-contato">
        <span>
          <img src={iconTelefone} alt="" />
          (11) 4774-4700
        </span>
        <span>
          <img src={iconEmail} alt="" />
          lionschool@gmail.com
        </span>
        <span>
          <img src={iconLocalizacao} alt="" />
          Rua tal, 211, Centro, Jandira
        </span>
      </div>

      <p class="footer-copyright">Copyright © 2026 | Fernando Leonid</p>

      <div class="footer-social">
        <a href="#" aria-label="YouTube">
          <img src={iconYoutube} alt="" />
        </a>
        <a href="#" aria-label="Twitter">
          <img src={iconTwitter} alt="" />
        </a>
        <a href="#" aria-label="Instagram">
          <img src={iconInstagram} alt="" />
        </a>
        <a href="#" aria-label="Facebook">
          <img src={iconFacebook} alt="" />
        </a>
      </div>
    </footer>
  );
}

export default Footer;