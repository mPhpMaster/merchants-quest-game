import React from 'react';

const Notifications = ({ notifications, setNotifications, btnStyle, language }) => {
    if (notifications.length === 0) return null;

    return (
        <div style={{ backgroundColor: 'rgba(31,41,55,0.8)', borderRadius: '0.5rem', padding: '1rem', border: '4px solid #6b7280' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>📢 {language === 'ar' ? 'الإشعارات' : 'Notifications'}</h2>
                <button
                    onClick={() => setNotifications([])}
                    style={{
                        ...btnStyle,
                        backgroundColor: '#ef4444',
                        color: 'white',
                        fontSize: '0.75rem',
                        padding: '0.25rem 0.5rem'
                    }}
                >
                    🗑️ {language === 'ar' ? 'مسح' : 'Clear'}
                </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '12rem', overflowY: 'auto' }}>
                {notifications.slice().reverse().map(notification => (
                    <div
                        key={notification.id}
                        style={{
                            fontSize: '0.875rem',
                            backgroundColor: notification.type === 'achievement' ? 'rgba(34, 197, 94, 0.2)' :
                                notification.type === 'error' ? 'rgba(239, 68, 68, 0.2)' :
                                    notification.type === 'success' ? 'rgba(34, 197, 94, 0.2)' :
                                        'rgba(0, 0, 0, 0.4)',
                            padding: '0.5rem',
                            borderRadius: '0.25rem',
                            borderLeft: `4px solid ${notification.type === 'achievement' ? '#22c55e' :
                                notification.type === 'error' ? '#ef4444' :
                                    notification.type === 'success' ? '#22c55e' :
                                        '#6b7280'}`,
                            animation: 'fadeIn 0.3s ease-in'
                        }}
                    >
                        <div>{notification.message}</div>
                        <div style={{ fontSize: '0.75rem', color: '#9ca3af', marginTop: '0.25rem' }}>
                            {notification.timestamp.toLocaleTimeString()}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Notifications;