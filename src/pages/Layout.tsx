import { Outlet } from "react-router-dom";

import style from "../styles/layout.module.css"

export default function Layout(){
    return(
       <>
        <h1 className={style.title}>Garden</h1>
        <Outlet/>
        
       </>
    )
}