import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Target } from 'lucide-react';

const QuestPanel = ({ t, currentQuest, isRTL }) => {
    if (!currentQuest) return null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            style={{
                padding: '1rem',
                backgroundColor: 'rgba(0,0,0,0.4)',
                borderRadius: '0.75rem',
                border: '2px solid #f59e0b',
                color: 'white',
                marginBottom: '1rem',
                direction: isRTL ? 'rtl' : 'ltr'
            }}
        >
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.25rem', fontWeight: 'bold', color: '#fde047', marginBottom: '0.5rem' }}>
                <Target size={24} />
                {currentQuest.id === 'none' ? t.noMoreQuests : t.questPanelTitle}
            </h3>
            <p style={{ fontWeight: 'bold' }}>{currentQuest.title}</p>
            <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>{currentQuest.description}</p>
        </motion.div>
    );
};

export default QuestPanel;
