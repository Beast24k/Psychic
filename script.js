// ======== LIVE REVIEWS =========
const names = [
  "Deborah M.", "Linda K.", "Susan D.", "Karen P.",
  "Cynthia L.", "Patricia W.", "Barbara S.",
  "Michael R.", "James T.", "Robert H.", "David C.", "Thomas B."
];

const reviewsText = [
  "She described my past so clearly.",
  "Very accurate and calming.",
  "Helped me understand my relationship.",
  "I felt so much clarity after this.",
  "Straightforward and honest reading.",
  "Really surprised by the accuracy.",
  "I’ll definitely come back again.",
  "This gave me peace of mind."
];

const times = ["Just now", "2 hours ago", "1 day ago", "3 days ago", "5 days ago"];

function getRandom(arr) { 
  return arr[Math.floor(Math.random() * arr.length)]; 
}

function generateReview() {
  return `
    <div class="review">
      ⭐⭐⭐⭐☆
      <strong>${getRandom(names)}</strong><br>
      "${getRandom(reviewsText)}"<br>
      <small>${getRandom(times)}</small>
    </div>
  `;
}

const reviewBox = document.getElementById("reviews");

function addReview() {
  reviewBox.innerHTML = generateReview() + reviewBox.innerHTML;

  if (reviewBox.children.length > 6) {
    reviewBox.removeChild(reviewBox.lastChild);
  }
}

// Load initial reviews
for (let i = 0; i < 4; i++) { addReview(); }

// Add a new review every 5 seconds
setInterval(addReview, 5000);


// ======== BOOKING FORM WITH EMAILJS & CONFIRMATION =========
const form = document.getElementById('booking-form');

// Create confirmation div below the form
const confirmation = document.createElement('div');
confirmation.style.marginTop = '10px';
confirmation.style.color = '#0f0';
form.parentNode.appendChild(confirmation);

form.addEventListener('submit', function(e){
  e.preventDefault();

  // Send booking email via EmailJS
  emailjs.send("beast24k", "template_vcslif3", {
    user_name: form.user_name.value,
    user_contact: form.user_contact.value,
    service: form.service.value,
    session_date: form.session_date.value
  })
  .then(() => {
    // Show confirmation on page
    confirmation.innerHTML = `
      <strong>Booking Sent!</strong><br>
      Name: ${form.user_name.value}<br>
      Contact: ${form.user_contact.value}<br>
      Service: ${form.service.value}<br>
      Date: ${form.session_date.value}
    `;
    form.reset(); // clear form fields
  })
  .catch((err) => {
    alert("Oops! Something went wrong: " + JSON.stringify(err));
  });
});

const viewerBox = document.getElementById("viewer-count");

function updateViewers() {
  const number = Math.floor(Math.random() * 15) + 15; // 15 - 30 people
  viewerBox.innerText = `👁️ ${number} people viewing now`;
}

// initial
updateViewers();

// update every 10 seconds
setInterval(updateViewers, 10000);

const chat = document.querySelector(".chat-bubble");

setInterval(() => {
  chat.innerText = Math.random() > 0.5 
    ? "💬 Khloe is online" 
    : "💬 Reply in a few minutes...";
}, 8000);

// const activities = [
//   "Jessica from Texas just booked a Love Reading",
//   "Michael from California just joined",
//   "Amanda from New York left a review",
//   "Sarah from Florida booked a Tarot session",
//   "David from Chicago is viewing now"
// ];

// function showActivity() {
//   const div = document.createElement("div");
//   div.className = "activity-popup";
//   div.innerText = activities[Math.floor(Math.random() * activities.length)];

//   document.body.appendChild(div);

//   setTimeout(() => {
//     div.remove();
//   }, 4000);
// }

// setInterval(showActivity, 12000);