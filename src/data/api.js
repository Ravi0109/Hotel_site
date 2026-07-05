const API_URL = "https://demohotelsapi.pythonanywhere.com";
let catalogRequest;

const normalize = (hotel) => ({
  ...hotel,
  id: String(hotel.id),
  price: Number(hotel.price),
  tag: hotel.rating >= 4.5 ? "Guest favorite" : hotel.rating >= 4 ? "Highly rated" : "Available now",
  amenities: hotel.amenities || ["Free Wi-Fi", "Room service", "Restaurant", "24-hour reception"],
});

export function loadHotels() {
  if (!catalogRequest) {
    catalogRequest = fetch(`${API_URL}/hotels?limit=500&skip=0`)
      .then((response) => {
        if (!response.ok) throw new Error("Could not load hotels");
        return response.json();
      })
      .then((payload) => payload.data.map(normalize))
      .catch((error) => {
        catalogRequest = null;
        throw error;
      });
  }
  return catalogRequest;
}

export async function loadHotel(id) {
  const response = await fetch(`${API_URL}/hotels/${id}`);
  if (!response.ok) throw new Error("Could not load hotel");
  const payload = await response.json();
  return normalize(payload.data);
}

export const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(price));
