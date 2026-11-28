import { ArrowLeft, Expand, SquareX } from "lucide-react"
import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"

interface Album {
    id: number
    title: string
    userId: number
}

interface Photo {
    albumId: number
    id: number
    title: string
    url: string
    thumbnailUrl: string
}

interface User {
    id: number
    name: string
}

export const AlbumId = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const [album, setAlbum] = useState<Album | null>(null)
    const [owner, setOwner] = useState<User | null>(null)
    const [photos, setPhotos] = useState<Photo[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [errorMessage, setErrorMessage] = useState<string | null>(null)
    const [OpenImg, setOpenImg] = useState<boolean>(false)
    const [OpenImgUrl, setOpenImgUrl] = useState<string>('')


    useEffect(() => {
        const fetchAlbum = async () => {
            try {
                const [albumResponse, photosResponse] = await Promise.all([
                    fetch(`https://jsonplaceholder.typicode.com/albums/${id}`),
                    fetch(`https://jsonplaceholder.typicode.com/albums/${id}/photos`),
                ])

                if (!albumResponse.ok || !photosResponse.ok) {
                    throw new Error("Unable to load album.")
                }

                const albumData: Album = await albumResponse.json()
                const photosData: Photo[] = await photosResponse.json()
                const ownerResponse = await fetch(
                    `https://jsonplaceholder.typicode.com/users/${albumData.userId}`
                )
                if (!ownerResponse.ok) {
                    throw new Error("Unable to load album owner.")
                }

                const ownerData: User = await ownerResponse.json()
                setAlbum(albumData)
                setPhotos(photosData)
                setOwner(ownerData)
            } catch (error) {
                console.error(error)
                setErrorMessage("Não foi possível carregar este álbum.")
            } finally {
                setIsLoading(false)
            }
        }

        void fetchAlbum()
    }, [id])
    useEffect(()=>{
        window.scrollTo({
            top:0,
            behavior:'smooth'
        })
        
    },[])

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
        return <p className="p-6 text-red-400">{errorMessage}</p>
    }

    if (!album) {
        return <p className="p-6 text-[rgb(191_199_205)]">Album not found.</p>
    }

    return (
        <div className="flex relative flex-col gap-5 p-4 ">

            <div onClick={()=>setOpenImg(false)} className={`${OpenImg?'opacity-100 pointer-events-auto':'opacity-0 pointer-events-none'} flex items-center justify-center z-40 fixed top-0 left-0 transition-all duration-150 backdrop-blur-sm bg-black/80 w-full h-full`}>
                <button onClick={()=>setOpenImg(false)} className="group cursor-pointer absolute top-16 right-16 text-white"><SquareX size="28px" className="group-hover:text-red-400 transition-all duration-150"/></button>
                <img src={OpenImgUrl} className="rounded-2xl shadow-[0_0_60px_rgba(255,255,255,0.04)] max-w-[80%] max-h-[80%]" alt="" />
            </div>

            <button
                type="button"
                onClick={() => navigate(-1)}
                aria-label="Go back"
                className="w-fit cursor-pointer rounded-lg p-2 transition-colors hover:bg-white/10 m-4"
            >
                <ArrowLeft color="white" size={26} />
            </button>

            <header className="border-b border-[rgb(47_51_54)] pb-4">
                <p className="text-sm font-semibold uppercase tracking-wider text-orange-400">
                    Album {album.id}
                </p>
                <h1 className="mt-1 text-2xl font-bold text-white">{album.title}</h1>
                <p className="mt-1 text-sm text-gray-400">{photos.length} photos</p>
                <p className="mt-1 flex items-center gap-1 text-sm text-gray-400">
                    Owner:
                    {owner ? (
                        <Link
                            to={`/user/${owner.id}`}
                            className="group relative w-fit text-gray-400 transition-colors hover:text-gray-200"
                        >
                            {owner.name}
                            <span
                                aria-hidden="true"
                                className="absolute -bottom-0.5 left-0 h-px w-0 bg-gray-400 transition-all duration-300 group-hover:w-full"
                            />
                        </Link>
                    ) : (
                        "Unknown"
                    )}
                </p>
            </header>

            <div
                className="grid justify-center gap-2"
                style={{ gridTemplateColumns: "repeat(auto-fill, 200px)" }}
            >
                {photos.map(photo => (
                    <figure
                        key={photo.id}
                        onClick={()=>{setOpenImgUrl(photo.url); setOpenImg(true)}}
                        className="group relative cursor-pointer overflow-hidden rounded-xl border border-[rgb(47_51_54)] bg-white/[0.03] transition-all duration-200 hover:border-white"
                        style={{ width: 200, maxWidth: "100%" }}
                    >
                        <span
                            aria-hidden="true"
                            className="absolute right-2 top-2 z-10 rounded-md bg-black/80 p-1 opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100"
                        >
                            <Expand size={16} color="white" />
                        </span>
                        <img
                            src={photo.url}
                            alt={photo.title}
                            loading="lazy"
                            className="aspect-square w-full object-cover"
                        />
                        <figcaption className="p-3 text-sm text-gray-300">
                            {photo.title}
                        </figcaption>
                    </figure>
                ))}
            </div>
        </div>
    )
}
