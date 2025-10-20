const SingleAddress = ({address,addressDelete}) =>{

    return(
        <div>
            <div className="card">
                <div className="card-body">
                    <div className=" col-12"> {address.flat} , {address.city} , {address.state},, {address.country}, {address.pincode}</div>
                    <div>Name : {address.name} , ContactNumber : { address.mobile}</div>
                    <div className="card-footer"><button className="btn btn-primary">Edit</button> <button className="btn btn-danger" onClick={ e => addressDelete(address.id)}>Delete</button></div>
                </div>

            </div>
        </div>
    )
}

export default SingleAddress