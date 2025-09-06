import { useState, useEffect } from "react";
import styles from "./weather.module.scss";
const weatherData = {
    hanoi: { city: "Hà Nội", temp: 28, weather: "Nắng", humidity: 65 },
    hcm: { city: "TP.HCM", temp: 32, weather: "Có mây", humidity: 78 },
    danang: { city: "Đà Nẵng", temp: 30, weather: "Mưa nhẹ", humidity: 82 }
};
function Weather() {
    const [cityKey, setCityKey] = useState("hanoi");
    const [data, setData] = useState(weatherData[cityKey]);

    // Cập nhật khi đổi thành phố
    useEffect(() => {
        setData(weatherData[cityKey]);
    }, [cityKey]);

    const getIconClass = (weather) => {
        const w = weather.toLowerCase();
        if (w.includes("nắng")) return "fas fa-sun";
        if (w.includes("mây")) return "fas fa-cloud-sun";
        if (w.includes("mưa")) return "fas fa-cloud-showers-heavy";
    };
    const getWeatherByTemp = (temp) => {
        if (temp >= 33) return "Nắng";
        if (temp >= 28) return "Có mây";
        return "Mưa nhẹ";
    };

    const refreshWeather = () => {
        const randomTemp = data.temp + (Math.floor(Math.random() * 11) - 5);
        const limitedTemp = Math.max(15, Math.min(40, randomTemp)); // giới hạn
        const randomHumidity = Math.min(
            100,
            Math.max(10, data.humidity + (Math.floor(Math.random() * 11) - 5))
        );
        const newWeather = getWeatherByTemp(limitedTemp);

        setData({ ...data, temp: limitedTemp, humidity: randomHumidity, weather: newWeather });
    };

    return (
        <div className={styles["weather-page"]}>
        <div className={styles.app}>
            <h2 className={styles["weather-title"]}>🌍 Weather App</h2>

            <select value={cityKey} onChange={(e) => setCityKey(e.target.value)}>
                {Object.keys(weatherData).map(key => (
                    <option key={key} value={key}>
                        {weatherData[key].city}
                    </option>
                ))}
            </select>

            <div className={styles.info}>
                <div className={styles.icon}><i className={getIconClass(data.weather)}></i></div>
                <p><strong>Thành phố:</strong> {data.city}</p>
                <p><strong>Nhiệt độ:</strong> {data.temp}°C</p>
                <p><strong>Thời tiết:</strong> {data.weather}</p>
                <p><strong>Độ ẩm:</strong> {data.humidity}%</p>
            </div>

            <button onClick={refreshWeather}><i className="fas fa-sync-alt"></i> Làm mới</button>
        </div>

        </div>
    );
}
export default Weather;