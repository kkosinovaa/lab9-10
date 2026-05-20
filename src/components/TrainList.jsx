import React, {useState} from 'react';
import TrainCard from './TrainCard';
import {trains} from '../data/trains';
import styles from './TrainList.module.css';

const TrainList = () => {
    const [from, setFrom] = useState('');
    const [to, setTo] = useState('');
    const [date, setDate] = useState('');

    const handleSwap = () => {
        setFrom(to);
        setTo(from);
    };

    const filteredTrains = trains.filter(train => {
        return (
            train.departureCity.toLowerCase().includes(from.toLowerCase()) &&
            train.arrivalCity.toLowerCase().includes(to.toLowerCase()) &&
            (date === '' || train.departureDate === date)
        );
    });

    return (
        <div className={styles.container}>
            <div className={styles.searchPanel}>
                <div className={styles.inputGroup}>
                    <label>Звідки</label>
                    <input
                        type="text"
                        placeholder="Київ"
                        value={from}
                        onChange={(e) => setFrom(e.target.value)}
                    />
                </div>

                <div className={styles.swapIcon} onClick={handleSwap}>⇄</div>

                <div className={styles.inputGroup}>
                    <label>Куди</label>
                    <input
                        type="text"
                        placeholder="Львів"
                        value={to}
                        onChange={(e) => setTo(e.target.value)}
                    />
                </div>

                <div className={styles.inputGroup}>
                    <label>Дата відправлення</label>
                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                    />
                </div>

                <button className={styles.searchBtn}>Пошук рейсів</button>
            </div>

            <div className={styles.trainsContainer}>
                {filteredTrains.length > 0 ? (
                    filteredTrains.map(train => (
                        <TrainCard key={train.id} train={train} />
                    ))
                ) : (
                    <p className={styles.noResults}>За заданим напрямком місць немає. Змініть параметри пошуку.</p>
                )}
            </div>
        </div>
    );
};

export default TrainList;