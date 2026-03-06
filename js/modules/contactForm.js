export function contactForm() {
    const form = document.querySelector("#contactForm");
    const feedBack = document.querySelector("#feedback");

    function regForm(event) {
        event.preventDefault();
        const thisform = event.currentTarget;

        const formdata = 
            "name=" + thisform.elements.name.value +
            "&email=" + thisform.elements.email.value +
            "&msg=" + thisform.elements.msg.value;

        console.log(formdata);

        fetch('includes/scripts/sendmail.php', {
            method: 'POST',
            body: formdata,
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
        })
.then(response => {
    console.log('Status:', response.status);
    return response.text();
})
.then(data => {
    console.log('Raw response:', data);
    console.log('Response length:', data.length);
    
    if (data.trim() === '') {
        feedBack.textContent = 'Server returned empty response';
        console.error('Empty response!');
        return;
    }
    
    const parsed = JSON.parse(data);
    if(parsed.status === 'success') {
        feedBack.textContent = parsed.message;
        feedBack.classList.add('success');
        form.reset();
        setTimeout(() => {
            window.location.href = 'contact.html';
        }, 2000);
    } else {
        feedBack.textContent = parsed.message;
        feedBack.classList.add('error');
    }
})
        .catch(error => {
            feedBack.textContent = 'Something went wrong!';
            console.error('Fetch error:', error);
        });
    }

    form.addEventListener("submit", regForm);
}