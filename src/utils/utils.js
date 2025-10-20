export const isemailValid = (email) => {

    let emailregex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    return emailregex.test(email)
}

export const checkUserLoginStatus = () => {
    let userData = localStorage.getItem('userData')

    if(userData == undefined){
        return false
    }else{
        return true
    }
}

export const getLoggedInUserId = () =>{
    let userData = localStorage.getItem("userData")
    userData = JSON.parse(userData)
    return userData.id;
}