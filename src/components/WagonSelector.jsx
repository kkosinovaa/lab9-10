import React from 'react';

const WagonSelector = ({ selectedWagon, onWagonChange }) => {
    const wagons = [1, 2, 3, 4, 5]; // Доступні вагони

    return (
        <div style={{ marginBottom: '20px' }}>
            <label style={{ fontWeight: 'bold', marginRight: '10px' }}>Оберіть вагон:</label>
            <select
                value={selectedWagon}
                onChange={(e) => onWagonChange(Number(e.target.value))}
                style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
            >
                {wagons.map(num => (
                    <option key={num} value={num}>Вагон №{num} (Купе)</option>
                ))}
            </select>
        </div>
    );
};

export default WagonSelector;