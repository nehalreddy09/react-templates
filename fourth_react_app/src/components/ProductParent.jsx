

let ProductParent=()=>{
    let product=[{
        productId:101,
        productName:"oppo",
    },
    {
        productId:102,
        productName:"samsung"
    },
    {
        productId:103,
        productName:"lenovo"
    }]
}

return<>
<h1>hello parent component</h1>
<ParentChild data={product}/>
</>

export default ProductParent