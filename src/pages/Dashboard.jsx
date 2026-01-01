import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";import { fetchNearbyPlaces } from "../services/overpassApi";
import { getDistanceKm } from "../utils/distance";

function Dashboard() {
 const [searchText, setSearchText] = useState("");
   const [location, setLocation] = useState(null);
   const [places, setPlaces] = useState([]);
   const [category, setCategory] = useState("cafe");
   const [error, setError] = useState("");

const navigate = useNavigate();

const logout = () => {
  localStorage.removeItem("token");
  navigate("/");
};

   const findPlaces = (selectedCategory) => {
     setCategory(selectedCategory);
 
     navigator.geolocation.getCurrentPosition(
       async (pos) => {
         const lat = pos.coords.latitude;
         const lng = pos.coords.longitude;
         setLocation({ lat, lng });
 
         try {
        //    const data = await    fetchNearbyPlaces(lat, lng, selectedCategory);
           const data = await fetchNearbyPlaces(lat, lng, selectedCategory);
 
           const withDistance = data.map((p) => ({
             ...p,
             distance: getDistanceKm(lat, lng, p.lat, p.lon),
           }));
 
           withDistance.sort((a, b) => a.distance - b.distance);
           setPlaces(withDistance);
           setError("");
         } catch {
           setError("Failed to fetch places");
         }
       },
       () => setError("Location access denied")
     );
   };
 
   // 🔍 SEARCH FILTER
   const filteredPlaces = places.filter((p) =>
     (p.tags?.name || "")
       .toLowerCase()
       .includes(searchText.toLowerCase())
   );
 
   return (
     <div className="container">
       <h1>📍 Nearby Services Finder</h1>
 
       {/* CATEGORY BUTTONS */}
       <div>
         <button onClick={() => findPlaces("cafe")}>☕ Cafes</button>
         <button onClick={() => findPlaces("restaurant")}>🍽️ Restaurants</button>
         <button onClick={() => findPlaces("hotel")}>🏨 Hotels</button>
         <button onClick={() => findPlaces("hospital")}>🏥 Hospitals</button>
       </div>
 
       {/* SEARCH BAR */}
       <input
         type="text"
         placeholder="🔍 Search places..."
         value={searchText}
         onChange={(e) => setSearchText(e.target.value)}
         className="search"
       />
 
       {error && <p style={{ color: "red" }}>{error}</p>}
 
       {/* MAP */}
       {location && (
         <div className="map-box">
           <MapContainer
             center={[location.lat, location.lng]}
             zoom={15}
             style={{ height: "400px", width: "100%" }}
           >
             <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
 
             {/* USER LOCATION */}
             <Marker position={[location.lat, location.lng]}>
               <Popup>You are here 📍</Popup>
             </Marker>
 
             {/* PLACES */}
             {filteredPlaces.map((p) => (
               <Marker key={p.id} position={[p.lat, p.lon]}>
                 <Popup>
                   <b>{p.tags?.name || "Unnamed Place"}</b>
                   <br />
                   📏 {p.distance.toFixed(2)} km
                 </Popup>
               </Marker>
             ))}
           </MapContainer>
         </div>
       )}
 
       {/* CARDS */}
       <div className="places">
         {filteredPlaces.length === 0 && places.length > 0 && (
           <p>No places match your search</p>
         )}
 
         {filteredPlaces.map((p) => (
           <div className="card" key={p.id}>
             <h4>{p.tags?.name || "Unnamed Place"}</h4>
             <small>
               📏 {p.distance.toFixed(2)} km <br />
               Category: {category}
             </small>
           </div>
         ))}
       </div>
       <button onClick={logout}>Logout</button>

     </div>
   );
}

export default Dashboard;
