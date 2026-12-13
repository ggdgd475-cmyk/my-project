const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".movie-card");
const searchPanel = document.getElementById("searchPanel");
const searchInput = document.getElementById("searchInput");
const modal = document.getElementById("bookingModal");
const modalMovie = document.getElementById("modalMovie");
const seatMap = document.getElementById("seatMap");
const selectedSeat = document.getElementById("selectedSeat");

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    filter.classList.add("active");
    const category = filter.dataset.filter;
    cards.forEach((card) => {
      const match = category === "all" || card.dataset.category.includes(category);
      card.classList.toggle("hidden", !match);
    });
  });
});

document.getElementById("searchButton").addEventListener("click", () => {
  searchPanel.classList.add("open");
  searchPanel.setAttribute("aria-hidden", "false");
  searchInput.focus();
});

function closeSearch() {
  searchPanel.classList.remove("open");
  searchPanel.setAttribute("aria-hidden", "true");
  searchInput.value = "";
  cards.forEach((card) => card.classList.remove("hidden"));
}

document.getElementById("closeSearch").addEventListener("click", closeSearch);
searchInput.addEventListener("input", (event) => {
  const query = event.target.value.trim().toLowerCase();
  cards.forEach((card) => {
    card.classList.toggle("hidden", !card.dataset.title.toLowerCase().includes(query));
  });
});

document.querySelectorAll(".date").forEach((date) => {
  date.addEventListener("click", () => {
    document.querySelectorAll(".date").forEach((item) => item.classList.remove("active"));
    date.classList.add("active");
  });
});

function buildSeats() {
  seatMap.innerHTML = "";
  for (let row = 1; row <= 3; row += 1) {
    for (let number = 1; number <= 6; number += 1) {
      const seat = document.createElement("button");
      seat.className = "seat";
      seat.textContent = `${row}-${number}`;
      seat.addEventListener("click", () => {
        document.querySelectorAll(".seat").forEach((item) => item.classList.remove("selected"));
        seat.classList.add("selected");
        selectedSeat.textContent = `Ряд ${row}, место ${number}`;
      });
      seatMap.appendChild(seat);
    }
  }
}

document.querySelectorAll("[data-buy]").forEach((button) => {
  button.addEventListener("click", () => {
    modalMovie.textContent = button.dataset.buy;
    selectedSeat.textContent = "Не выбрано";
    buildSeats();
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });
});

document.querySelectorAll("[data-close-modal]").forEach((button) => {
  button.addEventListener("click", () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  });
});

document.getElementById("confirmBooking").addEventListener("click", (event) => {
  if (selectedSeat.textContent === "Не выбрано") {
    event.currentTarget.textContent = "Сначала выберите место";
    setTimeout(() => { event.currentTarget.textContent = "Продолжить"; }, 1600);
    return;
  }
  event.currentTarget.textContent = "Место забронировано";
  setTimeout(() => {
    modal.classList.remove("open");
    event.currentTarget.textContent = "Продолжить";
  }, 1200);
});

document.getElementById("trailerButton").addEventListener("click", () => {
  window.open("https://www.youtube.com/results?search_query=Дюна+2+официальный+трейлер", "_blank");
});