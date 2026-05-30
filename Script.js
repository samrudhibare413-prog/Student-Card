function contactUser(name){

    let details = "";

    if(name === "Samruddhi"){
        details = `
            <p><strong>Name:</strong> Samruddhi Bare</p>
            <p>📞 +91 8055426754</p>
            <p>📧 samrudhibare413@gmail.com</p>
        `;
    }

    else if(name === "Rahul"){
        details = `
            <p><strong>Name:</strong> Rahul Wagh</p>
            <p>📞 +91 9730853765</p>
            <p>📧 rahulwagh1114@gmail.com</p>
        `;
    }

    else if(name === "Pranjal"){
        details = `
            <p><strong>Name:</strong> Pranjal Hajare</p>
            <p>📞 +91 9370729079</p>
            <p>📧 pranjal@gmail.com</p>
        `;
    }

    else if(name === "Ishwari"){
        details = `
            <p><strong>Name:</strong> Ishwari Sawade</p>
            <p>📞 +91 9876543213</p>
            <p>📧 ishwari@gmail.com</p>
        `;
    }

    document.getElementById("contactDetails").innerHTML = details;
    document.getElementById("contactModal").style.display = "block";
}

function closeModal(){
    document.getElementById("contactModal").style.display = "none";
}

function viewProfile(name){
    alert("Viewing Profile of " + name);
}

window.onclick = function(event){
    const modal = document.getElementById("contactModal");

    if(event.target === modal){
        modal.style.display = "none";
    }
}

function showFlexGrid(){

    const container =
    document.querySelector(".container");

    container.classList.toggle("grid-demo");

    document.getElementById("featureText").innerHTML =
    "✅ Grid Layout Activated using CSS Grid.";
}

function showMediaQuery(){

    const cards =
    document.querySelectorAll(".card");

    cards.forEach(card => {
        card.classList.toggle("mobile-demo");
    });

    document.getElementById("featureText").innerHTML =
    "📱 Mobile Responsive View Activated.";
}



function showHoverEffect(){

    const cards =
    document.querySelectorAll(".card");

    cards.forEach(card => {
        card.classList.toggle("hover-demo");
    });

    document.getElementById("featureText").innerHTML =
    "✨ Hover Effects Activated.";
}