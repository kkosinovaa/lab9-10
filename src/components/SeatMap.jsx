import React from 'react';
import styles from './SeatMap.module.css';

const SeatMap = ({ selectedSeats, bookedSeats, onSeatClick }) => {
    const allSeats = Array.from({ length: 36 }, (_, i) => ({
        id: i + 1,
        isBooked: bookedSeats.includes(i + 1)
    }));

    const compartments = [];
    for (let i = 0; i < 9; i++) {
        compartments.push(allSeats.slice(i * 4, i * 4 + 4));
    }

    return (
        <div className={styles.container}>
            <div className={styles.legend}>
                <div className={styles.legendItem}><span className={`${styles.box} ${styles.free}`}></span> Вільне</div>
                <div className={styles.legendItem}><span className={`${styles.box} ${styles.selected}`}></span> Обране</div>
                <div className={styles.legendItem}><span className={`${styles.box} ${styles.booked}`}></span> Зайняте</div>
            </div>

            <div className={styles.wagonWrapper}>
                <div className={styles.wagonInterior}>
                    <div className={styles.compartmentsRow}>
                        {compartments.map((comp, index) => (
                            <div key={index} className={styles.compartment}>
                                <div className={styles.compartmentNumber}>{index + 1}</div>
                                <div className={styles.seatsGrid}>
                                    {comp.map((seat) => {
                                        const isSelected = selectedSeats.includes(seat.id);

                                        let seatClass = styles.free;
                                        if (seat.isBooked) seatClass = styles.booked;
                                        if (isSelected) seatClass = styles.selected;

                                        return (
                                            <div
                                                key={seat.id}
                                                className={`${styles.seat} ${seatClass}`}
                                                onClick={() => !seat.isBooked && onSeatClick(seat.id)}
                                                title={`Місце ${seat.id}`}
                                            >
                                                {seat.id}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className={styles.corridor}>
                        <span className={styles.corridorText}>Коридор</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SeatMap;