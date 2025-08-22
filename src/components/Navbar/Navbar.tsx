import { Link } from "react-router-dom"
import style from "./navbar.module.css"

export default function Navbar(){
    return(
        <>
        <nav className={style.navBar}>
            <Link to={"/profile"}>Inicio</Link>
            <Link to={"/profile"}>Perfil</Link>
            <Link to={"/profile"}>Sair</Link>
             </nav>
        </>
    )
}