import React from 'react';

const Businesses = ({ t, businesses, upgradeBusiness, money, btnStyle, language }) => {
    return (
        <div style={{ backgroundColor: 'rgba(30,41,59,0.8)', borderRadius: '0.5rem', padding: '1.5rem', border: '4px solid #60a5fa' }}>
            <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '1rem' }}>{t.businessesSection} ({businesses.length})</h2>
            {businesses.length === 0 ? (
                <p style={{ color: '#d1d5db', textAlign: 'center', padding: '2rem' }}>{t.noBusiness}</p>
            ) : (
                <div>
                    {businesses.map(b => (
                        <div key={b.id} style={{ backgroundColor: 'rgba(0,0,0,0.4)', padding: '0.75rem', borderRadius: '0.25rem', marginBottom: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
                            <div><span style={{ fontWeight: 'bold' }}>{b.name}</span><span style={{ marginLeft: '0.5rem', color: '#facc15', fontSize: '0.875rem' }}>{language === 'ar' ? `${t.levelSuffix} ${b.level}` : `Lv. ${b.level}`}</span></div>
                            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}><div style={{ textAlign: 'right', marginRight: '0.5rem' }}><div style={{ color: '#4ade80' }}>+{b.income}g{t.costPerDay}</div><div style={{ color: '#ef4444', fontSize: '0.875rem' }}>-{b.upkeep}g {t.upkeepLabel}</div></div><button onClick={() => upgradeBusiness(b.id)} disabled={money < Math.floor(b.income * 1.5)} style={{ ...btnStyle, padding: '0.25rem 0.75rem', fontSize: '0.875rem', backgroundColor: money < Math.floor(b.income * 1.5) ? '#4b5563' : '#7c3aed', color: 'white', opacity: money < Math.floor(b.income * 1.5) ? 0.5 : 1 }}>{t.upgradeButton.replace('{cost}', Math.floor(b.income * 1.5))}</button></div>
                        </div>
                    ))}
                    <div style={{ backgroundColor: 'rgba(202,138,4,0.3)', padding: '0.75rem', borderRadius: '0.25rem', marginTop: '1rem' }}><div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}><span>{t.dailyNet}</span><span style={{ color: '#4ade80' }}>+{businesses.reduce((s, b) => s + Math.floor(b.income * (1 + (b.level - 1) * 0.1)) - b.upkeep, 0)}g</span></div></div>
                </div>
            )}
        </div>
    );
};

export default Businesses;