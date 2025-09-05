// import Title from "./components/Title";
// import Product from "./components/Product";
import Conditionals from "./components/Conditionals";

function App(){
  //! let options=[<li>"nehal"</li>,<li>"bhumreddy"</li>,<li>"patkurwar"</li>];
  let options=["nehal","bhumreddy","patkurwar"];  
  
  let options2={a:"nehal",b:"rajithareddy",c:"patkurwar"};
  return (
    <>
      {/* <h1>Radhe Radhe</h1>
      <Title></Title>
      <Title/> */} 

      {/* <Product title="phone"
       price={30000} 
       features={options}     //! features={["nehal","bhumreddy","patkurwar"]}
       features2={options2}   //! features={{a:"nehal",b:"rajithareddy",c:"patkurwar"}} 
      />  */}
      {/* <Product  title="laptop" price={40000}/>
      <Product title="pen" /> */}

      <Conditionals title="phone"price={30000}/>
      <Conditionals  title="laptop" price={40000}/>
      <Conditionals title="pen" price={10}/>

    </>
  ); 

}

export default App;