import {createRoot} from "react-dom/client"
import {createElement} from "react"

// let h1=createElement("h1",null,"Hello world")
// let h2=createElement("h2",{id:"heading",className:"demo"},"this is second element")

// let h1=<h1>hello world</h1>
// let h2=<h2>bye world</h2>

// let div=createElement("div",null,h1,h2)

let root=document.getElementById("root")
// let root=createRoot(document.getElementById("root")).render(h1)

createRoot(root).render(
    <div>
        <h1>hello world</h1>
        <h2>everyone have the lunch in your pg</h2>
    </div>
)
