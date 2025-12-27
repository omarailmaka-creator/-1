    // البيانات المتقدمة للتطبيق
        const smartPlatform = {
            // بيانات المستخدم
            user: {
                id: 1,
                name: "محمد أحمد",
                email: "mohamed@example.com",
                phone: "+201234567890",
                password: "1234",
                avatar: "👤",
                joinDate: "2023-01-15"
            },
            
            // المحفظة
            wallet: {
                balance: 18540.75,
                monthlyIncome: 7200,
                monthlyExpenses: 3850,
                totalSavings: 5890,
                currency: "USD"
            },
            
            // الكروت البنكية
            cards: [
                {
                    id: 1,
                    number: "**** **** **** 3456",
                    holder: "MOHAMED AHMED",
                    expiry: "08/25",
                    type: "visa",
                    balance: 8500,
                    isDefault: true,
                    color: "linear-gradient(135deg, #1a237e, #3949ab)"
                },
                {
                    id: 2,
                    number: "**** **** **** 7890",
                    holder: "MOHAMED AHMED",
                    expiry: "12/24",
                    type: "mastercard",
                    balance: 6250.25,
                    isDefault: false,
                    color: "linear-gradient(135deg, #f7971e, #ffd200)"
                },
                {
                    id: 3,
                    number: "**** **** **** 1234",
                    holder: "MOHAMED AHMED",
                    expiry: "05/26",
                    type: "amex",
                    balance: 3790.50,
                    isDefault: false,
                    color: "linear-gradient(135deg, #005aa7, #fffde4)"
                }
            ],
            
            // المنتجات
            products: [
                {
                    id: 1,
                    name: "آيفون 14 برو ماكس",
                    description: "أحدث إصدار من آيفون بشاشة ديناميكية وكاميرا متطورة",
                    price: 1299,
                    category: "electronics",
                    rating: 4.8,
                    stock: 45,
                    sales: 1250,
                    image: "mobile",
                    badge: "الأكثر مبيعاً",
                    colors: ["أسود", "فضي", "ذهبي"]
                },
                {
                    id: 2,
                    name: "ساعة أبل الذكية Series 8",
                    description: "ساعة ذكية بتقنيات متقدمة لتتبع الصحة واللياقة",
                    price: 399,
                    category: "electronics",
                    rating: 4.6,
                    stock: 78,
                    sales: 890,
                    image: "watch",
                    badge: "تخفيض 20%",
                    colors: ["أسود", "أزرق", "أحمر"]
                },
                {
                    id: 3,
                    name: "حذاء رياضي Nike Air Max",
                    description: "حذاء رياضي مريح مصمم للركض والتمارين اليومية",
                    price: 149,
                    category: "fashion",
                    rating: 4.5,
                    stock: 120,
                    sales: 2340,
                    image: "shoe",
                    badge: "جديد",
                    colors: ["أبيض", "أسود", "أزرق"]
                },
                {
                    id: 4,
                    name: "لابتوب MacBook Pro M2",
                    description: "كمبيوتر محمول عالي الأداء بشاشة ريتينا ومعالج M2",
                    price: 1999,
                    category: "electronics",
                    rating: 4.9,
                    stock: 25,
                    sales: 560,
                    image: "laptop",
                    colors: ["فضي", "رمادي فاتح"]
                },
                {
                    id: 5,
                    name: "سماعات Sony WH-1000XM5",
                    description: "سماعات رأس لاسلكية مع إلغاء ضوضاء فعال",
                    price: 349,
                    category: "electronics",
                    rating: 4.7,
                    stock: 65,
                    sales: 1230,
                    image: "headphones",
                    badge: "الأفضل تقييماً",
                    colors: ["أسود", "فضي"]
                },
                {
                    id: 6,
                    name: "كاميرا Canon EOS R6",
                    description: "كاميرا احترافية بجودة 4K وتقنيات التصوير المتقدمة",
                    price: 2499,
                    category: "electronics",
                    rating: 4.8,
                    stock: 15,
                    sales: 320,
                    image: "camera",
                    colors: ["أسود"]
                },
                {
                    id: 7,
                    name: "ساعة Rolex Submariner",
                    description: "ساعة فاخرة بتصميم كلاسيكي ومقاومة للماء",
                    price: 8999,
                    category: "fashion",
                    rating: 4.9,
                    stock: 8,
                    sales: 45,
                    image: "luxury-watch",
                    badge: "فاخر",
                    colors: ["ذهبي", "فضي"]
                },
                {
                    id: 8,
                    name: "كتاب تطوير الويب المتقدم",
                    description: "دليل شامل لتعلم تطوير الويب الحديث",
                    price: 49,
                    category: "books",
                    rating: 4.4,
                    stock: 200,
                    sales: 1560,
                    image: "book",
                    colors: ["متوفر"]
                }
            ],
            
            // سلة التسوق
            cart: [],
            
            // المعاملات
            transactions: [
                {
                    id: 1,
                    type: "income",
                    title: "مرتب شهر مايو",
                    description: "الراتب الشهري من العمل",
                    amount: 7200,
                    date: "2023-05-01",
                    category: "salary",
                    icon: "fas fa-money-bill-wave"
                },
                {
                    id: 2,
                    type: "expense",
                    title: "شراء آيفون 14",
                    description: "من متجر إلكترونيات أونلاين",
                    amount: 1299,
                    date: "2023-05-05",
                    category: "shopping",
                    icon: "fas fa-mobile-alt"
                },
                {
                    id: 3,
                    type: "expense",
                    title: "فاتورة الكهرباء",
                    description: "فاتورة أبريل 2023",
                    amount: 185,
                    date: "2023-05-08",
                    category: "bills",
                    icon: "fas fa-bolt"
                },
                {
                    id: 4,
                    type: "income",
                    title: "تحويل من صديق",
                    description: "سداد دين قديم",
                    amount: 500,
                    date: "2023-05-10",
                    category: "transfer",
                    icon: "fas fa-exchange-alt"
                },
                {
                    id: 5,
                    type: "expense",
                    title: "تسوق أسبوعي",
                    description: "سوبرماركت ومشتريات منزلية",
                    amount: 245,
                    date: "2023-05-12",
                    category: "shopping",
                    icon: "fas fa-shopping-cart"
                },
                {
                    id: 6,
                    type: "expense",
                    title: "مطعم فاخر",
                    description: "عشاء مع العائلة",
                    amount: 180,
                    date: "2023-05-15",
                    category: "food",
                    icon: "fas fa-utensils"
                },
                {
                    id: 7,
                    type: "income",
                    title: "مكافأة عمل",
                    description: "مكافأة أداء ممتاز",
                    amount: 1000,
                    date: "2023-05-18",
                    category: "bonus",
                    icon: "fas fa-gift"
                }
            ],
            
            // أهداف الادخار
            savingsGoals: [
                {
                    id: 1,
                    name: "شراء سيارة جديدة",
                    target: 25000,
                    current: 15200,
                    deadline: "2024-06-01",
                    progress: 61,
                    icon: "fas fa-car"
                },
                {
                    id: 2,
                    name: "رحلة إلى اليابان",
                    target: 8000,
                    current: 4200,
                    deadline: "2023-12-01",
                    progress: 53,
                    icon: "fas fa-plane"
                },
                {
                    id: 3,
                    name: "تطوير المنزل",
                    target: 15000,
                    current: 8700,
                    deadline: "2024-03-01",
                    progress: 58,
                    icon: "fas fa-home"
                }
            ],
            
            // الإحصائيات
            stats: {
                totalRevenue: 245800,
                totalOrders: 8742,
                activeUsers: 15847,
                productsCount: 10254,
                monthlyGrowth: 15.7
            }
        };

        // متغيرات التطبيق
        let currentPage = 'home';
        let currentFilter = 'all';
        let cartCount = 0;

        // تهيئة التطبيق
        document.addEventListener('DOMContentLoaded', function() {
            // إعداد أحداث الدخول
            setupLogin();
            
            // تحميل البيانات المحفوظة
            loadSavedData();
            
            // إعداد الأحداث العامة
            setupEventListeners();
        });

        // إعداد نظام الدخول
        function setupLogin() {
            const loginBtn = document.getElementById('loginBtn');
            const passwordInput = document.getElementById('password');
            
            loginBtn.addEventListener('click', handleLogin);
            
            passwordInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    handleLogin();
                }
            });
        }

        // التعامل مع الدخول
        function handleLogin() {
            const password = document.getElementById('password').value;
            const username = document.getElementById('username').value;
            
            if (password === smartPlatform.user.password) {
                if (username.trim()) {
                    smartPlatform.user.name = username;
                }
                
                showLoading(true);
                
                setTimeout(() => {
                    document.getElementById('loginScreen').style.display = 'none';
                    document.getElementById('app').style.display = 'block';
                    document.getElementById('userDisplayName').textContent = smartPlatform.user.name;
                    
                    initApp();
                    showNotification('مرحباً بك في منصتي الذكية!', 'success');
                    showLoading(false);
                    
                    // تحريك الهيدر عند التمرير
                    window.addEventListener('scroll', function() {
                        const header = document.getElementById('header');
                        if (window.scrollY > 50) {
                            header.classList.add('scrolled');
                        } else {
                            header.classList.remove('scrolled');
                        }
                    });
                }, 1000);
            } else {
                showNotification('كلمة المرور غير صحيحة!', 'error');
                document.getElementById('password').value = '';
                document.getElementById('password').focus();
            }
        }

        // تحميل البيانات المحفوظة
        function loadSavedData() {
            const savedCart = localStorage.getItem('smart_platform_cart');
            const savedUser = localStorage.getItem('smart_platform_user');
            
            if (savedCart) {
                smartPlatform.cart = JSON.parse(savedCart);
            }
            
            if (savedUser) {
                try {
                    const userData = JSON.parse(savedUser);
                    Object.assign(smartPlatform.user, userData);
                } catch(e) {
                    console.error('Error loading user data:', e);
                }
            }
        }

        // حفظ البيانات
        function saveData() {
            localStorage.setItem('smart_platform_cart', JSON.stringify(smartPlatform.cart));
            localStorage.setItem('smart_platform_user', JSON.stringify(smartPlatform.user));
        }

        // تهيئة التطبيق
        function initApp() {
            // تحديث العداد
            updateCartCount();
            
            // تحميل الصفحة الرئيسية
            loadHomePage();
            
            // تحميل المتجر
            loadShopPage();
            
            // تحميل المحفظة
            loadWalletPage();
            
            // تحميل المعاملات
            loadTransactionsPage();
            
            // تحميل الإحصائيات
            loadStatsPage();
            
            // تهيئة الرسوم البيانية
            initCharts();
            
            // تحميل الإحصائيات
            updateStats();
        }

        // إعداد الأحداث العامة
        function setupEventListeners() {
            // التنقل بين الصفحات
            document.querySelectorAll('.nav-item').forEach(item => {
                item.addEventListener('click', function(e) {
                    e.preventDefault();
                    const page = this.dataset.page;
                    navigateToPage(page);
                });
            });
            
            // الأزرار السريعة
            document.querySelectorAll('.quick-action').forEach(btn => {
                btn.addEventListener('click', function() {
                    const action = this.dataset.action;
                    handleQuickAction(action);
                });
            });
            
            // تصفية المنتجات
            document.querySelectorAll('.filter-btn[data-filter]').forEach(btn => {
                btn.addEventListener('click', function() {
                    document.querySelectorAll('.filter-btn[data-filter]').forEach(b => {
                        b.classList.remove('active');
                    });
                    this.classList.add('active');
                    currentFilter = this.dataset.filter;
                    filterProducts(currentFilter);
                });
            });
            
            // تصفية المعاملات
            document.querySelectorAll('.filter-btn[data-type]').forEach(btn => {
                btn.addEventListener('click', function() {
                    document.querySelectorAll('.filter-btn[data-type]').forEach(b => {
                        b.classList.remove('active');
                    });
                    this.classList.add('active');
                    const type = this.dataset.type;
                    filterTransactions(type);
                });
            });
            
            // البحث عن المنتجات
            document.getElementById('productSearch').addEventListener('input', function() {
                searchProducts(this.value);
            });
            
            // أيقونة السلة
            document.getElementById('cartIcon').addEventListener('click', function() {
                showCartModal();
            });
        }

        // التنقل بين الصفحات
        function navigateToPage(page) {
            // تحديث الصفحة الحالية
            currentPage = page;
            
            // تحديث التنقل
            document.querySelectorAll('.nav-item').forEach(item => {
                item.classList.remove('active');
                if (item.dataset.page === page) {
                    item.classList.add('active');
                }
            });
            
            // إخفاء جميع الصفحات
            document.querySelectorAll('.page').forEach(p => {
                p.classList.remove('active');
            });
            
            // إظهار الصفحة المطلوبة
            document.getElementById(page + 'Page').classList.add('active');
            
            // إذا كانت صفحة الإحصائيات، تحديث الرسوم البيانية
            if (page === 'stats') {
                setTimeout(updateCharts, 100);
            }
        }

        // تحميل الصفحة الرئيسية
        function loadHomePage() {
            // تحديث الرصيد
            document.getElementById('totalBalance').textContent = smartPlatform.wallet.balance.toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            });
            
            document.getElementById('monthlyIncome').textContent = smartPlatform.wallet.monthlyIncome.toLocaleString();
            document.getElementById('monthlyExpenses').textContent = smartPlatform.wallet.monthlyExpenses.toLocaleString();
            document.getElementById('totalSavings').textContent = smartPlatform.wallet.totalSavings.toLocaleString();
            
            // تحميل المنتجات المميزة
            loadFeaturedProducts();
        }

        // تحميل المنتجات المميزة
        function loadFeaturedProducts() {
            const container = document.getElementById('featuredProducts');
            container.innerHTML = '';
            
            const featuredProducts = smartPlatform.products
                .sort((a, b) => b.sales - a.sales)
                .slice(0, 4);
            
            featuredProducts.forEach(product => {
                const productCard = createProductCard(product);
                container.appendChild(productCard);
            });
        }

        // تحميل صفحة المتجر
        function loadShopPage() {
            loadAllProducts();
        }

        // تحميل جميع المنتجات
        function loadAllProducts() {
            const container = document.getElementById('productsGrid');
            container.innerHTML = '';
            
            smartPlatform.products.forEach(product => {
                const productCard = createProductCard(product);
                container.appendChild(productCard);
            });
        }

        // إنشاء بطاقة منتج
        function createProductCard(product) {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.dataset.category = product.category;
            card.dataset.id = product.id;
            
            const icon = getProductIcon(product.image);
            const stars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));
            
            card.innerHTML = `
                ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
                <div class="product-image" style="background: linear-gradient(45deg, ${getRandomColor()}, ${getRandomColor()});">
                    <i class="${icon}"></i>
                </div>
                <div class="product-info">
                    <span class="product-category">${product.category}</span>
                    <h3 class="product-title">${product.name}</h3>
                    <p style="color: #666; font-size: 0.9rem; margin: 10px 0; line-height: 1.5;">
                        ${product.description}
                    </p>
                    <div class="product-rating" title="${product.rating} / 5">
                        ${stars} (${product.rating})
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 15px;">
                        <div class="product-price">$${product.price.toLocaleString()}</div>
                        <div style="font-size: 0.8rem; color: #666;">
                            ${product.stock} متوفر
                        </div>
                    </div>
                    <div class="product-actions">
                        <button class="btn btn-primary btn-sm btn-add-to-cart" data-id="${product.id}" style="flex: 1;">
                            <i class="fas fa-cart-plus"></i>
                            أضف للسلة
                        </button>
                        <button class="btn btn-secondary btn-sm btn-buy-now" data-id="${product.id}" style="flex: 1;">
                            <i class="fas fa-bolt"></i>
                            شراء سريع
                        </button>
                    </div>
                </div>
            `;
            
            // إضافة مستمعي الأحداث
            const addToCartBtn = card.querySelector('.btn-add-to-cart');
            const buyNowBtn = card.querySelector('.btn-buy-now');
            
            addToCartBtn.addEventListener('click', function() {
                addToCart(product.id);
            });
            
            buyNowBtn.addEventListener('click', function() {
                buyNow(product.id);
            });
            
            return card;
        }

        // إضافة إلى السلة
        function addToCart(productId) {
            const product = smartPlatform.products.find(p => p.id === productId);
            
            if (!product) return;
            
            const existingItem = smartPlatform.cart.find(item => item.id === productId);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                smartPlatform.cart.push({
                    ...product,
                    quantity: 1
                });
            }
            
            updateCartCount();
            saveData();
            showNotification(`تمت إضافة ${product.name} إلى السلة`, 'success');
        }

        // شراء الآن
        function buyNow(productId) {
            const product = smartPlatform.products.find(p => p.id === productId);
            
            if (!product) return;
            
            if (smartPlatform.wallet.balance < product.price) {
                showNotification('رصيد المحفظة غير كافٍ للشراء!', 'error');
                return;
            }
            
            showLoading(true);
            
            setTimeout(() => {
                // خصم المبلغ
                smartPlatform.wallet.balance -= product.price;
                smartPlatform.wallet.monthlyExpenses += product.price;
                
                // إضافة معاملة
                smartPlatform.transactions.unshift({
                    id: Date.now(),
                    type: "expense",
                    title: `شراء ${product.name}`,
                    description: "شراء مباشر من المتجر",
                    amount: product.price,
                    date: new Date().toISOString().split('T')[0],
                    category: "shopping",
                    icon: "fas fa-shopping-bag"
                });
                
                // تحديث الواجهة
                updateBalance();
                loadTransactionsPage();
                saveData();
                
                showLoading(false);
                showNotification(`تم شراء ${product.name} بنجاح!`, 'success');
            }, 1000);
        }

        // تحديث الرصيد
        function updateBalance() {
            document.getElementById('totalBalance').textContent = smartPlatform.wallet.balance.toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            });
            
            document.getElementById('monthlyExpenses').textContent = smartPlatform.wallet.monthlyExpenses.toLocaleString();
        }

        // تحديث عداد السلة
        function updateCartCount() {
            cartCount = smartPlatform.cart.reduce((total, item) => total + item.quantity, 0);
            document.getElementById('cartCount').textContent = cartCount;
        }

        // تحميل صفحة المحفظة
        function loadWalletPage() {
            loadWalletCards();
            loadSavingsGoals();
        }

        // تحميل الكروت البنكية
        function loadWalletCards() {
            const container = document.getElementById('walletCards');
            container.innerHTML = '';
            
            smartPlatform.cards.forEach(card => {
                const cardElement = document.createElement('div');
                cardElement.className = 'bank-card';
                cardElement.style.background = card.color;
                
                cardElement.innerHTML = `
                    ${card.isDefault ? '<div style="position: absolute; top: 15px; left: 15px; background: gold; color: #333; padding: 5px 10px; border-radius: 20px; font-size: 0.8rem; font-weight: 600;">افتراضي</div>' : ''}
                    <div class="card-chip"></div>
                    <div style="font-size: 1.8rem; font-weight: 700; margin-bottom: 20px;">
                        ${card.type.toUpperCase()}
                    </div>
                    <div class="card-number">${card.number}</div>
                    <div style="display: flex; justify-content: space-between; margin-top: 30px;">
                        <div>
                            <div style="font-size: 0.9rem; opacity: 0.8;">حامل الكارت</div>
                            <div style="font-size: 1.1rem; font-weight: 600;">${card.holder}</div>
                        </div>
                        <div>
                            <div style="font-size: 0.9rem; opacity: 0.8;">صالح حتى</div>
                            <div style="font-size: 1.1rem; font-weight: 600;">${card.expiry}</div>
                        </div>
                    </div>
                    <div style="margin-top: 25px; padding-top: 15px; border-top: 1px solid rgba(255,255,255,0.2);">
                        <div style="font-size: 0.9rem; opacity: 0.8;">الرصيد</div>
                        <div style="font-size: 1.8rem; font-weight: 700;">$${card.balance.toLocaleString('en-US', {minimumFractionDigits: 2})}</div>
                    </div>
                `;
                
                container.appendChild(cardElement);
            });
        }

        // تحميل أهداف الادخار
        function loadSavingsGoals() {
            const container = document.getElementById('savingsGoals');
            if (!container) return;
            
            container.innerHTML = '';
            
            smartPlatform.savingsGoals.forEach(goal => {
                const goalElement = document.createElement('div');
                goalElement.className = 'transaction-item';
                goalElement.style.position = 'relative';
                
                goalElement.innerHTML = `
                    <div style="display: flex; align-items: center; gap: 15px;">
                        <div style="font-size: 1.5rem; color: var(--primary);">
                            <i class="${goal.icon}"></i>
                        </div>
                        <div>
                            <div style="font-weight: 600;">${goal.name}</div>
                            <div style="font-size: 0.9rem; color: #666;">
                                الهدف: $${goal.target.toLocaleString()} | المدخر: $${goal.current.toLocaleString()}
                            </div>
                            <div style="margin-top: 10px;">
                                <div style="height: 8px; background: #e0e0e0; border-radius: 4px; overflow: hidden;">
                                    <div style="width: ${goal.progress}%; height: 100%; background: var(--success); border-radius: 4px;"></div>
                                </div>
                                <div style="display: flex; justify-content: space-between; font-size: 0.8rem; margin-top: 5px; color: #666;">
                                    <span>${goal.progress}%</span>
                                    <span>${new Date(goal.deadline).toLocaleDateString('ar-EG')}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div style="font-size: 1.3rem; font-weight: 700; color: var(--primary);">
                        $${(goal.target - goal.current).toLocaleString()}
                        <div style="font-size: 0.8rem; font-weight: 400; color: #666;">متبقي</div>
                    </div>
                `;
                
                container.appendChild(goalElement);
            });
        }

        // تحميل صفحة المعاملات
        function loadTransactionsPage() {
            const container = document.getElementById('transactionsList');
            if (!container) return;
            
            container.innerHTML = '';
            
            smartPlatform.transactions.forEach(transaction => {
                const transactionElement = document.createElement('div');
                transactionElement.className = `transaction-item ${transaction.type}`;
                transactionElement.dataset.category = transaction.category;
                
                const sign = transaction.type === 'income' ? '+' : '-';
                const color = transaction.type === 'income' ? 'var(--success)' : 'var(--danger)';
                
                transactionElement.innerHTML = `
                    <div style="display: flex; align-items: center; gap: 15px;">
                        <div style="font-size: 1.5rem; color: ${color};">
                            <i class="${transaction.icon}"></i>
                        </div>
                        <div>
                            <div style="font-weight: 600;">${transaction.title}</div>
                            <div style="font-size: 0.9rem; color: #666;">${transaction.description}</div>
                            <div style="font-size: 0.8rem; color: #999; margin-top: 5px;">
                                ${new Date(transaction.date).toLocaleDateString('ar-EG', {
                                    weekday: 'long',
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}
                            </div>
                        </div>
                    </div>
                    <div style="font-size: 1.3rem; font-weight: 700; color: ${color};">
                        ${sign}$${transaction.amount.toLocaleString()}
                    </div>
                `;
                
                container.appendChild(transactionElement);
            });
        }

        // تحميل صفحة الإحصائيات
        function loadStatsPage() {
            updateStats();
        }

        // تحديث الإحصائيات
        function updateStats() {
            document.getElementById('totalSales').textContent = smartPlatform.stats.totalOrders.toLocaleString();
            document.getElementById('activeUsers').textContent = smartPlatform.stats.activeUsers.toLocaleString();
            document.getElementById('productsCount').textContent = smartPlatform.stats.productsCount.toLocaleString();
            document.getElementById('totalRevenue').textContent = smartPlatform.stats.totalRevenue.toLocaleString();
            document.getElementById('totalOrders').textContent = smartPlatform.stats.totalOrders.toLocaleString();
        }

        // تهيئة الرسوم البيانية
        function initCharts() {
            // مخطط المحفظة
            const walletCtx = document.getElementById('walletChart')?.getContext('2d');
            if (walletCtx) {
                new Chart(walletCtx, {
                    type: 'doughnut',
                    data: {
                        labels: ['المصروفات', 'المدخرات', 'المتبقي'],
                        datasets: [{
                            data: [
                                smartPlatform.wallet.monthlyExpenses,
                                smartPlatform.wallet.totalSavings,
                                smartPlatform.wallet.balance - smartPlatform.wallet.totalSavings
                            ],
                            backgroundColor: [
                                '#f72585',
                                '#4cc9f0',
                                '#4361ee'
                            ],
                            borderWidth: 0
                        }]
                    },
                    options: {
                        responsive: true,
                        plugins: {
                            legend: {
                                position: 'bottom',
                                rtl: true
                            }
                        }
                    }
                });
            }
            
            // مخطط المبيعات
            const salesCtx = document.getElementById('salesChart')?.getContext('2d');
            if (salesCtx) {
                new Chart(salesCtx, {
                    type: 'line',
                    data: {
                        labels: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو'],
                        datasets: [{
                            label: 'المبيعات الشهرية',
                            data: [42000, 52000, 48000, 61000, 75000, 92000],
                            borderColor: '#4361ee',
                            backgroundColor: 'rgba(67, 97, 238, 0.1)',
                            tension: 0.4,
                            fill: true
                        }]
                    },
                    options: {
                        responsive: true,
                        plugins: {
                            legend: {
                                display: false
                            }
                        },
                        scales: {
                            y: {
                                beginAtZero: true,
                                ticks: {
                                    callback: function(value) {
                                        return '$' + value.toLocaleString();
                                    }
                                }
                            }
                        }
                    }
                });
            }
            
            // مخطط شهري
            const monthlyCtx = document.getElementById('monthlyChart')?.getContext('2d');
            if (monthlyCtx) {
                new Chart(monthlyCtx, {
                    type: 'bar',
                    data: {
                        labels: ['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'],
                        datasets: [
                            {
                                label: 'الدخل',
                                data: [1200, 1900, 1500, 2500, 2200, 3000, 2700],
                                backgroundColor: '#4cc9f0'
                            },
                            {
                                label: 'المصروفات',
                                data: [800, 1200, 900, 1500, 1300, 1800, 1600],
                                backgroundColor: '#f72585'
                            }
                        ]
                    },
                    options: {
                        responsive: true,
                        plugins: {
                            legend: {
                                position: 'bottom',
                                rtl: true
                            }
                        },
                        scales: {
                            y: {
                                beginAtZero: true,
                                ticks: {
                                    callback: function(value) {
                                        return '$' + value.toLocaleString();
                                    }
                                }
                            }
                        }
                    }
                });
            }
        }

        // تحديث الرسوم البيانية
        function updateCharts() {
            initCharts();
        }

        // تصفية المنتجات
        function filterProducts(filter) {
            const container = document.getElementById('productsGrid');
            const products = container.querySelectorAll('.product-card');
            
            products.forEach(product => {
                if (filter === 'all' || product.dataset.category === filter) {
                    product.style.display = 'block';
                    product.style.animation = 'fadeInUp 0.5s ease';
                } else {
                    product.style.display = 'none';
                }
            });
        }

        // تصفية المعاملات
        function filterTransactions(type) {
            const container = document.getElementById('transactionsList');
            const transactions = container.querySelectorAll('.transaction-item');
            
            transactions.forEach(transaction => {
                if (type === 'all' || transaction.dataset.category === type) {
                    transaction.style.display = 'flex';
                    transaction.style.animation = 'slideInRight 0.5s ease';
                } else {
                    transaction.style.display = 'none';
                }
            });
        }

        // البحث عن منتجات
        function searchProducts(query) {
            const container = document.getElementById('productsGrid');
            const products = container.querySelectorAll('.product-card');
            
            products.forEach(product => {
                const title = product.querySelector('.product-title').textContent;
                const category = product.querySelector('.product-category').textContent;
                
                if (title.includes(query) || category.includes(query) || query === '') {
                    product.style.display = 'block';
                    product.style.animation = 'fadeInUp 0.5s ease';
                } else {
                    product.style.display = 'none';
                }
            });
        }

        // التعامل مع الإجراءات السريعة
        function handleQuickAction(action) {
            switch(action) {
                case 'addMoney':
                    const amount = prompt('أدخل المبلغ الذي تريد إضافته:');
                    if (amount && !isNaN(amount) && parseFloat(amount) > 0) {
                        const numAmount = parseFloat(amount);
                        smartPlatform.wallet.balance += numAmount;
                        smartPlatform.wallet.monthlyIncome += numAmount;
                        
                        smartPlatform.transactions.unshift({
                            id: Date.now(),
                            type: "income",
                            title: "إضافة رصيد",
                            description: "إيداع نقدي إلى المحفظة",
                            amount: numAmount,
                            date: new Date().toISOString().split('T')[0],
                            category: "deposit",
                            icon: "fas fa-plus-circle"
                        });
                        
                        updateBalance();
                        loadTransactionsPage();
                        saveData();
                        showNotification(`تم إضافة $${numAmount.toLocaleString()} إلى رصيدك`, 'success');
                    }
                    break;
                    
                case 'transfer':
                    showModal('تحويل أموال', `
                        <div style="display: grid; gap: 15px;">
                            <input type="number" placeholder="المبلغ" id="transferAmount" class="login-input">
                            <input type="text" placeholder="اسم المستلم" id="transferRecipient" class="login-input">
                            <input type="text" placeholder="رقم الحساب" id="transferAccount" class="login-input">
                            <select id="transferCard" class="login-input">
                                ${smartPlatform.cards.map(card => `
                                    <option value="${card.id}">${card.type} - ${card.number}</option>
                                `).join('')}
                            </select>
                            <button class="btn btn-primary" id="confirmTransfer">تحويل</button>
                        </div>
                    `);
                    
                    document.getElementById('confirmTransfer').addEventListener('click', function() {
                        const amount = parseFloat(document.getElementById('transferAmount').value);
                        const recipient = document.getElementById('transferRecipient').value;
                        
                        if (amount && recipient && amount > 0 && amount <= smartPlatform.wallet.balance) {
                            smartPlatform.wallet.balance -= amount;
                            smartPlatform.wallet.monthlyExpenses += amount;
                            
                            smartPlatform.transactions.unshift({
                                id: Date.now(),
                                type: "expense",
                                title: `تحويل إلى ${recipient}`,
                                description: "تحويل أموال",
                                amount: amount,
                                date: new Date().toISOString().split('T')[0],
                                category: "transfer",
                                icon: "fas fa-exchange-alt"
                            });
                            
                            updateBalance();
                            loadTransactionsPage();
                            saveData();
                            closeModal();
                            showNotification(`تم تحويل $${amount.toLocaleString()} بنجاح`, 'success');
                        } else {
                            showNotification('الرجاء إدخال بيانات صحيحة', 'error');
                        }
                    });
                    break;
                    
                case 'shop':
                    navigateToPage('shop');
                    break;
                    
                case 'payBill':
                    showModal('دفع فاتورة', `
                        <div style="display: grid; gap: 15px;">
                            <input type="text" placeholder="اسم الفاتورة" id="billName" class="login-input">
                            <input type="number" placeholder="المبلغ" id="billAmount" class="login-input">
                            <select id="billType" class="login-input">
                                <option value="electricity">كهرباء</option>
                                <option value="water">مياه</option>
                                <option value="internet">إنترنت</option>
                                <option value="phone">هاتف</option>
                            </select>
                            <button class="btn btn-primary" id="confirmBill">دفع</button>
                        </div>
                    `);
                    break;
                    
                case 'addCard':
                    showModal('إضافة كارت جديد', `
                        <div style="display: grid; gap: 15px;">
                            <input type="text" placeholder="رقم الكارت" id="newCardNumber" class="login-input">
                            <input type="text" placeholder="اسم حامل الكارت" id="newCardHolder" class="login-input">
                            <input type="month" id="newCardExpiry" class="login-input">
                            <select id="newCardType" class="login-input">
                                <option value="visa">فيزا</option>
                                <option value="mastercard">ماستركارد</option>
                                <option value="amex">أمريكان إكسبريس</option>
                            </select>
                            <button class="btn btn-primary" id="confirmAddCard">إضافة</button>
                        </div>
                    `);
                    break;
                    
                case 'savings':
                    showModal('إضافة هدف ادخار', `
                        <div style="display: grid; gap: 15px;">
                            <input type="text" placeholder="اسم الهدف" id="goalName" class="login-input">
                            <input type="number" placeholder="المبلغ المستهدف" id="goalTarget" class="login-input">
                            <input type="number" placeholder="المبلغ الحالي" id="goalCurrent" class="login-input">
                            <input type="date" id="goalDate" class="login-input">
                            <button class="btn btn-primary" id="confirmAddGoal">إضافة</button>
                        </div>
                    `);
                    break;
            }
        }

        // عرض السلة
        function showCartModal() {
            if (smartPlatform.cart.length === 0) {
                showNotification('سلة التسوق فارغة', 'warning');
                return;
            }
            
            let modalContent = `
                <h3 style="margin-bottom: 20px;">🛒 سلة التسوق</h3>
                <div style="max-height: 400px; overflow-y: auto;">
            `;
            
            let total = 0;
            
            smartPlatform.cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                total += itemTotal;
                
                modalContent += `
                    <div style="display: flex; align-items: center; gap: 15px; padding: 15px; background: #f8f9fa; border-radius: 10px; margin-bottom: 10px;">
                        <div style="font-size: 2rem; color: var(--primary);">
                            <i class="${getProductIcon(item.image)}"></i>
                        </div>
                        <div style="flex: 1;">
                            <div style="font-weight: 600;">${item.name}</div>
                            <div style="color: #666; font-size: 0.9rem;">$${item.price} × ${item.quantity}</div>
                        </div>
                        <div style="font-weight: 700; color: var(--primary);">
                            $${itemTotal.toLocaleString()}
                        </div>
                        <button class="btn btn-sm" onclick="removeFromCart(${item.id})" style="background: var(--danger); color: white;">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                `;
            });
            
            modalContent += `
                </div>
                <div style="margin-top: 20px; padding-top: 20px; border-top: 2px solid #eee;">
                    <div style="display: flex; justify-content: space-between; font-size: 1.3rem; font-weight: 700;">
                        <span>المجموع:</span>
                        <span>$${total.toLocaleString()}</span>
                    </div>
                    <button class="btn btn-primary btn-block" id="checkoutBtn" style="margin-top: 20px;">
                        <i class="fas fa-credit-card"></i>
                        إتمام الشراء
                    </button>
                </div>
            `;
            
            showModal('سلة التسوق', modalContent);
            
            document.getElementById('checkoutBtn').addEventListener('click', function() {
                if (smartPlatform.wallet.balance < total) {
                    showNotification('رصيد المحفظة غير كافٍ', 'error');
                    return;
                }
                
                smartPlatform.wallet.balance -= total;
                smartPlatform.wallet.monthlyExpenses += total;
                
                smartPlatform.transactions.unshift({
                    id: Date.now(),
                    type: "expense",
                    title: "شراء من المتجر",
                    description: `${smartPlatform.cart.length} منتجات`,
                    amount: total,
                    date: new Date().toISOString().split('T')[0],
                    category: "shopping",
                    icon: "fas fa-shopping-cart"
                });
                
                smartPlatform.cart = [];
                updateCartCount();
                updateBalance();
                saveData();
                closeModal();
                showNotification('تم إتمام الشراء بنجاح!', 'success');
            });
        }

        // إزالة من السلة
        window.removeFromCart = function(productId) {
            smartPlatform.cart = smartPlatform.cart.filter(item => item.id !== productId);
            updateCartCount();
            saveData();
            showCartModal();
        };

        // عرض نافذة منبثقة
        function showModal(title, content) {
            const modal = document.createElement('div');
            modal.style.position = 'fixed';
            modal.style.top = '0';
            modal.style.left = '0';
            modal.style.width = '100%';
            modal.style.height = '100%';
            modal.style.background = 'rgba(0,0,0,0.5)';
            modal.style.display = 'flex';
            modal.style.justifyContent = 'center';
            modal.style.alignItems = 'center';
            modal.style.zIndex = '10000';
            modal.style.backdropFilter = 'blur(5px)';
            
            modal.innerHTML = `
                <div style="background: white; padding: 30px; border-radius: 20px; width: 90%; max-width: 500px; max-height: 90vh; overflow-y: auto;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                        <h3 style="margin: 0;">${title}</h3>
                        <button id="closeModal" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: #666;">&times;</button>
                    </div>
                    ${content}
                </div>
            `;
            
            document.body.appendChild(modal);
            
            modal.querySelector('#closeModal').addEventListener('click', function() {
                document.body.removeChild(modal);
            });
            
            // إغلاق بالنقر خارج النافذة
            modal.addEventListener('click', function(e) {
                if (e.target === modal) {
                    document.body.removeChild(modal);
                }
            });
        }

        // إغلاق النافذة المنبثقة
        function closeModal() {
            const modal = document.querySelector('div[style*="position: fixed"]');
            if (modal) {
                document.body.removeChild(modal);
            }
        }

        // عرض إشعار
        function showNotification(message, type = 'success') {
            const container = document.getElementById('notificationContainer');
            
            const notification = document.createElement('div');
            notification.className = `notification ${type}`;
            
            const icon = type === 'success' ? 'fas fa-check-circle' :
                        type === 'error' ? 'fas fa-exclamation-circle' :
                        'fas fa-info-circle';
            
            notification.innerHTML = `
                <div class="notification-icon">
                    <i class="${icon}"></i>
                </div>
                <div style="flex: 1;">${message}</div>
            `;
            
            container.appendChild(notification);
            
            setTimeout(() => {
                notification.classList.add('show');
            }, 10);
            
            setTimeout(() => {
                notification.classList.remove('show');
                setTimeout(() => {
                    notification.remove();
                }, 500);
            }, 3000);
        }

        // عرض/إخفاء التحميل
        function showLoading(show) {
            const spinner = document.getElementById('loadingSpinner');
            if (show) {
                spinner.classList.add('show');
            } else {
                spinner.classList.remove('show');
            }
        }

        // دوال مساعدة
        function getProductIcon(type) {
            const icons = {
                'mobile': 'fas fa-mobile-alt',
                'watch': 'fas fa-clock',
                'shoe': 'fas fa-shoe-prints',
                'laptop': 'fas fa-laptop',
                'headphones': 'fas fa-headphones',
                'camera': 'fas fa-camera',
                'luxury-watch': 'fas fa-gem',
                'book': 'fas fa-book'
            };
            return icons[type] || 'fas fa-box';
        }

        function getRandomColor() {
            const colors = [
                '#4361ee', '#3a0ca3', '#7209b7', '#f72585',
                '#4cc9f0', '#4895ef', '#560bad', '#b5179e'
            ];
            return colors[Math.floor(Math.random() * colors.length)];
        }

        // تنسيق الأرقام
        function formatCurrency(amount) {
            return new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
                minimumFractionDigits: 2
            }).format(amount);
        }