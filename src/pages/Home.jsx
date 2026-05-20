import React from 'react';
import TrainList from '../components/TrainList';
import styles from './Home.module.css';

const Home = () => {
    return (
        <div className={styles.homeContainer}>
            <div className={styles.heroSection}>
                <h2>Пошук пасажирських поїздів</h2>
                <p>Вкажіть маршрут та дату, щоб знайти доступні рейси</p>
            </div>
            <TrainList />
        </div>
    );
};

export default Home;