import iconTelefone from '../assets/images/icon-telefone.svg';
import iconEmail from '../assets/images/icon-email.svg';
import iconLocalizacao from '../assets/images/icon-localizacao.svg';
import iconYoutube from '../assets/images/icon-youtube.svg';
import iconTwitter from '../assets/images/icon-twitter.svg';
import iconInstagram from '../assets/images/icon-instagram.svg';
import iconFacebook from '../assets/images/icon-facebook.svg';

function footer (){
    return (
     <footer>
        <adress class="contato-info">
            <div>
                <img src={iconTelefone} alt="telefone" />
                <a href="tel:1147774700">(11) 47774-4700</a>
            </div>
            <div>
                <img src={iconEmail} alt="E-mail" />
                <a href="mailto:lionschool@gmail.com">lionschool@gmail.com</a>
            </div>
            <div>
                <img src={iconLocalizacao} alt="Endereço" />
                <a href="https://www.google.com.br/maps/place/SENAI+de+Jandira+-+Professor+Vicente+Amato/@-23.5286063,-46.9005452,17z"
            target="_blank"
            rel="noreferrer">Rua tcc, 211, Centro, Jandira</a>
            </div>
        </adress>

        <div class="copyrigth">
            <p>Copyright © 2026 | Gabriel Melo</p>
        </div>

        <nav class="redes-sociais">
        <a href="https://www.youtube.com" target="_blank" rel="noreferrer">
          <img src={iconYoutube} alt="YouTube Lion School" />
        </a>
        <a href="https://www.x.com" target="_blank" rel="noreferrer">
          <img src={iconTwitter} alt="Twitter Lion School" />
        </a>
        <a href="https://www.instagram.com" target="_blank" rel="noreferrer">
          <img src={iconInstagram} alt="Instagram Lion School" />
        </a>
        <a href="https://www.facebook.com" target="_blank" rel="noreferrer">
          <img src={iconFacebook} alt="Facebook Lion School" />
        </a>
      </nav>
     </footer>   
    );
}

export default footer