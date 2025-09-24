document.addEventListener("DOMContentLoaded" , function(){
    const form = document.getElementById("cv-form");
    form.addEventListener("submit" , function(e){
        e.preventDefault();

        let fullName = document.getElementById("fullName").value;
        let email = document.getElementById("email").value;
        let phone = document.getElementById("phone").value;
        let address  = document.getElementById("address").value;
        let education = document.getElementById("education").value;
        let experience = document.getElementById("experience").value;
 
        let cvOutput = document.getElementById("cv-output");
        cvOutput.innerHTML = `
        <h2>${fullName}</h2> <p><strong> Email : </strong> ${email}</p>
         <p><strong>Phone Number : </strong> ${phone}</p>
         <p><strong>Address : ${address}</strong></p>
         <p><strong>Education : ${education}</strong></p>
        <p><strong>Experience : ${experience}</strong></p> `
         

    });


});




