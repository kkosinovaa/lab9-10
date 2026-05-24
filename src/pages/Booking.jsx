import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import WagonSelector from '../components/WagonSelector';
import SeatMap from '../components/SeatMap';
import BookingForm from '../components/BookingForm';
import { BookingService } from '../services/BookingService';

const Booking = () => {
    const { trainId } = useParams();
    const navigate = useNavigate();

    const [selectedWagon, setSelectedWagon] = useState(1);
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [bookedSeats, setBookedSeats] = useState([]);

    useEffect(() => {
        const occupied = BookingService.getBookedSeats(trainId, selectedWagon);
        setBookedSeats(occupied);
        setSelectedSeats([]);
    }, [trainId, selectedWagon]);

    const toggleSeatSelection = (seatId) => {
        setSelectedSeats((prev) =>
            prev.includes(seatId)
                ? prev.filter(id => id !== seatId)
                : [...prev, seatId]
        );
    };

    const handleBookingSubmit = (userData) => {
        const bookingData = {
            trainId,
            wagonNumber: selectedWagon,
            seats: selectedSeats,
            user: userData
        };

        BookingService.saveBooking(bookingData);

        toast.success(`Квитки успішно заброньовано на ім'я ${userData.name}!`);

        setBookedSeats([...bookedSeats, ...selectedSeats]);
        setSelectedSeats([]);
    };

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px' }}>
            <button
                onClick={() => navigate('/')}
                style={{ marginBottom: '20px', padding: '8px 16px', cursor: 'pointer', background: 'transparent', border: '1px solid #00529C', color: '#00529C', borderRadius: '4px' }}
            >
                ← Повернутися до пошуку
            </button>

            <h2 style={{ color: '#15293E', marginBottom: '20px' }}>Бронювання квитків на потяг {trainId}</h2>

            <WagonSelector selectedWagon={selectedWagon} onWagonChange={setSelectedWagon} />

            <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
                <div style={{ flex: '1 1 300px' }}>
                    <h3 style={{ marginBottom: '15px' }}>Оберіть місця</h3>
                    <SeatMap
                        selectedSeats={selectedSeats}
                        bookedSeats={bookedSeats}
                        onSeatClick={toggleSeatSelection}
                    />
                </div>

                <div style={{ flex: '1 1 300px' }}>
                    <div style={{ background: 'white', padding: '24px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                        <h3 style={{ marginBottom: '15px' }}>Оформлення</h3>
                        <div style={{ marginBottom: '20px', padding: '10px', backgroundColor: '#F4F5F7', borderRadius: '4px' }}>
                            <strong>Обрані місця:</strong> {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'Не обрано'}
                        </div>

                        <BookingForm selectedSeats={selectedSeats} onSubmit={handleBookingSubmit} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Booking;