import { useEffect, useState } from "react";
import Footer from "../shared/Footer"
import NavBar from "../shared/NavBar"
import axios from "axios";
import Product from "./product";

function Search(){
    let searchKeyword = " ";
    let queryParams = new URLSearchParams(window.location.search)
    // console.log(queryParams);
    searchKeyword = queryParams.get("keyword")
    // console.log(searchKeyword)

    const [products , setproducts] = useState([])

    useEffect( () => {
        const getProductsData = async () =>{
            // let apiResponse = await axios.get('https://dummyjson.com/products/search?q=' + searchKeyword)
               let apiResponse = await axios.get('https://dummyjson.com/products/search?q=iphone')
               setproducts(apiResponse.data.products)

            console.log(apiResponse)
        }
        getProductsData()

    },[])



    return(
        <div className="container">
            <NavBar/>
            <div className="row">
              <div className="col-3"></div>
              <div className="col-6 mt-3">
                {
                    products.map( (product, i) =>(
                     <Product data={product}/>
                    ))
                }
              </div>
            </div>
            <Footer/>
        </div>
    )
}
export default Search