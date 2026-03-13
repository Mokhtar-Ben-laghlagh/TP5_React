function TemperatureInput({ temperature, onTemperatureChange, scale }) {
    return (
        <input
            type="number"
            value={temperature}
            onChange={(e) => onTemperatureChange(e.target.value, scale)}
            placeholder={`Température en ${scale === 'c' ? '°C' : '°F'}`}
        />
    );
}

export default TemperatureInput;