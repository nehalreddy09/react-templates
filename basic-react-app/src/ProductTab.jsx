import { Product } from "./Product";

function ProductTab(){
    let options = ["ram","siya","hanuman"];
    let options2 = {a:"mahadev", b:"mataparvati", c:"gajanand"};

    return(
        <>
        <Product
        title="pen"
        features={options}
        features2={options2} 
        />
        <Product title="phn" price="30000"/>
        <Product title="laptop" price={70000}/>
        </>
    );
}

export {ProductTab};