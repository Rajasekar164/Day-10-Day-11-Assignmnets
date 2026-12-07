import type { Hotel } from "../types";
import HotelCard from "./HotelCard";

interface HotelListProps {
  hotels: Hotel[];
  onClearFilters: () => void;
}

function HotelList({ hotels, onClearFilters }: HotelListProps) {
  if (hotels.length === 0) {
    return (
      <div className="empty-state">
        <h2>No hotels found!</h2>
        <p>Try changing your search or filters.</p>

        <button onClick={onClearFilters}>
          Clear Filters
        </button>
      </div>
    );
  }

  return (
    <div className="hotel-grid">
      {hotels.map((hotel, index) => (
        <HotelCard key={`${hotel.hotel.name}-${index}`} hotel={hotel} />
      ))}
    </div>
  );
}

export default HotelList;