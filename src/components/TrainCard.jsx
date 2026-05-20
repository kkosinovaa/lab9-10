import React from 'react';
import styles from './TrainCard.module.css';

const TrainCard = ({train}) =>{
    return(
        <div className={styles.card}>
            <div className={styles.trainInfo}>
                <div className={styles.number}>
                    {train.number}
                </div>
                <div className={styles.route}>
                    <span>{train.departureCity}</span>
                    <span className={styles.arrow}>→</span>
                    <span>{train.arrivalCity}</span>
                </div>
            </div>

            <div className={styles.timeInfo}>
                <div className={styles.timeBlock}>
                    <span className={styles.date}>{train.departureDate}</span>
                    <span className={styles.time}>{train.departureTime}</span>
                </div>
                <div className={styles.duration}>
                   В дорозі: {train.duration}
                </div>
            </div>

            <div className={styles.actionBlock}>
                <button className={styles.bookBtn}>Вибрати місця</button>
            </div>
        </div>
    );
};

export default TrainCard;