import axios from "axios";

export const fetchNearbyPlaces = async (lat, lng, category) => {
  let filter = "";

  switch (category) {
    case "cafe":
      filter = `node["amenity"="cafe"]`;
      break;
    case "restaurant":
      filter = `node["amenity"="restaurant"]`;
      break;
    case "hospital":
      filter = `node["amenity"="hospital"]`;
      break;
    case "hotel":
      filter = `node["tourism"="hotel"]`;
      break;
    default:
      filter = `node["amenity"="cafe"]`;
  }

  const query = `
    [out:json];
    ${filter}(around:5000,${lat},${lng});
    out;
  `;

  const url = "https://overpass-api.de/api/interpreter";

  const response = await axios.post(url, query, {
    headers: { "Content-Type": "text/plain" },
  });

  return response.data.elements;
};
