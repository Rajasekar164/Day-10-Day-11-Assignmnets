
import type { FilterState } from "../types";

interface FilterFormProps {
    filters: FilterState;
    onFilterChange: (name: keyof FilterState, value: string | number) => void;
    onReset: () => void;
}

function FilterForm({ filters, onFilterChange, onReset }: FilterFormProps) {
    return (
        <section className="filter-panel">
            <h2>Find Your Perfect Stay</h2>

            <div className="filter-grid">
                <div className="form-group">
                    <label>Destination</label>
                    <input
                        type="text"
                        placeholder="Where are you going?"
                        value={filters.destination}
                        onChange={(e) => onFilterChange("destination", e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label>Check-in</label>
                    <input
                        type="date"
                        value={filters.checkIn}
                        onChange={(e) => onFilterChange("checkIn", e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label>Check-out</label>
                    <input
                        type="date"
                        value={filters.checkOut}
                        onChange={(e) => onFilterChange("checkOut", e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label>Guests</label>
                    <input
                        type="number"
                        min="1"
                        value={filters.guests}
                        onChange={(e) => onFilterChange("guests", Number(e.target.value))}
                    />
                </div>

                <div className="form-group">
                    <label>Maximum Price (₹)</label>
                    <input
                        type="number"
                        min="0"
                        value={filters.maxPrice}
                        onChange={(e) => onFilterChange("maxPrice", Number(e.target.value))}
                    />
                </div>

                <div className="form-group">
                    <label>Star Rating</label>
                    <select
                        value={filters.stars}
                        onChange={(e) => onFilterChange("stars", Number(e.target.value))}
                    >
                        <option value="0">All Ratings</option>
                        <option value="3">3 Stars & Above</option>
                        <option value="4">4 Stars & Above</option>
                        <option value="5">5 Stars</option>
                    </select>
                </div>
            </div>

            <button className="reset-btn" onClick={onReset}>
                Reset Filters
            </button>
        </section>
    );
}

export default FilterForm;
