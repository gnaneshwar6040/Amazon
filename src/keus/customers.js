import { useEffect, useMemo, useState } from "react"
import NavBar from "../shared/NavBar"
import Footer from "../shared/Footer"

function Customers(){
        let [clientName , setclientName] = useState(["Vanga Ravi", "Rohit Reddy", "Pavan Reddy", "Saraswathi" ,"Rakesh"," Raja Reddy", "Malla Reddy", "Srinivas Gupta", "Brahma Reddy", "Atchi Reddy"])
        // let customerNames= ["gnaneshwar","suresh","ravi","prasad"]
        let [searchName, setsearchName] = useState("")

        let customersFilterData = useMemo( () =>{
            return clientName.filter( n => n.toLocaleLowerCase().includes(searchName.toLocaleLowerCase()))
        },[searchName , clientName])

    return(
        <div className="container mb-5">
            
            <div className="row justify-content-center">
                <div className="col-8 ">
                    <div className="text-center mt-3 mb-3">
                        <h1>Search for a keus home</h1>
                        <h6>version:1.0.7</h6>
                    </div>
                    <div className="mb-3">
                        <input type="text" className="form-control" placeholder="Search by Lead ID or Customer Name" onChange={e => setsearchName(e.target.value)}/>
                        <div>
                                <ol className="mb-3">
                                    {
                                        customersFilterData.map( n => (
                                            <li className="text-primary mt -3">{n}</li>
                                        ))
                                    }
                                
                                </ol>
                        </div>
                    </div>
                </div>
            </div>
            
        </div>
    )
}

export default Customers