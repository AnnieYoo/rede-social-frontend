import CardPost from "../components/CardPost/CardPost"
import style from "../styles/feedPage.module.css"

export default function FeedPage(){
    return(<>
    <nav className={style.navBar}><button>Perfil</button> <button>sair</button></nav>
    <div>
        <CardPost/>
        <CardPost/>
        <CardPost/>
    </div>
    </>)
}