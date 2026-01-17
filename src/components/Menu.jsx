import React from 'react';
import { motion } from 'framer-motion';
import LanguageSwitcher from './LanguageSwitcher';

const Menu = ({
    t,
    isRTL,
    highScore,
    prestige,
    difficulty,
    setDifficulty,
    startGame,
    language,
    setLanguage,
    btnStyle,
    soundEnabled,
    setSoundEnabled,
    playClick
}) => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: 'spring',
                stiffness: 100,
            },
        },
    };

    return (
        <motion.div
            style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '100vh',
                color: 'white',
                direction: isRTL ? 'rtl' : 'ltr',
            }}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <LanguageSwitcher language={language} setLanguage={setLanguage} isRTL={isRTL} />
            <motion.h1
                style={{
                    fontSize: 'clamp(2rem, 10vw, 6rem)',
                    fontWeight: 'bold',
                    marginBottom: '0.5rem',
                    color: '#fde047',
                }}
                variants={itemVariants}
            >
                {t.title}
            </motion.h1>
            <motion.p
                style={{
                    fontSize: 'clamp(0.875rem, 3vw, 1.25rem)',
                    marginBottom: '2rem',
                    textAlign: 'center',
                    color: '#fbbf24',
                    fontStyle: 'italic',
                }}
                variants={itemVariants}
            >
                {t.gameEnhanced} | {t.subtitle}
            </motion.p>
            <motion.div
                style={{
                    backgroundColor: 'rgba(0,0,0,0.6)',
                    borderRadius: '0.5rem',
                    padding: '2rem',
                    marginBottom: '2rem',
                    maxWidth: '42rem',
                    border: '4px solid #eab308',
                    direction: isRTL ? 'rtl' : 'ltr',
                }}
                variants={itemVariants}
            >
                <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '1rem', color: '#fde047' }}>
                    {t.challenge}
                </h2>
                <p style={{ marginBottom: '1rem' }}>{t.description}</p>
                <ul style={{ listStyle: 'none', padding: 0, marginBottom: '1.5rem', textAlign: isRTL ? 'right' : 'left' }}>
                    {t.features.map((f, i) => (
                        <li key={i}>{f}</li>
                    ))}
                </ul>
                <div style={{ marginBottom: '1rem' }}>
                    <p style={{ fontSize: '0.875rem', marginBottom: '0.5rem' }}>{t.difficulty}</p>
                    <div style={{ display: 'flex', gap: '0.5rem', flexDirection: isRTL ? 'row-reverse' : 'row' }}>
                        {['easy', 'normal', 'hard'].map((d) => (
                            <button
                                key={d}
                                onClick={() => { setDifficulty(d); playClick(); }}
                                style={{
                                    ...btnStyle,
                                    flex: 1,
                                    backgroundColor: difficulty === d ? '#4ade80' : '#374151',
                                    color: 'white',
                                }}
                            >
                                {d === 'easy' ? '😊' : d === 'hard' ? '💀' : '⚔️'} {t[d]}
                            </button>
                        ))}
                    </div>
                </div>
                {highScore > 0 && (
                    <p style={{ marginBottom: '0.5rem', padding: '1rem', backgroundColor: 'rgba(202,138,4,0.3)' }}>
                        {t.highScore} {highScore}
                    </p>
                )}
                {prestige > 0 && (
                    <div
                        style={{
                            padding: '1rem',
                            backgroundColor: 'rgba(168,85,247,0.3)',
                            borderRadius: '0.5rem',
                            marginTop: '0.5rem',
                        }}
                    >
                        <p style={{ marginBottom: '0.5rem', fontWeight: 'bold' }}>
                            {t.prestigeLevel} {prestige}
                        </p>
                        <p style={{ fontSize: '0.875rem', color: '#d1d5db' }}>{t.prestigeBenefit}</p>
                    </div>
                )}
                <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'center' }}>
                    <button
                        onClick={() => { setSoundEnabled(!soundEnabled); playClick(); }}
                        style={{ ...btnStyle, backgroundColor: soundEnabled ? '#4ade80' : '#ef4444', color: 'white' }}
                    >
                        {soundEnabled ? '🔊 Sound ON' : '🔇 Sound OFF'}
                    </button>
                </div>
            </motion.div>
            <motion.button
                onClick={() => { startGame(); playClick(); }}
                style={{ ...btnStyle, backgroundColor: '#eab308', color: 'black', fontSize: '2rem', padding: '1.5rem 4rem' }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                variants={itemVariants}
            >
                {t.beginQuest}
            </motion.button>
        </motion.div>
    );
};

export default Menu;
