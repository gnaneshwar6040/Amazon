import Footer from "../shared/Footer"
import NavBar from "../shared/NavBar"

function Product({data}){



    function handleClick(){
        
    }

    return(
            <div className="container">
                <NavBar/>
                    <div className="card mb-4 " >
                    <div className="row g-0">
                            <div className="col-md-4 card text-white bg-light  mb-3">
                                <a href={"/product/" + data.id} target="_blank"><img src={data.thumbnail} className="img-fluid rounded-start amazon-pointer" alt="..."/></a>
                            </div>
                    <div className="col-md-8">
                    <div className="card-body ">
                            <a href={"/product/" + data.id} target="_blank"><h5 className="card-title amazon-pointer">{data.title}</h5></a>
                            <p className="card-text">{data.description}</p>
                            <p className="card-text"><i className="bi bi-currency-rupee"></i>{data.price}</p>
                            <p className="card-text">{data.rating}</p>
                            <button className="btn btn-primary">Add to cart</button>
                
                    </div>
            </div>
        </div>
        </div>
<Footer/>
</div>
    )
}

export default Product