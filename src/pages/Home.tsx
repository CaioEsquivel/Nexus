import { UserRound,MessageCircle,Repeat2,Heart,ChevronRight,ChevronLeft,ChevronsLeft,ChevronsRight } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { useEffect, useState } from "react"
import { Link, useSearchParams } from "react-router-dom";

export const Home = ()=>{
    const [searchParams, setSearchParams] = useSearchParams()
    const searchTerm = (searchParams.get("q") ?? "").trim().toLowerCase()

    interface Comments{
        postId:number;
        id:number;
        name:string;
        email:string;
        body:string;
    }
    
    interface Post{
        userId: number;
        id:number;
        title:string;
        body:string
    }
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

    const readCachedPosts = (): Post[] | null => {
        const cachedPosts = sessionStorage.getItem("randomPosts")
        if (!cachedPosts) {
            return null
        }

        const parsedPosts: unknown = JSON.parse(cachedPosts)
        if (!Array.isArray(parsedPosts)) {
            sessionStorage.removeItem("randomPosts")
            return null
        }

        return parsedPosts as Post[]
    }
    
    
    const [PostComplete,setPostComplete] = useState<Post[]>([])
    const [Users,setUsers] = useState<User[]>([])
    const [Comments,setComments] = useState<Comments[]>([])

    const [Likes, setLikes] = useState<Record<number, boolean>>({})
    const [Reposts, setReposts] = useState<Record<number, boolean>>({})
    const[IsLoading,setIsLoading] = useState<boolean>(true)

    const filteredPosts = PostComplete.filter(post =>
        `${post.title} ${post.body}`.toLowerCase().includes(searchTerm)
    )

    const [Page,setPage] = useState<number>(1)
    const postsPerPage:number = 10;
    
    const TotalPage:number = Math.ceil(filteredPosts.length / postsPerPage);
    
    const startIndex:number = (Page - 1) * postsPerPage;
    const endIndex:number = startIndex + postsPerPage;
    
    const LimitedPost:Post[] = filteredPosts.slice(startIndex, endIndex);

    const handleLike = (postId: number) => {
        setLikes(prev => {
            const updatedLikes = {
                ...prev,
                [postId]: !prev[postId]

            }

            localStorage.setItem('likes',JSON.stringify(updatedLikes))

            return updatedLikes
        })
        
    }

    const handleRepost = (postId: number) => {
        setReposts(prev => {
            const updatedReposts = {
                ...prev,
            [postId]: !prev[postId]
            }
            
            localStorage.setItem('reposts', JSON.stringify(updatedReposts))
            
            return updatedReposts
        })
    }

    
    const fetchPost = async ()=>{
        const cachedPosts = readCachedPosts()
        if (cachedPosts) {
            setPostComplete(cachedPosts)
            return
        }

        const response = await fetch('https://jsonplaceholder.typicode.com/posts')
        const data: Post[] = await response.json()

        const postsSavedDuringFetch = readCachedPosts()
        if (postsSavedDuringFetch) {
            setPostComplete(postsSavedDuringFetch)
            return
        }

        const shuffledPosts = [...data]
        for (let i = shuffledPosts.length - 1; i > 0; i--) {
            const randomIndex = Math.floor(Math.random() * (i + 1))
            const currentPost = shuffledPosts[i]
            shuffledPosts[i] = shuffledPosts[randomIndex]
            shuffledPosts[randomIndex] = currentPost
        }

        sessionStorage.setItem("randomPosts", JSON.stringify(shuffledPosts))
        setPostComplete(shuffledPosts)
        console.log(data);
    }

    const fetchUsers = async ()=>{
        const response = await fetch('https://jsonplaceholder.typicode.com/users')
        const data = await response.json()
        setUsers(data)
        console.log(data);
        
    }
    const fetchComments = async ()=>{
        const response = await fetch('https://jsonplaceholder.typicode.com/comments')
        const data:Comments[] = await response.json()
        setComments(data)
        console.log(data);
        
    }

    const fetchData = async (): Promise<void> => {
        try {
            setIsLoading(true);

            await Promise.all([
                fetchPost(),
                fetchUsers(),
                fetchComments()
            ]);

        } catch (error) {
            console.error(error);

        } finally {
            setIsLoading(false);
        }
    };
    
    useEffect(()=>{
        setPage(1)
    },[searchTerm])

    useEffect(()=>{
        
        fetchData()
        console.log(LimitedPost);
        setReposts(JSON.parse(localStorage.getItem('reposts') ?? '{}'))
        setLikes(JSON.parse(localStorage.getItem('likes') ?? '{}'))
        
    },[])
    console.log(IsLoading);
    
    
    useEffect(()=>{
        window.scrollTo({
            top:0,
            behavior:'smooth'
        })
        
    },[Page])
    return(
        <>

                {IsLoading ? (<div className="flex gap-1 p-6 h-[50%] w-full items-center justify-center">
                                <span className="w-2 h-2 bg-orange-500 rounded-full animate-bounce" />
                                <span className="w-2 h-2 bg-orange-500 rounded-full animate-bounce [animation-delay:150ms]" />
                                <span className="w-2 h-2 bg-orange-500 rounded-full animate-bounce [animation-delay:300ms]" />
                            </div>):(
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35 }}
                        className="flex min-w-0 flex-col gap-3"
                    >
                        <motion.article
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.08, duration: 0.3 }}
                            className="flex h-fit w-full items-center gap-3 px-3 pt-5 sm:px-4 sm:pt-8"
                        >

                    <div className="rounded-full bg-white p-1 w-10 h-10 shrink-0 flex items-center justify-center">
                        <UserRound color="black" size="28px"/>
                    </div>

                    <input
                        type="text"
                        placeholder="What's on your mind?"
                        className="min-w-0 flex-1 rounded-full border border-[rgb(47_51_54)] bg-white/10 p-3 text-white focus:outline-0"
                    />
                    <button className="cursor-pointer rounded-full bg-white px-4 py-3 font-bold text-[rgb(21_19_15)] transition-all duration-300 hover:bg-white/90">Post</button>

                        </motion.article>

                        {filteredPosts.length === 0 && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-start gap-3 p-4 text-[rgb(191_199_205)] sm:p-6">
                                <p>{searchTerm ? "No posts match your search." : "No posts available."}</p>
                                {searchTerm && (
                                    <button
                                        type="button"
                                        onClick={() => setSearchParams(params => {
                                            params.delete("q")
                                            return params
                                        })}
                                        className="rounded-lg bg-orange-500 px-4 py-2 font-semibold text-white transition-colors hover:bg-orange-400"
                                    >
                                        Clear search
                                    </button>
                                )}
                            </motion.div>
                        )}

                        <motion.div
                            className="grid min-w-0 grid-cols-1 gap-3 p-3 sm:p-4 xl:grid-cols-2"
                            initial="hidden"
                            animate="visible"
                            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.045 } } }}
                        >
                            <AnimatePresence mode="popLayout">
                            {LimitedPost?.map(post=>(
                                <motion.article
                                    className="flex min-w-0 items-center gap-2 border border-[rgb(47_51_54)] bg-transparent p-3 sm:p-4"
                                    key={post.id}
                                    variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
                                    transition={{ duration: 0.3, ease: "easeOut" }}
                                    exit={{ opacity: 0, y: -8 }}
                                >
                                    <Link to={`user/${Users?.find(el=>el.id === post.userId)?.id}`} className="p-2 cursor-pointer bg-orange-500 w-10 h-10 self-start rounded-full flex items-center shrink-0 justify-center text-white font-bold ">
                                        {Users?.find(el=>el.id === post.userId)?.username.charAt(0) ?? '</>'}
                                    </Link>

                                    <div className="self-start flex flex-col h-full justify-between">
                                        <Link to={`user/${Users?.find(el=>el.id === post.userId)?.id}`} className=" text-orange-500 font-bold cursor-pointer w-fit mb-2 relative after:content[''] after:absolute after:top-full after:left-0 after:h-px after:w-0 after:bg-orange-500 after:transition-all duration-300 hover:after:w-full">{Users?.find(el=>el.id === post.userId)?.username ?? 'Usuário não encontrado'}</Link>
                                        <h3 className="text-xl font-bold leading-6 text-white">{post.title}</h3>
                                        <p className="mt-1 break-words text-sm text-white">{post.body}</p>

                                        <div className="flex  items-center justify-start gap-6">

                                            <Link to={`/post/${post.id}`} className="flex cursor-pointer text-[rgb(191_199_205)] items-center gap-1 mt-4 hover:text-white transition-all duration-300 "><MessageCircle size="22px"/> <span>{Comments?.filter((el)=>el.postId === post.id).length}</span></Link>

                                            <button onClick={()=>{handleRepost(post.id)}} 

                                                className={`flex group cursor-pointer text-[rgb(191_199_205)] items-center gap-1 mt-4 hover:text-white transition-all duration-300  `}>
                                                
                                                <Repeat2 size="26px" className={`${Reposts[post.id] === true?'text-blue-400':''} group-hover:text-blue-400 transition-all duration-300`}/> 
                                                
                                                <span>{Reposts[post.id] ? 1 : 0}</span>
                                            
                                            </button>

                                            <button onClick={()=>handleLike(post.id)} className="group flex cursor-pointer text-[rgb(191_199_205)] items-center gap-1 mt-4 hover:text-white transition-all duration-300"><Heart size="22px" className={`group-hover:text-red-400 group-hover:fill-red-400 transition-all duration-300 ${Likes[post.id] == true ? 'text-red-400 fill-red-400' : 'fill-transparent'}`} /> <span>{Likes[post.id] ? 1 : 0}</span></button>

                                        </div >
                                    </div>
                                </motion.article>
                                
                            ))}
                            </AnimatePresence>
                        </motion.div>

                        {filteredPosts.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex flex-col items-center gap-2 pb-4"
                        >
                            <div className="flex gap-1">

                                <button onClick={():void=>setPage((n:number)=>n>1?n=1:n)} className={`${Page<=1?'bg-[rgb(47_51_54)] cursor-not-allowed':'bg-transparent cursor-pointer'} p-1 text-white border border-[rgb(47_51_54)]  transition-all duration-300  hover:bg-[rgb(47_51_54)] `}><ChevronsLeft /></button>

                                <button onClick={():void=>setPage((n:number)=>{return n >1? n-1 : n})} className={`${Page<=1?'bg-[rgb(47_51_54)] cursor-not-allowed':'bg-transparent cursor-pointer'} p-1 text-white border border-[rgb(47_51_54)]  transition-all duration-300  hover:bg-[rgb(47_51_54)] `}><ChevronLeft /></button>

                                <button onClick={():void=>{setPage((n:number)=>n<TotalPage ? n+1 : n)}} className={`${Page>=TotalPage?'bg-[rgb(47_51_54)] cursor-not-allowed':'bg-transparent cursor-pointer'} p-1 text-white border border-[rgb(47_51_54)]  transition-all duration-300  hover:bg-[rgb(47_51_54)] `}><ChevronRight /></button>

                                <button onClick={():void=>setPage((n:number)=>n<TotalPage?n=TotalPage:n)} className={`${Page>=TotalPage?'bg-[rgb(47_51_54)] cursor-not-allowed':'bg-transparent cursor-pointer'} p-1 text-white border border-[rgb(47_51_54)]  transition-all duration-300  hover:bg-[rgb(47_51_54)] `}><ChevronsRight /></button>
                            </div>

                            <p className="text-white ">Page: <span className="font-bold">{Page}</span> / {TotalPage}</p>
                            
                        </motion.div>
                        )}
                    </motion.div>

                )}
        </>
    )
}