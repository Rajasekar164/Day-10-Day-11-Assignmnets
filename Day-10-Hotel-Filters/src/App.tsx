
import { useState } from "react";
import type { Hotel, FilterState } from "./types";
import { hotels } from "./data/hotels";
import FilterForm from "./components/FilterForm";
import HotelList from "./components/HotelList";
import "./App.css";

function App() {

    const [filters, setFilters] = useState<FilterState>({
        destination: "",
        checkIn: "",
        checkOut: "",
        guests: 1,
        maxPrice: 20000,
        stars: 0
    });

    const handleFilterChange = (
        name: keyof FilterState,
        value: string | number
    ) => {
        setFilters((prevFilters) => ({
            ...prevFilters,
            [name]: value
        }));
    };

    const handleReset = () => {
        setFilters({
            destination: "",
            checkIn: "",
            checkOut: "",
            guests: 1,
            maxPrice: 20000,
            stars: 0
        });
    };

    const filteredHotels: Hotel[] = hotels.filter((hotel) => {
        return (
            hotel.destination.toLowerCase().includes(
                filters.destination.toLowerCase()
            ) &&
            hotel.price <= filters.maxPrice &&
            hotel.stars >= filters.stars &&
            hotel.maxGuests >= filters.guests
        );
    });

    
    return (
        <main className="app-container">
            <header className="app-header">
                <h1>StayFinder</h1>
                <p>Discover comfortable stays at the best prices.</p>
            </header>

            <FilterForm
                filters={filters}
                onFilterChange={handleFilterChange}
                onReset={handleReset}
            />

            <HotelList hotels={filteredHotels} />
        </main>
    );
}
export default App;