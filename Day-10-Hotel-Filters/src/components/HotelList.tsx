
import type { Hotel } from "../types";

interface HotelListProps {
    hotels: Hotel[];
}

function HotelList({ hotels }: HotelListProps) {
    return (
        <section className="hotel-section">
            <h2>Available Hotels ({hotels.length})</h2>

            {hotels.length === 0 ? (
                <p className="empty-message">
                    No hotels found. Try changing your filters.
                </p>
            ) : (
                <div className="hotel-grid">
                    {hotels.map((hotel) => (
                        <article className="hotel-card" key={hotel.id}>
                            <img src={hotel.image} alt={hotel.name} />

                            <div className="hotel-info">
                                <h3>{hotel.name}</h3>
                                <p>📍 {hotel.destination}</p>
                                <p>⭐ {hotel.stars} Stars</p>
                                <p>👥 Up to {hotel.maxGuests} Guests</p>

                                <h3 className="hotel-price">
                                    ₹{hotel.price.toLocaleString("en-IN")}
                                    <span> / night</span>
                                </h3>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}

export default HotelList;
