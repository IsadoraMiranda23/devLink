import { Link, useNavigate} from "react-router"
import { Input } from "../../components/input"
import { useState } from "react"
import { auth } from '../../services/firebaseConection'
import { signInWithEmailAndPassword } from 'firebase/auth'


export function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();


    function handleSubmit(e: React.SyntheticEvent){
        e.preventDefault();

        if (email === "" || password === "") {
            alert("É necessario preencher todos os campos para acessar")
            return;
        }
        signInWithEmailAndPassword(auth, email, password)
        .then(()=>{

            navigate("/adm", {replace: true})
            console.log("logado com sucesso") 

        })
        .catch((error)=>{
            console.log("Erro ao fazer login:")
            console.log(error);
        })
    }

    return (
        <div className="flex w-full h-screen items-center justify-center flex-col">
            <Link to="/">
                <h1 className="mt-11 text-white mb-7 font-bold text-5xl">Dev
                    <span className="bg-gradient-to-r from-yellow-500 to-orange-400 bg-clip-text text-transparent">Link </span>
                </h1>
            </Link>
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-xl flex flex-col px-4"
                action="">
                <Input
               
                    placeholder="Digite o seu e-mail...."
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <Input
                    placeholder="********"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button
                    type="submit"
                    className="h-9 bg-blue-400 rounded border-0 text-lg font-medium text-white">
                    Acessar
                </button>
            </form>
        </div>
    )
}