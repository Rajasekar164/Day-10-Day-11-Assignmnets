function HotelSkeleton() {
  return (
    <div className="hotel-card skeleton">
      <div className="skeleton-image"></div>

      <div className="hotel-info">
        <div className="skeleton-text"></div>
        <div className="skeleton-text short"></div>
        <div className="skeleton-text"></div>
      </div>
    </div>
  );
}

export default HotelSkeleton;