const formActionURL = 'https://formspree.io/f/xeewleya'; 

const gymForm = document.getElementById('gymForm');
const userName = document.getElementById('userName');
const userPhone = document.getElementById('userPhone');
const messageBox = document.getElementById('messageBox');

gymForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const phoneRegex = /^01[0125][0-9]{8}$/;

    if (userName.value.trim() === "") {
        messageBox.innerHTML = "❌ Please enter your full name.";
        messageBox.style.color = "#ff4d4d";
    } else if (!phoneRegex.test(userPhone.value.trim())) {
        messageBox.innerHTML = "❌ Please enter a valid 11-digit Egyptian phone number.";
        messageBox.style.color = "#ff4d4d";
    } else {
        messageBox.innerHTML = "⏳ Securing your spot...";
        messageBox.style.color = "#00F0FF";
        messageBox.style.backgroundColor = "transparent";

        const formData = new FormData();
        formData.append('Name', userName.value.trim());
        formData.append('Phone', userPhone.value.trim());

        fetch(formActionURL, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        })
        .then(response => {
            if (response.ok) {
                messageBox.innerHTML = `🔥 Done! Your spot is secured. We will call you soon!`;
                messageBox.style.color = "#2ecc71";
                messageBox.style.backgroundColor = "rgba(46, 204, 113, 0.1)";
                messageBox.style.padding = "10px";
                
                userName.value = "";
                userPhone.value = "";
            } else {
                messageBox.innerHTML = "❌ System error. Please try again.";
                messageBox.style.color = "#ff4d4d";
            }
        })
        .catch(error => {
            messageBox.innerHTML = "❌ Connection error. Check your internet.";
            messageBox.style.color = "#ff4d4d";
        });
    }
});