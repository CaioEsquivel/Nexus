
import { Repeat2,Heart,ArrowLeft } from "lucide-react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { useState, useEffect } from "react";


export const PostId = ()=>{
    const {id} = useParams();

    interface Post{
        userId: number;
        id:number;
        title:string;
        body:string
    }

    interface Comments{
        postId:number;
        id:number;
        name:string;
        email:string;
        body:string;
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

    const [Comments,setComments] = useState<Comments[]>([])
    const [Post,setPost] = useState<Post | undefined>(undefined)
    const [Username,setUsername] = useState<string>('')
    const [userId,setUserId] = useState<number | null>(null)
    const [Likes, setLikes] = useState<Record<number, boolean>>({})
    const [Reposts, setReposts] = useState<Record<number, boolean>>({})
    const [IsLoading, setIsLoading] = useState<boolean>(true)

    const navigate = useNavigate()

    const handleLike = (postId: number) => {
        const updatedLikes = {
            ...Likes,
            [postId]: !Likes[postId],
        }

        setLikes(updatedLikes)
        localStorage.setItem('likes', JSON.stringify(updatedLikes))
    }

    const handleRepost = (postId: number) => {
        const updatedReposts = {
            ...Reposts,
            [postId]: !Reposts[postId],
        }

        setReposts(updatedReposts)
        localStorage.setItem('reposts', JSON.stringify(updatedReposts))
    }

    const fetchComment = async ()=>{
        const response = await fetch('https://jsonplaceholder.typicode.com/comments')
        const data:Comments[] = await response.json()
        const dataFilter = data?.filter((el:Comments)=>{
            return el.postId === Number(id)
        })
        setComments(dataFilter)    
    }
    const fetchUser = async (postUserId: number)=>{
        const response = await fetch('https://jsonplaceholder.typicode.com/users')
        const data:User[] = await response.json()
        const userName = data?.find((el)=>{
            return el.id === postUserId
        })

        setUsername(userName?.username ?? '')
        setUserId(userName?.id ?? null)
        
    }

    const fetchData = async ()=>{
        const response = await fetch('https://jsonplaceholder.typicode.com/posts')
        const data:Post[] = await response.json()
        const postFilter = data?.find((el)=>{
            return el.id === Number(id)
        })
        setPost(postFilter)
        if (postFilter) {
            await fetchUser(postFilter.userId)
        }
    }
    
    useEffect(()=>{
        const loadPostPage = async () => {
            try {
                await Promise.all([fetchComment(), fetchData()])
            } catch (error) {
                console.error(error)
            } finally {
                setIsLoading(false)
            }
        }

        void loadPostPage()
    },[id])
    useEffect(() => {
        setLikes(JSON.parse(localStorage.getItem('likes') ?? '{}'))
        setReposts(JSON.parse(localStorage.getItem('reposts') ?? '{}'))
    }, [])
    useEffect(()=>{
        window.scrollTo({
            top:0,
            behavior:'smooth'
        })
        
    },[])


    return(
        <>
        {IsLoading ? (
            <div className="flex gap-1 p-6 h-[50%] w-full items-center justify-center">
                <span className="w-2 h-2 bg-orange-500 rounded-full animate-bounce" />
                <span className="w-2 h-2 bg-orange-500 rounded-full animate-bounce [animation-delay:150ms]" />
                <span className="w-2 h-2 bg-orange-500 rounded-full animate-bounce [animation-delay:300ms]" />
            </div>
        ) : (
            <>
        <button
                type="button"
                onClick={() => navigate(-1)}
                aria-label="Go back"
                className="w-fit cursor-pointer rounded-lg p-2 transition-colors hover:bg-white/10 m-4"
            >
                <ArrowLeft color="white" size={26}  />
            </button>
        <article className="bg-transparent  border-b border-[rgb(47_51_54)] pt-6 pb-2 p-4  flex items-center gap-2">
            <Link to={`/user/${userId}`} className="p-2 cursor-pointer bg-orange-500 w-12 h-12 text-2xl self-start rounded-full flex items-center shrink-0 justify-center text-white font-bold ">
                {Username.charAt(0)}
            </Link>

            <div className="self-start w-full flex flex-col h-full justify-between " >
                {Username && (<Link to={`/user/${userId}`} className=" text-orange-500  font-bold cursor-pointer text-lg w-fit mb-2 relative after:content[''] after:absolute after:top-full after:left-0 after:h-px after:w-0 after:bg-orange-500 after:transition-all duration-300 hover:after:w-full">{Username}</Link>)}
                <h3 className="text-white font-bold text-2xl leading-6">{Post?.title}</h3>
                <p className="text-white font-regular text-md mt-1 ">{Post?.body}</p>

                <div className="flex  items-center justify-end gap-6">
                    <button onClick={() => Post && handleRepost(Post.id)} className="flex group cursor-pointer text-[rgb(191_199_205)] items-center gap-1 mt-4 hover:text-white transition-all duration-300">
                        <Repeat2 size="26px" className={`${Post && Reposts[Post.id] ? 'text-blue-400' : ''} group-hover:text-blue-400 transition-all duration-300`} />
                        <span>{Post && Reposts[Post.id] ? 1 : 0}</span>
                    </button>
                    <button onClick={() => Post && handleLike(Post.id)} className="group flex cursor-pointer text-[rgb(191_199_205)] items-center gap-1 mt-4 hover:text-white transition-all duration-300">
                        <Heart size="22px" className={`group-hover:text-red-400 group-hover:fill-red-400 transition-all duration-300 ${Post && Likes[Post.id] ? 'text-red-400 fill-red-400' : 'fill-transparent'}`} />
                        <span>{Post && Likes[Post.id] ? 1 : 0}</span>
                    </button>
                </div >
            </div>
        </article>
        <h2 className="text-white text-2xl py-2 px-4">Comments ({Comments.length})</h2>
        <div className="flex flex-col ">

            {Comments?.map((comment: Comments) => (
                <article key={comment.id} className="border-b border-[rgb(47_51_54)] p-4 flex gap-3">
                    <div className="p-2 bg-orange-500 w-10 h-10 text-2xl shrink-0 rounded-full flex items-center justify-center text-white font-bold">
                        {comment.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="self-start w-full">
                        <span className="text-white font-bold text-lg">{comment.name}</span>
                        <p className="text-[rgb(191_199_205)] bg-black/20 w-fit p-0.5 px-1 rounded-sm border border-[rgb(47_51_54)] text-sm">{comment.email}</p>
                        <p className="text-white text-lg mt-2">{comment.body}</p>
                    </div>
                </article>
            ))}


        </div>
            </>
        )}
        </>
    )
}