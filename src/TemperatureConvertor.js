import { useState } from 'react';
import TemperatureInput from './TemperatureInput';

function TemperatureConvertor() {
    const [celsius, setCelsius] = useState('');

    const toFahrenheit = (c) => {
        if (c === '' || isNaN(c)) return '';
        return ((parseFloat(c) * 9) / 5 + 32).toFixed(1);
    };

    const toCelsius = (f) => {
        if (f === '' || isNaN(f)) return '';
        return ((parseFloat(f) - 32) * 5 / 9).toFixed(1);
    };

    const handleChange = (value, scale) => {
        if (scale === 'c') {
            setCelsius(value);
        } else {
            setCelsius(toCelsius(value));
        }
    };

    const fahrenheit = toFahrenheit(celsius);

    return (
        <div className="temp-container">
            <div className="temp-input-group">
                <div>
                    <label>Celsius</label>
                    <TemperatureInput
                        temperature={celsius}
                        onTemperatureChange={handleChange}
                        scale="c"
                    />
                </div>

                <div>
                    <label>Fahrenheit</label>
                    <TemperatureInput
                        temperature={fahrenheit}
                        onTemperatureChange={handleChange}
                        scale="f"
                    />
                </div>
            </div>

            <p className="result">
                {celsius
                    ? `${celsius} °C = ${fahrenheit} °F`
                    : 'Entre une température pour voir la conversion'}
            </p>
        </div>
    );
}

export default TemperatureConvertor;