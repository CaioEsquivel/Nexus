
import {AsideNav} from "../components/AsideNav"
import { House, Users,Image,LayoutList,Search,Bell,UserRound,ChevronDown,Copy,Database,CircleX } from "lucide-react"
import { useEffect, useState, type FormEvent } from "react"
import { Link, NavLink, Outlet, useNavigate, useSearchParams } from "react-router-dom"




export const Index = ()=>{
    interface Open{
        notification:boolean;
        menu:boolean
    }

    const [searchParams] = useSearchParams()
    const searchQuery = searchParams.get("q") ?? ""
    const [searchInput, setSearchInput] = useState(searchQuery)
    const [IsOpen,setIsOpen] = useState<Open>({notification:false,menu:false})

    const navigate = useNavigate()

    useEffect(() => {
        setSearchInput(searchQuery)
    }, [searchQuery])

    useEffect(() => {
        if (!IsOpen.notification && !IsOpen.menu) return

        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setIsOpen({ notification: false, menu: false })
            }
        }

        window.addEventListener("keydown", closeOnEscape)
        return () => window.removeEventListener("keydown", closeOnEscape)
    }, [IsOpen])

    const closePopups = () => setIsOpen({ notification: false, menu: false })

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


    return(
        <div className="flex min-h-screen relative">
            {(IsOpen.notification || IsOpen.menu) && (
                <button
                    type="button"
                    aria-label="Close open menu"
                    onClick={closePopups}
                    className="fixed inset-0 z-30 cursor-default bg-black/40"
                />
            )}
            <AsideNav/>
            <main className="w-full ml-14">

                <header className="py-2 px-8 border-b border-[rgb(47_51_54)] flex items-center gap-4 ">
                    
                    <h3 className="text-[rgb(21_19_15)] bg-white font-bold w-fit p-1 px-2 rounded-xl">JSONPlaceholder</h3>
                    
                    <div className="w-0.5 bg-[rgb(47_51_54)] self-stretch"></div>
                    
                    <div className="flex items-center justify-start gap-10 w-full">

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
                        <NavLink to="asdsad" className={({isActive})=>IsActiveNav({isActive})}>
                            <LayoutList color="white"/>
                            Todo
                        </NavLink>
                    </div>

                    <form onSubmit={handleSearch} className="flex bg-white/5 p-2 px-3 gap-2 rounded-3xl">
                        <button type="submit" aria-label="Search posts" className="cursor-pointer">
                            <Search color="rgb(191, 199, 205)" size='24px'/>
                        </button>
                        <input
                            type="search"
                            value={searchInput}
                            onChange={event => setSearchInput(event.target.value)}
                            placeholder="Search posts..."
                            aria-label="Search posts"
                            className="text-[rgb(191_199_205)] focus:outline-0"
                        />
                    </form>

                    <div className="w-0.5 bg-[rgb(47_51_54)] self-stretch"></div>

                    <div className="relative z-40">
                        <button
                            type="button"
                            aria-label="Notifications"
                            aria-expanded={IsOpen.notification}
                            aria-controls="notification-popup"
                            onClick={()=>setIsOpen(n=>({notification: !n.notification, menu: false}))}
                            className="group cursor-pointer"
                        >
                            <Bell color="white" className="group-hover:fill-white transition-all fill-transparent duration-150" />
                        </button>

                        {IsOpen.notification && (
                            <div id="notification-popup" className="absolute right-0 top-full z-50 mt-3 flex w-64 flex-col items-center gap-3 rounded-xl border border-[rgb(47_51_54)] bg-[rgb(21_19_15)] p-5 shadow-xl">
                            <Bell color="rgb(229, 231, 235)" size="42px"/>
                            <h3 className="text-center text-base font-bold text-gray-200">No notifications yet.</h3>
                            <button type="button" onClick={closePopups} aria-label="Close notifications" className="absolute right-2 top-2 cursor-pointer text-gray-400 transition-colors hover:text-red-400">
                                <CircleX />
                            </button>
                            </div>
                        )}
                        
                    </div>

                    <div className="relative z-40">
                        <button
                            type="button"
                            aria-label="Open account menu"
                            aria-haspopup="menu"
                            aria-expanded={IsOpen.menu}
                            aria-controls="account-menu"
                            onClick={()=>setIsOpen(n=>({menu: !n.menu, notification: false}))}
                            className="flex items-center group cursor-pointer"
                        >
                            <div className="rounded-full bg-white p-1">
                                <UserRound color="black"/>

                            </div>
                            <ChevronDown color="white" className={`${IsOpen.menu ? 'rotate-180' : ''} transition-transform duration-300`}/>
                        </button>

                        {IsOpen.menu && (
                            <div id="account-menu" role="menu" className="absolute right-0 top-full z-50 mt-3 w-56 rounded-xl border border-[rgb(47_51_54)] bg-[rgb(21_19_15)] p-2 shadow-xl">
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
                                <div className="my-2 h-px bg-[rgb(47_51_54)]" />
                                <button
                                    type="button"
                                    onClick={closePopups}
                                    className="w-full rounded-lg px-3 py-2 text-left text-sm text-gray-400 transition-colors hover:bg-white/10 hover:text-white"
                                >
                                    Close menu
                                </button>
                            </div>
                        )}

                    </div>

                </header>

                <div className="flex h-full ">
                    <section className="flex flex-col  flex-1  gap-2 justify-start ">

                        <Outlet/>
                    </section>

                    <aside className="w-98 p-4 h-screen shrink-0 sticky right-0 bg-[rgb(21_19_15)] top-0 border-l flex flex-col gap-6 border-[rgb(47_51_54)]">
                        <div className="flex flex-col items-start gap-2 ">
                            <h2 className="text-[rgb(21_19_15)]text-base bg-white w-fit p-1 px-2  rounded-xl font-bold">API info</h2>
                            <h3 className="text-white text-lg mt-3">Base URL</h3>
                            <button className="text-white flex gap-4 justify-center items-center p-2 px-4 bg-black/60 rounded-md border border-[rgb(47_51_54)] cursor-pointer">https://jsonplaceholder.typicode.com <Copy size="16px" /></button>
                            <h3 className="text-white text-lg mt-3">Endpoints principais:</h3>
                            <p className="text-white flex items-center gap-2 tracking-wide"><span className="inline-block w-3 h-3 bg-purple-700 rounded-full"></span>/posts</p>
                            <p className="text-white flex items-center gap-2 tracking-wide"><span className="inline-block w-3 h-3 bg-blue-500 rounded-full"></span>/comments</p>
                            <p className="text-white flex items-center gap-2 tracking-wide"><span className="inline-block w-3 h-3 bg-blue-300 rounded-full"></span>/users</p>
                            <p className="text-white flex items-center gap-2 tracking-wide"><span className="inline-block w-3 h-3 bg-fuchsia-300 rounded-full"></span>/albuns</p>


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
    )
}