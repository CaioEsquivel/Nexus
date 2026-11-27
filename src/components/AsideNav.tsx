import { NavLink } from "react-router-dom"
import { House, Users, FileText,Image,LayoutList } from "lucide-react"



export const AsideNav = ()=>{
    return(
        <nav className="w-14 bg-[rgb(21_19_15)] fixed h-screen border-r border-[rgb(47_51_54)] border-solid flex flex-col items-center justify-center gap-6 shrink-0">

            <NavLink to="/" className={({isActive}) => `hover:bg-white/10 transition-all duration-300 p-2 rounded-full ${isActive ? "bg-white/10" : ""}`}><House color="white" /></NavLink>
            <NavLink to="/user" className={({isActive}) => `hover:bg-white/10 transition-all duration-300 p-2 rounded-full ${isActive ? "bg-white/10" : ""}`}><Users color="white" /></NavLink>
            <NavLink to="dsad" className={({isActive}) => `hover:bg-white/10 transition-all duration-300 p-2 rounded-full ${isActive ? "bg-white/10" : ""}`}><FileText color="white" /></NavLink>
            <NavLink to="dsad" className={({isActive}) => `hover:bg-white/10 transition-all duration-300 p-2 rounded-full ${isActive ? "bg-white/10" : ""}`}><Image color="white" /></NavLink>
            <NavLink to="dsdsa" className={({isActive}) => `hover:bg-white/10 transition-all duration-300 p-2 rounded-full ${isActive ? "bg-white/10" : ""}`}><LayoutList color="white" /></NavLink>
            
        </nav>
    )
}