import { Link } from "react-router-dom"
import { checkUserLoginStatus } from "../utils/utils"
import CreateAccount from "./CreateAccount"
import Login from "./Login"
import { useState } from "react"
import { keyboard } from "@testing-library/user-event/dist/keyboard"
import { searchSuggestionsApi } from "../services/searchService"

function NavBar(){
    // localStorage.setItem("user_id", 1)

    let [showSearchDropDown, setshowSearchDropDown] = useState(false)
    // let [searchWord , setsearchWord] = useState("")
    let [serachSuggestions, setserachSuggestions] =useState([])

    let isUserLoggedIn = checkUserLoginStatus()
    console.log(isUserLoggedIn)


    const handleLogout = () =>{
        localStorage.clear();
        window.location = "/"
    }

    const searchHandler = async (e) =>{
        let Keyword = e.target.value
        if(Keyword.length > 0){
            try{
                let apiResponse = await searchSuggestionsApi({searchWord : Keyword });
                let suggestionsList = apiResponse.data.data
                console.log(suggestionsList)
                let suggestionValues = suggestionsList.map(suggestions => {
                   return suggestions.value
                })
                setserachSuggestions([...suggestionValues])
                setshowSearchDropDown(true)
            }
            
            catch(err){
               
                alert("unable to process your request ")

            }
            
    }
    else{
        
        setshowSearchDropDown(false)
    }
       
      

    }


    const handleSuggestionClick =(suggestion) =>{
        console.log(suggestion)
        window.location = "/search-product?keyword=" + suggestion
    }
    return(
        <nav className="navbar bg-body-tertiary navbar-expand-lg">
            <div className="container">
                <h3 className="navbar-brand">Amazon</h3>
                        <div className="input-group">
                            <input type="text" className="form-control" placeholder="Search only Iphones and One Plus Phones" onChange={e => searchHandler(e)}/>
                            <button className="btn btn-outline-secondary" type="button" ><i className="bi bi-search"></i></button>
                            {
                                showSearchDropDown == true &&
                                <div className="search-dropdown">
                                {
                                    serachSuggestions.map( (suggestion,i) => (
                                        <div key={i} className="suggestion-item" onClick={e =>handleSuggestionClick(suggestion)}>{suggestion}</div>                                        
                                    ))
                                }
                        
                            </div>
                            }
                        </div>
                <div className="d-flex">
                    <ul className="navbar-nav">
                        <li className="nav-item">
                            <Link to="/" className="nav-link">Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/keus-customers-data" className="nav-link">Keus</Link>
                        </li>
                        <li>
                            <Link to="/reset-password" className="nav-link">ResetPassword</Link>
                        </li>

                        <div className="dropdown">
                                <button className="btn btn-secondary dropdown-toggle" type="button" id="dropdownMenuButton1" data-bs-toggle="dropdown" aria-expanded="false">
                                    Account
                                </button>
                               {
                                isUserLoggedIn == false &&
                                 <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                                    <li><Link className="dropdown-item" to="/Login">Login</Link></li>
                                    <li><Link className="dropdown-item" to="/create-Account">SignUp</Link></li>
                                </ul>
                               }
                                {
                                isUserLoggedIn == true &&
                                 <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                                    <li><Link className="dropdown-item" to="/cart">Cart</Link></li>
                                    <li><Link className="dropdown-item" to="/address">Manage Addresses</Link></li>
                                    <li><Link className="dropdown-item" onClick={e => handleLogout()}>Logout</Link></li>
                                    
                                </ul>
                               }
                        </div>
                        
                    </ul>
                    
                </div>
            </div>
        </nav>

    )
}

export default NavBar