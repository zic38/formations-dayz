// Discord link - change this value to update all Discord links
const DISCORD_LINK = "https://discord.gg/x74PHjTYyc"; // Replace with your actual Discord invite link

// Track page views (simulating backend tracking)
const trackPageView = (pageName) => {
    console.log(`Page view tracked: ${pageName}`);
    // In a real application, this would send data to a backend
    // For example: fetch('/api/track', { method: 'POST', body: JSON.stringify({ page: pageName }) });
};

document.addEventListener('DOMContentLoaded', function() {
    // Set Discord links for all buttons with data-discord-link attribute
    const discordButtons = document.querySelectorAll('[data-discord-link]');
    discordButtons.forEach(button => {
        button.href = DISCORD_LINK;
    });

    // Add click event listener to all buttons with data-discord-link
    discordButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // If it's a buy button, show a toast and delay redirect
            if (this.classList.contains('btn-buy')) {
                e.preventDefault();
                showToast('Redirection vers Discord...');
                setTimeout(() => {
                    window.location.href = DISCORD_LINK;
                }, 1000);
            }
            // For other buttons (Discord buttons), let the browser handle the navigation normally
        });
    });

    // Simple toast function
    function showToast(message) {
        // Remove any existing toast
        const existing = document.querySelector('.toast');
        if (existing) existing.remove();
        
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        toast.style.position = 'fixed';
        toast.style.bottom = '20px';
        toast.style.left = '50%';
        toast.style.transform = 'translateX(-50%)';
        toast.style.background = 'rgba(0,0,0,0.8)';
        toast.style.color = '#fff';
        toast.style.padding = '12px 24px';
        toast.style.borderRadius = '50px';
        toast.style.fontSize = '0.95rem';
        toast.style.zIndex = '1000';
        toast.style.opacity = '0';
        toast.style.boxShadow = '0 4px 12px rgba(0,0,0,0.3)';
        toast.style.transition = 'opacity 0.3s, transform 0.3s';
        document.body.appendChild(toast);
        
        // Trigger reflow
        toast.offsetHeight;
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(-50%) translateY(-10px)';
        
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(-50%)';
            setTimeout(() => toast.remove(), 300);
        }, 2000);
    }

    // Track initial page load
    const pageName = window.location.pathname.split('/').pop() || 'index.html';
    trackPageView(`Page: ${pageName}`);
    
    // Track when users navigate via browser back/forward
    window.addEventListener('popstate', function() {
        const currentPath = window.location.pathname;
        trackPageView(`Navigation: ${currentPath}`);
    });
});