import styles from './Contato.module.css'
import contatoGif from '../pages/assets/contato.Gif'

function Contato() {
  return (
    <div className={styles.contato}>
      <h1>Contato</h1>
      <img src={contatoGif} alt=""className='{contato.Gif}' />
        <button>Saiba +</button>
      <button>Contato</button>
    </div>
  )
}

export default Contato
