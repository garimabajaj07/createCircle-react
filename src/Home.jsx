export default function Home({createCircle}){
   
    return(
        <>
        <div onClick={(e)=>
            {createCircle(e)}} 
            className="homescreen">
                
        </div>
        </>
    )
}