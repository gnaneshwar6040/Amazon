import axiosInstance from "../apis/axiosinstance"
import { API_END_POINTS } from "../constants/endPoints"


export const signUpApi = async (data) =>{
return await axiosInstance.post(API_END_POINTS.SIGNUP, data )
}

export const signInApi = async (data) =>{
return await axiosInstance.post(API_END_POINTS.SIGNIN, data)
}

export const ResetPasswordApi = async (data) =>{
    return await axiosInstance.post(API_END_POINTS.FORGET_PASSWORD, data)
}
