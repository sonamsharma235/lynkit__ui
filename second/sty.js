document.addEventListener('DOMContentLoaded', function() {
    // Product data
    const products = [
        {
            id: 1,
            name: 'Lynktrac',
            icon: 'fa-satellite',
            iconBg: 'var(--lynkit-orange)',
            category: 'tracking',
            description: 'Real-time shipment tracking and visibility across your entire supply chain with predictive analytics and automated alerts.',
            features: [
                'Real-time GPS tracking',
                'Predictive ETA calculation',
                'Temperature & condition monitoring',
                'Automated alerts & notifications'
            ],
            price: 'Custom',
            popular: true
        },
        {
            id: 2,
            name: 'Lynkflow',
            icon: 'fa-diagram-project',
            iconBg: 'var(--lynkit-grey)',
            category: 'management',
            description: 'Optimize workflow automation and process management across your supply chain operations with intelligent routing.',
            features: [
                'Workflow automation',
                'Document management',
                'Process optimization',
                'Compliance tracking'
            ],
            price: '$299/month',
            popular: false
        },
        {
            id: 3,
            name: 'Lynkware',
            icon: 'fa-warehouse',
            iconBg: '#4A90E2',
            category: 'management',
            description: 'Intelligent warehouse management with inventory optimization, automated fulfillment, and space optimization.',
            features: [
                'Smart inventory management',
                'Automated picking & packing',
                'Space optimization analytics',
                'Integration with robotics'
            ],
            price: '$499/month',
            popular: true
        },
        {
            id: 4,
            name: 'Lynkview',
            icon: 'fa-chart-line',
            iconBg: 'var(--lynkit-grey-dark)',
            category: 'analytics',
            description: 'Comprehensive analytics and reporting dashboard for data-driven supply chain decisions with predictive insights.',
            features: [
                'Customizable dashboards',
                'Advanced analytics',
                'Predictive insights',
                'Real-time reporting'
            ],
            price: '$199/month',
            popular: false
        },
        {
            id: 5,
            name: 'Lynkconnect',
            icon: 'fa-network-wired',
            iconBg: 'var(--lynkit-orange-light)',
            category: 'integration',
            description: 'Seamless integration platform connecting your supply chain partners and systems with API management.',
            features: [
                'API integration hub',
                'Partner onboarding tools',
                'Data standardization',
                'Secure data exchange'
            ],
            price: '$399/month',
            popular: true
        },
        {
            id: 6,
            name: 'Lynksecure',
            icon: 'fa-shield-halved',
            iconBg: '#34C759',
            category: 'management',
            description: 'End-to-end security and compliance management for your supply chain operations with blockchain verification.',
            features: [
                'Blockchain verification',
                'Compliance monitoring',
                'Risk assessment tools',
                'Audit trail generation'
            ],
            price: '$249/month',
            popular: false
        },
        {
            id: 7,
            name: 'Lynkoptimize',
            icon: 'fa-brain',
            iconBg: '#9B51E0',
            category: 'analytics',
            description: 'AI-powered optimization engine for route planning, inventory forecasting, and cost reduction.',
            features: [
                'AI route optimization',
                'Inventory forecasting',
                'Cost reduction analytics',
                'Scenario planning'
            ],
            price: '$599/month',
            popular: true
        },
        {
            id: 8,
            name: 'Lynkmobile',
            icon: 'fa-mobile-alt',
            iconBg: '#FF8B35',
            category: 'tracking',
            description: 'Mobile-first application for field agents, drivers, and warehouse staff with offline capabilities.',
            features: [
                'Mobile-first design',
                'Offline functionality',
                'Barcode scanning',
                'Digital signature capture'
            ],
            price: '$149/month',
            popular: false
        }
    ];

    // Comparison table data
    const comparisonData = [
        { feature: 'Real-time Tracking', lynktrac: true, lynkflow: false, lynkware: true, lynkview: true },
        { feature: 'Workflow Automation', lynktrac: false, lynkflow: true, lynkware: true, lynkview: false },
        { feature: 'Inventory Management', lynktrac: false, lynkflow: true, lynkware: true, lynkview: true },
        { feature: 'Analytics Dashboard', lynktrac: true, lynkflow: true, lynkware: true, lynkview: true },
        { feature: 'Predictive Insights', lynktrac: true, lynkflow: false, lynkware: true, lynkview: true },
        { feature: 'API Integration', lynktrac: true, lynkflow: true, lynkware: true, lynkview: true },
        { feature: 'Mobile App', lynktrac: true, lynkflow: true, lynkware: true, lynkview: false }
    ];

    // DOM Elements
    const productsGrid = document.getElementById('productsGrid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const comparisonTableBody = document.querySelector('.comparison-table tbody');

    // Initialize products
    renderProducts(products);
    
    // Initialize comparison table
    renderComparisonTable();

    // Filter functionality
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get filter value
            const filterValue = this.getAttribute('data-filter');
            
            // Filter products
            let filteredProducts;
            if (filterValue === 'all') {
                filteredProducts = products;
            } else {
                filteredProducts = products.filter(product => product.category === filterValue);
            }
            
            // Render filtered products
            renderProducts(filteredProducts);
        });
    });

    // Function to render products
    function renderProducts(productsArray) {
        productsGrid.innerHTML = '';
        
        productsArray.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.setAttribute('data-category', product.category);
            
            // Add popular badge if applicable
            const popularBadge = product.popular ? '<span class="product-category" style="background-color: var(--lynkit-orange-light); color: var(--lynkit-white);">Most Popular</span>' : '';
            
            productCard.innerHTML = `
                <div class="product-header">
                    <div class="product-icon" style="background-color: ${product.iconBg};">
                        <i class="fas ${product.icon}"></i>
                    </div>
                    <div class="product-title-container">
                        <div class="product-title">${product.name}</div>
                        <span class="product-category">${getCategoryLabel(product.category)}</span>
                        ${popularBadge}
                    </div>
                </div>
                <div class="product-body">
                    <p class="product-description">${product.description}</p>
                    <ul class="product-features">
                        ${product.features.map(feature => `
                            <li><i class="fas fa-check-circle"></i> ${feature}</li>
                        `).join('')}
                    </ul>
                </div>
                <div class="product-footer">
                    <div class="product-price">
                        ${product.price} <span class="price-label">/ month</span>
                    </div>
                    <button class="btn btn-primary" data-product="${product.name}">Learn More</button>
                </div>
            `;
            
            productsGrid.appendChild(productCard);
        });
        
        // Add event listeners to product buttons
        const productButtons = document.querySelectorAll('.product-card .btn');
        productButtons.forEach(button => {
            button.addEventListener('click', function() {
                const productName = this.getAttribute('data-product');
                alert(`You selected: ${productName}. This would navigate to the detailed product page.`);
            });
        });
    }

    // Function to render comparison table
    function renderComparisonTable() {
        comparisonTableBody.innerHTML = '';
        
        comparisonData.forEach(row => {
            const tableRow = document.createElement('tr');
            
            tableRow.innerHTML = `
                <td>${row.feature}</td>
                <td><i class="fas ${row.lynktrac ? 'fa-check feature-check' : 'fa-times feature-unavailable'}"></i></td>
                <td><i class="fas ${row.lynkflow ? 'fa-check feature-check' : 'fa-times feature-unavailable'}"></i></td>
                <td><i class="fas ${row.lynkware ? 'fa-check feature-check' : 'fa-times feature-unavailable'}"></i></td>
                <td><i class="fas ${row.lynkview ? 'fa-check feature-check' : 'fa-times feature-unavailable'}"></i></td>
            `;
            
            comparisonTableBody.appendChild(tableRow);
        });
    }

    // Helper function to get category label
    function getCategoryLabel(category) {
        const labels = {
            'tracking': 'Tracking & Visibility',
            'management': 'Management',
            'analytics': 'Analytics',
            'integration': 'Integration'
        };
        
        return labels[category] || category;
    }

    // Add event listeners to CTA buttons
    const startTrialBtn = document.querySelector('.cta-buttons .btn-primary');
    const scheduleDemoBtn = document.querySelector('.cta-buttons .btn-outline');
    const learnIntegrationBtn = document.querySelector('.ecosystem-note .btn-primary');
    const contactSalesBtn = document.querySelector('.header-actions .btn-primary');
    const loginBtn = document.querySelector('.header-actions .btn-outline');

    startTrialBtn.addEventListener('click', function() {
        alert('This would start a free trial of Lynkit products.');
    });

    scheduleDemoBtn.addEventListener('click', function() {
        alert('This would open a calendar to schedule a product demo.');
    });

    learnIntegrationBtn.addEventListener('click', function() {
        alert('This would navigate to the integration documentation page.');
    });

    contactSalesBtn.addEventListener('click', function() {
        alert('This would open a contact form to reach the sales team.');
    });

    loginBtn.addEventListener('click', function() {
        alert('This would open the login page.');
    });
});