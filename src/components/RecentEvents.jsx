import React from 'react';

const RecentEvents = ({ t, eventHistory }) => {
    return (
        <div style={{ backgroundColor: 'rgba(31,41,55,0.8)', borderRadius: '0.5rem', padding: '1rem', border: '4px solid #4b5563' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.75rem' }}>{t.recentEvents}</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '12rem', overflowY: 'auto' }}>
                {eventHistory.slice(-5).reverse().map((e, i) => (
                    <div key={i} style={{ fontSize: '0.875rem', backgroundColor: 'rgba(0,0,0,0.4)', padding: '0.5rem', borderRadius: '0.25rem' }}>
                        <div style={{ color: '#9ca3af' }}>{t.dayLabel} {e.day}</div>
                        <div>{e.event}</div>
                        <div style={{ color: '#facc15' }}>→ {e.choice}</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RecentEvents;