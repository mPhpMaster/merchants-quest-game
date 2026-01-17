import React from 'react';

const Inventory = ({ t, inventory, GOODS }) => {
    return (
        <div style={{ backgroundColor: 'rgba(120,53,15,0.8)', borderRadius: '0.5rem', padding: '1.5rem', border: '4px solid #d97706' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>{t.inventorySection}</h2>
            {Object.keys(inventory).length === 0 ? <p style={{ color: '#d1d5db', textAlign: 'center' }}>{t.inventoryEmpty}</p> : <div>{Object.entries(inventory).map(([k, a]) => a > 0 && <div key={k} style={{ backgroundColor: 'rgba(0,0,0,0.4)', padding: '0.5rem', borderRadius: '0.25rem', display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}><span>{GOODS[k].name}</span><span style={{ fontWeight: 'bold' }}>x{a}</span></div>)}</div>}
        </div>
    );
};

export default Inventory;