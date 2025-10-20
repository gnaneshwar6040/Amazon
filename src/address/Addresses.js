import { useEffect, useState } from "react"
import Footer from "../shared/Footer"
import NavBar from "../shared/NavBar"
import AddAddress from "./AddAddress"
import { addressViewApi } from "../services/addressService"
import { getLoggedInUserId } from "../utils/utils"
import SingleAddress from "./SingleAddress"

function Addresses(){

    const [showAddAddress, setshowAddAddress] = useState(false)
    let [addressData, setaddressData] = useState([])
    

    useEffect ( () => {
        const   getAddresses = async () =>{
            try {
                let apiResponse = await addressViewApi({userId : getLoggedInUserId()});
            setaddressData([...apiResponse.data.data])
            
            console.log(apiResponse.data.data)
            // console.log("useEffect is calling")
            } catch (error) {
                console.log(error)
            }
        }
        getAddresses()
    },[])

    const addNewAddress = (data) =>{
        let tempData = addressData
        tempData.push(data)
        setaddressData([...tempData])
    }

    const addressDelete = (id) =>{
        let tempData = addressData
        tempData = tempData.filter(address => address.id != id)
        setaddressData([...tempData])
    }


    return(
        <div>
        
            <NavBar/>
            <div className="container mt-3">
                <div className="row">
                    <div className="col-3"></div>
                    <div className="col-6">
                        <button className="btn btn-primary" onClick={e => setshowAddAddress(true)}>ADD NEW ADDRESS</button>
                        {
                            showAddAddress == true && <AddAddress  addNewAddress={addNewAddress}/>
                        }
                    </div>
                    <div className="col-3"></div>
                </div>


                <div className="row">
                    {
                        addressData.map( (address,i) => (
                            <SingleAddress address={address} key={i} addressDelete={addressDelete}/>
                            
                        ))
                    }
                      <div><h1>Gnaneshwar Goud</h1></div>
                    
                </div>
            </div>
            <Footer/>
        
        </div>
    )
}

export default Addresses