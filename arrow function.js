const funtion1=()=>{
    setTimeout(() => {
       console.log("function1") ;
    }, 5000);
}

const function2=()=>{
    console.log("function2");
}

funtion1(function2);