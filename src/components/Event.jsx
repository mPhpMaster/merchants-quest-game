import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Event = ({ currentEvent, handleChoice, money, btnStyle, isRTL }) => {
    const backdrop = {
        visible: { opacity: 1 },
        hidden: { opacity: 0 },
    };

    const modal = {
        hidden: { y: "-100vh", opacity: 0 },
        visible: {
            y: "0",
            opacity: 1,
            transition: { delay: 0.2, type: 'spring', stiffness: 120 }
        },
    };

    return (
        <AnimatePresence>
            {currentEvent && (
                <motion.div
                    className="backdrop"
                    variants={backdrop}
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        background: 'rgba(0,0,0,0.7)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 1000,
                        direction: isRTL ? 'rtl' : 'ltr'
                    }}
                >
                    <motion.div
                        className="modal"
                        variants={modal}
                        style={{
                            background: 'linear-gradient(135deg, #4a2a0b, #7a4a1f)',
                            padding: '2rem',
                            borderRadius: '1rem',
                            border: '4px solid #eab308',
                            color: 'white',
                            maxWidth: '500px',
                            width: '90%',
                            textAlign: 'center',
                            boxShadow: '0 10px 25px rgba(0,0,0,0.5)'
                        }}
                    >
                        <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#fde047' }}>{currentEvent.title}</h2>
                        <p style={{ marginBottom: '2rem', fontSize: '1.1rem' }}>{currentEvent.description}</p>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {currentEvent.choices.map((choice, index) => (
                                <motion.button
                                    key={index}
                                    onClick={() => handleChoice(choice)}
                                    disabled={choice.cost > money}
                                    style={{
                                        ...btnStyle,
                                        backgroundColor: choice.cost > money ? '#4b5563' : '#eab308',
                                        color: choice.cost > money ? '#9ca3af' : 'black',
                                        opacity: choice.cost > money ? 0.6 : 1,
                                    }}
                                    whileHover={{ scale: choice.cost > money ? 1 : 1.05 }}
                                    whileTap={{ scale: choice.cost > money ? 1 : 0.95 }}
                                >
                                    {choice.text} {choice.cost > 0 && `(${choice.cost}g)`}
                                </motion.button>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Event;