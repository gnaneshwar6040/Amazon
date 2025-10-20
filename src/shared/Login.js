
import { useState } from 'react';
import Logo from '../Images/Amazon.png'
import { checkUserLoginStatus, isemailValid } from '../utils/utils';
import { ERROR_MESSAGES } from '../constants/errors';
import { wait } from '@testing-library/user-event/dist/utils';
import { signInApi } from '../services/authService';
import { Link } from 'react-router-dom';
import Footer from './Footer';
import NavBar from './NavBar';

function Login(){

    let isUserLoggedIn = checkUserLoginStatus()
    if(isUserLoggedIn == true){
        window.location = "/"
    }

 const [LoginData, setLoginData] = useState({email :"", password : ""})
 const [LoginErrors, setLoginErrors] = useState({email : false , password : false, apiError : false})
  

 console.log(LoginData)
 
 const handleLogin =async () =>{
    let tempErrors = {...LoginErrors}
    let hasErrors = false

    if(isemailValid(LoginData.email) == false){
        hasErrors = true
        tempErrors = {...tempErrors, email : true}
    }
    else{
        tempErrors = {...tempErrors, email : false}
    }

    if(LoginData.password.length < 6){
        hasErrors = true
        tempErrors = {...tempErrors , password : true}
    }
    else{
        tempErrors = {...tempErrors, password : false}
    }

    setLoginErrors({...tempErrors})

    if(hasErrors == false){
        try{
        let apiRespone = await signInApi({...LoginData})
        setLoginErrors({...LoginErrors, apiError : false})
        if(apiRespone.data.result == "success"){
            localStorage.setItem("userData",JSON.stringify(apiRespone.data.data))
            window.location = "/"
            }
        }
            catch(error){
                setLoginErrors({...LoginErrors, apiError : true})
            }
        }
    

 }

    return(
          <div className="container mb-5" >
            <NavBar/>
           <div className="row justify-content-center">
            <div className="col-4">
                <div className='text-center'>
                    <img src={Logo} width='150px' height='auto'/>
                </div>
                <div className='card'>
                    <div className='card-body'>
                        <h4 className='text-center '>Login</h4>
                        <marquee className="text-danger">Please use  [ Email : student@softwareschool.co & password : 12345678 ] for Login</marquee>
                        <div className='mt-3'>
                            <strong>Email</strong>
                            <input type='email' className='form-control' placeholder='Enter Your Email' onChange={ e => setLoginData({...LoginData, email : e.target.value})} />
                            <div className='text-danger'>{LoginErrors.email == true && ERROR_MESSAGES.SIGN_IN_ERRORS.EMAIL}</div>
                        </div>
                        <div className='mt-3'>
                            <strong>Password</strong>
                            <input type='password' className='form-control' placeholder='Enter Your Password' onChange={ e => setLoginData({...LoginData, password : e.target.value})} />
                            <div className='text-danger'> {LoginErrors.password == true && ERROR_MESSAGES.SIGN_IN_ERRORS.PASSWORD}</div>
                            <div><i class="bi bi-info-circle-fill"></i><span className='fs-6'>Passwords must be at least 6 characters.</span></div>
                        </div>
                        <div>
                            <Link to='/reset-password' >Forgot Password?</Link>
                        </div>
                        <div className='mt-4 d-grid'>
                            <button className='btn btn-warning' onClick={e => handleLogin()}>Login</button>
                            <div className='text-danger mt-3 text-center'>
                                {LoginErrors.apiError == true && ERROR_MESSAGES.API_ERROR_MESSAGE.MESSAGE }
                            </div>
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
export default Login;