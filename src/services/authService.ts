const apiUrl = import.meta.env.VITE_PUBLIC_API_URL;

export async function login(email:string, password: string) {  
   const res = await fetch(`${apiUrl}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    
    if(!res.ok) throw new Error("Error ao fazer login")

    return res.json()
}