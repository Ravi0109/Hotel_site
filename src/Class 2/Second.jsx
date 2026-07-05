import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"

export default function FormHandlingManual() {
    const [formData, setFormData] = useState({
        name: "",
        email: ""
    })

    function handleInputChange(e) {
        setFormData({
            ...formData, 
            [e.target.name]: e.target.value // add the new data in each key.
        })
    }

    
    function handleSubmit(e) {
        e.preventDefault();
        console.log(formData)
    }
    return (
        <>
            <h1>Form</h1>
            <form action="" onSubmit={handleSubmit}>
                <label htmlFor="">Name :</label>
                <input type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                />
                <br />
                <label htmlFor="">Email :</label>
                <input type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                />
                <br />
                <input type="submit" />
            </form>
        </>
    )
}

export function FormHandlingPackage() {
    // package install : react-hook-form

    const{
        register, // handles input data
        reset,
        handleSubmit, // handles form data , it has preventDefault in built.
        formState:{errors}
    }=useForm()

    function handleData(data){
        console.log(data);
        reset()
    }

    return (
        <>
            <h1>Form</h1>
            <form action="" onSubmit={handleSubmit(handleData)}>
                <label htmlFor="">Name :</label>
                <input type="text"
                {...register("fullname",
                    {required:true,
                        maxLength:{value:10,message:"Maximum 10 Characters are allowed"},
                        minLength:{value:5,message:"Minimum 5 Characters Needed"}
                    }
                )}
                />
                {
                    errors.fullname && <span>{errors.fullname.message}</span>
                }
                <br />
                <label htmlFor="">Email :</label>
                <input type="email"
                {...register("email",
                    {required:true,   
                    }
                )}
                />
                <br />
                <input type="submit" />
            </form>
        </>
    )
}

export function UseEffect(){
    const[count,setCount]=useState(0);
    const[count1,setCount1]=useState(10);
    // UseEffect : It is a hook of react which handles the side effects of the UI.
    // This has 3 use cases:
    // useEffect(callback,dependency)

    // Use case 1: Withot any dependency --> It will create an effect on each render of a page.
    // useEffect(()=>{
    //     console.log("Use Case 1")
    // })

    // Use Case 2: With Empty Array : It will run only on the first refresh
    // useEffect(()=>{
    //     console.log("Use Case 2")
    // },[])

    // Use Case 3: With Dependency : It will only run when their is change in the dependency.
    // useEffect(()=>{
    //     console.log("Use Case 3")
    // },[count])
    return(
        <>
            <h1>Use Effect</h1>

            <div>
                <button onClick={()=>{setCount(count+1)}}>Increase Count</button>
                <button onClick={()=>{setCount1(count1+1)}}>Increase Count1</button>
            </div>
        </>
    )
}

export function ProductsListings(){
   

    // return(
    //     <h1 style={{
    //         color:"red",
    //         fontSize:"50px"
    //     }}>
    //         THIS IS NEW FILE
    //     </h1>
    // )


    const PAGE_SIZE=33;
    const [current,setCurrent]=useState(0);
    const [totalCount,setTotalCount]=useState(0);
    const [data,setData]=useState([]);
    const [loading,setLoading]=useState(true);

    const url=`https://demohotelsapi.pythonanywhere.com/hotels?limit=${PAGE_SIZE}&skip=${PAGE_SIZE*current}`;

    async function dataFetch(){
        try{
            setLoading(true);
            const res=await fetch(url);
            const hotelsData=await res.json();
            setTotalCount(hotelsData.count);
            setData(hotelsData.data);
        }catch(err){
            console.log(err);
        }finally{
            setLoading(false);
        }
    }

    useEffect(()=>{dataFetch()},[current]);

    const totalPages=Math.ceil(totalCount/PAGE_SIZE);

    const pages=[];
    if(totalPages<=7){
        for(let i=0;i<totalPages;i++) pages.push(i);
    }else{
        pages.push(0);
        if(current>2) pages.push("...");
        for(let i=Math.max(1,current-1);i<=Math.min(totalPages-2,current+1);i++) pages.push(i);
        if(current<totalPages-3) pages.push("...");
        pages.push(totalPages-1);
    }

    if(loading) return <h2>Loading...</h2>;

    return(
        <>
        <h3 style={{textAlign:"center"}}>
            Showing {current*PAGE_SIZE+1} - {Math.min((current+1)*PAGE_SIZE,totalCount)} of {totalCount} Hotels
        </h3>

        <div style={{display:"flex",flexDirection:"column",gap:"30px"}}>
            {data.map((el,index)=>(
                <Product
                    key={el.id||index}
                    name={el.name}
                    thumbnail={el.thumbnail}
                    des={el.description}
                    location={el.location}
                    rating={el.rating}
                    price={el.price}
                />
            ))}
        </div>

        <div style={{display:"flex",justifyContent:"center",alignItems:"center",gap:"8px",margin:"40px 0",flexWrap:"wrap"}}>
            <button disabled={current===0} onClick={()=>setCurrent(current-1)}>◀ Previous</button>

            {pages.map((page,index)=>(
                page==="..." ?
                <span key={"e"+index} style={{padding:"0 8px"}}>...</span> :
                <button
                    key={page}
                    onClick={()=>setCurrent(page)}
                    style={{
                        padding:"10px 16px",
                        borderRadius:"8px",
                        border:"1px solid #888",
                        cursor:"pointer",
                        fontWeight:"bold",
                        backgroundColor:current===page?"#2563eb":"white",
                        color:current===page?"white":"black"
                    }}>
                    {page+1}
                </button>
            ))}

            <button disabled={current===totalPages-1} onClick={()=>setCurrent(current+1)}>Next ▶</button>
        </div>
        </>
    )
}

export function Product({name,thumbnail,des,location,rating,price}){
    return(
        <div style={{display:"flex",gap:"20px",border:"2px solid white",padding:"30px",borderRadius:"30px"}}>
            <div>
                <img width="300px" height="250px"  src={thumbnail} alt="" />
            </div>
            <div style={{display:"flex",gap:"20px",flexDirection:"column",textAlign:"left"}}>
                <h2>{name}</h2>
                <p>{des.slice(0,200)}...</p>
                <div style={{display:"flex",justifyContent:"space-between"}}>
                    <p>Location : {location}</p>
                    <p><StarRating rating={rating}/></p>
                </div>
                <div style={{display:"flex",justifyContent:"space-between"}}>
                    <p>Price :{price}</p>
                    <button style={{backgroundColor:"white",color:"black",border:"none",padding:"10px 20px"}}>Move to WishList</button>
                </div>
            </div>
        </div>
    )
}

import { IoStarSharp } from "react-icons/io5";
function StarRating({rating}){
    let stars=[];
    for(let i=1;i<=Math.ceil(rating);i++){
        stars.push(<IoStarSharp key={i} color="yellow"/>)
    }

    return stars;
}