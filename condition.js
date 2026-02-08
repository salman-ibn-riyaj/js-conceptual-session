let result = 3.40;

if(result == 5.00){
    console.log('baba computer kine dibe');
}
else if(result>=4.50){
    console.log('baba laptop kine dibe');
}
else if(result>=4.00){
    console.log('baba tab kine dibe');
}
else if(result>=3.50){
    console.log('baba mobile kine dibe');
}
else{
    console.log('kichui kine dibe na, bashay gele marbe');
}


// problem-1
let orderAmount = 500;
if(orderAmount>=1000){
    console.log('Deliver charge free')
}
else{
    console.log('Delivery charge 80 tk')
}



let withdrawalAmount = 1400;
let balance = 15000;
if(withdrawalAmount<=balance){
    if(withdrawalAmount%500==0){
        console.log('Transaction Successful.')
    }
    else{
        console.log('Enter multiple amount of 500.')
    }
}
else{
    console.log('Insufficient fund.')
}

let isMarried = false;
let isInterested = false;
isMarried ? console.log('biye korbe') : isInterested ? console.log('he is interested.') : console.log('he is not interested.');

let isEat = false;
let isHaveMoney = false;
isEat ? console.log('taka pay korbe'): isHaveMoney ? console.log('he will eat') : console.log('khabe na.');