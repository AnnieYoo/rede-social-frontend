import style from "../styles/registerPage.module.css"

export default function RegisterPage(){
    return(<>
    
    <h3 className={style.title}>Crie sua conta</h3>
    <form action="" className={style.registerForm}>
        
        <label htmlFor="name">Nome:</label>
        <input type="text" name="" id="name" />
        <label htmlFor="email">E-mail:</label>
        <input type="text" />
        <label htmlFor="bio">Bio:</label>
        <textarea name="" id="bio"></textarea>
        <label htmlFor="avatarUrl">Avatar:</label>
        <input type="text" name="avatarUrl" id="" placeholder="URL" />
        <label htmlFor="password">Senha:</label>
        <input type="text" name="password" id="password" />
        <button className={style.registerButton}>Registrar-se</button>
    </form>
    </>)
}