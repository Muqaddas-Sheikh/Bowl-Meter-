
    /**
     * CENTRALIZED NUTRITION DATABASE
     * All nutrition values are stored in this single object for easy auditing and verification.
     * Values: { cal, pro, carb, fat, fib, sod } per standard 1x serving.
     */
    const NUTRITION_DATA = {
      chipotle: {
        name: "Chipotle Nutrition Calculator",
        heroTitle: "Know Every Calorie & Macro Before You Order.",
        heroSubtitle: "Build your exact burrito bowl, tacos, salad, or quesadilla in under 30 seconds. Instant totals for calories, protein, carbs, fat, fiber, and sodium.",
        mealTypes: [
          { id: 'burrito', name: 'Burrito', img: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=400&q=80', base: { cal: 320, pro: 8, carb: 50, fat: 9, fib: 3, sod: 600 } },
          { id: 'bowl', name: 'Bowl', img: 'https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=400&q=80', base: { cal: 0, pro: 0, carb: 0, fat: 0, fib: 0, sod: 0 } },
          { id: 'tacos', name: 'Tacos (3)', img: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=400&q=80', base: { cal: 210, pro: 5, carb: 36, fat: 4, fib: 4, sod: 30 } },
          { id: 'salad', name: 'Salad', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80', base: { cal: 15, pro: 1, carb: 3, fat: 0, fib: 2, sod: 0 } },
          { id: 'quesadilla', name: 'Quesadilla', img: 'https://images.unsplash.com/photo-1618040996337-56904b7850b9?auto=format&fit=crop&w=400&q=80', base: { cal: 690, pro: 32, carb: 51, fat: 39, fib: 3, sod: 1210 } },
          { id: 'kids', name: 'Kids Meal', img: 'https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?auto=format&fit=crop&w=400&q=80', base: { cal: 150, pro: 4, carb: 24, fat: 4, fib: 1, sod: 290 } }
        ],
        categories: [
          {
            title: "Base (Rice & Beans)",
            items: [
              { id: 'white_rice', name: 'Cilantro-Lime White Rice', serving: '4 oz', img: 'https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&w=300&q=80', tags: ['lowcal'], cal: 210, pro: 4, carb: 40, fat: 4, fib: 1, sod: 350 },
              { id: 'brown_rice', name: 'Cilantro-Lime Brown Rice', serving: '4 oz', img: 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=300&q=80', tags: ['lowcal'], cal: 210, pro: 4, carb: 36, fat: 6, fib: 2, sod: 190 },
              { id: 'black_beans', name: 'Black Beans', serving: '4 oz', img: 'https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?auto=format&fit=crop&w=300&q=80', tags: ['lowcal', 'highprotein'], cal: 130, pro: 8, carb: 22, fat: 1.5, fib: 7, sod: 210 },
              { id: 'pinto_beans', name: 'Pinto Beans', serving: '4 oz', img: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=300&q=80', tags: ['lowcal', 'highprotein'], cal: 130, pro: 8, carb: 21, fat: 1.5, fib: 8, sod: 210 }
            ]
          },
          {
            title: "Protein",
            items: [
              { id: 'chicken', name: 'Grilled Chicken', serving: '4 oz', img: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=300&q=80', tags: ['keto', 'lowcal', 'highprotein'], cal: 180, pro: 32, carb: 0, fat: 7, fib: 0, sod: 310 },
              { id: 'steak', name: 'Steak', serving: '4 oz', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=300&q=80', tags: ['keto', 'lowcal', 'highprotein'], cal: 150, pro: 21, carb: 1, fat: 6, fib: 1, sod: 330 },
              { id: 'barbacoa', name: 'Barbacoa', serving: '4 oz', img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=300&q=80', tags: ['keto', 'lowcal', 'highprotein'], cal: 170, pro: 24, carb: 2, fat: 7, fib: 1, sod: 530 },
              { id: 'carnitas', name: 'Carnitas', serving: '4 oz', img: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=300&q=80', tags: ['keto', 'highprotein'], cal: 210, pro: 23, carb: 0, fat: 12, fib: 0, sod: 450 },
              { id: 'sofritas', name: 'Sofritas (Tofu)', serving: '4 oz', img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=300&q=80', tags: ['lowcal'], cal: 150, pro: 8, carb: 9, fat: 10, fib: 3, sod: 560 },
              { id: 'veggie', name: 'Veggie (Guac Included)', serving: '4 oz', img: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=300&q=80', tags: ['keto', 'lowcal'], cal: 20, pro: 1, carb: 5, fat: 0, fib: 1, sod: 150 }
            ]
          },
          {
            title: "Toppings & Salsas",
            items: [
              { id: 'fajita', name: 'Fajita Veggies', serving: '2 oz', img: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=300&q=80', tags: ['keto', 'lowcal'], cal: 20, pro: 1, carb: 5, fat: 0, fib: 1, sod: 150 },
              { id: 'pico', name: 'Fresh Tomato Salsa', serving: '3.5 oz', img: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=300&q=80', tags: ['keto', 'lowcal'], cal: 25, pro: 0, carb: 4, fat: 0, fib: 1, sod: 550 },
              { id: 'corn', name: 'Roasted Chili-Corn Salsa', serving: '3.5 oz', img: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=300&q=80', tags: ['lowcal'], cal: 80, pro: 3, carb: 16, fat: 1.5, fib: 3, sod: 330 },
              { id: 'sour_cream', name: 'Sour Cream', serving: '2 oz', img: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=300&q=80', tags: ['keto'], cal: 110, pro: 2, carb: 2, fat: 9, fib: 0, sod: 30 },
              { id: 'cheese', name: 'Monterey Jack Cheese', serving: '1 oz', img: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=300&q=80', tags: ['keto', 'highprotein'], cal: 110, pro: 6, carb: 1, fat: 8, fib: 0, sod: 190 },
              { id: 'guac', name: 'Guacamole', serving: '4 oz', img: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=300&q=80', tags: ['keto'], cal: 230, pro: 2, carb: 8, fat: 22, fib: 6, sod: 370 },
              { id: 'lettuce', name: 'Romaine Lettuce', serving: '1 oz', img: 'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?auto=format&fit=crop&w=300&q=80', tags: ['keto', 'lowcal'], cal: 5, pro: 0, carb: 1, fat: 0, fib: 1, sod: 0 }
            ]
          }
        ]
      },
      cava: {
        name: "CAVA Nutrition Calculator",
        heroTitle: "CAVA Mediterranean Bowl Nutrition Calculator.",
        heroSubtitle: "Customize greens, grains, dips, grilled proteins, and dressings to see exact calories and macros.",
        mealTypes: [
          { id: 'bowl', name: 'Grain Bowl', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80', base: { cal: 0, pro: 0, carb: 0, fat: 0, fib: 0, sod: 0 } },
          { id: 'pita', name: 'Pita Wrap', img: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=400&q=80', base: { cal: 250, pro: 9, carb: 46, fat: 3, fib: 2, sod: 410 } }
        ],
        categories: [
          {
            title: "Greens & Grains",
            items: [
              { id: 'saffron_rice', name: 'Saffron Basmati Rice', serving: '4 oz', img: 'https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&w=300&q=80', tags: ['lowcal'], cal: 210, pro: 4, carb: 38, fat: 5, fib: 1, sod: 290 },
              { id: 'supergreens', name: 'SuperGreens', serving: '2 oz', img: 'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?auto=format&fit=crop&w=300&q=80', tags: ['keto', 'lowcal'], cal: 25, pro: 2, carb: 4, fat: 0, fib: 2, sod: 35 }
            ]
          },
          {
            title: "Mains & Dips",
            items: [
              { id: 'cava_chicken', name: 'Grilled Chicken', serving: '4 oz', img: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=300&q=80', tags: ['keto', 'lowcal', 'highprotein'], cal: 250, pro: 31, carb: 2, fat: 13, fib: 0, sod: 490 },
              { id: 'hummus', name: 'Classic Hummus', serving: '2 oz', img: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?auto=format&fit=crop&w=300&q=80', tags: ['lowcal'], cal: 70, pro: 3, carb: 6, fat: 4, fib: 2, sod: 190 },
              { id: 'tzatziki', name: 'Tzatziki', serving: '2 oz', img: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=300&q=80', tags: ['keto', 'lowcal'], cal: 45, pro: 2, carb: 2, fat: 3, fib: 0, sod: 130 }
            ]
          }
        ]
      },
      qdoba: {
        name: "Qdoba Nutrition Calculator",
        heroTitle: "Qdoba Burrito & Bowl Nutrition Calculator.",
        heroSubtitle: "Estimate calories, protein, carbs, and sodium for your favorite Qdoba order with free queso & guac.",
        mealTypes: [
          { id: 'bowl', name: 'Bowl', img: 'https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=400&q=80', base: { cal: 0, pro: 0, carb: 0, fat: 0, fib: 0, sod: 0 } },
          { id: 'burrito', name: 'Burrito', img: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=400&q=80', base: { cal: 310, pro: 9, carb: 48, fat: 8, fib: 2, sod: 620 } }
        ],
        categories: [
          {
            title: "Proteins & Queso",
            items: [
              { id: 'q_chicken', name: 'Adobo Chicken', serving: '4 oz', img: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=300&q=80', tags: ['keto', 'lowcal', 'highprotein'], cal: 190, pro: 31, carb: 2, fat: 7, fib: 0, sod: 480 },
              { id: 'q_queso', name: '3-Cheese Queso', serving: '2 oz', img: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=300&q=80', tags: ['keto'], cal: 110, pro: 5, carb: 3, fat: 8, fib: 0, sod: 390 }
            ]
          }
        ]
      },
      sweetgreen: {
        name: "Sweetgreen Nutrition Calculator",
        heroTitle: "Sweetgreen Salad & Warm Bowl Calculator.",
        heroSubtitle: "Calculate calories, protein, carbs, and fat for leafy salads, roasted veggies, and dressings.",
        mealTypes: [
          { id: 'salad', name: 'Salad Bowl', img: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=80', base: { cal: 20, pro: 2, carb: 3, fat: 0, fib: 2, sod: 30 } },
          { id: 'warm', name: 'Warm Bowl', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80', base: { cal: 180, pro: 6, carb: 32, fat: 3, fib: 4, sod: 120 } }
        ],
        categories: [
          {
            title: "Proteins & Toppings",
            items: [
              { id: 'sg_chicken', name: 'Roasted Chicken', serving: '3.5 oz', img: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=300&q=80', tags: ['keto', 'lowcal', 'highprotein'], cal: 170, pro: 27, carb: 1, fat: 6, fib: 0, sod: 290 },
              { id: 'sg_avocado', name: 'Avocado', serving: '2 oz', img: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=300&q=80', tags: ['keto', 'lowcal'], cal: 100, pro: 1, carb: 5, fat: 9, fib: 4, sod: 5 }
            ]
          }
        ]
      }
    };

    const BLOG_ARTICLES=[
{slug:'chipotle-burrito-calories',title:'Chipotle Burrito Calories: How Many Are in Your Order?',readTime:'4 min read',answer:'A standard chicken burrito is about 975 calories. The tortilla alone is about 320 calories.',img:'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80'},
{slug:'chipotle-chicken-calories',title:'Chipotle Chicken Calories and Protein',readTime:'3 min read',answer:'Chipotle chicken is about 180 calories with 32 grams of protein per serving.',img:'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80'},
{slug:'chipotle-keto',title:'Chipotle Keto: How to Order Low Carb',readTime:'4 min read',answer:'Skip rice, beans and the tortilla. Build on protein, cheese, guacamole and lettuce.',img:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80'},
{slug:'healthiest-chipotle-order',title:'The Healthiest Chipotle Order',readTime:'4 min read',answer:'A chicken bowl with beans, fajita veggies, salsa and lettuce is balanced and filling.',img:'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80'},
{slug:'chipotle-low-calorie-options',title:'Chipotle Low Calorie Options',readTime:'4 min read',answer:'Choose a salad or bowl, light rice, one creamy topping and lots of veggies.',img:'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80'},
{slug:'chipotle-guacamole-calories',title:'Chipotle Guacamole Calories',readTime:'3 min read',answer:'A standard serving of guacamole is about 230 calories.',img:'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=80'},
{slug:'chipotle-steak-calories',title:'Chipotle Steak Calories and Protein',readTime:'3 min read',answer:'Chipotle steak is about 150 calories with 21 grams of protein per serving.',img:'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80'},
{slug:'chipotle-quesadilla-calories',title:'Chipotle Quesadilla Calories: Chicken and Steak',readTime:'3 min read',answer:'A chicken quesadilla is about 1,010 calories. Steak is about 980.',img:'https://images.unsplash.com/photo-1618040996337-56904b7850b9?auto=format&fit=crop&w=800&q=80'},
{slug:'chipotle-tacos-calories',title:'Chipotle Tacos Calories: Chicken and Steak',readTime:'3 min read',answer:'Three chicken tacos are about 630 calories, about 210 per taco.',img:'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80'},
{slug:'chipotle-salad-calories',title:'Chipotle Salad Calories: Chicken and Steak',readTime:'3 min read',answer:'A chicken salad is about 460 calories with dressing, 280 without.',img:'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80'}
];

    const FAQS = [
      { q: "Is BowlMeter affiliated with Chipotle, CAVA, Qdoba, or Sweetgreen?", a: "No. BowlMeter is a completely independent nutrition estimation tool designed for US consumers. We are not affiliated with any restaurant brand." },
      { q: "How accurate are the calories and macro numbers?", a: "All numbers are estimates based on standard published serving sizes. Real-world restaurant portions may vary depending on who scoops your order." },
      { q: "What do Light, Standard, and Extra portions mean?", a: "Light multiplies the standard serving by 0.5x, Standard is 1x, and Extra multiplies the standard serving by 2x." },
      { q: "Can I compare two different bowls side-by-side?", a: "Yes! Click the 'Compare A vs B' button inside the calculator toolbar to toggle Meal A and Meal B and view exact calorie and macro differences." }
    ];

    // STATE
    let currentChain = (document.body.dataset.chain||'chipotle');
    let currentFilter = 'all';
    let compareMode = false;
    let activeSlot = 'A';
    let meals = {
      A: { mealType: 'bowl', selections: { chicken: 1, brown_rice: 1, black_beans: 1, pico: 1, lettuce: 1 } },
      B: { mealType: 'burrito', selections: { steak: 1, white_rice: 1, cheese: 1, sour_cream: 1, guac: 1 } }
    };
    let lastTotals = { cal: 0, pro: 0, carb: 0, fat: 0, fib: 0, sod: 0 };

    // INIT
    window.addEventListener('DOMContentLoaded', () => {
      if(document.getElementById('calculatorSection')){switchChain(currentChain);} if(document.getElementById('blogGrid')||document.getElementById('homeBlogPreview'))renderBlogGrid(); if(document.getElementById('faqContainer'))renderFAQs(); if(document.getElementById('macroOutput'))calculateMacroTargets();
      calculateMacroTargets();
    });

    // NAVIGATION
    function navigateTo(view){const m={home:'index.html',macro:'chipotle-macro-calculator.html','bowl-calories':'chipotle-bowl-calories.html',blog:'blog.html',about:'about.html',contact:'contact.html',privacy:'privacy-policy.html',terms:'terms.html',disclaimer:'disclaimer.html'}; if(m[view]) location.href=m[view]; }

    function scrollToCalculator() {
      navigateTo('home');
      setTimeout(() => {
        document.getElementById('calculatorSection').scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }

    // DROPDOWNS & DRAWER
    function toggleDesktopDropdown() {
      const menu = document.getElementById('calcDropdownMenu');
      const icon = document.getElementById('calcDropdownIcon');
      const isHidden = menu.classList.contains('hidden');
      menu.classList.toggle('hidden');
      icon.style.transform = isHidden ? 'rotate(180deg)' : 'rotate(0deg)';
    }
    function closeDesktopDropdown() {
      document.getElementById('calcDropdownMenu').classList.add('hidden');
      document.getElementById('calcDropdownIcon').style.transform = 'rotate(0deg)';
    }
    function openMobileDrawer() {
      document.getElementById('mobileDrawerBackdrop').classList.remove('hidden');
      document.getElementById('mobileDrawer').classList.remove('translate-x-full');
    }
    function closeMobileDrawer() {
      document.getElementById('mobileDrawerBackdrop').classList.add('hidden');
      document.getElementById('mobileDrawer').classList.add('translate-x-full');
    }
    function toggleMobileCalcSubmenu() {
      const sub = document.getElementById('mobileCalcSubmenu');
      const icon = document.getElementById('mobileSubIcon');
      const isHidden = sub.classList.contains('hidden');
      sub.classList.toggle('hidden');
      icon.style.transform = isHidden ? 'rotate(180deg)' : 'rotate(0deg)';
    }
    document.addEventListener('click', (e) => {
      if (!document.getElementById('calcDropdownWrapper').contains(e.target)) {
        closeDesktopDropdown();
      }
    });

    // CHAIN SWITCHING
    function switchChain(chainKey){const pages={chipotle:'index.html',cava:'cava-nutrition-calculator.html',qdoba:'qdoba-nutrition-calculator.html',sweetgreen:'sweetgreen-nutrition-calculator.html'}; if(document.body.dataset.chain!==chainKey){location.href=pages[chainKey]; return;}
      currentChain = chainKey;
      const chain = NUTRITION_DATA[chainKey];
      document.getElementById('calcHeading').textContent = chain.name;
      document.getElementById('heroTitle').textContent = chain.heroTitle;
      document.getElementById('heroSubtitle').textContent = chain.heroSubtitle;

      document.querySelectorAll('.chain-btn').forEach(btn => {
        const isActive = btn.dataset.chainBtn === chainKey;
        btn.className = isActive
          ? 'chain-btn px-4 py-2 rounded-xl text-sm font-bold border-2 border-[#1E1B4B] transition bg-[#4C1D95] text-white'
          : 'chain-btn px-4 py-2 rounded-xl text-sm font-bold border-2 border-[#1E1B4B] transition bg-white text-[#1E1B4B] hover:bg-purple-50';
      });

      meals.A = { mealType: chain.mealTypes[0].id, selections: {} };
      meals.B = { mealType: chain.mealTypes[0].id, selections: {} };
      if (chainKey === 'chipotle') {
        meals.A = { mealType: 'bowl', selections: { chicken: 1, brown_rice: 1, black_beans: 1, pico: 1, lettuce: 1 } };
      }
      navigateTo('home');
      renderCalculator();
    }

    // DIET FILTER
    function setDietFilter(filter) {
      currentFilter = filter;
      document.querySelectorAll('.filter-pill').forEach(pill => {
        const isActive = pill.dataset.filter === filter;
        pill.className = isActive
          ? 'filter-pill px-3.5 py-1.5 rounded-full text-xs font-bold border-2 border-[#1E1B4B] bg-[#4C1D95] text-white'
          : 'filter-pill px-3.5 py-1.5 rounded-full text-xs font-bold border-2 border-[#1E1B4B] bg-white text-slate-800 hover:bg-purple-50';
      });
      renderCalculator();
    }

    // TEMPLATES
    function applyTemplate(type) {
      if (currentChain !== 'chipotle') switchChain('chipotle');
      const target = meals[activeSlot];
      if (type === 'highProtein') {
        target.mealType = 'bowl';
        target.selections = { brown_rice: 1, black_beans: 1, chicken: 2, pico: 1, cheese: 1, lettuce: 1 };
      } else if (type === 'ketoSalad') {
        target.mealType = 'salad';
        target.selections = { steak: 1, chicken: 0.5, fajita: 1, pico: 1, cheese: 1, guac: 1 };
      } else if (type === 'under600') {
        target.mealType = 'bowl';
        target.selections = { brown_rice: 0.5, black_beans: 1, chicken: 1, fajita: 1, pico: 1, lettuce: 1 };
      }
      showToast('Template loaded!');
      renderCalculator();
    }

    // COMPARE MODE
    function toggleCompareMode() {
      compareMode = !compareMode;
      document.getElementById('compareBanner').classList.toggle('hidden', !compareMode);
      const btn = document.getElementById('compareToggleBtn');
      btn.classList.toggle('bg-[#EA580C]', compareMode);
      btn.classList.toggle('text-white', compareMode);
      btn.classList.toggle('bg-white', !compareMode);
      btn.classList.toggle('text-[#1E1B4B]', !compareMode);
      updateTotals();
    }
    function setActiveSlot(slot) {
      activeSlot = slot;
      document.getElementById('slotBtnA').className = slot === 'A'
        ? 'px-3 py-1 rounded-lg text-xs font-extrabold border-2 border-[#1E1B4B] bg-[#EA580C] text-white'
        : 'px-3 py-1 rounded-lg text-xs font-extrabold border-2 border-[#1E1B4B] bg-white text-[#1E1B4B]';
      document.getElementById('slotBtnB').className = slot === 'B'
        ? 'px-3 py-1 rounded-lg text-xs font-extrabold border-2 border-[#1E1B4B] bg-[#EA580C] text-white'
        : 'px-3 py-1 rounded-lg text-xs font-extrabold border-2 border-[#1E1B4B] bg-white text-[#1E1B4B]';
      document.getElementById('panelMealLabel').textContent = `Meal ${slot} Summary`;
      renderCalculator();
    }
    function copyMealBFromA() {
      meals.B = JSON.parse(JSON.stringify(meals.A));
      showToast('Cloned Meal A to Meal B!');
      updateTotals();
    }

    // RENDER CALCULATOR
    function renderCalculator() {
      const chain = NUTRITION_DATA[currentChain];
      const currentMeal = meals[activeSlot];

      // Meal types
      const mealTypesGrid = document.getElementById('mealTypesGrid');
      mealTypesGrid.innerHTML = chain.mealTypes.map(mt => {
        const selected = currentMeal.mealType === mt.id;
        return `
          <button onclick="selectMealType('${mt.id}')" class="rounded-2xl overflow-hidden border-2 transition text-left ${selected ? 'border-[#EA580C] ring-2 ring-orange-300 bg-orange-50' : 'border-[#1E1B4B] bg-white hover:border-[#4C1D95]'}">
            <img src="${mt.img}" alt="${mt.name}" loading="lazy" class="w-full h-16 object-cover" onerror="this.src='https://placehold.co/300x160/4C1D95/FFFFFF?text=${encodeURIComponent(mt.name)}'" />
            <div class="p-2 text-center">
              <div class="text-xs font-extrabold ${selected ? 'text-[#EA580C]' : 'text-[#1E1B4B]'}">${mt.name}</div>
              <div class="text-[10px] font-semibold text-slate-500">${mt.base.cal ? mt.base.cal + ' cal' : '0 cal base'}</div>
            </div>
          </button>
        `;
      }).join('');

      // Ingredient categories
      const catContainer = document.getElementById('ingredientCategoriesContainer');
      catContainer.innerHTML = chain.categories.map((cat, idx) => {
        const itemsHtml = cat.items.map(item => {
          const matchesFilter = currentFilter === 'all' || (item.tags && item.tags.includes(currentFilter));
          const qty = currentMeal.selections[item.id] || 0;
          const opacityClass = matchesFilter ? 'opacity-100' : 'opacity-40 grayscale';
          return `
            <div class="rounded-2xl p-3 border-2 transition flex flex-col gap-2.5 ${qty > 0 ? 'border-[#4C1D95] bg-purple-50/60' : 'border-slate-200 bg-white hover:border-[#4C1D95]'} ${opacityClass}">
              <div class="flex items-center gap-3">
                <img src="${item.img}" alt="${item.name}" loading="lazy" class="w-12 h-12 rounded-xl object-cover border border-slate-300 shrink-0" onerror="this.src='https://placehold.co/100x100/4C1D95/FFFFFF?text=Food'" />
                <div class="min-w-0 flex-1">
                  <div class="text-sm font-extrabold text-[#1E1B4B] truncate">${item.name}</div>
                  <div class="text-xs font-semibold text-slate-500">${item.serving} • ${item.cal} cal • ${item.pro}g P</div>
                </div>
              </div>
              <div class="grid grid-cols-3 gap-1.5">
                <button onclick="setPortion('${item.id}', 0.5)" class="py-1.5 rounded-lg text-[11px] font-bold border transition ${qty === 0.5 ? 'bg-[#EA580C] text-white border-[#1E1B4B]' : 'bg-white text-slate-700 border-slate-300 hover:border-[#4C1D95]'}">Light</button>
                <button onclick="setPortion('${item.id}', 1)" class="py-1.5 rounded-lg text-[11px] font-bold border transition ${qty === 1 ? 'bg-[#4C1D95] text-white border-[#1E1B4B]' : 'bg-white text-slate-700 border-slate-300 hover:border-[#4C1D95]'}">Standard</button>
                <button onclick="setPortion('${item.id}', 2)" class="py-1.5 rounded-lg text-[11px] font-bold border transition ${qty === 2 ? 'bg-[#EA580C] text-white border-[#1E1B4B]' : 'bg-white text-slate-700 border-slate-300 hover:border-[#4C1D95]'}">Extra</button>
              </div>
            </div>
          `;
        }).join('');

        return `
          <div class="crisp-card bg-white rounded-2xl p-4 sm:p-6">
            <h3 class="text-lg font-extrabold text-[#4C1D95] mb-4 flex items-center gap-2">
              <span class="w-7 h-7 rounded-lg bg-[#4C1D95] text-white text-sm font-extrabold flex items-center justify-center">${idx + 2}</span>
              ${cat.title}
            </h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">${itemsHtml}</div>
          </div>
        `;
      }).join('');

      updateTotals();
    }

    function selectMealType(id) {
      meals[activeSlot].mealType = id;
      renderCalculator();
    }

    function setPortion(itemId, portion) {
      const sel = meals[activeSlot].selections;
      if (sel[itemId] === portion) {
        delete sel[itemId];
      } else {
        sel[itemId] = portion;
      }
      renderCalculator();
    }

    function calculateTotalsForSlot(slot) {
      const chain = NUTRITION_DATA[currentChain];
      const meal = meals[slot];
      const mt = chain.mealTypes.find(m => m.id === meal.mealType) || chain.mealTypes[0];
      const tot = { ...mt.base };
      const allItems = chain.categories.flatMap(c => c.items);
      const selectedList = [];

      Object.entries(meal.selections).forEach(([id, qty]) => {
        const item = allItems.find(i => i.id === id);
        if (!item) return;
        tot.cal += item.cal * qty;
        tot.pro += item.pro * qty;
        tot.carb += item.carb * qty;
        tot.fat += item.fat * qty;
        tot.fib += item.fib * qty;
        tot.sod += item.sod * qty;
        selectedList.push({ item, qty });
      });
      return { tot, mt, selectedList };
    }

    function animateValue(el, start, end, duration = 280) {
      if (start === end) {
        el.textContent = Math.round(end).toLocaleString();
        return;
      }
      const startTime = performance.now();
      function frame(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const current = Math.round(start + (end - start) * progress);
        el.textContent = current.toLocaleString();
        if (progress < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }

    function updateTotals() {
      const { tot, mt, selectedList } = calculateTotalsForSlot(activeSlot);
      document.getElementById('panelMealType').textContent = mt.name;
      animateValue(document.getElementById('totalCalories'), lastTotals.cal, tot.cal);
      animateValue(document.getElementById('totalProtein'), lastTotals.pro, tot.pro);
      animateValue(document.getElementById('totalCarbs'), lastTotals.carb, tot.carb);
      animateValue(document.getElementById('totalFat'), lastTotals.fat, tot.fat);
      animateValue(document.getElementById('totalFiber'), lastTotals.fib, tot.fib);
      animateValue(document.getElementById('totalSodium'), lastTotals.sod, tot.sod);

      // Mobile sticky bar
      document.getElementById('mobileCals').textContent = `${Math.round(tot.cal).toLocaleString()} kcal`;
      document.getElementById('mobileProt').textContent = Math.round(tot.pro);
      document.getElementById('mobileCarb').textContent = Math.round(tot.carb);

      // Progress bar
      const pct = Math.min(Math.round((tot.cal / 2000) * 100), 100);
      document.getElementById('caloriePct').textContent = `${pct}%`;
      document.getElementById('calorieProgressBar').style.width = `${pct}%`;

      // Selected list
      document.getElementById('selectedCount').textContent = `${selectedList.length} item${selectedList.length === 1 ? '' : 's'}`;
      const listEl = document.getElementById('selectedItemsList');
      if (selectedList.length === 0) {
        listEl.innerHTML = `<p class="text-slate-400 text-xs italic py-3 text-center">Tap ingredients on the left to start building your meal.</p>`;
      } else {
        listEl.innerHTML = selectedList.map(({ item, qty }) => `
          <div class="flex items-center justify-between bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-200">
            <span class="font-semibold text-slate-800 truncate pr-2">${item.name} <span class="text-xs text-[#EA580C] font-bold">(${qty === 0.5 ? 'Light' : qty === 2 ? 'Extra' : 'Std'})</span></span>
            <span class="text-xs font-extrabold text-slate-700 shrink-0">${Math.round(item.cal * qty)} cal</span>
          </div>
        `).join('');
      }

      // Compare grid
      if (compareMode) {
        const a = calculateTotalsForSlot('A').tot;
        const b = calculateTotalsForSlot('B').tot;
        document.getElementById('compareSummaryGrid').innerHTML = `
          <div class="bg-white p-3.5 rounded-xl border-2 ${activeSlot === 'A' ? 'border-[#EA580C]' : 'border-[#1E1B4B]'}">
            <div class="text-xs font-extrabold text-[#4C1D95] uppercase">Meal A</div>
            <div class="text-2xl font-extrabold">${Math.round(a.cal)} kcal</div>
            <div class="text-xs font-bold text-slate-600 mt-1">${Math.round(a.pro)}g P • ${Math.round(a.carb)}g C • ${Math.round(a.fat)}g F</div>
          </div>
          <div class="bg-white p-3.5 rounded-xl border-2 ${activeSlot === 'B' ? 'border-[#EA580C]' : 'border-[#1E1B4B]'}">
            <div class="text-xs font-extrabold text-[#4C1D95] uppercase">Meal B</div>
            <div class="text-2xl font-extrabold">${Math.round(b.cal)} kcal</div>
            <div class="text-xs font-bold text-slate-600 mt-1">${Math.round(b.pro)}g P • ${Math.round(b.carb)}g C • ${Math.round(b.fat)}g F</div>
          </div>
        `;
      }

      lastTotals = { ...tot };
    }

    function resetCurrentMeal() {
      const chain = NUTRITION_DATA[currentChain];
      meals[activeSlot] = { mealType: chain.mealTypes[0].id, selections: {} };
      showToast('Meal reset!');
      renderCalculator();
    }

    function copyMealSummary() {
      const { tot, mt, selectedList } = calculateTotalsForSlot(activeSlot);
      const chainName = NUTRITION_DATA[currentChain].name;
      const lines = [
        `${chainName} — ${mt.name} (BowlMeter)`,
        `------------------------------------`,
        `Calories: ${Math.round(tot.cal)} kcal`,
        `Protein: ${Math.round(tot.pro)}g | Carbs: ${Math.round(tot.carb)}g | Fat: ${Math.round(tot.fat)}g`,
        `Fiber: ${Math.round(tot.fib)}g | Sodium: ${Math.round(tot.sod)}mg`,
        `Ingredients: ${selectedList.map(s => `${s.item.name} (${s.qty}x)`).join(', ') || 'None'}`
      ].join('\n');

      const ta = document.createElement('textarea');
      ta.value = lines;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast('Meal summary copied to clipboard!');
      } catch (e) {
        showToast('Copy failed. Please try again.');
      }
      document.body.removeChild(ta);
    }

    function showToast(msg) {
      const toast = document.getElementById('toast');
      toast.textContent = msg;
      toast.classList.remove('opacity-0', 'translate-y-2');
      toast.classList.add('opacity-100', 'translate-y-0');
      setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-2');
        toast.classList.remove('opacity-100', 'translate-y-0');
      }, 2400);
    }

    // BLOG & ARTICLES
    function renderBlogGrid() {
      const cardHtml = (art) => `
        <div class="crisp-card crisp-card-hover bg-white rounded-2xl overflow-hidden flex flex-col">
          <img src="${art.img}" alt="${art.title}" loading="lazy" class="h-44 w-full object-cover border-b-2 border-[#1E1B4B]" onerror="this.src='https://placehold.co/800x450/4C1D95/FFFFFF?text=Nutrition+Guide'" />
          <div class="p-5 flex-1 flex flex-col">
            <span class="text-xs font-bold text-[#EA580C] uppercase tracking-wider">${art.readTime}</span>
            <h3 class="text-lg font-extrabold text-[#1E1B4B] mt-1 leading-snug">${art.title}</h3>
            <p class="text-sm text-slate-600 mt-2 flex-1">${art.answer}</p>
            <button onclick="openArticle('${art.slug}')" class="mt-4 text-sm font-extrabold text-[#4C1D95] hover:text-[#EA580C] text-left">Read Full Guide →</button>
          </div>
        </div>
      `;
      if(document.getElementById('homeBlogPreview'))document.getElementById('homeBlogPreview').innerHTML = BLOG_ARTICLES.slice(0, 3).map(cardHtml).join('');
      if(document.getElementById('blogGrid'))document.getElementById('blogGrid').innerHTML = BLOG_ARTICLES.map(cardHtml).join('');
    }

    function openArticle(id){const m={"chipotle-burrito-calories": "chipotle-burrito-calories.html", "chipotle-chicken-calories": "chipotle-chicken-calories.html", "chipotle-keto": "chipotle-keto.html", "healthiest-chipotle-order": "healthiest-chipotle-order.html", "chipotle-low-calorie-options": "chipotle-low-calorie-options.html", "chipotle-guacamole-calories": "chipotle-guacamole-calories.html", "chipotle-steak-calories": "chipotle-steak-calories.html", "chipotle-quesadilla-calories": "chipotle-quesadilla-calories.html", "chipotle-tacos-calories": "chipotle-tacos-calories.html", "chipotle-salad-calories": "chipotle-salad-calories.html"}; if(m[id])location.href=m[id];}

    // FAQ
    function renderFAQs() {
      document.getElementById('faqContainer').innerHTML = FAQS.map((f, i) => `
        <div class="faq-item crisp-border bg-white rounded-2xl overflow-hidden">
          <button onclick="this.parentElement.classList.toggle('open')" class="w-full p-5 text-left flex items-center justify-between gap-4 font-extrabold text-[#1E1B4B]">
            <span>${f.q}</span>
            <svg class="faq-chevron w-5 h-5 text-[#EA580C] shrink-0 transition-transform" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
          </button>
          <div class="faq-content px-5 text-sm text-slate-600 leading-relaxed">
            <div class="pb-5">${f.a}</div>
          </div>
        </div>
      `).join('');
    }

    // MACRO CALCULATOR
    function calculateMacroTargets() {
      const cals = Number(document.getElementById('macroDailyCals').value) || 2000;
      const goal = document.getElementById('macroGoal').value;
      const mealsCount = Number(document.getElementById('macroMeals').value) || 3;
      const ratios = {
        fatloss: { p: 0.35, c: 0.35, f: 0.30 },
        maintain: { p: 0.30, c: 0.40, f: 0.30 },
        muscle: { p: 0.30, c: 0.45, f: 0.25 },
        keto: { p: 0.25, c: 0.05, f: 0.70 }
      }[goal];
      const mealCals = Math.round(cals / mealsCount);
      const p = Math.round((mealCals * ratios.p) / 4);
      const c = Math.round((mealCals * ratios.c) / 4);
      const f = Math.round((mealCals * ratios.f) / 9);
      document.getElementById('macroOutput').innerHTML = `
        <div class="p-4 rounded-2xl bg-[#4C1D95] text-white"><div class="text-xs font-bold uppercase text-purple-200">Per Bowl</div><div class="text-3xl font-extrabold mt-1">${mealCals} kcal</div></div>
        <div class="p-4 rounded-2xl bg-purple-50 border-2 border-[#1E1B4B]"><div class="text-xs font-bold uppercase text-purple-800">Protein</div><div class="text-3xl font-extrabold text-[#4C1D95] mt-1">${p}g</div></div>
        <div class="p-4 rounded-2xl bg-orange-50 border-2 border-[#1E1B4B]"><div class="text-xs font-bold uppercase text-orange-800">Carbs</div><div class="text-3xl font-extrabold text-[#EA580C] mt-1">${c}g</div></div>
        <div class="p-4 rounded-2xl bg-slate-50 border-2 border-[#1E1B4B]"><div class="text-xs font-bold uppercase text-slate-600">Fat</div><div class="text-3xl font-extrabold text-slate-900 mt-1">${f}g</div></div>
      `;
    }
  