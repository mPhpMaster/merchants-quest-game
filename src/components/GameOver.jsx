import React from 'react';
import { RotateCcw } from 'lucide-react';

const GameOver = ({ gameState, t, day, businesses, totalProfit, money, highScore, startGame, btnStyle, isRTL }) => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', color: 'white', direction: isRTL ? 'rtl' : 'ltr', position: 'relative' }}>
            <h1 style={{ fontSize: 'clamp(2rem, 10vw, 6rem)', fontWeight: 'bold', marginBottom: '1rem', color: '#ef4444' }}>{gameState === 'death' ? t.youDied : t.bankrupt}</h1>
            <p style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>{gameState === 'death' ? `${t.healthOut} ${day}` : `${t.outOfMoney} ${day}`}</p>
            <div style={{ backgroundColor: 'rgba(0,0,0,0.6)', borderRadius: '0.5rem', padding: '2rem', width: '100%', maxWidth: '32rem', border: '4px solid #eab308', color: 'white', direction: isRTL ? 'rtl' : 'ltr' }}>
                <h2 style={{ fontSize: '2.25rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#fde047', textAlign: 'center' }}>{t.gameOver}</h2>
                <div style={{ textAlign: isRTL ? 'right' : 'left' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}><span>{t.days}</span><span style={{ fontWeight: 'bold' }}>{day}</span></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}><span>{t.businesses}</span><span style={{ fontWeight: 'bold' }}>{businesses.length}</span></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}><span>{t.totalProfit}</span><span style={{ fontWeight: 'bold', color: '#4ade80' }}>{totalProfit}g</span></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '2px solid #fde047', paddingTop: '0.5rem', marginTop: '0.5rem' }}><span>{t.score}</span><span style={{ fontWeight: 'bold', color: '#facc15' }}>{(money + businesses.length * 500 + totalProfit).toLocaleString()}</span></div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
                    <span>{t.highScore}</span>
                    <span style={{ fontWeight: 'bold', color: '#facc15' }}>{highScore.toLocaleString()}</span>
                </div>
            </div>
            <button onClick={startGame} style={{ ...btnStyle, backgroundColor: '#eab308', color: 'black', fontSize: '1.5rem', padding: '1rem 3rem' }} onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'} onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}>
                <RotateCcw style={{ display: 'inline', marginRight: isRTL ? '0' : '0.5rem', marginLeft: isRTL ? '0.5rem' : '0' }} size={24} />
                {t.tryAgain}
            </button>
        </div>
    );
};

export default GameOver;