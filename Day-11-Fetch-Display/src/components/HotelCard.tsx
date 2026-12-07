
import type { Hotel } from "../types";

interface HotelCardProps {
  hotel: Hotel;
}

function HotelCard({ hotel }: HotelCardProps) {
  return (
    <div className="hotel-card">
      <div className="hotel-info">
        <h2>{hotel.hotel.name}</h2>

        <p>
          {hotel.hotel.location.city},{" "}
          {hotel.hotel.location.state}
        </p>

        <p>{hotel.hotel.propertyType}</p>

        <p>⭐ {hotel.hotel.starRating} Stars</p>

        <p>Room: {hotel.room.type}</p>

        <p>Guests: {hotel.room.guests}</p>

        <div className="hotel-details">
          <span>{hotel.stay.nights} Nights</span>

          <strong>
            {hotel.pricing.currency} {hotel.pricing.totalRate}
          </strong>
        </div>

        <p>
          Check-in: {hotel.stay.checkInDate}
        </p>

        <p>
          Check-out: {hotel.stay.checkOutDate}
        </p>
      </div>
    </div>
  );
}

export default HotelCard;
