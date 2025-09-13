


// function chickYourGrade(){
// let score = +prompt("Please enter your score from 0  to 100");
// let grade = 'A';
// let status = 'Failed';
// if(score > 100 || score < 0){
// alert('Please enter avalid score at range from 0-100!');
// }
// let attendance = +prompt('Please enter your attendance percentage from 0 - 100');
// console.log('Attendance ratio is : '+attendance+'%');

// if(attendance >= 50 && attendance >= 0){
//     console.log('Good attendance!');
//     score+= 3;
//     console.log('Your score is: '+ score);
// }else{
//     console.log('Bad attendance!');
//     console.log('Your score is: '+ score);
// }

// switch(true){
//     case(score >= 90 && score <= 100 ):
//        grade = 'A';
//        status = 'Pass';
//        console.log("Grade = "+grade);
//        console.log('Status is: '+status);
//        break;
    
//     case(score >=80 && score <= 89):
//       grade = 'B';
//       status = 'Pass';
//       console.log("Grade = "+grade);
//       console.log('Status is: '+status);
//     break;

//     case(score >= 65 && score <= 79):
//        grade = 'C';
//        status = 'Pass';
//        console.log("Grade = "+grade);
//        console.log('Status is: '+status);
//     break;

//     case( score >= 50 && score <= 64):
//     grade = 'D';
//     status = 'Pass';
//     console.log("Grade = "+grade);
//     console.log('Status is: '+status);
//     break;

//     default:
//     grade = 'F';
//     status = 'Failed';
//     console.log("Grade = "+grade);
//     console.log('Status is: '+status);
// }

// }

function getFuelCost(){
    let litres = +document.getElementById('litres-number').value;
    console.log(litres);
    let literPrice = +document.getElementById('liter-cost').value;
    let choosenMethod = document.getElementById('choosen-method');
    let litresNumber = document.getElementById('litres');
    let literCost = document.getElementById('litre-price');
    let discountPercentage = 0;
    let discount = document.getElementById('discount');
    let priceAfterDiscount = document.getElementById('price-after-discount');
    let vatPercentage = 0 ;
    let vat = document.getElementById('vat');
    let vatPrice = document.getElementById('vat-price');
    let vatPriceNumber = 0;
    let totalPrice = litres * literPrice;
    let finalPrice = document.getElementById('final-price');
    
    const output = document.getElementsByClassName("output");
    for(let i = 0; i< output.length; i++){
        output[i].style.color = "navy";
        output[i].style.fontSize = '20px';
    }
    finalPrice.style.color = "green";
    finalPrice.style.fontSize = '20px';
    finalPrice.style.fontWeight = 'bold';


    if(litres <=0 || literPrice <= 0){
        console.log('Please enter avalid value greater thatn 0!');
    }

    let paymentMethod = document.querySelector('input[name="paymentmethod"]:checked');
    console.log(paymentMethod.value);
    if(paymentMethod.value.toString() == 'cash'){
        choosenMethod.textContent = 'Cash';
        litresNumber.textContent = litres.toString()+'L';
        literCost.textContent = literPrice.toString()+ 'EGP';
        discountPercentage = 5;
        discount.textContent = discountPercentage.toString()+ '%';
        let discountPrice = (5/100) * totalPrice;
        totalPrice-= discountPrice;
        priceAfterDiscount.textContent = totalPrice.toString()+ 'EGP';
        vatPercentage = 14;
        vat.textContent = vatPercentage.toString()+ '%';
        vatPrice.textContent = ((vatPercentage/100) * totalPrice).toString() + 'EGP';
        vatPriceNumber = +(vatPrice.textContent).replace('EGP','');
        totalPrice+=vatPriceNumber;
        finalPrice.textContent = totalPrice.toString()+ 'EGP';
    }else{
        choosenMethod.textContent = 'Credit';
        litresNumber.textContent = litres.toString()+'L';
        literCost.textContent = literPrice.toString()+ 'EGP';
        discount.textContent = discountPercentage.toString()+ '%';
        priceAfterDiscount.textContent = totalPrice.toString()+ 'EGP';
        vatPercentage = 14;
        vat.textContent = vatPercentage.toString()+ '%';
        vatPrice.textContent = ((vatPercentage/100) * totalPrice).toString() + 'EGP';
        vatPriceNumber = +(vatPrice.textContent).replace('EGP','');
        totalPrice+=vatPriceNumber;
        finalPrice.textContent = totalPrice.toString()+ 'EGP';
    }

    
}

    