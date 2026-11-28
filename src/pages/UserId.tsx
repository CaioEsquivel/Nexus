import { CloudSun, ExternalLink, MapPin,ArrowLeft,BuildingComplex } from "lucide-react"
import { motion } from "framer-motion"
import { useState,useEffect } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { Map } from "../components/Map"

export const UserId = ()=>{

    const [userId,setUserId] = useState<User | null>(null)
    const [Temperature, setTemperature] = useState<number | null>(null)
    const [Weather, setWeather] = useState<string>('')
    const [IsLoading, setIsLoading] = useState<boolean>(true)
    const {id} = useParams()
    const [Albums,setAlbums] = useState<Albums[]>([])
    const [Photos,setPhotos] = useState<Photo[]>([])
    const navigate = useNavigate()
    


    interface User {
    id: number;
    name: string;
    username: string;
    email: string;

    address: Address;

    phone: string;
    website: string;

    company: Company;
}
    interface Address {
        street: string;
        suite: string;
        city: string;
        zipcode: string;
        geo: Geo;
    }
    interface Geo {
        lat: string;
        lng: string;
    }
    interface Company {
        name: string;
        catchPhrase: string;
        bs: string;
    }
    interface Albums {
        id:number;
        title:string;
        userId:number;
    }
    interface Photo {
        albumId:number;
        id:number;
        title:string;
        url:string;
        thumbnailUrl:string;
    }
    const getWeather = (code: number): string => {
       const weather: Record<number, string> = {
            0: 'Céu limpo',
            1: 'Predominantemente limpo',
            2: 'Parcialmente nublado',
            3: 'Nublado',
            45: 'Neblina',
            48: 'Neblina',
            51: 'Garoa',
            53: 'Garoa',
            55: 'Garoa',
            61: 'Chuva',
            63: 'Chuva',
            65: 'Chuva forte',
            95: 'Trovoada'
        }

        return weather[code] ?? 'Condição desconhecida'
    }

    const fetchUser = async (): Promise<User | null>=>{
        const response = await fetch('https://jsonplaceholder.typicode.com/users')
        const data:User[] = await response.json()
        const userIdData = data.find((el)=>{
            return el.id === Number(id)
        })
        const user = userIdData ?? null
        setUserId(user)
        return user
    }

    const fetchClimate = async (user: User)=>{
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${user.address.geo.lat}&longitude=${user.address.geo.lng}&current=temperature_2m,weather_code&timezone=auto`)
        const data = await response.json()
        setTemperature(data.current.temperature_2m)
        setWeather(getWeather(data.current.weather_code))
    }
    const fetchAlbums = async ():Promise<Albums[]>=>{
        const response = await fetch('https://jsonplaceholder.typicode.com/albums')
        const data:Albums[] = await response.json()
        const userAlbums = data.filter((el)=>{
            return el.userId === Number(id)
        })
        setAlbums(userAlbums);
        
        return userAlbums
    }

    const fetchPhoto = async (userAlbums: Albums[])=>{
        if (userAlbums.length === 0) return

        const response = await fetch('https://jsonplaceholder.typicode.com/photos')
        const data:Photo[] = await response.json()
        const userPhotos = data.filter(photo =>
            userAlbums.some(album => album.id === photo.albumId)
        )
        console.log(userPhotos);
        setPhotos(userPhotos);
        
    }
    useEffect(()=>{
        window.scrollTo({
            top:0,
            behavior:'smooth'
        })
        
    },[])
    useEffect(()=>{
        const loadUserPage = async () => {
            try {
                setIsLoading(true)
                const user = await fetchUser()
                if (user) {
                    await fetchClimate(user)
                }
                const userAlbums = await fetchAlbums()
                await fetchPhoto(userAlbums)
            } catch (error) {
                console.error(error)
            } finally {
                setIsLoading(false)
            }
        }

        void loadUserPage()
    },[id])

    return(
        <>
        {IsLoading ? (
            <div className="flex gap-1 p-6 h-[50%] w-full items-center justify-center">
                <span className="w-2 h-2 bg-orange-500 rounded-full animate-bounce" />
                <span className="w-2 h-2 bg-orange-500 rounded-full animate-bounce [animation-delay:150ms]" />
                <span className="w-2 h-2 bg-orange-500 rounded-full animate-bounce [animation-delay:300ms]" />
            </div>
        ) : (
            <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="flex min-w-0 flex-col"
            >
                <button
                type="button"
                onClick={() => navigate(-1)}
                aria-label="Go back"
                className="m-3 w-fit cursor-pointer rounded-lg p-2 transition-colors hover:bg-white/10 sm:m-4"
            >
                <ArrowLeft color="white" size={26} />
            </button>


                <div className="flex min-w-0 flex-col md:flex-row">
                    <div className="flex min-w-0 flex-1 flex-col items-center p-5 sm:p-8">
                    <div className="flex h-[4.5rem] w-[4.5rem] shrink-0 cursor-pointer items-center justify-center rounded-full bg-orange-500 p-2 text-4xl font-bold text-white">{userId?.name.charAt(0) ?? '</>'}</div>
                    <span className="relative mt-2 w-fit max-w-full cursor-pointer text-center text-2xl font-bold text-orange-500">{userId?.name ?? 'Usuário não encontrado'}</span>

                    <span className="w-fit max-w-full break-words text-center text-lg font-bold text-gray-100/50">Username: {userId?.username ?? 'Usuário não encontrado'}</span>
                    <p className="mt-1 break-words text-center text-lg text-white">{userId?.phone}</p>
                </div>

                <div className="hidden w-px self-stretch bg-[rgb(47_51_54)] md:block"></div>

                <div className="flex min-w-0 flex-1 flex-col items-start p-5 sm:p-8">
                    <p className={`${userId?.website ?'':'hidden'} text-blue-400 flex gap-2 cursor-pointer items-center hover:bg-white/20 transition-all duration-300 p-1 px-2 border border-[rgb(47_51_54)] rounded-lg  bg-white/10"`}>{userId?.website} <ExternalLink size="14px"/></p>
                    <h3 className="text-xl mb-3 mt-3 flex gap-2 text-white font-bold"><BuildingComplex /> COMPANY</h3>
                    <p className="text-md text-white/90 font-bold">{userId?.company?.name}</p>
                    <p className="text-md  text-white/40 font-regular">{userId?.company?.catchPhrase}</p>
                    <p className="text-md  text-white/40 font-regular">{userId?.company?.bs}</p>
                </div>

                </div>


                <div className="flex min-w-0 flex-col border-t border-b border-[rgb(47_51_54)] lg:flex-row">
                    
                    <div className="min-w-0 flex-1 p-3 sm:p-6 lg:p-8">
                            {userId &&(<Map city={userId?.address?.city} street={userId?.address?.street} lat={Number(userId?.address?.geo?.lat)} lng={Number(userId?.address?.geo?.lng)}/>)}
                            
                    </div>
                <div className="hidden w-px self-stretch bg-[rgb(47_51_54)] lg:block"></div>

                    <div className="flex min-w-0 flex-1 flex-col gap-6 p-4 sm:p-6 lg:p-8">
                        <section className="flex flex-col gap-4">
                            <div className="flex items-center gap-2">
                                <MapPin size={20} className="text-orange-500" />
                                <h3 className="text-white font-bold text-lg tracking-wide">ADDRESS</h3>
                            </div>

                            <div className="border-b border-[rgb(47_51_54)]" />

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <span className="text-xs text-gray-500 font-semibold">CITY</span>
                                    <p className="text-white font-medium">{userId?.address?.city}</p>
                                </div>
                                <div>
                                    <span className="text-xs text-gray-500 font-semibold">ZIPCODE</span>
                                    <p className="text-white font-medium">{userId?.address?.zipcode}</p>
                                </div>
                                <div>
                                    <span className="text-xs text-gray-500 font-semibold">STREET</span>
                                    <p className="text-white font-medium">{userId?.address?.street}</p>
                                </div>
                                <div>
                                    <span className="text-xs text-gray-500 font-semibold">SUITE</span>
                                    <p className="text-white font-medium">{userId?.address?.suite}</p>
                                </div>
                            </div>
                        </section>

                        <section className="flex flex-col gap-4">
                            <div className="flex items-center gap-2">
                                <CloudSun size={20} className="text-orange-500" />
                                <h3 className="text-white font-bold text-lg tracking-wide">CLIMATE</h3>
                            </div>

                            <div className="border-b border-[rgb(47_51_54)]" />

                            <div className="flex items-center gap-3">
                                <h2 className="text-4xl text-white font-bold">
                                    {Temperature !== null ? `${Temperature}°C` : '--'}
                                </h2>
                                <span className="text-sm text-orange-400 bg-orange-500/10 border border-orange-500/20 rounded-full px-3 py-1">
                                    {Weather || 'Loading...'}
                                </span>
                            </div>

                            <p className="text-xs text-gray-500">Current weather conditions</p>
                        </section>
                    </div>

                </div>

                <motion.section
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.3 }}
                    className="border-t border-[rgb(47_51_54)] p-3 sm:p-6"
                >
                    <h2 className="mb-4 text-2xl font-bold text-white">
                        Albums ({Albums.length})
                    </h2>
                    {Albums.length === 0 ? (
                        <p className="text-[rgb(191_199_205)]">This user has no albums.</p>
                    ) : (
                        <motion.div
                            className="grid grid-cols-1 gap-4 sm:grid-cols-[repeat(auto-fit,minmax(220px,1fr))]"
                            initial="hidden"
                            animate="visible"
                            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.04 } } }}
                        >
                            {Albums.map(album => {
                                const coverPhoto = Photos.find(photo => photo.albumId === album.id)

                                return (
                                    <motion.div
                                        key={album.id}
                                        variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
                                        transition={{ duration: 0.28, ease: "easeOut" }}
                                    >
                                    <Link
                                        to={`/album/${album.id}`}
                                        className="group block h-full overflow-hidden rounded-xl border border-[rgb(47_51_54)] bg-white/[0.03] transition duration-200 hover:-translate-y-1 hover:border-orange-500/60 hover:bg-white/[0.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-500"
                                    >
                                        <div className="aspect-[4/3] overflow-hidden bg-white/5">
                                            {coverPhoto ? (
                                                <img
                                                    src={coverPhoto.url}
                                                    alt={`Cover photo for ${album.title}`}
                                                    loading="lazy"
                                                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                                                />
                                            ) : (
                                                <div className="flex h-full items-center justify-center text-sm text-gray-500">
                                                    No cover photo
                                                </div>
                                            )}
                                        </div>
                                        <div className="p-4">
                                            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-orange-400">
                                                Album {album.id}
                                            </p>
                                            <h3 className="line-clamp-2 font-semibold text-white group-hover:text-orange-300">
                                                {album.title}
                                            </h3>
                                            <p className="mt-3 text-sm text-gray-400">
                                                View album <span aria-hidden="true">→</span>
                                            </p>
                                        </div>
                                    </Link>
                                    </motion.div>
                                )
                            })}
                        </motion.div>
                    )}
                </motion.section>
            </motion.div>
        )}
            
        </>
    )
}