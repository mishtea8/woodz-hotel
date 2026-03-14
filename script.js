function bookNow(){

alert("Welcome to The Woodz Hotel Booking!");

}

document.querySelector("form").addEventListener("submit",function(e){

e.preventDefault();

alert("Thank you! Your booking request has been submitted.");

});
