import { ArrowLeft } from "lucide-react"
import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"

interface User {
    id: number
    name: string
    username: string
    email: string
    address: {
        city: string
    }
    phone: string
    website: string
    company: {
        name: string
    }
}

export const Users = () => {
    const navigate = useNavigate()
    const [userArray, setUserArray] = useState<User[]>([])
    const [isLoading, setIsLoading] = useState<boolean>(true)
    const [errorMessage, setErrorMessage] = useState<string | null>(null)

    useEffect(()=>{
        window.scrollTo({
            top:0,
            behavior:'smooth'
        })
        
    },[])

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await fetch("https://jsonplaceholder.typicode.com/users")
                if (!response.ok) {
                    throw new Error(`Failed to load users: ${response.status}`)
                }

                const data: User[] = await response.json()
                setUserArray(data)
            } catch (error) {
                console.error(error)
                setErrorMessage("Não foi possível carregar os usuários.")
            } finally {
                setIsLoading(false)
            }
        }

        void fetchUsers()
    }, [])

    if (isLoading) {
        return (
            <div className="flex gap-1 p-6 h-[50%] w-full items-center justify-center">
                <span className="w-2 h-2 bg-orange-500 rounded-full animate-bounce" />
                <span className="w-2 h-2 bg-orange-500 rounded-full animate-bounce [animation-delay:150ms]" />
                <span className="w-2 h-2 bg-orange-500 rounded-full animate-bounce [animation-delay:300ms]" />
            </div>
        )
    }

    if (errorMessage) {
        return <p className="p-6 text-red-400">{errorMessage}</p>
    }

    return (
        <div className="grid grid-cols-[repeat(auto-fit,1fr)]">
            <button
                type="button"
                onClick={() => navigate(-1)}
                aria-label="Go back"
                className="w-fit cursor-pointer rounded-lg p-2 transition-colors hover:bg-white/10 m-4"
            >
                <ArrowLeft color="white" size={26} />
            </button>
            {userArray.map(user => (
                <article key={user.id} className="flex gap-3 border border-[rgb(47_51_54)] p-4">
                    <Link
                        to={`/user/${user.id}`}
                        aria-label={`Ver perfil de ${user.name}`}
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-orange-500 text-xl font-bold text-white"
                    >
                        {user.name.charAt(0).toUpperCase()}
                    </Link>

                    <div className="min-w-0">
                        <h2 className="font-bold text-orange-500">
                            <Link to={`/user/${user.id}`} className="hover:underline">
                                {user.name}
                            </Link>
                        </h2>
                        <p className="text-sm text-[rgb(191_199_205)]">@{user.username}</p>
                        <p className="mt-2 wrap-break-word text-sm text-white">{user.email}</p>
                        <p className="text-sm text-[rgb(191_199_205)]">{user.address.city}</p>
                        <p className="mt-2 text-sm text-white">{user.company.name}</p>
                    </div>
                </article>
            ))}
        </div>
    )
}
