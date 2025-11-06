let events = JSON.parse(localStorage.getItem("events")) || [
  { name: "Music Festival", date: "2025-10-10", location: "Accra", category: "Music" },
  { name: "Tech Summit", date: "2025-11-01", location: "Tema", category: "Tech" },
  { name: "Food Carnival", date: "2025-12-05", location: "Kumasi", category: "Food" }
];

function renderEvents(list = events) {
  const eventList = document.getElementById("eventList");
  eventList.innerHTML = "";
  if (list.length === 0) {
    eventList.innerHTML = "<p>No events found.</p>";
    return;
  }
  list.forEach(e => {
    const card = document.createElement("div");
    card.className = "event-card";
    card.innerHTML = `
      <h3>${e.name}</h3>
      <p>📅 ${e.date}</p>
      <p>📍 ${e.location}</p>
      <p>🏷️ ${e.category}</p>
    `;
    eventList.appendChild(card);
  });
}

function addEvent() {
  const name = document.getElementById("eventName").value;
  const date = document.getElementById("eventDate").value;
  const location = document.getElementById("eventLocation").value;
  const category = document.getElementById("eventCategory").value;

  if (!name || !date || !location) {
    alert("Please fill all fields!");
    return;
  }

  const newEvent = { name, date, location, category };
  events.push(newEvent);
  localStorage.setItem("events", JSON.stringify(events));
  renderEvents();
  document.getElementById("eventName").value = "";
  document.getElementById("eventDate").value = "";
  document.getElementById("eventLocation").value = "";
}

function searchEvents() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const filtered = events.filter(e =>
    e.name.toLowerCase().includes(query) ||
    e.location.toLowerCase().includes(query) ||
    e.category.toLowerCase().includes(query)
  );
  renderEvents(filtered);
}

// Initial render
renderEvents();
