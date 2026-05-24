import React, { useState } from 'react';

const BookingForm = ({ selectedSeats, onSubmit }) => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name || !formData.phone || !formData.email) {
            alert('Будь ласка, заповніть всі поля!');
            return;
        }
        if (selectedSeats.length === 0) {
            alert('Оберіть хоча б одне місце!');
            return;
        }

        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div>
                <label style={{ display: 'block', marginBottom: '5px' }}>ПІБ пасажира</label>
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Шевченко Тарас Григорович"
                    required
                    style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
                />
            </div>

            <div>
                <label style={{ display: 'block', marginBottom: '5px' }}>Номер телефону</label>
                <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+380 99 123 45 67"
                    required
                    style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
                />
            </div>

            <div>
                <label style={{ display: 'block', marginBottom: '5px' }}>Email</label>
                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="taras@example.com"
                    required
                    style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
                />
            </div>

            <button
                type="submit"
                disabled={selectedSeats.length === 0}
                style={{
                    marginTop: '10px',
                    padding: '12px',
                    backgroundColor: selectedSeats.length === 0 ? '#ccc' : '#F2C94C',
                    color: '#15293E',
                    border: 'none',
                    borderRadius: '4px',
                    fontWeight: 'bold',
                    cursor: selectedSeats.length === 0 ? 'not-allowed' : 'pointer'
                }}
            >
                Забронювати ({selectedSeats.length} квитків)
            </button>
        </form>
    );
};

export default BookingForm;