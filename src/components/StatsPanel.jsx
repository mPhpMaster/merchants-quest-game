import React from 'react';

const StatsPanel = ({ t, totalProfit, money, businesses }) => {
    return (
        <div style={{ backgroundColor: 'rgba(30,41,59,0.8)', borderRadius: '0.5rem', padding: '1.5rem', border: '4px solid #6b7280' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>{t.statsSection}</h2>
            <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span>{t.totalProfitLabel}</span>
                    <span style={{ fontWeight: 'bold', color: '#4ade80' }}>{totalProfit}g</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>{t.scoreLabel}</span>
                    <span style={{ fontWeight: 'bold', color: '#facc15' }}>{(money + businesses.length * 500 + totalProfit).toLocaleString()}</span>
                </div>
            </div>
        </div>
    );
};

export default StatsPanel;