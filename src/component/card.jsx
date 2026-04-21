function UserCard({name, job }){
    return (
        <div className="card">
            <h3>{name}</h3>
            <p>{job}</p>
            <p></p>
        </div>
    )
}
export default UserCard;