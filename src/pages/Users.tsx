import { ArrowLeft } from "lucide-react"
import { motion } from "framer-motion"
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
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex min-w-0 flex-col gap-3 p-3 sm:p-6"
        >
            <button
                type="button"
                onClick={() => navigate(-1)}
                aria-label="Go back"
                className="m-1 w-fit cursor-pointer rounded-lg p-2 transition-colors hover:bg-white/10"
            >
                <ArrowLeft color="white" size={26} />
            </button>
            <motion.div
                className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3"
                initial="hidden"
                animate="visible"
                variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.05 } } }}
            >
            {userArray.map(user => (
                <motion.article
                    key={user.id}
                    variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="flex min-w-0 gap-3 rounded-xl border border-[rgb(47_51_54)] bg-white/[0.02] p-4"
                >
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
                </motion.article>
            ))}
            </motion.div>
        </motion.div>
    )
}
