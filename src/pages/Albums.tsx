import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight,ExternalLink } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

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
    username: string
}

export const AlbumsPage = () => {
    const [albums, setAlbums] = useState<Album[]>([])
    const [users, setUsers] = useState<User[]>([])
    const [coverPhotos, setCoverPhotos] = useState<Record<number, Photo>>({})
    const [page, setPage] = useState(1)
    const [isLoading, setIsLoading] = useState(true)
    const [errorMessage, setErrorMessage] = useState<string | null>(null)
    const [coverErrorMessage, setCoverErrorMessage] = useState<string | null>(null)
    const albumsPerPage = 12

    useEffect(()=>{
        window.scrollTo({
            top:0,
            behavior:'smooth'
        })
        
    },[page])

    const totalPages = Math.ceil(albums.length / albumsPerPage)
    const startIndex = (page - 1) * albumsPerPage
    const visibleAlbums = albums.slice(startIndex, startIndex + albumsPerPage)

    useEffect(() => {
        const fetchAlbums = async () => {
            try {
                const [albumsResponse, usersResponse] = await Promise.all([
                    fetch("https://jsonplaceholder.typicode.com/albums"),
                    fetch("https://jsonplaceholder.typicode.com/users"),
                ])
                if (!albumsResponse.ok || !usersResponse.ok) {
                    throw new Error("Failed to load albums or users.")
                }

                const albumsData: Album[] = await albumsResponse.json()
                const usersData: User[] = await usersResponse.json()
                setAlbums(albumsData)
                setUsers(usersData)
            } catch (error) {
                console.error(error)
                setErrorMessage("Não foi possível carregar os álbuns.")
            } finally {
                setIsLoading(false)
            }
        }

        void fetchAlbums()
    }, [])

    useEffect(() => {
        const pageAlbums = albums.slice((page - 1) * albumsPerPage, page * albumsPerPage)
        if (pageAlbums.length === 0) return

        let cancelled = false
        const fetchCoverPhotos = async () => {
            try {
                const covers = await Promise.all(
                    pageAlbums.map(async album => {
                        const response = await fetch(
                            `https://jsonplaceholder.typicode.com/photos?albumId=${album.id}&_limit=1`
                        )
                        if (!response.ok) {
                            throw new Error(`Failed to load cover for album ${album.id}`)
                        }

                        const photos: Photo[] = await response.json()
                        return { albumId: album.id, photo: photos[0] }
                    })
                )

                if (cancelled) return

                setCoverPhotos(current => {
                    const updated = { ...current }
                    covers.forEach(({ albumId, photo }) => {
                        if (photo) updated[albumId] = photo
                    })
                    return updated
                })
                setCoverErrorMessage(null)
            } catch (error) {
                console.error(error)
                if (!cancelled) {
                    setCoverErrorMessage("Não foi possível carregar algumas capas.")
                }
            }
        }

        void fetchCoverPhotos()
        return () => {
            cancelled = true
        }
    }, [albums, page])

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

    return (
        <div className="flex min-w-0 flex-col gap-5 p-4 sm:p-6">
            <motion.header
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="border-b border-[rgb(47_51_54)] pb-4"
            >
                <h1 className="text-2xl font-bold text-white">Albums</h1>
                <p className="mt-1 text-sm text-gray-400">{albums.length} albums</p>
            </motion.header>

            {coverErrorMessage && (
                <p role="status" className="text-sm text-amber-400">{coverErrorMessage}</p>
            )}

            {albums.length === 0 ? (
                <p className="text-[rgb(191_199_205)]">No albums found.</p>
            ) : (
                <>
                    <motion.div
                        className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4"
                        initial="hidden"
                        animate="visible"
                        variants={{
                            hidden: {},
                            visible: { transition: { staggerChildren: 0.045 } },
                        }}
                    >
                        <AnimatePresence mode="popLayout">
                            {visibleAlbums.map(album => {
                            const coverPhoto = coverPhotos[album.id]
                            const owner = users.find(user => user.id === album.userId)

                            return (
                                <motion.div
                                    key={album.id}
                                    variants={{
                                        hidden: { opacity: 0, y: 14 },
                                        visible: { opacity: 1, y: 0 },
                                    }}
                                    transition={{ duration: 0.3, ease: "easeOut" }}
                                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                                >
                                <Link
                                    to={`/album/${album.id}`}
                                    className="group relative block h-full overflow-hidden rounded-xl border border-[rgb(47_51_54)] bg-white/3 transition duration-200 hover:-translate-y-1 hover:border-orange-500/60 hover:bg-white/6 focus-visible:outline-2 focus-visible:outline-orange-500"
                                >

                                    <span
                                        aria-hidden="true"
                                        className="absolute right-4 top-4 z-10 rounded-md bg-black/60 p-1 opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                                    >
                                        <ExternalLink color="white" />
                                    </span>
                                    <div className="aspect-4/3 overflow-hidden bg-white/5">
                                        {coverPhoto ? (
                                            <img
                                                src={coverPhoto.url}
                                                alt={`Cover photo for ${album.title}`}
                                                loading="lazy"
                                                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                                            />
                                        ) : (
                                            <div className="flex h-full items-center justify-center text-sm text-gray-500">
                                                Loading cover...
                                            </div>
                                        )}
                                    </div>
                                    <div className="p-4">
                                        <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-orange-400">
                                            Album {album.id} · @{owner?.username ?? "Unknown"}
                                        </p>
                                        <h2 className="line-clamp-2 font-semibold text-white group-hover:text-orange-300">
                                            {album.title}
                                        </h2>
                                        <p className="mt-3 text-sm text-gray-400">
                                            View album <span aria-hidden="true">→</span>
                                        </p>
                                    </div>
                                </Link>
                                </motion.div>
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
                                className="border border-[rgb(47_51_54)] p-1 text-white transition-colors hover:bg-[rgb(47_51_54)] disabled:cursor-not-allowed disabled:bg-[rgb(47_51_54)]"
                            >
                                <ChevronsLeft />
                            </button>
                            <button
                                type="button"
                                aria-label="Previous page"
                                disabled={page <= 1}
                                onClick={() => setPage(current => Math.max(1, current - 1))}
                                className="border border-[rgb(47_51_54)] p-1 text-white transition-colors hover:bg-[rgb(47_51_54)] disabled:cursor-not-allowed disabled:bg-[rgb(47_51_54)]"
                            >
                                <ChevronLeft />
                            </button>
                            <button
                                type="button"
                                aria-label="Next page"
                                disabled={page >= totalPages}
                                onClick={() => setPage(current => Math.min(totalPages, current + 1))}
                                className="border border-[rgb(47_51_54)] p-1 text-white transition-colors hover:bg-[rgb(47_51_54)] disabled:cursor-not-allowed disabled:bg-[rgb(47_51_54)]"
                            >
                                <ChevronRight />
                            </button>
                            <button
                                type="button"
                                aria-label="Last page"
                                disabled={page >= totalPages}
                                onClick={() => setPage(totalPages)}
                                className="border border-[rgb(47_51_54)] p-1 text-white transition-colors hover:bg-[rgb(47_51_54)] disabled:cursor-not-allowed disabled:bg-[rgb(47_51_54)]"
                            >
                                <ChevronsRight />
                            </button>
                        </div>
                        <p className="text-white">
                            Page: <span className="font-bold">{page}</span> / {totalPages}
                        </p>
                    </motion.div>
                </>
            )}
        </div>
    )
}
