import { UserRound,MessageCircle,Repeat2,Heart,ChevronRight,ChevronLeft,ChevronsLeft,ChevronsRight } from "lucide-react"
import { useEffect, useState } from "react"
import { Link, useSearchParams } from "react-router-dom";

export const Home = ()=>{
    const [searchParams] = useSearchParams()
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
                    <>
                        <article className="w-full flex flex-row items-center h-fit p-2 pt-8 px-4 gap-3">

                    <div className="rounded-full bg-white p-1 w-10 h-10 shrink-0 flex items-center justify-center">
                        <UserRound color="black" size="28px"/>
                    </div>

                    <input
                        type="text"
                        placeholder="What's on your mind?"
                        className="bg-white/10 focus:outline-0 text-white border-[rgb(47_51_54)] border p-3 rounded-full flex-1 min-w-0 "
                    />
                    <button className="hover:bg-white/90 transition-all duration-300 cursor-pointer bg-white p-3 px-4 rounded-full font-bold text-[rgb(21_19_15)] ">Post</button>

                        </article>

                        {filteredPosts.length === 0 && (
                            <p className="p-6 text-[rgb(191_199_205)]">
                                {searchTerm ? "No posts match your search." : "No posts available."}
                            </p>
                        )}

                        <div className="grid grid-cols-[repeat(auto-fit,minmax(400px,1fr))]  ">
                            {LimitedPost?.map(post=>(
                                <article className="bg-transparent  border border-[rgb(47_51_54)] p-4  flex items-center gap-2" key={post.id}>
                                    <Link to={`user/${Users?.find(el=>el.id === post.userId)?.id}`} className="p-2 cursor-pointer bg-orange-500 w-10 h-10 self-start rounded-full flex items-center shrink-0 justify-center text-white font-bold ">
                                        {Users?.find(el=>el.id === post.userId)?.username.charAt(0) ?? '</>'}
                                    </Link>

                                    <div className="self-start flex flex-col h-full justify-between">
                                        <Link to={`user/${Users?.find(el=>el.id === post.userId)?.id}`} className=" text-orange-500 font-bold cursor-pointer w-fit mb-2 relative after:content[''] after:absolute after:top-full after:left-0 after:h-px after:w-0 after:bg-orange-500 after:transition-all duration-300 hover:after:w-full">{Users?.find(el=>el.id === post.userId)?.username ?? 'Usuário não encontrado'}</Link>
                                        <h3 className="text-white font-bold text-xl leading-6">{post.title}</h3>
                                        <p className="text-white font-regular mt-1 text-sm">{post.body}</p>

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
                                </article>
                                
                            ))}
                        </div>

                        {filteredPosts.length > 0 && (
                        <div className="flex flex-col gap-2 items-center">
                            <div className="flex gap-1">

                                <button onClick={():void=>setPage((n:number)=>n>1?n=1:n)} className={`${Page<=1?'bg-[rgb(47_51_54)] cursor-not-allowed':'bg-transparent cursor-pointer'} p-1 text-white border border-[rgb(47_51_54)]  transition-all duration-300  hover:bg-[rgb(47_51_54)] `}><ChevronsLeft /></button>

                                <button onClick={():void=>setPage((n:number)=>{return n >1? n-1 : n})} className={`${Page<=1?'bg-[rgb(47_51_54)] cursor-not-allowed':'bg-transparent cursor-pointer'} p-1 text-white border border-[rgb(47_51_54)]  transition-all duration-300  hover:bg-[rgb(47_51_54)] `}><ChevronLeft /></button>

                                <button onClick={():void=>{setPage((n:number)=>n<TotalPage ? n+1 : n)}} className={`${Page>=TotalPage?'bg-[rgb(47_51_54)] cursor-not-allowed':'bg-transparent cursor-pointer'} p-1 text-white border border-[rgb(47_51_54)]  transition-all duration-300  hover:bg-[rgb(47_51_54)] `}><ChevronRight /></button>

                                <button onClick={():void=>setPage((n:number)=>n<TotalPage?n=TotalPage:n)} className={`${Page>=TotalPage?'bg-[rgb(47_51_54)] cursor-not-allowed':'bg-transparent cursor-pointer'} p-1 text-white border border-[rgb(47_51_54)]  transition-all duration-300  hover:bg-[rgb(47_51_54)] `}><ChevronsRight /></button>
                            </div>

                            <p className="text-white ">Page: <span className="font-bold">{Page}</span> / {TotalPage}</p>
                            
                        </div>
                        )}
                    </>

                )}
        </>
    )
}