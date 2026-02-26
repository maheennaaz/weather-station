import React from 'react';

const WeatherCard = ({ title, value, unit, icon: Icon, subtitle }) => {
    return (
        <div className="glass-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <h3 className="text-muted" style={{ fontSize: '1rem', fontWeight: 500 }}>{title}</h3>
                {Icon && <div style={{ background: 'rgba(56, 189, 248, 0.1)', padding: '8px', borderRadius: '10px' }}><Icon size={20} color="var(--accent-color)" /></div>}
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                <h2 style={{ fontSize: '2.5rem', fontWeight: 700, margin: 0 }} className="text-gradient">
                    {value}
                </h2>
                {unit && <span className="text-muted" style={{ fontSize: '1.1rem', fontWeight: 500 }}>{unit}</span>}
            </div>

            {subtitle && (
                <p className="text-muted" style={{ marginTop: '12px', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    {subtitle}
                </p>
            )}
        </div>
    );
};

export default WeatherCard;
