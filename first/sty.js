document.addEventListener('DOMContentLoaded', function() {
    // Create ecosystem animation nodes
    const ecosystemAnimation = document.getElementById('ecosystemAnimation');
    
    // Define nodes with positions and content
    const nodes = [
        { id: 1, className: 'node node-1', content: 'Lynktrac', top: '20%', left: '15%' },
        { id: 2, className: 'node node-2', content: 'Lynkflow', top: '10%', left: '75%' },
        { id: 3, className: 'node node-3', content: 'Lynkware', top: '70%', left: '20%' },
        { id: 4, className: 'node node-4', content: 'Lynkview', top: '65%', left: '75%' },
        { id: 5, className: 'node node-5', content: 'Lynkit', top: '50%', left: '50%' }
    ];
    
    // Add nodes to the animation container
    nodes.forEach(node => {
        const nodeElement = document.createElement('div');
        nodeElement.className = node.className;
        nodeElement.textContent = node.content;
        nodeElement.style.top = node.top;
        nodeElement.style.left = node.left;
        
        // Add tooltip
        nodeElement.title = `Click to learn more about ${node.content}`;
        
        // Add click event
        nodeElement.addEventListener('click', function() {
            alert(`You clicked on ${node.content}. This would navigate to more information about this product.`);
        });
        
        ecosystemAnimation.appendChild(nodeElement);
    });
    
    // Create connections between nodes (centered node to others)
    const centerNode = nodes[4]; // Lynkit is the center
    const otherNodes = nodes.filter(node => node.id !== 5);
    
    otherNodes.forEach(node => {
        createConnection(centerNode, node);
    });
    
    // Function to create a visual connection between two nodes
    function createConnection(node1, node2) {
        const connection = document.createElement('div');
        connection.className = 'connection';
        
        // Calculate position and rotation for the connection line
        const containerWidth = ecosystemAnimation.offsetWidth;
        const containerHeight = ecosystemAnimation.offsetHeight;
        
        const x1 = parseFloat(node1.left) / 100 * containerWidth;
        const y1 = parseFloat(node1.top) / 100 * containerHeight;
        const x2 = parseFloat(node2.left) / 100 * containerWidth;
        const y2 = parseFloat(node2.top) / 100 * containerHeight;
        
        const length = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
        const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
        
        connection.style.width = length + 'px';
        connection.style.left = (x1 + 35) + 'px';
        connection.style.top = (y1 + 35) + 'px';
        connection.style.transform = `rotate(${angle}deg)`;
        
        // Add hover effect
        connection.addEventListener('mouseenter', function() {
            this.style.height = '3px';
            this.style.background = 'linear-gradient(90deg, var(--lynkit-orange), var(--lynkit-orange-dark))';
        });
        
        connection.addEventListener('mouseleave', function() {
            this.style.height = '2px';
            this.style.background = 'linear-gradient(90deg, var(--lynkit-orange-light), var(--lynkit-orange))';
        });
        
        ecosystemAnimation.appendChild(connection);
    }
    
    // Animate statistics
    function animateCounter(elementId, targetValue, duration = 2000) {
        const element = document.getElementById(elementId);
        const startValue = 0;
        const increment = targetValue / (duration / 16); // 60fps
        let currentValue = startValue;
        
        const timer = setInterval(() => {
            currentValue += increment;
            if (currentValue >= targetValue) {
                currentValue = targetValue;
                clearInterval(timer);
            }
            element.textContent = Math.floor(currentValue).toLocaleString();
        }, 16);
    }
    
    // Start animating stats after a delay
    setTimeout(() => {
        animateCounter('stat1', 8); // Products Integrated
        animateCounter('stat2', 250); // Supply Chain Partners
        animateCounter('stat3', 45); // Countries Served
        animateCounter('stat4', 1200); // Satisfied Clients
    }, 1000);
    
    // Add event listeners to buttons
    const ctaBtn = document.querySelector('.cta-btn');
    const secondaryBtn = document.querySelector('.secondary-btn');
    const loginBtn = document.querySelector('.header-actions .btn-outline');
    const getStartedBtn = document.querySelector('.header-actions .btn-primary');
    
    ctaBtn.addEventListener('click', function() {
        alert('This would navigate to the solutions page.');
    });
    
    secondaryBtn.addEventListener('click', function() {
        alert('This would play a product demo video.');
    });
    
    loginBtn.addEventListener('click', function() {
        alert('This would open the login modal/page.');
    });
    
    getStartedBtn.addEventListener('click', function() {
        alert('This would navigate to the signup page.');
    });
});