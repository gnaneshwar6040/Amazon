import { useParams } from "react-router-dom"
import NavBar from "../shared/NavBar"
import Footer from "../shared/Footer"
import { useEffect, useState } from "react"
import axios from "axios"
import { toast, ToastContainer } from "react-toastify"
import { getLoggedInUserId } from "../utils/utils"

function SingleProduct(){

    const {productId} = useParams()
    const [productData , setProductData] = useState(null)
    const [quantity, setquantity] = useState(1)
    const [mainImage , setMainImage] = useState("")
    useEffect ( () => {

        const getProductData = async() =>{
            let apiResponse = await axios.get("https://dummyjson.com/products/" + productId)
            console.log(apiResponse)
            setProductData({...apiResponse.data})
            setMainImage(apiResponse.data.images[0])
        }
        getProductData()
    },[])

    const addToCart = async () =>{
        console.log(productId, quantity)
        if(quantity <= productData.stock){
            let userId = getLoggedInUserId()
            let product = {
                id : productId , quantity : quantity
            }
            let products =[]
            products.push(product)

            try {
                let apiResponse = await axios.post('https://dummyjson.com/carts/add', {userId : 1 , products : products})
                toast.success("product succesfully added to card",{position : "top-center"})


            } catch (error) {
                toast.error(error.message, {position : "top-center"})
            }

            // toast.success("product succesfully added to card",{position : "top-center"})
            console.log("Api called successfully", userId , product)
        }else{
            toast.error("stock is not avilable",{position : "top-center"})
            console.log("stock not")
        }
    }


    return(
         <div>
            <NavBar/>
            <div className="container mt-4">
                <div className="row">   
             <div className="col-6">
                {
                    productData != null &&
                    <div className="row">
                        {
                            
                            productData.images.map((image,i) =>(
                            <div className="col-3" key={i}>
                                <img src={image} className="img-thumbnail" onMouseOver={e => setMainImage(image)}/>
                            </div>
                        ))
                        }
``
                    </div>
                }
                {
                    productData != null &&
                    <div>
                        <img src={mainImage} className="image-fluid" height="500px"/>
                    </div>
                }
             </div>
             <div className="col-3">
                {productData != null && <h1>{productData.title}</h1>}
                <div>
                    <h1><i className="bi bi-star-fill">{productData?.rating}</i></h1>
                    <h2><i className="bi bi-currency-rupee">{productData?.price}</i></h2>
                </div>
             </div>

             <div className="col-3">
                    <div className="card">
                        <div className="card-body">
                            <h5>Add to cart</h5>
                            <select className="form-control mt-2" onChange={ e => setquantity(e.target.value)}>
                                <option value="1">1</option>
                                <option value="2">2</option>
                                <option value="3">3</option>
                                <option value="4">4</option> 
                                <option value="5">5</option>
                                <option value="60">60</option>
                            </select>
                            <button className="btn btn-warning mt-3 form-control" onClick={e => addToCart()}>Add to cart</button>
                        </div>
                    </div>
                </div>
            </div>
            </div>
            <ToastContainer/>
            <Footer/>
        </div>
    )
}

export default SingleProduct