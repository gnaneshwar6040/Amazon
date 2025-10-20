import axios from "axios"
import { Component, useEffect, useState } from "react"
import { addressAddApi, addressViewApi } from "../services/addressService"
import { getLoggedInUserId } from "../utils/utils"

function AddAddress({addNewAddress}){


    const [addressData, setaddressData] = useState({name : "", mobile : "", address : "", city : "", state : "",country : "", pincode : "",latLong : ""})

    

    const getLocationData = async (lat,Long) => {
        let apiKey = "AIzaSyAY1cLZkQ8z18FMknelsZKAUMoLhMBUXEA"
        let apiResponse = await axios.get("https://maps.googleapis.com/maps/api/geocode/json?latlng=" + lat + "," + Long+ "&key=" + apiKey)
        console.log(apiResponse)
        let addressComponent = apiResponse.data.results[0].address_components
        // console.log(addressComponent)
        let city = "";
        let state = "";
        let country = "";
        let pincode = "";
        city = addressComponent.find(Component => Component.types.includes("locality")).long_name
        console.log(city)
        state = addressComponent.find(Component => Component.types.includes("administrative_area_level_1")).long_name
        console.log(state)
        country = addressComponent.find(Component => Component.types.includes("country")).long_name
        console.log(country)
        pincode = addressComponent.find(Component => Component.types.includes("postal_code")).long_name
        console.log(pincode)
        setaddressData({...addressData,city:city, state:state , country: country ,pincode: pincode})
    }


    const getUserLatLong = () =>{
        if(navigator.geolocation){
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    console.log(position, position.coords.latitude,position.coords.longitude)
                    setaddressData({...addressData, latLong : position.coords.latitude + "," + position.coords.longitude })
                    getLocationData(position.coords.latitude, position.coords.longitude)
                },
                () =>{
                    alert("permission denied")
                }
            )

        }else{
            alert("Geolocation not supported")
        }
    }



    const addAddressHandler = async () =>{
        let apiResponse = await addressAddApi(addressData)
        addNewAddress(apiResponse.data.data)
    }




    return(
        <div className="card shadow-sm mt-3">
            <div className="card-body">
                <button className="btn btn-primary" onClick={e => getUserLatLong()}><i className="bi bi-crosshair"></i> use my location</button>
                <div className="mt-2">
                    <label className="small">Name</label>
                    <input type="text" className="form-control" value={addressData.name} onChange={e => setaddressData({...addressData, name : e.target.value})}/>
                </div>
                <div className="mt-2">
                    <label className="small">Mobile</label>
                    <input type="text" className="form-control" value={addressData.mobile} onChange={e => setaddressData({...addressData, mobile : e.target.value})}/>
                </div>
                <div className="mt-2">
                    <label className="small">Address</label>
                    <input type="text" className="form-control" value={addressData.address} onChange={e => setaddressData({...addressData, address : e.target.value})}/>
                </div>
                <div className="mt-2">
                    <label className="small">City</label>
                    <input type="text" className="form-control" value={addressData.city} onChange={e => setaddressData({...addressData, city : e.target.value})}/>
                </div>
                <div className="mt-2">
                    <label className="small">State</label>
                    <input type="text" className="form-control" value={addressData.state} onChange={e => setaddressData({...addressData, state : e.target.value})}/>
                </div>
                <div className="mt-2">
                    <label className="small">Country</label>
                    <input type="text" className="form-control" value={addressData.country} onChange={e => setaddressData({...addressData, country : e.target.value})}/>
                </div>
                <div className="mt-2">
                    <label className="small">Pincode</label>
                    <input type="text" className="form-control" value={addressData.pincode} onChange={e => setaddressData({...addressData, pincode : e.target.value})}/>
                </div>
                <div className="mt-4">
                    <button className="btn btn-primary form-control" onClick={e => addAddressHandler()}>Add Address</button>
                </div>
            </div>
        </div>
    )
}

export default AddAddress