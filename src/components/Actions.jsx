import React from 'react';

const Actions = ({ t, money, buyBusiness, BUSINESS_TYPES, staff, hireStaff, fireStaff, endDay, day, btnStyle, currentEvent }) => {
    if (currentEvent) return null;

    return (
        <div style={{ backgroundColor: 'rgba(20,83,45,0.8)', borderRadius: '0.5rem', padding: '1.5rem', border: '4px solid #4ade80', marginBottom: '1rem' }}>
            <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '1rem' }}>{t.buildBusinessHeader}</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem', marginBottom: '1rem' }}>
                {Object.entries(BUSINESS_TYPES).map(([k, b]) => (
                    <button
                        key={k}
                        onClick={() => buyBusiness(k)}
                        disabled={money < b.cost}
                        style={{
                            ...btnStyle,
                            textAlign: 'left',
                            backgroundColor: money < b.cost ? '#374151' : '#1e3a8a',
                            color: 'white',
                            opacity: money < b.cost ? 0.5 : 1,
                            transition: 'all 0.2s ease',
                            transform: money >= b.cost ? 'scale(1)' : 'scale(0.95)',
                            boxShadow: money >= b.cost ? '0 4px 8px rgba(0, 0, 0, 0.2)' : 'none'
                        }}
                        onMouseEnter={(e) => {
                            if (money >= b.cost) {
                                e.target.style.backgroundColor = '#1e40af';
                                e.target.style.transform = 'scale(1.02)';
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (money >= b.cost) {
                                e.target.style.backgroundColor = '#1e3a8a';
                                e.target.style.transform = 'scale(1)';
                            }
                        }}
                    >
                        <div style={{ fontSize: '0.75rem', fontWeight: 'bold' }}>{b.name}</div>
                        <div style={{ fontSize: '0.75rem', color: '#d1d5db' }}>{b.description}</div>
                        <div style={{ marginTop: '0.5rem', display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}><span style={{ color: '#facc15' }}>{t.costLabel} {b.cost}g</span><span style={{ color: '#4ade80' }}>+{b.dailyIncome}g{t.costPerDay}</span></div>
                    </button>
                ))}
            </div>

            {/* Staff Management Section */}
            <div style={{ backgroundColor: 'rgba(147, 51, 234, 0.1)', borderRadius: '0.5rem', padding: '1rem', marginTop: '1rem', border: '2px solid #a855f7' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.75rem', color: '#c084fc' }}>{t.hireStaff}</h3>

                {/* Staff Benefits Info */}
                <div style={{ backgroundColor: 'rgba(0,0,0,0.3)', padding: '0.75rem', borderRadius: '0.25rem', marginBottom: '0.75rem', fontSize: '0.875rem' }}>
                    <div style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>{t.staffBenefits}</div>
                    <div style={{ color: '#d1d5db', lineHeight: '1.4' }}>
                        <div>{t.incomeBonus}</div>
                        <div>{t.healthBonus}</div>
                        <div>{t.reputationBonus}</div>
                        <div style={{ color: '#fca5a5' }}>{t.staffCost}</div>
                    </div>
                    {staff > 0 && (
                        <div style={{ marginTop: '0.5rem', color: '#4ade80', fontWeight: 'bold' }}>
                            {t.staffEfficiency.replace('{bonus}', staff * 5)}
                        </div>
                    )}
                </div>

                {/* Staff Actions */}
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <button
                        onClick={hireStaff}
                        disabled={money < (200 + staff * 50)}
                        style={{
                            ...btnStyle,
                            backgroundColor: money >= (200 + staff * 50) ? '#7c3aed' : '#4b5563',
                            color: 'white',
                            fontSize: '0.875rem',
                            opacity: money >= (200 + staff * 50) ? 1 : 0.5
                        }}
                    >
                        {t.hireStaff} ({200 + staff * 50}g)
                    </button>

                    <button
                        onClick={fireStaff}
                        disabled={staff === 0}
                        style={{
                            ...btnStyle,
                            backgroundColor: staff > 0 ? '#dc2626' : '#4b5563',
                            color: 'white',
                            fontSize: '0.875rem',
                            opacity: staff > 0 ? 1 : 0.5
                        }}
                    >
                        {t.fireStaff}
                    </button>

                    <div style={{ marginLeft: 'auto', color: '#a78bfa', fontWeight: 'bold' }}>
                        {staff} {t.staff}
                    </div>
                </div>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                <button
                    onClick={endDay}
                    style={{ ...btnStyle, backgroundColor: '#ea580c', color: 'white', flexGrow: 1, fontSize: '1.25rem', padding: '1.25rem' }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = '#c2410c'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = '#ea580c'}
                >
                    ⏭️ {t.endDayButton.replace('{day}', day)}
                </button>
            </div>
        </div>
    );
};

export default Actions;