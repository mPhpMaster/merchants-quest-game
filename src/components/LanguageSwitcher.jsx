import React from 'react';

const btnStyle = {
    padding: '0.75rem 1.5rem',
    borderRadius: '0.375rem',
    border: 'none',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'all 0.2s ease',
    color: 'white',
    fontSize: '1rem'
};

const LanguageSwitcher = ({ language, setLanguage, isRTL, position = 'top-right', compact = false }) => (
    <div style={{
        position: 'fixed',
        top: position.includes('top') ? '1rem' : 'auto',
        bottom: position.includes('bottom') ? '1rem' : 'auto',
        right: position.includes('right') && !isRTL ? '1rem' : 'auto',
        left: (position.includes('left') && !isRTL) || (position.includes('right') && isRTL) ? '1rem' : 'auto',
        display: 'flex',
        gap: '0.5rem',
        zIndex: 10000,
        flexDirection: compact ? 'column' : 'row'
    }}>
        {['en', 'ar'].map(lang => (
            <button
                key={lang}
                onClick={() => setLanguage(lang)}
                style={{
                    ...btnStyle,
                    backgroundColor: language === lang ? '#4ade80' : 'rgba(55, 65, 81, 0.9)',
                    color: 'white',
                    fontSize: compact ? '0.75rem' : '0.875rem',
                    padding: compact ? '0.25rem 0.5rem' : '0.5rem 1rem',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                    if (language !== lang) {
                        e.target.style.backgroundColor = 'rgba(75, 85, 99, 0.9)';
                    }
                }}
                onMouseLeave={(e) => {
                    if (language !== lang) {
                        e.target.style.backgroundColor = 'rgba(55, 65, 81, 0.9)';
                    }
                }}
            >
                {lang === 'en' ? '🇺🇸 EN' : '🇸🇦 AR'}
            </button>
        ))}
    </div>
);

export default LanguageSwitcher;