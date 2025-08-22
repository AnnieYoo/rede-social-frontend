import CardPost from "../components/CardPost/CardPost"
import Navbar from "../components/Navbar/Navbar"
import style from "../styles/feedPage.module.css"

export default function FeedPage(){
    return(<>
    <Navbar/>
    <div className={style.feed}>
       <CardPost/>
       <CardPost/>
       <CardPost/>
      
    </div>
    </>)
}