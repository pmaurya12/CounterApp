let number=0;
function plus(){
    const text=document.querySelector(".div")
    if(number==10){
        alert("Reached MAX !!!");
    }
    else{
        number=number+1;
        text.textContent=`${number}`;
    }
}
function minus(){
    let text=document.querySelector(".div")
    if(number==0){
        alert("Reached MIN !!!");
    }
    else{
        number=number-1;
        text.textContent=`${number}`;
    }
}