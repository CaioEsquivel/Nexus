import { ArrowLeft, Expand, SquareX } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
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
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="relative flex min-w-0 flex-col gap-5 p-3 sm:p-4"
        >
            <AnimatePresence>
                {OpenImg && (
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-label="Photo preview"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setOpenImg(false)}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
                    >
                        <button
                            type="button"
                            onClick={() => setOpenImg(false)}
                            aria-label="Close photo preview"
                            className="absolute right-4 top-4 cursor-pointer rounded-lg p-2 text-white transition-colors hover:bg-white/10 hover:text-red-400 sm:right-8 sm:top-8"
                        >
                            <SquareX size={28} />
                        </button>
                        <motion.img
                            initial={{ scale: 0.96, y: 8 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.96, y: 8 }}
                            src={OpenImgUrl}
                            className="max-h-[85vh] max-w-full rounded-2xl object-contain shadow-[0_0_60px_rgba(255,255,255,0.04)] sm:max-w-[85vw]"
                            alt="Expanded album photo"
                            onClick={event => event.stopPropagation()}
                        />
                    </motion.div>
                )}
            </AnimatePresence>

            <button
                type="button"
                onClick={() => navigate(-1)}
                aria-label="Go back"
                className="m-2 w-fit cursor-pointer rounded-lg p-2 transition-colors hover:bg-white/10 sm:m-4"
            >
                <ArrowLeft color="white" size={26} />
            </button>

            <motion.header
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08, duration: 0.3 }}
                className="border-b border-[rgb(47_51_54)] pb-4"
            >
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
            </motion.header>

            <motion.div
                className="grid grid-cols-2 justify-center gap-2 sm:grid-cols-[repeat(auto-fill,minmax(180px,1fr))]"
                initial="hidden"
                animate="visible"
                variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.025 } } }}
            >
                {photos.map(photo => (
                    <motion.button
                        type="button"
                        key={photo.id}
                        onClick={() => { setOpenImgUrl(photo.url); setOpenImg(true) }}
                        aria-label={`Open photo: ${photo.title}`}
                        variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        whileHover={{ y: -2 }}
                        className="group relative block w-full min-w-0 cursor-pointer overflow-hidden rounded-xl border border-[rgb(47_51_54)] bg-white/[0.03] text-left transition-colors duration-200 hover:border-white"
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
                        <span className="block p-3 text-sm text-gray-300">
                            {photo.title}
                        </span>
                    </motion.button>
                ))}
            </motion.div>
        </motion.div>
    )
}
