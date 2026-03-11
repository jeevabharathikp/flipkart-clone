const command=(com)=>{
    setTimeout(()=>{
        let answer="tell";
        com(answer);
     },3000);
};

const order=(tell)=>{
    document.getElementById("tell").innerHTML="YES COME IN";
}

command(order);