import { useState } from 'react'
import Logo from '../Images/Amazon.png'
import { isemailValid } from '../utils/utils'
import { ERROR_MESSAGES } from '../constants/errors'
import { ResetPasswordApi } from '../services/authService'
import NavBar from './NavBar'
import Footer from './Footer'


function ResetPassword(){

    let [email, setEmail] = useState("")
    let [error, setError] = useState({email : false, apiError : false})
    let [apiMsg, setapiMsg] = useState("")

    const handleResetPassword = async () =>{
        let tempErrors = {...error}
        let hasErrors = false

        if(isemailValid(email) == false){
            hasErrors =true
            tempErrors ={...tempErrors , email: true}
        }else{
            tempErrors ={...tempErrors, email : false}
        }
        setError({...tempErrors})


        if(hasErrors == false){
            try {
                let apiRespone = await ResetPasswordApi({email: email})
                setError({...error, apiError :false})
                if(apiRespone.data.result == "success"){
                    setapiMsg(apiRespone.data.message)
                    console.log("api is success")
                }
            } catch (error) {
                setapiMsg("")
                setError({...error, apiError :true})
                console.log("api is failed")
            }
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
                        <h4 className='text-center '>ResetPassword</h4>
                        <div className='mt-3'>
                            <strong>Email</strong>
                            <input type='email' className='form-control' placeholder='Enter Your Email' onChange={e => setEmail(e.target.value)}/>
                            <div className='text-danger'>
                                {error.email == true && ERROR_MESSAGES.RESET_PASSWORD.EMAIL}
                            </div>
                        </div>
                        <div className='mt-4 d-grid'>
                            <button className='btn btn-warning' onClick={ e => handleResetPassword()}>ResetPassword</button>
                            <div className='text-danger mt-2 text-center'>{ error.apiError == true && "Email is not registered with us"}  </div>
                            <div className='text-success text-center mt-2'>{apiMsg}</div>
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
                        <div className='mt-3 mb-5'>
                            &copy; Amazon Application 2025 | All rights reserved | Koppula Gnaneshwar Goud
                        </div>
                    </div>
                </div>
                <Footer/>
        </div>
    )
}

export default ResetPassword