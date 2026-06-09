
import styles from './Home.module.css'
import homeGif from '../pages/assets/home.gif'
import Sobre from './Sobre'
import Contato from './Contato'
function Home() {
  return (
    <div className={styles.home}>
      <h1>Home</h1>
    <img src={homeGif} alt="" className='{styles.Gif}'/>
     <BrowserRouter>
     <Link to="/Sobre">
      <button>Saiba +</button>
    </Link>

      <Link to="/Sobre">
       <button>Contato</button>
      </Link>
       </BrowserRouter>
    </div>
  )
}

export default Home
