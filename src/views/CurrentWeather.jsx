import React, { useState, useEffect } from 'react';
import { CloudRain, Droplets, Eye, Thermometer, Wind, Sunrise, Sunset, Navigation } from 'lucide-react';
import WeatherCard from '../components/WeatherCard';
import { weatherApi } from '../services/weatherApi';

const CurrentWeather = ({ location }) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                const result = await weatherApi.getCurrentWeather(location);
                setData(result);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        if (location) {
            fetchData();
        }
    }, [location]);

    if (loading) {
        return (
            <div className="animate-fade-in" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                    <div className="spinner" style={{ width: '40px', height: '40px', border: '3px solid rgba(255,255,255,0.1)', borderTopColor: 'var(--accent-color)', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
                    <p className="text-muted">Loading weather data for {location}...</p>
                </div>
                <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
            </div>
        );
    }

    if (error) {
        return (
            <div className="animate-fade-in glass-panel" style={{ padding: '40px', textAlign: 'center', borderColor: 'var(--danger-color)' }}>
                <h3 style={{ color: 'var(--danger-color)', marginBottom: '12px' }}>Error fetching data</h3>
                <p className="text-muted">{error}</p>
            </div>
        );
    }

    if (!data || !data.current) return null;

    const { current, location: loc } = data;

    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px', height: '100%' }}>
            {/* Header Section */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>{loc.name}</h1>
                    <p className="text-muted" style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Navigation size={18} /> {loc.country} &bull; {loc.localtime}
                    </p>
                </div>
                <div className="glass-panel" style={{ padding: '16px 24px', display: 'flex', alignItems: 'center', gap: '24px' }}>
                    {current.weather_icons && current.weather_icons.length > 0 && (
                        <img
                            src={current.weather_icons[0]}
                            alt="Weather Icon"
                            style={{ width: '64px', height: '64px', borderRadius: '12px' }}
                        />
                    )}
                    <div>
                        <div style={{ fontSize: '3rem', fontWeight: 700, lineHeight: 1 }} className="text-gradient">
                            {current.temperature}&deg;
                        </div>
                        <div className="text-muted" style={{ fontWeight: 500, marginTop: '4px' }}>
                            {current.weather_descriptions[0]}
                        </div>
                    </div>
                </div>
            </div>

            {/* Metrics Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
                <WeatherCard
                    title="Wind Status"
                    value={current.wind_speed}
                    unit="km/h"
                    icon={Wind}
                    subtitle={`Direction: ${current.wind_dir}`}
                />
                <WeatherCard
                    title="Humidity"
                    value={current.humidity}
                    unit="%"
                    icon={Droplets}
                    subtitle="Dew Point Status Normal"
                />
                <WeatherCard
                    title="Visibility"
                    value={current.visibility}
                    unit="km"
                    icon={Eye}
                    subtitle={current.visibility > 8 ? "Clear View" : "Haze/Fog possible"}
                />
                <WeatherCard
                    title="Feels Like"
                    value={current.feelslike}
                    unit="&deg;"
                    icon={Thermometer}
                    subtitle={current.feelslike > current.temperature ? "Warmer than actual" : current.feelslike < current.temperature ? "Cooler than actual" : "Similar to actual"}
                />
                <WeatherCard
                    title="Precipitation"
                    value={current.precip}
                    unit="mm"
                    icon={CloudRain}
                    subtitle={`${current.cloudcover}% Cloud Cover`}
                />
                <WeatherCard
                    title="Pressure"
                    value={current.pressure}
                    unit="hPa"
                    icon={Sunrise}
                    subtitle={`UV Index: ${current.uv_index}`}
                />
            </div>
        </div>
    );
};

export default CurrentWeather;
