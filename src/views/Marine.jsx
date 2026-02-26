import React, { useState, useEffect } from 'react';
import { Anchor, Wind, Timer, Navigation } from 'lucide-react';
import WeatherCard from '../components/WeatherCard';
import { weatherApi } from '../services/weatherApi';

const Marine = ({ location }) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const result = await weatherApi.getMarine(location);
                setData(result);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        if (location) fetchData();
    }, [location]);

    if (loading) {
        return (
            <div className="animate-fade-in" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <p className="text-muted">Loading offshore marine metrics for {location}...</p>
            </div>
        );
    }

    if (!data?.marine) return null;

    const m = data.marine;

    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px', height: '100%' }}>
            <div>
                <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>Marine & Offshore</h1>
                <p className="text-muted" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Navigation size={16} /> Coastal metrics near {data.location.name}</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
                <WeatherCard
                    title="Water Temperature"
                    value={m.water_temp}
                    unit="&deg;"
                    icon={Timer}
                    subtitle="Surface level temperature"
                />
                <WeatherCard
                    title="Wave Height"
                    value={m.wave_height}
                    unit="m"
                    icon={Anchor}
                    subtitle={`Period: ${m.wave_period}s`}
                />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
                <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <h3 className="text-muted" style={{ fontWeight: 500, fontSize: '1.2rem', margin: 0 }}>Swell Overview</h3>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--glass-border)', paddingBottom: '12px' }}>
                        <span style={{ color: 'var(--text-secondary)' }}>Direction</span>
                        <span style={{ fontWeight: 600 }}>{m.swell_dir}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--glass-border)', paddingBottom: '12px' }}>
                        <span style={{ color: 'var(--text-secondary)' }}>Height</span>
                        <span style={{ fontWeight: 600 }}>{m.swell_height}m</span>
                    </div>
                </div>

                <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <h3 className="text-muted" style={{ fontWeight: 500, fontSize: '1.2rem', margin: 0 }}>Tidal & Wind</h3>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--glass-border)', paddingBottom: '12px' }}>
                        <span style={{ color: 'var(--text-secondary)' }}>Tidal Status</span>
                        <span style={{ fontWeight: 600 }}>{m.tide_type} at {m.tide_time}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--glass-border)', paddingBottom: '12px' }}>
                        <span style={{ color: 'var(--text-secondary)' }}>Offshore Wind</span>
                        <span style={{ fontWeight: 600 }}>{m.wind_speed} knots ({m.wind_dir})</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Marine;
