document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    lucide.createIcons();

    // Elements
    const activityForm = document.getElementById('activityForm');
    const recentLogs = document.getElementById('recentLogs');

    // Fetch and render logs from API
    const fetchAndRenderLogs = async () => {
        try {
            const res = await fetch('/api/activities');
            if (res.ok) {
                const logs = await res.json();
                recentLogs.innerHTML = '';
                if(logs.length === 0) {
                    recentLogs.innerHTML = '<p style="color: var(--text-sub); font-size: 0.9rem; text-align: center;">No activities logged yet.</p>';
                    return;
                }
                
                logs.forEach(log => {
                    const logEl = document.createElement('div');
                    logEl.className = 'log-item animate-fade';
                    logEl.innerHTML = `
                        <div>
                            <span class="cat">${log.category}</span>
                            <span style="color: var(--text-sub); margin-left: 8px;">- ${log.desc}</span>
                        </div>
                        <div style="font-weight: bold; color: var(--text-main);">${log.hours}h</div>
                    `;
                    recentLogs.appendChild(logEl);
                });
            }
        } catch (error) {
            console.error('Error fetching logs:', error);
            recentLogs.innerHTML = '<p style="color: #ef4444; font-size: 0.9rem; text-align: center;">Failed to load activities.</p>';
        }
    };

    fetchAndRenderLogs();

    // Fetch and render Skills
    const fetchAndRenderSkills = async () => {
        try {
            const res = await fetch('/api/skills');
            if (res.ok) {
                const skills = await res.json();
                const skillBars = document.querySelector('.skill-bars');
                skillBars.innerHTML = '';
                skills.forEach(skill => {
                    const skillEl = document.createElement('div');
                    skillEl.className = 'skill';
                    skillEl.innerHTML = `
                        <div class="skill-info"><span>${skill.name}</span><span>${skill.level}</span></div>
                        <div class="progress-bar"><div class="fill" style="width: ${skill.percentage}%; background-color: ${skill.color}"></div></div>
                    `;
                    skillBars.appendChild(skillEl);
                });
            }
        } catch (error) {
            console.error('Error fetching skills:', error);
        }
    };

    fetchAndRenderSkills();

    // Fetch and render Goals
    const fetchAndRenderGoals = async () => {
        try {
            const res = await fetch('/api/goals');
            if (res.ok) {
                const goals = await res.json();
                const goalsContainer = document.querySelector('.active-goals');
                // Keep the header
                const header = goalsContainer.querySelector('.card-header');
                goalsContainer.innerHTML = '';
                goalsContainer.appendChild(header);
                
                goals.forEach(goal => {
                    const goalEl = document.createElement('div');
                    goalEl.className = 'goal-item';
                    goalEl.innerHTML = `
                        <div class="goal-ring" style="--val: ${goal.progress}; --color: ${goal.color};"><span>${goal.progress}%</span></div>
                        <div class="goal-text">
                            <h4>${goal.title}</h4>
                            <p>${goal.target} Target</p>
                        </div>
                    `;
                    goalsContainer.appendChild(goalEl);
                });
            }
        } catch (error) {
            console.error('Error fetching goals:', error);
        }
    };

    fetchAndRenderGoals();

    // Handle Form Submission
    activityForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const category = document.getElementById('actCategory').value;
        const hours = document.getElementById('actHours').value;
        const desc = document.getElementById('actDesc').value;

        if(!category || !hours || !desc) return;

        try {
            const res = await fetch('/api/activities', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ category, hours: parseFloat(hours), desc })
            });
            
            if (res.ok) {
                // Reset form and re-render
                activityForm.reset();
                fetchAndRenderLogs();
            }
        } catch (error) {
            console.error('Error adding log:', error);
        }
    });

    // Add simple animation styles dynamically just in case
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade {
            animation: fadeIn 0.4s ease-out forwards;
        }
        .dashboard-grid > section {
            animation: fadeIn 0.6s ease-out forwards;
            opacity: 0;
        }
        .dashboard-grid > section:nth-child(1) { animation-delay: 0.1s; }
        .dashboard-grid > section:nth-child(2) { animation-delay: 0.2s; }
        .dashboard-grid > section:nth-child(3) { animation-delay: 0.3s; }
        .dashboard-grid > section:nth-child(4) { animation-delay: 0.4s; }
        .dashboard-grid > section:nth-child(5) { animation-delay: 0.5s; }
    `;
    document.head.appendChild(style);
});
