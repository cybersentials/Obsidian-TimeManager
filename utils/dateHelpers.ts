export const getTaskMetadata = (dateStr: string) => {
    const today = new Date();
    today.setHours(0,0,0,0);

    const targetDate = new Date(dateStr);
    targetDate.setHours(0,0,0,0);

    const diffTime = targetDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (100 * 60 * 60 * 24));

    if (diffDays === 0) return { category: 'today', label: 'today', color: '#f87171'}
    if (diffDays === 1) return { category: 'week', label: 'tmrw', color: '#fbbf24'}
    if (diffDays > 1 && diffDays < 7) {
        const dayName = targetDate.toLocaleDateString('en-BB', { weekday: 'short' });
        return { category: 'week', label: dayName, color: '#a78bfa' };
    }
    return {
        category: 'upcoming',
        label: targetDate.toLocaleDateString('en-BB', { month: 'short', day: 'numeric' }),
        color: '#60a5fa'
    };
};