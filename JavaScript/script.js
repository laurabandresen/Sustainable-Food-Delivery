/* GREEN MENU - LANDING PAGE*/
//Opens and closes the navigation menu//

document.addEventListener('DOMContentLoaded', function() {
    const OpenMenu = document.getElementById('menu');
    const button = document.getElementById('x');
    const GreenMenu =document.getElementById('green-menu');

    function OpenGreenMenu() {
        GreenMenu.classList.add('show')
    }

    function CloseGreenMenu() {
        GreenMenu.classList.remove('show')
    }

    OpenMenu.addEventListener('click', OpenGreenMenu);
    button.addEventListener('click', CloseGreenMenu);
});


/* STAY UPDATED - NEWSLETTER FORM*/
// Handles the newsletter subscribtion form//

document.addEventListener('DOMContentLoaded', 
    function() {const form = document.getElementById('stay-updated');
    
        form.addEventListener('submit', 
            function(event){event.preventDefault();

    
        const name = document.getElementById('first-name').value;
        const email = document.getElementById('email-address').value;
    
    if (name && email) {
        alert('You are now signed up!\n\nname:' + name  + '\nemail:' + email);
        form.reset();
    } 
    
    else {
        alert('Please fill out all the fields!');
    }
    });

});