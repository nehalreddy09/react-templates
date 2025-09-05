function printkrishn(){
    console.log("krishn!");
}

function printradhe(){
    console.log("Radhe Radhe");
}

function hover(){
    console.log("hover");
}

export default function Button(){
    return(
        <div>
            <button onClick={printkrishn}>click me</button>
            <p onClick={printradhe}>this para graph is for event dom</p>
            <button onMouseOver={hover}>Hover over me!</button>
        </div>
    );
}