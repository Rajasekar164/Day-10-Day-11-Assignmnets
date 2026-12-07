
export interface Hotel {
    id: number;
    name: string;
    destination: string;
    price: number;
    stars: number;
    maxGuests: number;
    image: string;
}

export interface FilterState {
    destination: string;
    checkIn: string;
    checkOut: string;
    guests: number;
    maxPrice: number;
    stars: number;
}
