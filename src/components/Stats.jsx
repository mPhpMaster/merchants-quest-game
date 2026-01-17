import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Coins, Heart, Star, Users, Clock, Zap } from 'lucide-react';
import Tooltip from './Tooltip';

const StatItem = ({ icon, value, label, tooltip, isRTL }) => (
    <motion.div
        whileHover={{ scale: 1.1 }}
        style={{
            display: 'flex',
            alignItems: 'center',
            gap: isRTL ? '0.5rem' : '0',
            flexDirection: isRTL ? 'row-reverse' : 'row',
            color: 'white',
            padding: '0.5rem 1rem',
            background: 'rgba(0,0,0,0.3)',
            borderRadius: '0.5rem',
            border: '1px solid rgba(255,255,255,0.2)',
            minWidth: '120px',
            justifyContent: 'center'
        }}
    >
        <Tooltip text={tooltip} isRTL={isRTL}>
            {icon}
            <span style={{ marginLeft: isRTL ? '0' : '0.5rem', marginRight: isRTL ? '0.5rem' : '0', fontWeight: 'bold', fontSize: '1.1rem' }}>{value}</span>
            {label && <span style={{ marginLeft: '0.25rem', fontSize: '0.9rem', opacity: 0.8 }}>{label}</span>}
        </Tooltip>
    </motion.div>
);

const Stats = ({ t, isRTL, day, money, staff, health, reputation, showTooltips, lastAutoSave, gameSpeed }) => {
    const statsContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.05,
            },
        },
    };

    return (
        <motion.div
            style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '0.75rem',
                padding: '1rem',
                backgroundColor: 'rgba(0,0,0,0.4)',
                borderRadius: '0.75rem',
                marginBottom: '1rem',
                border: '2px solid #f59e0b',
                boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
                direction: isRTL ? 'rtl' : 'ltr'
            }}
            variants={statsContainer}
            initial="hidden"
            animate="visible"
        >
            <StatItem icon={<Calendar size={20} color="#84cc16" />} value={day} label={t.day} tooltip={t.dayLabel} isRTL={isRTL} />
            <StatItem icon={<Coins size={20} color="#facc15" />} value={money} label="g" tooltip={t.gold} isRTL={isRTL} />
            <StatItem icon={<Heart size={20} color="#ef4444" />} value={`${health}%`} tooltip={t.health} isRTL={isRTL} />
            <StatItem icon={<Star size={20} color="#38bdf8" />} value={`${reputation}%`} tooltip={t.reputation} isRTL={isRTL} />
            <StatItem icon={<Users size={20} color="#a78bfa" />} value={staff} tooltip={t.staff} isRTL={isRTL} />
            {gameSpeed > 1 && <StatItem icon={<Zap size={20} color="#f97316" />} value={`x${gameSpeed}`} tooltip="Game Speed" isRTL={isRTL} />}
            {lastAutoSave && showTooltips && (
                <StatItem
                    icon={<Clock size={20} color="#a1a1aa" />}
                    value={lastAutoSave.toLocaleTimeString()}
                    tooltip={`Last auto-save`}
                    isRTL={isRTL}
                />
            )}
        </motion.div>
    );
};

export default Stats;
