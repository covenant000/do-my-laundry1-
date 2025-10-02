document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('laundryForm');
    const formMessage = document.getElementById('formMessage');

    form.addEventListener('submit', function(event) {
        event.preventDefault();
        formMessage.textContent = '';
        formMessage.style.color = '';

        if (!form.checkValidity()) {
            formMessage.textContent = 'Please fill out all required fields correctly.';
            formMessage.style.color = 'red';
            form.reportValidity();
            return;
        }

        // Validate at least one cloth type selected
        const clothTypes = form.querySelectorAll('input[name="clothTypes"]:checked');
        if (clothTypes.length === 0) {
            formMessage.textContent = 'Please select at least one cloth type.';
            formMessage.style.color = 'red';
            return;
        }

        // Additional validation for pickup date (cannot be in the past)
        const pickupDate = new Date(form.pickupDate.value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (pickupDate < today) {
            formMessage.textContent = 'Pickup date cannot be in the past.';
            formMessage.style.color = 'red';
            return;
        }

        // Validate delivery date not before pickup date
        const deliveryDate = new Date(form.deliveryDate.value);
        if (deliveryDate < pickupDate) {
            formMessage.textContent = 'Delivery date cannot be before pickup date.';
            formMessage.style.color = 'red';
            return;
        }

        // Collect form data
        const formData = new FormData(form);
        const data = {};
        for (let [key, value] of formData.entries()) {
            if (key === 'clothTypes') {
                if (!data.clothTypes) data.clothTypes = [];
                data.clothTypes.push(value);
            } else {
                data[key] = value;
            }
        }

        // Construct WhatsApp message
        let message = 'New Laundry Request:\n\n';
        message += 'Name: ' + data.name + '\n';
        message += 'Email: ' + data.email + '\n';
        message += 'Phone: ' + data.phone + '\n';
        message += 'Cloth Types: ' + (data.clothTypes ? data.clothTypes.join(', ') : 'None') + '\n';
        message += 'Pickup Address: ' + data.pickupAddress + '\n';
        message += 'Pickup Date: ' + data.pickupDate + '\n';
        message += 'Pickup Time: ' + data.pickupTime + '\n';
        message += 'Delivery Address: ' + (data.deliveryAddress || 'Same as pickup') + '\n';
        message += 'Delivery Date: ' + data.deliveryDate + '\n';
        message += 'Delivery Time: ' + data.deliveryTime + '\n';
        message += 'Instructions: ' + (data.instructions || 'None') + '\n';

        // Send to WhatsApp
        const phone = "2349030606358";
        const url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
        window.open(url, '_blank').focus();

        // Show success message and reset form
        formMessage.textContent = 'Thank you! Your request has been sent via WhatsApp. We will contact you soon.';
        formMessage.style.color = 'green';
        form.reset();
    });
});



