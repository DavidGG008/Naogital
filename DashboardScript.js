document.addEventListener('DOMContentLoaded', () => {
    const formData = JSON.parse(localStorage.getItem('formData'));
    if (formData) {
        displayProfileInfo(formData);
        document.getElementById('headerUserName').textContent = formData.fullName.split(' ')[0];
    }

    initializeNavigation();
    initializeSalesCharts();
    initializeChatbot();
    initializeAutomation();
    initChat();
});

function displayProfileInfo(data) {
    document.getElementById('profileFullName').textContent = data.fullName || 'N/A';
    document.getElementById('profileEmail').textContent = data.email || 'N/A';
    document.getElementById('profileAge').textContent = data.age || 'N/A';
    document.getElementById('profilePhone').textContent = data.phone || 'N/A';
    document.getElementById('profileCity').textContent = data.city || 'N/A';
    document.getElementById('profileProjectName').textContent = data.projectName || 'N/A';
    document.getElementById('profileProjectType').textContent = data.projectType || 'N/A';
    document.getElementById('profileTargetAudience').textContent = data.targetAudience || 'N/A';
    document.getElementById('profileIdeaOrigin').textContent = data.ideaOrigin || 'N/A';
    document.getElementById('profileMainGoal').textContent = data.mainGoal || 'N/A';
}

function initializeNavigation() {
    const menuItems = document.querySelectorAll('.menu li');
    const sections = document.querySelectorAll('.content-section');

    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetSection = item.dataset.section;
            
            menuItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            
            sections.forEach(section => {
                section.classList.remove('active');
                if (section.id === targetSection) {
                    section.classList.add('active');
                }
            });
        });
    });
}

function initializeSalesCharts() {
    const lineCtx = document.getElementById('salesChart').getContext('2d');
    const doughnutCtx = document.getElementById('salesSourceChart').getContext('2d');
    
    const dataSets = {
        week: {
            labels: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
            data: [5, 9, 7, 8, 6, 4, 7],
        },
        month: {
            labels: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'],
            data: [30, 45, 40, 50],
        },
        year: {
            labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
            data: [300, 280, 350, 400, 420, 450, 470, 460, 430, 400, 380, 500],
        }
    };

    let lineChart;

    function createLineChart(range) {
        if (lineChart) {
            lineChart.destroy();
        }

        const gradient = lineCtx.createLinearGradient(0, 0, 0, 300);
        gradient.addColorStop(0, 'rgba(74, 144, 226, 0.5)');
        gradient.addColorStop(1, 'rgba(74, 144, 226, 0)');

        lineChart = new Chart(lineCtx, {
            type: 'line',
            data: {
                labels: dataSets[range].labels,
                datasets: [{
                    label: 'Ventas',
                    data: dataSets[range].data,
                    backgroundColor: gradient,
                    borderColor: 'rgba(74, 144, 226, 1)',
                    borderWidth: 3,
                    pointBackgroundColor: 'rgba(74, 144, 226, 1)',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: 'rgba(74, 144, 226, 1)',
                    pointRadius: 5,
                    pointHoverRadius: 7,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            drawBorder: false,
                            color: '#E0E6ED'
                        },
                        ticks: {
                            font: {
                                family: "'Poppins', sans-serif"
                            }
                        }
                    },
                    x: {
                        grid: {
                            display: false,
                        },
                        ticks: {
                            font: {
                                family: "'Poppins', sans-serif"
                            }
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: '#2C3E50',
                        titleFont: { family: "'Poppins', sans-serif", weight: 'bold' },
                        bodyFont: { family: "'Poppins', sans-serif" },
                        padding: 10,
                        cornerRadius: 5
                    }
                }
            }
        });
    }

    new Chart(doughnutCtx, {
        type: 'doughnut',
        data: {
            labels: ['Online', 'Tienda', 'Afiliados'],
            datasets: [{
                data: [60, 25, 15],
                backgroundColor: ['#4A90E2', '#50E3C2', '#F5A623'],
                borderWidth: 0,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '70%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        font: {
                            family: "'Poppins', sans-serif"
                        },
                        boxWidth: 15,
                        padding: 20
                    }
                }
            }
        }
    });

    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            createLineChart(button.dataset.range);
        });
    });

    createLineChart('week'); // Initial chart
}

function initializeChatbot() {
    window.botpressWebChat.init({
        "botId": "YOUR_BOT_ID",
        "hostUrl": "https://cdn.botpress.cloud/webchat/v1",
        "messagingUrl": "https://messaging.botpress.cloud",
        "clientId": "YOUR_CLIENT_ID",
        "botName": "Asistente Naogital",
        "stylesheet": "https://cdn.botpress.cloud/webchat/v1/webchat.css",
        "theme": "prism",
        "themeColor": "#4A90E2"
    });
}

function initializeAutomation() {
    const canvas = document.getElementById('automation-canvas');
    const nodes = document.querySelectorAll('.automation-node');
    const svg = document.getElementById('connector-canvas');

    // Draggable nodes
    nodes.forEach(node => {
        let isDragging = false;
        let offset = { x: 0, y: 0 };

        node.addEventListener('mousedown', (e) => {
            isDragging = true;
            offset.x = e.clientX - node.offsetLeft;
            offset.y = e.clientY - node.offsetTop;
            node.style.cursor = 'grabbing';
        });

        document.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            node.style.left = (e.clientX - offset.x) + 'px';
            node.style.top = (e.clientY - offset.y) + 'px';
            updateConnectors();
        });

        document.addEventListener('mouseup', () => {
            isDragging = false;
            node.style.cursor = 'move';
        });
    });

    function createConnector(fromNode, toNode, fromPortClass, toPortClass, isDashed = false) {
        const fromPort = fromNode.querySelector(fromPortClass);
        const toPort = toNode.querySelector(toPortClass);

        const line = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        line.setAttribute('class', `connector-line ${isDashed ? 'dashed' : ''}`);

        const update = () => {
            const fromRect = fromPort.getBoundingClientRect();
            const toRect = toPort.getBoundingClientRect();
            const canvasRect = svg.getBoundingClientRect();

            const fromX = fromRect.left + fromRect.width / 2 - canvasRect.left;
            const fromY = fromRect.top + fromRect.height / 2 - canvasRect.top;
            const toX = toRect.left + toRect.width / 2 - canvasRect.left;
            const toY = toRect.top + toRect.height / 2 - canvasRect.top;
            
            const pathData = `M ${fromX} ${fromY} C ${fromX} ${fromY + 50}, ${toX} ${toY - 50}, ${toX} ${toY}`;
            line.setAttribute('d', pathData);
        };

        svg.appendChild(line);
        return update;
    }

    const updaters = [
        createConnector(
            document.getElementById('node-1'), 
            document.getElementById('node-2'), 
            '.node-port-out', 
            '.node-port-in'
        ),
        createConnector(
            document.getElementById('node-2'), 
            document.getElementById('node-3'), 
            '.model-port', 
            '.node-port-in', 
            true
        ),
        createConnector(
            document.getElementById('node-2'), 
            document.getElementById('node-4'), 
            '.tool-port', 
            '.node-port-in', 
            true
        ),
        createConnector(
            document.getElementById('node-2'), 
            document.getElementById('node-5'), 
            '.tool-port', 
            '.node-port-in', 
            true
        ),
    ];

    function updateConnectors() {
        updaters.forEach(update => update());
    }

    // Initial drawing
    setTimeout(updateConnectors, 100);
}

// Chat functionality
function initChat() {
    const chatInput = document.querySelector('.chat-input');
    const sendButton = document.querySelector('.chat-send-btn');
    const messagesContainer = document.querySelector('.chat-messages');

    function addMessage(content, isUser = false) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${isUser ? 'user' : 'assistant'}`;
        messageDiv.innerHTML = `
            <div class="message-content">
                <p>${content}</p>
            </div>
        `;
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    function handleSendMessage() {
        const message = chatInput.value.trim();
        if (message) {
            addMessage(message, true);
            chatInput.value = '';
            // Simular respuesta del asistente (aquí podrías integrar una IA real)
            setTimeout(() => {
                addMessage('Entiendo tu mensaje. ¿En qué más puedo ayudarte?');
            }, 1000);
        }
    }

    sendButton.addEventListener('click', handleSendMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    });

    // Auto-resize textarea
    chatInput.addEventListener('input', () => {
        chatInput.style.height = 'auto';
        chatInput.style.height = chatInput.scrollHeight + 'px';
    });
}