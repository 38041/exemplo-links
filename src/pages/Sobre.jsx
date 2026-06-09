import styles from './Sobre.module.css'
import sobregif from '../pages/assets/sobre.gif'
function Sobre() {
  return (
    <div className={styles.sobre}>
      <h1>Sobre</h1>
      <img src={sobreGif} alt="" className=''/>
        <button>Saiba +</button>
      <button>Contato</button>
    </div>
  )
}

export default Sobre
