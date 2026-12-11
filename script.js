// Glow Hair Salon — practice project
// Services data, category filter, booking form validation, FAQ accordion.

var SERVICES = [
  { name: "Men's Haircut", category: "haircut", desc: "Classic or modern cut, wash and finish.", price: 1500, duration: "45 min" },
  { name: "Women's Haircut", category: "haircut", desc: "Cut and blow-dry, styled to suit your face shape.", price: 2500, duration: "60 min" },
  { name: "Kids Haircut", category: "haircut", desc: "A patient, friendly cut for children under 12.", price: 1000, duration: "30 min" },
  { name: "Beard Trim & Shape", category: "haircut", desc: "Beard shaping, hot towel finish and styling.", price: 800, duration: "25 min" },
  { name: "Hair Colour (Full)", category: "colour", desc: "Full head colour with premium dye and gloss finish.", price: 8000, duration: "2 hrs" },
  { name: "Balayage / Highlights", category: "colour", desc: "Hand-painted balayage or foil highlights.", price: 12000, duration: "3 hrs" },
  { name: "Root Touch-Up", category: "colour", desc: "Root colour refresh to keep your shade even.", price: 3500, duration: "1 hr" },
  { name: "Party Makeup & Styling", category: "styling", desc: "Party-ready hair styling with soft glam finish.", price: 6000, duration: "1.5 hrs" },
  { name: "Bridal Styling", category: "styling", desc: "Complete bridal hair styling for your big day.", price: 20000, duration: "3 hrs" },
  { name: "Blow-Dry & Ironing", category: "styling", desc: "Smooth blow-dry or straight ironing finish.", price: 2000, duration: "45 min" },
  { name: "Keratin Treatment", category: "treatments", desc: "Smoothing keratin treatment for frizz-free hair.", price: 15000, duration: "3 hrs" },
  { name: "Hair Spa", category: "treatments", desc: "Deep-conditioning spa with head massage.", price: 4000, duration: "1 hr" },
  { name: "Scalp Treatment", category: "treatments", desc: "Gentle scalp care for dandruff and dryness.", price: 3000, duration: "45 min" }
];

var CATEGORY_LABELS = {
  haircut: "Haircut",
  colour: "Colour",
  styling: "Styling",
  treatments: "Treatments"
};

function formatPrice(pkr) {
  return "Rs " + pkr.toLocaleString("en-PK");
}

function renderServices(filter) {
  var grid = document.getElementById("servicesGrid");
  grid.innerHTML = "";
  var list = SERVICES.filter(function (s) {
    return filter === "all" || s.category === filter;
  });
  if (list.length === 0) {
    var empty = document.createElement("p");
    empty.className = "no-results";
    empty.textContent = "No services in this category yet.";
    grid.appendChild(empty);
    return;
  }
  list.forEach(function (s) {
    var card = document.createElement("article");
    card.className = "service-card";
    var tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = CATEGORY_LABELS[s.category];
    var title = document.createElement("h3");
    title.textContent = s.name;
    var desc = document.createElement("p");
    desc.textContent = s.desc;
    var foot = document.createElement("div");
    foot.className = "card-foot";
    var price = document.createElement("span");
    price.className = "price";
    price.textContent = formatPrice(s.price);
    var duration = document.createElement("span");
    duration.className = "duration";
    duration.textContent = s.duration;
    foot.appendChild(price);
    foot.appendChild(duration);
    card.appendChild(tag);
    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(foot);
    grid.appendChild(card);
  });
}

// Category filter buttons
document.querySelectorAll(".filter-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    document.querySelectorAll(".filter-btn").forEach(function (b) {
      b.classList.remove("active");
    });
    btn.classList.add("active");
    renderServices(btn.dataset.filter);
  });
});

renderServices("all");

// ---- Booking form validation ----
var form = document.getElementById("bookingForm");
var successBox = document.getElementById("formSuccess");

function setError(inputId, errorId, message) {
  var input = document.getElementById(inputId);
  var errorEl = document.getElementById(errorId);
  if (message) {
    input.classList.add("invalid");
    errorEl.textContent = message;
    return false;
  }
  input.classList.remove("invalid");
  errorEl.textContent = "";
  return true;
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  successBox.classList.remove("show");

  var name = document.getElementById("name").value.trim();
  var phone = document.getElementById("phone").value.trim();
  var service = document.getElementById("service").value;
  var dateValue = document.getElementById("date").value;
  var time = document.getElementById("time").value;

  var ok = true;
  ok = setError("name", "nameError", name.length < 3 ? "Please enter your full name (at least 3 characters)." : "") && ok;

  var phonePattern = /^(\+92|0)?[\s-]?3\d{2}[\s-]?\d{7}$/;
  var cleanPhone = phone.replace(/[\s-]/g, "");
  var phoneValid = phonePattern.test(phone) || /^0\d{10}$/.test(cleanPhone);
  ok = setError("phone", "phoneError", phoneValid ? "" : "Please enter a valid Pakistani mobile number, e.g. 0300 1234567.") && ok;

  ok = setError("service", "serviceError", service ? "" : "Please choose a service.") && ok;

  var dateMsg = "";
  if (!dateValue) {
    dateMsg = "Please choose a date.";
  } else {
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    var chosen = new Date(dateValue + "T00:00:00");
    if (chosen < today) {
      dateMsg = "Please choose today or a future date.";
    }
  }
  ok = setError("date", "dateError", dateMsg) && ok;

  ok = setError("time", "timeError", time ? "" : "Please choose a time slot.") && ok;

  if (!ok) return;

  var stylist = document.getElementById("stylist").value;
  successBox.textContent =
    "Thank you, " + name + "! Your booking for " + service +
    " on " + dateValue + " at " + time +
    " (stylist: " + stylist + ") has been received. This is a demo — no real booking was made.";
  successBox.classList.add("show");
  form.reset();
});

// ---- FAQ accordion ----
document.querySelectorAll(".faq-item").forEach(function (item) {
  var btn = item.querySelector(".faq-question");
  btn.addEventListener("click", function () {
    var wasOpen = item.classList.contains("open");
    document.querySelectorAll(".faq-item").forEach(function (i) {
      i.classList.remove("open");
    });
    if (!wasOpen) item.classList.add("open");
  });
});
