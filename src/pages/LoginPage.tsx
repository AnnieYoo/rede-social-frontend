import style from "../styles/loginPage.module.css"

export default function LoginPage(){
    return(
        <>
        <h3 className={style.title}>Bem-vindo ao garden!</h3>
        <form action="" method="get" className={style.loginForm}>
            <label htmlFor="email">E-mail:</label>
            <input type="text" />
            <label htmlFor="password">Senha:</label>
            <input type="text" />
            <a href="">Esqueceu a senha?
            </a>
            <a href="">Ainda não tem uma conta?</a>
            <button className={style.loginButton}>Entrar</button>
        </form>
        </>
    )
}