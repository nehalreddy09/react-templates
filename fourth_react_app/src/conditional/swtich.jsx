import React from 'react'

const swtichMode=()=>{
    let day=""
    switch (day){
        case "Monday":
            return <>There is no holiday</>
        case "Tuesady":
            return <>Mock start from tuesday</>
        case "Wednesday":
            return <>second of the mock</>
        default:
            return <>if the mock not given don't come for the day</>
    }
}

export default switchMode