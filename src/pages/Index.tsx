
import {AsideNav} from "../components/AsideNav"
import { House, Users,Image,ListTodo,Search,Bell,UserRound,ChevronDown,Copy,Database,CircleX } from "lucide-react"
import { AnimatePresence, motion, MotionConfig } from "framer-motion"
import { useEffect, useState, type FormEvent } from "react"
import { Link, NavLink, useLocation, useNavigate, useOutlet, useSearchParams } from "react-router-dom"




export const Index = ()=>{
    interface Open{
        notification:boolean;
        menu:boolean;
        info:boolean;
        search:boolean;
    }

    const [searchParams] = useSearchParams()
    const searchQuery = searchParams.get("q") ?? ""
    const [searchInput, setSearchInput] = useState(searchQuery)
    const [IsOpen,setIsOpen] = useState<Open>({
        notification:false,
        menu:false,
        info:false,
        search:false,
    })

    const navigate = useNavigate()
    const location = useLocation()
    const outlet = useOutlet()

    const closePopups = () => setIsOpen({
        notification: false,
        menu: false,
        info: false,
        search: false,
    })

    useEffect(() => {
        setSearchInput(searchQuery)
    }, [searchQuery])

    useEffect(() => {
        if (!IsOpen.notification && !IsOpen.menu && !IsOpen.info && !IsOpen.search) return

        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                closePopups()
            }
        }

        window.addEventListener("keydown", closeOnEscape)
        return () => window.removeEventListener("keydown", closeOnEscape)
    }, [IsOpen])

    const handleSearch = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const nextParams = new URLSearchParams(searchParams)
        const query = searchInput.trim()

        if (query) {
            nextParams.set("q", query)
        } else {
            nextParams.delete("q")
        }

        const queryString = nextParams.toString()
        closePopups()
        navigate({
            pathname: "/",
            search: queryString ? `?${queryString}` : "",
        })
    }

    const IsActiveNav = ({isActive} : {isActive: boolean})=>{
        return(
            `relative text-white flex gap-2 p-1 after:content[''] after:absolute after:left-0 after:bottom-0 after:h-0.5 ${isActive ? "after:w-full":"after:w-0"} after:bg-orange-500 after:transition-all after:duration-300 hover:after:w-full `
        )
    }

    const apiInfo = (
        <>
            <h2 className="w-fit rounded-xl bg-white px-2 py-1 font-bold text-[rgb(21_19_15)]">API info</h2>
            <h3 className="mt-3 text-lg text-white">Base URL</h3>
            <button type="button" className="flex max-w-full items-center gap-2 rounded-md border border-[rgb(47_51_54)] bg-black/60 p-2 text-left text-sm text-white sm:gap-4 sm:px-4">
                <span className="min-w-0 break-all">https://jsonplaceholder.typicode.com</span>
                <Copy size={16} className="shrink-0" />
            </button>
            <h3 className="mt-3 text-lg text-white">Endpoints principais:</h3>
            <p className="flex items-center gap-2 tracking-wide text-white"><span className="inline-block h-3 w-3 rounded-full bg-purple-700" />/posts</p>
            <p className="flex items-center gap-2 tracking-wide text-white"><span className="inline-block h-3 w-3 rounded-full bg-blue-500" />/comments</p>
            <p className="flex items-center gap-2 tracking-wide text-white"><span className="inline-block h-3 w-3 rounded-full bg-blue-300" />/users</p>
            <p className="flex items-center gap-2 tracking-wide text-white"><span className="inline-block h-3 w-3 rounded-full bg-emerald-400" />/todos</p>
            <p className="flex items-center gap-2 tracking-wide text-white"><span className="inline-block h-3 w-3 rounded-full bg-fuchsia-300" />/albuns</p>
        </>
    )

    return(
        <MotionConfig reducedMotion="user">
        <div className="relative flex min-h-screen">
            {(IsOpen.notification || IsOpen.menu || IsOpen.info || IsOpen.search) && (
                <button
                    type="button"
                    aria-label="Close open panel"
                    onClick={closePopups}
                    className="fixed inset-0 z-30 cursor-default bg-black/50 backdrop-blur-[2px]"
                />
            )}
            <AsideNav/>
            <main className="min-w-0 flex-1 pb-16 md:ml-14 md:pb-0">
                <header className="sticky top-0 z-40 flex min-h-16 items-center justify-between gap-2 border-b border-[rgb(47_51_54)] bg-[rgb(21_19_15)] px-3 py-2 sm:gap-4 sm:px-5 lg:px-8">
                    <h3 className="w-fit shrink-0 rounded-xl bg-white px-2 py-1 text-sm font-bold text-[rgb(21_19_15)] sm:text-base">JSONPlaceholder</h3>

                    <nav aria-label="Main navigation" className="hidden flex-1 items-center justify-start gap-5 lg:flex">
                        <NavLink to="/" className={({isActive})=>IsActiveNav({isActive})}>
                            <House color="white"/>
                            Home
                        </NavLink>
                        <NavLink to="/user" className={({isActive})=>IsActiveNav({isActive})}>
                            <Users color="white"/>
                            Users
                        </NavLink>
                        <NavLink to="/albums" className={({isActive})=>IsActiveNav({isActive})}>
                            <Image color="white"/>
                            Albums
                        </NavLink>
                        <NavLink to="/todos" className={({isActive})=>IsActiveNav({isActive})}>
                            <ListTodo color="white"/>
                            Todo
                        </NavLink>
                    </nav>

                    <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-3">
                        <button
                            type="button"
                            aria-label="Open search"
                            aria-expanded={IsOpen.search}
                            aria-controls="site-search"
                            onClick={() => setIsOpen(current => ({
                                notification: false, menu: false, info: false, search: !current.search,
                            }))}
                            className="rounded-full p-2 text-white transition-colors hover:bg-white/10 md:hidden"
                        >
                            <Search size={20} />
                        </button>
                        <form
                            onSubmit={handleSearch}
                            className="hidden gap-2 rounded-3xl bg-white/5 px-3 md:flex md:w-56 md:max-w-[30vw] md:shrink md:border-0 md:shadow-none lg:w-64"
                        >
                        <button type="submit" aria-label="Search posts" className="shrink-0 cursor-pointer">
                            <Search color="rgb(191, 199, 205)" size="22px"/>
                        </button>
                        <input
                            type="search"
                            value={searchInput}
                            onChange={event => setSearchInput(event.target.value)}
                            placeholder="Search posts..."
                            aria-label="Search posts"
                            className="min-w-0 flex-1 bg-transparent text-[rgb(191_199_205)] focus:outline-0"
                        />
                        </form>
                        <AnimatePresence>
                            {IsOpen.search && (
                                <motion.form
                                    id="site-search"
                                    onSubmit={handleSearch}
                                    initial={{ opacity: 0, y: -8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -8 }}
                                    transition={{ duration: 0.2, ease: "easeOut" }}
                                    className="absolute left-2 right-2 top-full z-50 mt-[15px] flex gap-2 rounded-2xl border border-[rgb(47_51_54)] bg-[rgb(21_19_15)] p-2 shadow-xl md:hidden"
                                >
                                    <button type="submit" aria-label="Search posts" className="shrink-0 cursor-pointer">
                                        <Search color="rgb(191, 199, 205)" size="22px"/>
                                    </button>
                                    <input
                                        type="search"
                                        value={searchInput}
                                        onChange={event => setSearchInput(event.target.value)}
                                        placeholder="Search posts..."
                                        aria-label="Search posts"
                                        className="min-w-0 flex-1 bg-transparent text-[rgb(191_199_205)] focus:outline-0"
                                    />
                                </motion.form>
                            )}
                        </AnimatePresence>

                        <div className="relative z-50">
                            <button
                                type="button"
                                aria-label="API information"
                                aria-expanded={IsOpen.info}
                                aria-controls="api-popup"
                                onClick={() => setIsOpen(current => ({
                                    notification: false, menu: false, info: !current.info, search: false,
                                }))}
                                className="rounded-full p-2 text-white transition-colors hover:bg-white/10 xl:hidden"
                            >
                                <Database size={20} />
                            </button>
                            {IsOpen.info && (
                                <motion.div
                                    id="api-popup"
                                    role="dialog"
                                    aria-modal="true"
                                    aria-label="API information"
                                    initial={{ opacity: 0, y: -8, scale: 0.98 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                                    className="fixed right-2 top-20 z-50 mt-0 flex max-h-[75vh] w-80 max-w-[calc(100vw_-_1rem)] flex-col gap-2 overflow-y-auto rounded-xl border border-[rgb(47_51_54)] bg-[rgb(21_19_15)] p-4 shadow-xl"
                                >
                                    {apiInfo}
                                    <button type="button" onClick={closePopups} className="mt-2 rounded-lg px-3 py-2 text-left text-sm text-gray-400 transition-colors hover:bg-white/10 hover:text-white">Close</button>
                                </motion.div>
                            )}
                        </div>

                        <div className="relative z-50">
                        <button
                            type="button"
                            aria-label="Notifications"
                            aria-expanded={IsOpen.notification}
                            aria-controls="notification-popup"
                            onClick={()=>setIsOpen(current=>({
                                notification: !current.notification, menu: false, info: false, search: false,
                            }))}
                            className="group rounded-full p-2 transition-colors hover:bg-white/10"
                        >
                            <Bell size={20} color="white" className="group-hover:fill-white transition-all fill-transparent duration-150" />
                        </button>

                        {IsOpen.notification && (
                            <motion.div id="notification-popup" role="dialog" aria-label="Notifications" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="absolute right-0 top-full z-50 mt-3 flex w-64 max-w-[calc(100vw_-_1rem)] flex-col items-center gap-3 rounded-xl border border-[rgb(47_51_54)] bg-[rgb(21_19_15)] p-5 shadow-xl">
                            <Bell color="rgb(229, 231, 235)" size="42px"/>
                            <h3 className="text-center text-base font-bold text-gray-200">No notifications yet.</h3>
                            <button type="button" onClick={closePopups} aria-label="Close notifications" className="absolute right-2 top-2 cursor-pointer text-gray-400 transition-colors hover:text-red-400">
                                <CircleX />
                            </button>
                            </motion.div>
                        )}
                        
                        </div>

                        <div className="relative z-50">
                        <button
                            type="button"
                            aria-label="Open account menu"
                            aria-haspopup="menu"
                            aria-expanded={IsOpen.menu}
                            aria-controls="account-menu"
                            onClick={()=>setIsOpen(current=>({
                                notification: false, menu: !current.menu, info: false, search: false,
                            }))}
                            className="flex items-center group cursor-pointer"
                        >
                            <div className="rounded-full bg-white p-1">
                                <UserRound color="black"/>
                            </div>
                            <ChevronDown color="white" size={18} className={`${IsOpen.menu ? 'rotate-180' : ''} hidden transition-transform duration-300 sm:block`}/>
                        </button>

                        {IsOpen.menu && (
                            <motion.div id="account-menu" role="menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="absolute right-0 top-full z-50 mt-3 w-56 rounded-xl border border-[rgb(47_51_54)] bg-[rgb(21_19_15)] p-2 shadow-xl">
                                <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-gray-500">Quick navigation</p>
                                <Link
                                    role="menuitem"
                                    to="/"
                                    onClick={closePopups}
                                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-200 transition-colors hover:bg-white/10 hover:text-white"
                                >
                                    <House size={18} />
                                    Home
                                </Link>
                                <Link
                                    role="menuitem"
                                    to="/user"
                                    onClick={closePopups}
                                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-200 transition-colors hover:bg-white/10 hover:text-white"
                                >
                                    <Users size={18} />
                                    Users
                                </Link>
                                <Link
                                    role="menuitem"
                                    to="/albums"
                                    onClick={closePopups}
                                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-200 transition-colors hover:bg-white/10 hover:text-white"
                                >
                                    <Image size={18} />
                                    Albums
                                </Link>
                                <Link
                                    role="menuitem"
                                    to="/todos"
                                    onClick={closePopups}
                                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-200 transition-colors hover:bg-white/10 hover:text-white"
                                >
                                    <ListTodo size={18} />
                                    To do
                                </Link>
                                <div className="my-2 h-px bg-[rgb(47_51_54)]" />
                                <button
                                    type="button"
                                    onClick={closePopups}
                                    className="w-full rounded-lg px-3 py-2 text-left text-sm text-gray-400 transition-colors hover:bg-white/10 hover:text-white"
                                >
                                    Close menu
                                </button>
                            </motion.div>
                        )}

                        </div>
                    </div>

                </header>

                <div className="flex min-w-0">
                    <AnimatePresence mode="wait">
                        <motion.section
                            key={location.pathname}
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.28, ease: "easeInOut" }}
                            className="flex min-w-0 flex-1 flex-col justify-start gap-2"
                        >
                            {outlet}
                        </motion.section>
                    </AnimatePresence>

                    <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-80 shrink-0 flex-col gap-6 overflow-y-auto border-l border-[rgb(47_51_54)] bg-[rgb(21_19_15)] p-4 xl:flex 2xl:w-96">
                        <div className="flex flex-col items-start gap-2">
                            {apiInfo}
                        </div>
                        <div className="h-px bg-[rgb(47_51_54)] self-stretch"></div>
                        <div className="flex flex-col gap-4">
                            <h3 className="text-white flex gap-2 text-lg items-center"><Database /> Quick Stats</h3>
                            <div className="flex justify-between">
                                
                                <div className="flex px-4 flex-col justify-center items-center text-white">
                                    <h3 className="text-white flex gap-2 text-2xl items-center ">100</h3>
                                    <span className="">Posts</span>
                                </div>

                                <div className="w-px bg-[rgb(47_51_54)] self-stretch"></div>

                                <div className="flex px-4 flex-col justify-center items-center text-white">
                                    <h3 className="text-white flex gap-2 text-2xl items-center ">500</h3>
                                    <span className="">Comments</span>
                                </div>

                                <div className="w-px bg-[rgb(47_51_54)] self-stretch"></div>

                                <div className="flex px-4 flex-col justify-center items-center text-white">
                                    <h3 className="text-white flex gap-2 text-2xl items-center ">10</h3>
                                    <span className="">Users</span>
                                </div>
                            </div>
                        </div>
                        <div className="h-px bg-[rgb(47_51_54)] self-stretch"></div>


                    </aside>

                </div>
            </main>
        </div>
        </MotionConfig>
    )
}