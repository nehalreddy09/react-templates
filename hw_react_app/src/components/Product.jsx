import "./Product.css";

function Product({title,price=1,features,features2}){
    return(
        <div className="Product">
    <h3>{title}</h3>
    <h5>Price : {price}</h5>
    <p>
        {features.map((feature)=>{
            return <li>{feature}</li>
        })}
    </p>
    <p>{features2.a}</p>
    </div>
    );
}

export default Product;