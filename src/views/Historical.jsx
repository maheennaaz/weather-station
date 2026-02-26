import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { format, parseISO } from 'date-fns';
import { weatherApi } from '../services/weatherApi';

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="glass-panel" style={{ padding: '12px', borderRadius: '12px' }}>
                <p style={{ margin: 0, fontWeight: 600, marginBottom: '8px' }}>{format(parseISO(label), 'MMM do')}</p>
                <p style={{ margin: 0, color: 'var(--accent-color)' }}>Precipitation: {payload[0].value}mm</p>
            </div>
        );
    }
    return null;
};

const Historical = ({ location }) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const result = await weatherApi.getHistorical(location);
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
                <p className="text-muted">Loading past week's analytics for {location}...</p>
            </div>
        );
    }

    if (!data?.historical) return null;

    // Transform data
    const chartData = Object.values(data.historical).map(day => ({
        date: day.date,
        avgtemp: day.avgtemp,
        precip: day.precip
    })).reverse(); // Oldest first

    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px', height: '100%' }}>
            <div>
                <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>Historical Analytics</h1>
                <p className="text-muted">Past 7 days precipitation analysis for {data.location.name}</p>
            </div>

            <div className="glass-panel" style={{ flexGrow: 1, minHeight: '400px', padding: '24px 24px 0 0' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                        <XAxis
                            dataKey="date"
                            tickFormatter={(tick) => format(parseISO(tick), 'MMM dd')}
                            stroke="var(--text-secondary)"
                            axisLine={false}
                            tickLine={false}
                            dy={10}
                        />
                        <YAxis
                            yAxisId="left"
                            stroke="var(--text-secondary)"
                            axisLine={false}
                            tickLine={false}
                            dx={-10}
                            tickFormatter={(tick) => `${tick}mm`}
                        />
                        <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} content={<CustomTooltip />} />
                        <Bar yAxisId="left" dataKey="precip" fill="url(#colorPrecip)" radius={[4, 4, 0, 0]} barSize={40}>
                        </Bar>
                        <defs>
                            <linearGradient id="colorPrecip" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.8} />
                                <stop offset="100%" stopColor="#0ea5e9" stopOpacity={0.4} />
                            </linearGradient>
                        </defs>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default Historical;
