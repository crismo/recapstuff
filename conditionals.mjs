let counter = 0

if (true) {
    counter++;
} else if (false) {
    counter--;
} else {
    counter = counter;
}


let state = "start";

let states = {
    "start": function () { console.log("start") },
    "end": onEnd
}

states[state]();




function onEnd() {
    console.log("end");
}





switch (state) {

    case "start": console.log("Start");
        break;
    case "end": onEnd();
        break;

    default: console.log("Default action")
}



// Logical opperators

!NOT
    && And
    || Or

// Falsy 
false
0
""
NaN
undefined
null






