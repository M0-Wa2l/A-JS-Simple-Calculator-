let how = document.getElementById('how');
let woh = document.getElementById('woh');
let wow = document.getElementById('wow');



function jam(n){
    let result;
    let p = Number(how.value);
    let l = Number(woh.value);

    switch(n)
    {
        case '+':
            result = p + l; 
            break;
        case '-':
            result = p - l; 
            break;
        case '*':
            result = p * l; 
            break;
        case '/':
            result = l===0 ? wow.value= 'EROR': p / l; 
            break;
    }
    wow.value = result;
}
function clr(){
    how.value='';
    woh.value='';
    wow.value='';
}