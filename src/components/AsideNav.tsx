import { NavLink } from "react-router-dom"
import { House, Users,Image,ListTodo } from "lucide-react"



export const AsideNav = ()=>{
    return(
        <nav aria-label="Primary navigation" className="fixed inset-x-0 bottom-0 z-30 flex h-16 w-full shrink-0 flex-row items-center justify-around border-t border-[rgb(47_51_54)] bg-[rgb(21_19_15)] md:inset-y-0 md:right-auto md:h-screen md:w-14 md:flex-col md:justify-center md:gap-6 md:border-r md:border-t-0">

            <NavLink aria-label="Home" to="/" className={({isActive}) => `hover:bg-white/10 transition-all duration-300 p-2 rounded-full ${isActive ? "bg-white/10" : ""}`}><House color="white" /></NavLink>
            <NavLink aria-label="Users" to="/user" className={({isActive}) => `hover:bg-white/10 transition-all duration-300 p-2 rounded-full ${isActive ? "bg-white/10" : ""}`}><Users color="white" /></NavLink>
            <NavLink aria-label="Albums" to="/albums" className={({isActive}) => `hover:bg-white/10 transition-all duration-300 p-2 rounded-full ${isActive ? "bg-white/10" : ""}`}><Image color="white" /></NavLink>
            <NavLink aria-label="To do" to="/todos" className={({isActive}) => `hover:bg-white/10 transition-all duration-300 p-2 rounded-full ${isActive ? "bg-white/10" : ""}`}><ListTodo color="white" /></NavLink>
            
        </nav>
    )
}