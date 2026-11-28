import { Check, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Circle, ListTodo } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

interface Todo {
    id: number
    userId: number
    title: string
    completed: boolean
}

interface User {
    id: number
    name: string
    username: string
}

const todosPerPage = 12

export const TodosPage = () => {
    const [todos, setTodos] = useState<Todo[]>([])
    const [users, setUsers] = useState<User[]>([])
    const [page, setPage] = useState(1)
    const [isLoading, setIsLoading] = useState(true)
    const [errorMessage, setErrorMessage] = useState<string | null>(null)

    const totalPages = Math.ceil(todos.length / todosPerPage)
    const visibleTodos = todos.slice((page - 1) * todosPerPage, page * todosPerPage)
    const completedTodos = todos.filter(todo => todo.completed).length

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" })
    }, [page])

    useEffect(() => {
        const fetchTodos = async () => {
            try {
                const [todosResponse, usersResponse] = await Promise.all([
                    fetch("https://jsonplaceholder.typicode.com/todos"),
                    fetch("https://jsonplaceholder.typicode.com/users"),
                ])

                if (!todosResponse.ok || !usersResponse.ok) {
                    throw new Error("Failed to load todos or users.")
                }

                const [todosData, usersData]: [Todo[], User[]] = await Promise.all([
                    todosResponse.json(),
                    usersResponse.json(),
                ])
                setTodos(todosData)
                setUsers(usersData)
            } catch (error) {
                console.error(error)
                setErrorMessage("Não foi possível carregar a lista de TO DO.")
            } finally {
                setIsLoading(false)
            }
        }

        void fetchTodos()
    }, [])

    if (isLoading) {
        return (
            <div className="flex h-[50%] w-full items-center justify-center gap-1 p-6">
                <span className="h-2 w-2 animate-bounce rounded-full bg-orange-500" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-orange-500 [animation-delay:150ms]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-orange-500 [animation-delay:300ms]" />
            </div>
        )
    }

    if (errorMessage) {
        return <p role="alert" className="p-6 text-red-400">{errorMessage}</p>
    }

    return (
        <div className="flex min-w-0 flex-col gap-5 p-4 sm:p-6">
            <motion.header
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="flex flex-wrap items-end justify-between gap-4 border-b border-[rgb(47_51_54)] pb-4"
            >
                <div>
                    <p className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-orange-400">
                        <ListTodo size={16} />
                        Organize your day
                    </p>
                    <h1                     className="text-2xl font-bold text-white sm:text-3xl">To do</h1>
                    <p className="mt-1 text-sm text-gray-400">{todos.length} tasks from the community</p>
                </div>
                <div className="rounded-xl border border-[rgb(47_51_54)] bg-white/[0.03] px-4 py-3 text-sm text-gray-300">
                    <span className="font-semibold text-emerald-400">{completedTodos}</span>
                    <span> completed </span>
                    <span className="text-gray-500">/</span>
                    <span> {todos.length - completedTodos} remaining</span>
                </div>
            </motion.header>

            {todos.length === 0 ? (
                <p className="text-[rgb(191_199_205)]">No tasks found.</p>
            ) : (
                <>
                    <motion.div
                        className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-3"
                        initial="hidden"
                        animate="visible"
                        variants={{
                            hidden: {},
                            visible: { transition: { staggerChildren: 0.04 } },
                        }}
                    >
                        <AnimatePresence mode="popLayout">
                            {visibleTodos.map(todo => {
                            const owner = users.find(user => user.id === todo.userId)

                            return (
                                <motion.article
                                    key={todo.id}
                                    variants={{
                                        hidden: { opacity: 0, y: 14 },
                                        visible: { opacity: 1, y: 0 },
                                    }}
                                    transition={{ duration: 0.3, ease: "easeOut" }}
                                    whileHover={{ y: -3 }}
                                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                                    className="group flex min-h-40 flex-col justify-between rounded-xl border border-[rgb(47_51_54)] bg-white/[0.03] p-4 transition-colors hover:border-orange-500/50 hover:bg-white/[0.05]"
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <span className="text-xs font-semibold uppercase tracking-wider text-orange-400">
                                            Task {todo.id}
                                        </span>
                                        <span className={`flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                                            todo.completed
                                                ? "bg-emerald-500/10 text-emerald-400"
                                                : "bg-amber-500/10 text-amber-300"
                                        }`}>
                                            {todo.completed ? <Check size={14} /> : <Circle size={12} />}
                                            {todo.completed ? "Completed" : "In progress"}
                                        </span>
                                    </div>

                                    <h2 className={`my-4 font-semibold leading-relaxed ${
                                        todo.completed ? "text-gray-400" : "text-white"
                                    }`}>
                                        {todo.title}
                                    </h2>

                                    <div className="flex items-center justify-between gap-3 border-t border-[rgb(47_51_54)] pt-3">
                                        <span className="text-xs text-gray-500">Owner</span>
                                        {owner ? (
                                            <Link
                                                to={`/user/${owner.id}`}
                                                aria-label={`View ${owner.name}'s profile`}
                                                className="min-w-0 text-right text-sm font-medium text-gray-300 transition-colors hover:text-orange-300"
                                            >
                                                <span className="block truncate">{owner.name}</span>
                                                <span className="block truncate text-xs text-gray-500 group-hover:text-orange-400/80">
                                                    @{owner.username}
                                                </span>
                                            </Link>
                                        ) : (
                                            <span className="text-sm text-gray-500">Unknown</span>
                                        )}
                                    </div>
                                </motion.article>
                            )
                            })}
                        </AnimatePresence>
                    </motion.div>

                    <motion.div
                        className="flex flex-col items-center gap-2"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.3 }}
                    >
                        <div className="flex gap-1">
                            <button
                                type="button"
                                aria-label="First page"
                                disabled={page <= 1}
                                onClick={() => setPage(1)}
                                className="border border-[rgb(47_51_54)] p-1 text-white transition-colors hover:bg-[rgb(47_51_54)] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <ChevronsLeft />
                            </button>
                            <button
                                type="button"
                                aria-label="Previous page"
                                disabled={page <= 1}
                                onClick={() => setPage(current => Math.max(1, current - 1))}
                                className="border border-[rgb(47_51_54)] p-1 text-white transition-colors hover:bg-[rgb(47_51_54)] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <ChevronLeft />
                            </button>
                            <button
                                type="button"
                                aria-label="Next page"
                                disabled={page >= totalPages}
                                onClick={() => setPage(current => Math.min(totalPages, current + 1))}
                                className="border border-[rgb(47_51_54)] p-1 text-white transition-colors hover:bg-[rgb(47_51_54)] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <ChevronRight />
                            </button>
                            <button
                                type="button"
                                aria-label="Last page"
                                disabled={page >= totalPages}
                                onClick={() => setPage(totalPages)}
                                className="border border-[rgb(47_51_54)] p-1 text-white transition-colors hover:bg-[rgb(47_51_54)] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <ChevronsRight />
                            </button>
                        </div>
                        <p className="text-sm text-white">
                            Page: <span className="font-bold">{page}</span> / {totalPages}
                        </p>
                    </motion.div>
                </>
            )}
        </div>
    )
}
