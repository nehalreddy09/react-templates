function Conditionals({title,price=1}){
    return(
    <div>
        <h3>{title}</h3>
        <h5>Price : {price}</h5>
        {price>3000?<p>"Discount of 5%"</p>:null}
    </div>
    );
}

export default Conditionals;