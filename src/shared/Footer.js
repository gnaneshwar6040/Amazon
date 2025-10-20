import { Link } from "react-router-dom"

function Footer(){

    return(
        <div className="container">
            <div className="row">
                <div className="card text-center">
                    <div className="card-body">
                        <h5 className="card-title">This Website is Develeped By Koppula Gnaneshwar Goud</h5>
                        <p className="card-text"> &copy; 2025 Amazon.com, Inc. or its affiliates</p>
                        
                    </div>
                    <div className="row mb-4">
                        <div className="col-4 mb-2">
                            <ul className="list-style-type">
                                <h6>Social</h6>
                                <Link to="#" className="text-decoration-none"><li><i className="bi bi-instagram text-primary"></i> Instagram</li></Link>
                                <Link to="#" className="text-decoration-none"><li><i className="bi bi-facebook text-primary"></i> Facebook</li></Link>
                                <Link to="#" className="text-decoration-none"><li><i className="bi bi-youtube text-primary"></i> YouTube</li></Link>
                                <Link to="#" className="text-decoration-none"><li><i className="bi bi-linkedin text-primary"></i> LinkedIN</li></Link>
                            </ul>
                        </div> 
                        <div className="col-4 mb-2">
                            <ul className="list-style-type">
                                <h6>Customer Service</h6>
                                <Link to="#" className="text-decoration-none"><li>Contact Us</li></Link>
                                <Link to="#" className="text-decoration-none"><li>Track Order</li></Link>
                                <Link to="#" className="text-decoration-none"><li>Return Order</li></Link>
                                <Link to="#" className="text-decoration-none"><li>Cancel Order</li></Link>
                            </ul>
                        </div> 
                        <div className="col-4 mb-2">
                            <ul className="list-style-type">
                                <h6>Online Shopping</h6>
                                <Link to="#" className="text-decoration-none"><li>Mens</li></Link>
                                <Link to="#" className="text-decoration-none"><li>Womens</li></Link>
                                <Link to="#" className="text-decoration-none"><li>Return</li></Link>
                                <Link to="#" className="text-decoration-none"><li>Cancel Order</li></Link>
                            </ul>
                        </div>
                    </div>
                
            </div>
        </div>
        </div>
        
    )

}

export default Footer