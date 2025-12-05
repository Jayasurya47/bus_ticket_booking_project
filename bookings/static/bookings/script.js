console.log("Bus Ticket Page Loaded Successfully");

// Live Price Update
document.getElementById("seats").addEventListener("input", function () {
    let seats = this.value;
    let pricePerSeat = 350;
    document.getElementById("livePrice").innerText = seats * pricePerSeat || 0;
});

// Booking form submit event
document.getElementById("bookingForm").addEventListener("submit", function(e){
    e.preventDefault();

    let from = document.getElementById("from").value;
    let to = document.getElementById("to").value;
    let date = document.getElementById("date").value;
    let seats = document.getElementById("seats").value;

    if (seats < 1 || seats > 10) {
        alert("Seats must be between 1 and 10");
        return;
    }

    let pricePerSeat = 350; 
    let totalPrice = seats * pricePerSeat;

    // Output to ticket
    document.getElementById("outFrom").innerText = from;
    document.getElementById("outTo").innerText = to;
    document.getElementById("outDate").innerText = date;
    document.getElementById("outSeats").innerText = seats;
    document.getElementById("outPrice").innerText = totalPrice;

    // Show ticket
    document.getElementById("ticket").classList.remove("hidden");
    document.getElementById("ticket").scrollIntoView({ behavior: "smooth" });
});
