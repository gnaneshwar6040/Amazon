import Customers from "./keus/customers"
import Footer from "./shared/Footer"
import NavBar from "./shared/NavBar"

function Home(){

    return(
        <div>
            <NavBar/>
            <Customers/>
            <Footer/>
        </div>
    )
}

export default Home