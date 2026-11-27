import { CloudSun, ExternalLink, MapPin,ArrowLeft,BuildingComplex } from "lucide-react"
import { useState,useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { Map } from "../components/Map"

export const UserId = ()=>{

    const [userId,setUserId] = useState<User | null>(null)
    const [Temperature, setTemperature] = useState<number | null>(null)
    const [Weather, setWeather] = useState<string>('')
    const [IsLoading, setIsLoading] = useState<boolean>(true)
    const {id} = useParams()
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
        console.log(data);
        setTemperature(data.current.temperature_2m)
        setWeather(getWeather(data.current.weather_code))
    }

    useEffect(()=>{
        const loadUserPage = async () => {
            try {
                setIsLoading(true)
                const user = await fetchUser()
                if (user) {
                    await fetchClimate(user)
                }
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
            <div className="flex flex-col">
        <button onClick={()=>navigate(-1)} className="p-2 cursor-pointer pl-4 w-fit"><ArrowLeft color="white" size="26px" /></button>


                <div className="flex">
                    <div className="flex flex-col flex-1 items-center p-8">
                    <div className="p-2 cursor-pointer bg-orange-500 w-18 h-18 text-4xl rounded-full flex items-center shrink-0 justify-center text-white font-bold ">{userId?.name.charAt(0) ?? '</>'}</div>
                    <span className=" text-orange-500  font-bold cursor-pointer text-2xl w-fit relative after:content[''] after:absolute after:top-full after:left-0 after:h-px after:w-0 after:bg-orange-500 after:transition-all duration-300 hover:after:w-full">{userId?.name ?? 'Usuário não encontrado'}</span>

                    <span className=" text-gray-100/40  font-bold cursor-pointer text-lg w-fit relative after:content[''] after:absolute after:top-full after:left-0 after:h-px after:w-0 after:bg-orange-500 after:transition-all duration-300 hover:after:w-full">Username: {userId?.username ?? 'Usuário não encontrado'}</span>
                    <p className="text-white font-regular text-lg mt-1 ">{userId?.phone}</p>
                </div>

                <div className="w-px h-full bg-[rgb(47_51_54)]"></div>

                <div className="flex flex-col flex-1 items-start p-8">
                    <p className={`${userId?.website ?'':'hidden'} text-blue-400 flex gap-2 cursor-pointer items-center hover:bg-white/20 transition-all duration-300 p-1 px-2 border border-[rgb(47_51_54)] rounded-lg  bg-white/10"`}>{userId?.website} <ExternalLink size="14px"/></p>
                    <h3 className="text-xl mb-3 mt-3 flex gap-2 text-white font-bold"><BuildingComplex /> COMPANY</h3>
                    <p className="text-md text-white/90 font-bold">{userId?.company?.name}</p>
                    <p className="text-md  text-white/40 font-regular">{userId?.company?.catchPhrase}</p>
                    <p className="text-md  text-white/40 font-regular">{userId?.company?.bs}</p>
                </div>

                </div>


                <div className="border-t border-b flex border-[rgb(47_51_54)]">
                    
                    <div className="flex flex-1 p-8">
                            {userId &&(<Map city={userId?.address?.city} street={userId?.address?.street} lat={Number(userId?.address?.geo?.lat)} lng={Number(userId?.address?.geo?.lng)}/>)}
                            
                    </div>
                <div className="w-px h-full bg-[rgb(47_51_54)]"></div>

                    <div className="flex flex-1 p-8 flex-col gap-6">
                        <section className="flex flex-col gap-4">
                            <div className="flex items-center gap-2">
                                <MapPin size={20} className="text-orange-500" />
                                <h3 className="text-white font-bold text-lg tracking-wide">ADDRESS</h3>
                            </div>

                            <div className="border-b border-[rgb(47_51_54)]" />

                            <div className="grid grid-cols-2 gap-4">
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
            </div>
        )}
            
        </>
    )
}