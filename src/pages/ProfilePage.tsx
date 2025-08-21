import style from "../styles/profilePage.module.css"

export default function ProfilePage(){
    return(<>
    
    <div className={style.container}>
        <img src="/profileDefault.jpg" className={style.profileImg} />
        <h2>Ana Mária Silva</h2>
        <h3>Bio</h3>
        <p>...</p>
        <div className={style.follows}>
            <h4>Seguidores</h4>
            <p>0</p>
            <h4>Seguindo</h4>
            <p>0</p>
        </div>
        <div className={style.feed}>
               <h4>Postagens</h4>
            <p>0</p>
            <h4>Comentários</h4>
            <p>0</p>
        </div>
        
    </div>
    </>)
}