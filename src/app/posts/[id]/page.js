export async function generateMetadata({params}) {
    const {id}=await params;
    return {
        title:`Post ${id} - My Blog`,
        description: `This is the description for the post ${id}`,
    } 
}

export default async function PostDetails({params}) {
    const {id} = await params;
    return(
        <div>
            <h1>Post Details</h1>
            <h2>Post Id : {id}</h2>
            <p>Welcome to post {id}</p>
        </div>
    )
    
}