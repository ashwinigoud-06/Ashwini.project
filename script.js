// Enroll button alert
function enroll() {
    alert("Thank you for enrolling! We will contact you soon.");
}

// Contact form submission
document.addEventListener('submit', function(e) {
    if (e.target && e.target.id === 'contactForm') {
        e.preventDefault();
        const form = e.target;
        alert(`Thank you ${form.querySelector('input[name="name"]').value}!\nWe will get back to you soon at ${form.querySelector('input[name="email"]').value}.`);
        form.reset();
    }

    // Booking form submission
    if (e.target && e.target.id === 'bookingForm') {
        e.preventDefault();
        const form = e.target;
        const name = form.name.value;
        const email = form.email.value;
        const course = form.course.value;
        const schedule = form.schedule.value;

        alert(`Thank you ${name}!\nYour booking for ${course} on ${schedule} is confirmed.\nWe will contact you at ${email}.`);
        form.reset();
    }
});