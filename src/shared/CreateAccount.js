import { useState } from 'react'
import Logo from '../Images/Amazon.png'
import { checkUserLoginStatus, isemailValid } from '../utils/utils'
import { ERROR_MESSAGES } from '../constants/errors'
import { signUpApi } from '../services/authService'
import NavBar from './NavBar'
import Footer from './Footer'



function CreateAccount(){


    let isUserLoggedIn = checkUserLoginStatus()
    if(isUserLoggedIn == true){
        window.location = "/"

    }
    const [signUpData , setsignUpData] = useState({ name: "", email : "", password : ""})
    const [signUpErrors , setsignUpErrors] = useState({name : false, email :false , password:false})

    const nameChange = (e) => {
        // console.log(e.target.value)
        setsignUpData({ ...signUpData,name : e.target.value})
        // console.log(signUpData)
    }

    const updateEmail = (e) => {

        setsignUpData({...signUpData,email : e.target.value})
        // console.log(signUpData)
    }

    const updatePassword = (e) => {
        setsignUpData({...signUpData,password : e.target.value})
        // console.log(signUpData)
    }

    const  handleSignUp = async () => {
        console.log(signUpData)

        let tempErrors = {signUpErrors}
        let hasErrors = false

        if(signUpData.name.length < 3){
            hasErrors = true
           
            tempErrors = ({...tempErrors, name :true})
        }
        else{
            tempErrors =  ({...tempErrors, name :false})
        }

          if(isemailValid(signUpData.email) == false) {
            hasErrors = true
            tempErrors = ({...tempErrors, email :true})
        }
        else{
            tempErrors = ({...tempErrors, email :false})
        }

        if(signUpData.password.length < 6){
            hasErrors = true
            
            tempErrors = ({...tempErrors , password : true})
        }
        else{
            tempErrors =({...tempErrors , password : false})
        }

        setsignUpErrors({...tempErrors})

        if(hasErrors == false){
            // alert("call api")
            let apiRespone = await signUpApi({...signUpData})
            console.log(apiRespone)
            if(apiRespone.data.result == "success"){
                localStorage.setItem("userData",JSON.stringify(apiRespone.data.data))
                window.location ="/"
            }
        }
        else{
            alert("dont call api")
        }

      

    }


    return(
        <div className="container " >
            <NavBar/>
           <div className="row justify-content-center">
            <div className="col-4">
                <div className='text-center'>
                    <img src={Logo} width='150px' height='auto'/>
                </div>
                <div className='card'>
                    <div className='card-body'>
                        <h4 className='text-center '>Create-Account</h4>
                        <div className='mt-3'>
                            <strong>Name</strong>
                            <input type='text' className='form-control' placeholder='Enter Your Full Name' onChange={ e => nameChange(e)}/>
                            <div className='text-danger'>{signUpErrors.name == true && ERROR_MESSAGES.SIGNUP_ERRORS.NAME}</div>
                        </div>
                        <div className='mt-3'>
                            <strong>Email</strong>
                            <input type='email' className='form-control' placeholder='Enter Your Email' onChange={e => updateEmail(e)}/>
                            <div className='text-danger'>{signUpErrors.email == true && ERROR_MESSAGES.SIGNUP_ERRORS.EMAIL}</div>
                        </div>
                        <div className='mt-3'>
                            <strong>Password</strong>
                            <input type='password' className='form-control' placeholder='Enter Your Password' onChange={e => updatePassword(e)}/>
                            <div className='text-danger'>{signUpErrors.password == true && ERROR_MESSAGES.SIGNUP_ERRORS.PASSWORD}</div>
                            <div><i class="bi bi-info-circle-fill"></i><span className='fs-6'>Passwords must be at least 6 characters.</span></div>
                        </div>
                        <div className='mt-4'>
                            <p>To verify your number, we will send you a text message with a temporary code. Message and data rates may apply.</p>
                        </div>
                        <div className='mt-4 d-grid'>
                            <button className='btn btn-warning' onClick={ e => handleSignUp()}>Create-Account</button>
                        </div>
                        <div className='mt-3'>Already a customer?</div>
                        <div className='mt-2'><a href='#' className='link-underline-light'>sign in instead</a></div>
                        <div className='mt-3'>
                            <p><span className='fs-6'>By creating an account or logging in, you agree to Amazon’s <a href='#' className='link-underline-light'>Conditions of Use</a> and <a href='#' className='link-underline-light'>Privacy Policy.</a> </span></p>
                        </div>
                    </div>
                </div>
            </div>
           </div>
                <div className='row justify-content-center'>
                    <div className='col-4 text center'>
                        <div className='row mt-4 text-center' >
                            
                                <div className='col-4'><a href='#' className='link-underline-light'>Conditions</a> </div>
                                <div className='col-4'><a href='#' className='link-underline-light'>Privacy Notice</a> </div>
                                <div className='col-4'><a href='#' className='link-underline-light'>Help</a></div>
                            
                        </div>
                        <div className='mt-3'>
                            &copy; Amazon Application 2025 | All rights reserved | Koppula Gnaneshwar Goud
                        </div>
                    </div>
                </div>
                <Footer/>
        </div>
    )
}

export default CreateAccount