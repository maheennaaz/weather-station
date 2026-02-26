import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { format, parseISO } from 'date-fns';
import { weatherApi } from '../services/weatherApi';

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="glass-panel" style={{ padding: '12px', borderRadius: '12px' }}>
                <p style={{ margin: 0, fontWeight: 600, marginBottom: '8px' }}>{format(parseISO(label), 'MMM do')}</p>
                <p style={{ margin: 0, color: 'var(--accent-color)' }}>Avg: {payload[0].value}°</p>
                <p style={{ margin: 0, color: '#f8fafc', fontSize: '0.9rem' }}>Max: {payload[0].payload.maxtemp}°</p>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Min: {payload[0].payload.mintemp}°</p>
            </div>
        );
    }
    return null;
};

const Forecast = ({ location }) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const result = await weatherApi.getForecast(location);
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
                <p className="text-muted">Loading 7-day forecast for {location}...</p>
            </div>
        );
    }

    if (!data?.forecast) return null;

    // Transform data for chart
    const chartData = Object.values(data.forecast).map(day => ({
        date: day.date,
        avgtemp: day.avgtemp,
        maxtemp: day.maxtemp,
        mintemp: day.mintemp,
        sunhour: day.sunhour
    }));

    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px', height: '100%' }}>
            <div>
                <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>7-Day Forecast</h1>
                <p className="text-muted">Expected average temperatures for {data.location.name}</p>
            </div>

            <div className="glass-panel" style={{ flexGrow: 1, minHeight: '300px', padding: '24px 24px 0 0' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="var(--accent-color)" stopOpacity={0.4} />
                                <stop offset="95%" stopColor="var(--accent-color)" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                        <XAxis
                            dataKey="date"
                            tickFormatter={(tick) => format(parseISO(tick), 'EEE')}
                            stroke="var(--text-secondary)"
                            axisLine={false}
                            tickLine={false}
                            dy={10}
                        />
                        <YAxis
                            stroke="var(--text-secondary)"
                            axisLine={false}
                            tickLine={false}
                            dx={-10}
                            tickFormatter={(tick) => `${tick}°`}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Area
                            type="monotone"
                            dataKey="avgtemp"
                            stroke="var(--accent-color)"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#colorTemp)"
                            activeDot={{ r: 6, fill: 'var(--accent-color)', stroke: '#1e293b', strokeWidth: 2 }}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                {chartData.slice(0, 4).map((day, idx) => (
                    <div key={idx} className="glass-card" style={{ padding: '16px', textAlign: 'center' }}>
                        <h4 className="text-muted" style={{ fontWeight: 500, marginBottom: '8px' }}>
                            {format(parseISO(day.date), 'EEEE')}
                        </h4>
                        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: '8px' }}>
                            <span style={{ fontSize: '1.8rem', fontWeight: 600 }}>{day.maxtemp}°</span>
                            <span className="text-muted" style={{ fontSize: '1rem' }}>{day.mintemp}°</span>
                        </div>
                        <div className="text-muted" style={{ fontSize: '0.85rem', marginTop: '8px' }}>
                            {day.sunhour} hours of sun
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Forecast;
