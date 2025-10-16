import { useEffect, useState } from "react"

export function PostsUsuario(){
    const [userId, setUserId] = useState(1);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState();
    const [error, setError] = useState();

    useEffect(()=>{
       const contoller = new AbortController();
       const {signal} = contoller;

        async function fetchPosts(){
            try{
                setLoading(true);
                setError(null);
                const respuesta = await fetch(
                    `https://jsonplaceholder.typicode.com/posts?userId=${userId}`,
                    {signal}
                );


                if(!respuesta.ok){
                    throw new Error(`HTTP: ${respuesta.status}`);
                }

                const datos = await respuesta.json();
                setPosts(datos);

            }
            catch(err){
                if(err.name !== "AbortError"){
                    setError(err.message || "Ocurrio un error al cargar los posts.");
                    setPosts([]);
                }
            }
            finally{
                setLoading(false);
            }
            
        }

        fetchPosts();

        return () =>{contoller.abort();}
    },[userId]);


    return (
        <div style={{ fontFamily: "sans-serif", maxWidth: 600, margin: "2rem auto" }}>
            <h1>Posts de userId:{userId}</h1>

            <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
                <button onClick={() => setUserId(Math.max(1, userId - 1))}>-1</button>
                <button onClick={() => setUserId(Math.min(posts.length, userId + 1))}>+1</button>
            </div>

            {loading && <p>Cargando...</p>}
            {error && (
                <p style={{color:"crimson"}}>Error:{error}</p>
            )}

            <ol style={{textAlign:"left", listStyle:"none"}}>
                {
                    posts.map((p)=>
                        <li key={p.id}>
                            <strong>📄({p.id}) - {p.title}</strong>
                        </li>
                    )
                }
            </ol>
        </div>
    );
}