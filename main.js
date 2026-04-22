let dis = document.getElementById('jo');
let btn = document.getElementById ('btn');
let num1 = '';
let num2 = '';
let opr = null;

// read on disply //
// oprations //
function nums(num){
    num1+=num
    des();
}
function opra(op){
    if (num1 === ''){
        dis.value = 'eror';
    }
    if(num2 !== ''){cal();}
    opr = op;
    num2 = num1;
    num1 ='';
}

function cal(ko){
    let result = ko;
    let nm1 = parseFloat(num1);
    let nm2 = parseFloat(num2);

    if (isNaN(nm1) || isNaN(nm2)){return;}

    switch(opr){
         case '+':
            result = nm1 + nm2;
            break;
         case '-':
            result = nm1 - nm2;
            break;
         case '*':
            result = nm1 * nm2;
            break;
         case '/':
            result = nm1===0 ? 'EROR':nm1 / nm2;
            break;
            default:return;
    }
    num1 = result.toString();
    opr = null
    num2 = '';
    des();
    if(opr === null && num2 === '')
{
    num1 = '';
}
   
}


function des(){
    dis.value = num1;
}

function cleardis(){
    num1 = '';
    num2 = '';
    opr = null;
    des();
}