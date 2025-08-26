import { useState } from "react";
import style from "../styles/loginPage.module.css"
import { useNavigate } from "react-router-dom";
import { login } from "../services/authService";


export default function LoginPage(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
     const data = await login(email, password)
     localStorage.setItem("token", data.token)
     navigate("/feed")
    } catch (error) {
   setError("Login inválido. Verifique seus dados.");
    }
  }
    return(
        <>
        <h3 className={style.title}>Bem-vindo ao garden!</h3>
        <form onSubmit={handleSubmit} className={style.loginForm}>
            <label htmlFor="email">E-mail:</label>
            <input required type="text" value={email} onChange={(e)=> setEmail(e.target.value)} />
            <label htmlFor="password">Senha:</label>
            <input type="text" required value={password} onChange={(e)=> setPassword(e.target.value)} />
             {error && <p className={style.error}>{error}</p>}
            <a href="">Esqueceu a senha?
            </a>
            <a href="">Ainda não tem uma conta?</a>
            <button type="submit" className={style.loginButton}>Entrar</button>
        </form>
        </>
    )
}