import "./Product.css";

function Product({title, price=1, features=[], features2={}}){
    let styles={backgroundColor:"skyblue"};
    return (
        <div className="Product" style={styles}>
            <h3>{title}</h3>
            <h5>{price}</h5>
            {price > 30000 && <p>Disscount of 5%</p>}
            <ul>{features.map((f,idx)=>(
                <li key={idx}>{f}</li>
            ))
                }</ul>
            <p>{features}</p>
            <p>{features2.a}</p>
        </div>
    );
}

export {Product};