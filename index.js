function letsOrder(){

//if the orderform has been filled, the order will be sent with a message "Your order has been sent!"


//bread
let isOrder = true;
const Bread = document.querySelector('input[name="Bread"]:checked');
if (Bread) {
    document.querySelector('#BreadError').innerHTML = '';
} else {
    document.querySelector('#BreadError').innerHTML = 'Choose bread';
}
isOrder = isOrder && !!Bread;
//extras
const extras = document.querySelector('input[name="extras"]:checked');

if (extras) {
    document.querySelector('#extrasError').innerHTML = '';
} else {
    document.querySelector('#extrasError').innerHTML = 'Choose extras';
}
isOrder = isOrder && !!extras;
//delivery
const delivery = document.querySelector('input[name="delivery"]:checked');
if (delivery) {
    document.querySelector('#deliveryError').innerHTML = '';
} else {
    document.querySelector('#deliveryError').innerHTML = 'Choose delivery';
}
isOrder = isOrder && !!delivery;

//telephone
const israelPhoneRegex = /^05\d{8}$/;
const phone = document.querySelector('#phone').value;
if (israelPhoneRegex.test(phone)) {
    document.querySelector('#phoneError').innerHTML = '';
} else {
    document.querySelector('#phoneError').innerHTML = 'Please enter a valid Israeli phone number';
}
    isOrder = isOrder && israelPhoneRegex.test(phone);

//sandwhices

const NumberOfSandwiches = document.querySelector('input[name="NumberOfSandwiches"]').value;
if(NumberOfSandwiches >= 1 && NumberOfSandwiches <= 10){
    document.querySelector('#sandwichError').innerHTML='';
} else{
    document.querySelector('#sandwichError').innerHTML = 'Quantity must be between 1 and 10'
}
 isOrder = isOrder && NumberOfSandwiches >= 1 && NumberOfSandwiches <= 10;

const snif = document.querySelector('#snif').value;
if(snif){
   document.querySelector('#snifError').innerHTML = '';
}else{
    document.querySelector('#snifError').innerHTML ='Please choose a Branch';
}
isOrder = isOrder && !!snif;

if(isOrder){
    console.log("Bread:", Bread.value);
    console.log("Extras:", extras.value);
    console.log("Delivery:", delivery.value);
    console.log("Phone:", phone);
    console.log("Number of sandwiches:", NumberOfSandwiches);
    console.log("Restaurant:", snif);
    alert('We have received you order')
}
}

