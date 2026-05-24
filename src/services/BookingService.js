const STORAGE_KEY = 'uz_bookings';

export const BookingService = {
    getAllBookings: ()=>{
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    },

    saveBooking: (bookingData) => {
        const bookings = BookingService.getAllBookings();
        bookings.push({
            ...bookingData,
            id: Date.now(),
            date: new Date().toISOString()
        });
        localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    },

    getBookedSeats: (trainId, wagonNumber) => {
        const bookings = BookingService.getAllBookings();
        const relevantBookings = bookings.filter(
            b => b.trainId === trainId && b.wagonNumber === wagonNumber
        );

        return relevantBookings.flatMap(b => b.seats)
    }
};