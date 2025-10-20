import { useEffect, useState } from "react"
import Footer from "../shared/Footer"
import NavBar from "../shared/NavBar"
import { getLoggedInUserId } from "../utils/utils"
import axios from "axios"
import { toast, ToastContainer } from "react-toastify"

function Cart(){

    const [cartData, setcartData] = useState([])

    useEffect ( () =>{

        const getCartData = async() =>{
            try {
                let userId = 6 //getLoggedInUserId()
                let apiResponse = await axios.get("https://dummyjson.com/carts/user/" + userId)
                console.log(apiResponse.data.total)
                // toast.success("Products successfully added to cart", {position: "top-center"})
                setcartData([...apiResponse.data.carts])
            } catch (error) {
                toast.error(error.message)
            }
        }
        getCartData()
    },[])

    const UpdateCardData = async(ApiData) =>{
        try {
            let apiResponse = await axios.put("https://dummyjson.com/carts/1", ApiData)
        } catch (error) {
            toast.error(error.message)
        }

    }

    const IncreaseQuantity = async (product,j,cart,i) =>{
        let newQuantity = product.quantity + 1
        let tempCartData = [...cartData]
        tempCartData[i]["products"][j].quantity = newQuantity
        setcartData([...tempCartData])

         let ApiData = {
            merge : true,
            products : [{
                id : product.id,
                quantity : newQuantity,
            }]
        }

        UpdateCardData(ApiData)
    }

    const DecreaseQuantity = (product,j,cart,i) =>{
        let newQuantity = product.quantity - 1
        if(newQuantity > 0){
            let tempCartData = [...cartData]
        tempCartData[i]["products"][j].quantity = newQuantity
        setcartData([...tempCartData])
        }

        let ApiData = {
            merge : true,
            products : [{
                id : product.id,
                quantity : newQuantity,
            }]
        }
        UpdateCardData(ApiData)
    }

    const calculateQunantityAndPrice = (products) =>{
        let TotalQuantity = 0
        let TotalPrice = 0
        products.forEach( (product) =>{
            let tempTotalPrice = product.quantity * product.price
            TotalPrice = TotalPrice + tempTotalPrice
            TotalQuantity = TotalQuantity + product.quantity
        })
        console.log(TotalQuantity , TotalPrice)
        return "(" + TotalQuantity + " Items" + ") : " + TotalPrice 
    }

    const handlePayment = async() =>{

    }


    return(
        <div>
            <NavBar/>
            <div className="container mt-4">
                <div className="row">
                    <div className="col-8">
                        {
                            cartData.map( (cart,i) =>(
                                <div className="card-body" key={i}>
                                    <div className="row">
                                       <div className="card">
                                        {
                                            cart.products.map( (product,j) =>(
                                                <div className="row border-bottom pb-3 pt-3">
                                                     <div className="col-2 ">
                                                        <img src={product.thumbnail} className="img-fluid"/> 
                                                     </div>
                                                    <div className=" col-8 card-body col-5">
                                                        <div className=" card-title"><h3>{product.title}</h3></div>
                                                    <div className="card-text"><h5>{product.price}</h5></div>
                                                    <div>
                                                        
                                                            <button className="btn btn-light" onClick={e => DecreaseQuantity(product,j,cart,i)}><strong>-</strong></button> 
                                                            <span> {product.quantity} </span>
                                                            <button className="btn btn-light" onClick={ e => IncreaseQuantity(product,j,cart,i)}><strong>+ </strong></button>
                                                
                                                        <a href="#" className="card-link">Delete</a>
                                                        <a href="#" className="card-link">save for later</a>
                                                    </div>
                                                    
                                                    </div>
                                                    <div className="col-2 text-end">
                                                        <span class="badge text-bg-danger">Limited time deal</span>
                                                        <strong><i className="bi bi-currency-rupee"></i>{product.price}</strong>
                                                    </div>
                                                </div>
                                            ))
                                        }
                                         <div className="mt-3 mb-3 text-end">
                                            <strong>
                                                SubTotal { calculateQunantityAndPrice(cart.products) }
                                                <div className="mt-2"><button className="btn btn-primary rounded-pill" onClick={ e => handlePayment()}>Buy Now</button></div>
                                            </strong>
                                        </div>
                                       </div>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                    <div className="col-4">

                    </div>
                </div>

            </div>
            <Footer/>
            <ToastContainer/>
            <Footer/>
        </div>
    )
}

export default Cart