export interface Hotel {
  id: number;
  name: string;
  location: string;
  price: number;
  rating: number;
  image: string;
  description: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
}