import style from "./cardPost.module.css"

export default function CardPost(){
    return <div className={style.container}>
        <div className={style.user}>
            <img src="/profileDefault.jpg" alt="" className={style.postProfileImg} />
            <p>Ana Mária Silva</p>
            
        </div>
        <p>1 de agosto, 2025</p>
        <div className={style.content}>
            <p className={style.postText}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem quisquam corporis, fuga necessitatibus provident pariatur accusantium obcaecati quaerat, laudantium ratione odio voluptates ipsa quam ullam temporibus amet non dolorem. Quis?
            Labore totam, qui, explicabo exercitationem quia iste consequuntur in vero nemo impedit earum dignissimos suscipit, quas quos atque? Magnam numquam ullam nemo aliquid quo debitis quibusdam alias blanditiis. Quam, modi.</p>
            <img src="/post1.jpg" alt="" className={style.postImg} />
        </div>
    <div className={style.actions}>
            <button>Curtir</button>
        <button>Comentar</button>
    </div>
    </div>
}