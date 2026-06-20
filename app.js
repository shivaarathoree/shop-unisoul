/* ==========================================================================
   MyShop - Application logic and translation database
   ========================================================================== */

// --------------------------------------------------------------------------
// 1. Language Translations Dictionary (English & Hindi)
// --------------------------------------------------------------------------
const translations = {
  en: {
    welcome_sub: "Your visual inventory companion",
    choose_lang: "Choose Language / भाषा चुनें",
    continue: "Continue",
    enter_shop_details: "Enter Shop Details",
    label_shop_name: "Shop Name",
    label_shop_type: "Shop Type (Category)",
    type_electrical: "Electricals",
    type_hardware: "Hardware",
    type_sanitary: "Sanitaryware",
    type_appliances: "Appliances",
    back: "Back",
    finish_setup: "Start MyShop",
    store_value: "Store Value (Selling Price)",
    purchase_value: "Purchase Value",
    selling_value: "Selling Value",
    expected_profit: "Expected Profit",
    total_products: "Total Products",
    low_stock: "Low Stock",
    out_of_stock: "Out of Stock",
    quick_add_title: "Add Product by Photo",
    quick_add_sub: "AI will auto-fill name & pricing",
    recent_products: "Recently Added",
    view_all: "View All",
    search_placeholder: "Search product name, brand, category...",
    no_results: "No products found",
    no_results_sub: "Try typing a different name or brand",
    action_needed_title: "Needs Attention",
    action_needed_sub: "These items are running out of stock",
    all_stock_ok: "All good!",
    all_stock_ok_sub: "No products are below minimum warning level",
    settings: "Settings",
    set_shop_profile: "Shop Profile",
    set_language: "App Language",
    set_system: "System Options",
    reset_demo: "Reload Demo Data",
    reset_demo_sub: "Overwrite current list with demo items",
    clear_all: "Clear All Data",
    clear_all_sub: "Delete everything and start onboarding again",
    made_for_india: "Proudly made for Indian retail stores 🇮🇳",
    my_shop: "My Shop",
    items: "Inventory",
    add_product_title: "Add New Product",
    scan_inst: "Take a photo of the item, AI will fill details",
    photo_prompt: "Select a photo below or Turn on Camera",
    scanning_ai: "AI identifying product...",
    select_preset: "Quick select for testing:",
    use_camera: "Turn on Camera",
    enter_manually: "Add without photo",
    ai_detected_msg: "AI successfully identified the item!",
    retake: "Retake",
    label_prod_name: "Product Name",
    label_prod_brand: "Brand",
    label_prod_category: "Category",
    label_prod_qty: "Quantity in Stock",
    label_purchase_price: "Purchase Price (₹)",
    label_selling_price: "Selling Price (₹)",
    label_min_stock: "Minimum Stock Warning",
    min_stock_sub: "Alert shows when stock drops below this limit",
    cancel: "Cancel",
    save_product: "Save Product",
    quantity: "Quantity",
    restock: "Add Stock",
    action: "Action",
    need_attention: "Stock Warning",
    card_total_value: "Total value:",
    camera_denied: "Camera permission denied or camera unavailable. Preset mode enabled.",
    success_save: "Product saved successfully!",
    success_restock: "Stock updated successfully!",
    edit_product_title: "Product Details",
    delete_product: "Delete Product"
  },
  hi: {
    welcome_sub: "आपका अपना इन्वेंटरी साथी",
    choose_lang: "भाषा चुनें / Choose Language",
    continue: "आगे बढ़ें",
    enter_shop_details: "दुकान की जानकारी भरें",
    label_shop_name: "दुकान का नाम",
    label_shop_type: "दुकान का प्रकार (कैटेगरी)",
    type_electrical: "इलेक्ट्रिकल",
    type_hardware: "हार्डवेयर",
    type_sanitary: "सैनिटरी",
    type_appliances: "एप्लायंसेज",
    back: "पीछे",
    finish_setup: "शुरू करें",
    store_value: "दुकान के सामान की कुल कीमत",
    purchase_value: "खरीद मूल्य",
    selling_value: "बिक्री मूल्य",
    expected_profit: "अनुमानित मुनाफा",
    total_products: "कुल प्रोडक्ट्स",
    low_stock: "कम स्टॉक",
    out_of_stock: "स्टॉक खत्म",
    quick_add_title: "फोटो खींचकर आइटम जोड़ें",
    quick_add_sub: "AI अपने आप नाम और कीमत भर देगा",
    recent_products: "हाल ही में जोड़े गए",
    view_all: "सभी देखें",
    search_placeholder: "सामान, ब्रांड या कैटेगरी खोजें...",
    no_results: "कोई सामान नहीं मिला",
    no_results_sub: "नाम या ब्रांड बदलकर दोबारा खोजें",
    action_needed_title: "इनपर ध्यान दें",
    action_needed_sub: "यह सामान दुकान में खत्म होने वाला है",
    all_stock_ok: "सब ठीक है!",
    all_stock_ok_sub: "किसी भी प्रोडक्ट का स्टॉक कम नहीं है",
    settings: "सेटिंग्स",
    set_shop_profile: "दुकान की प्रोफाइल",
    set_language: "ऐप की भाषा",
    set_system: "सिस्टम ऑप्शन्स",
    reset_demo: "डेमो डेटा लोड करें",
    reset_demo_sub: "शुरुआती प्रोडक्ट्स दोबारा भरें (नया डेटा मिट जाएगा)",
    clear_all: "सभी डेटा साफ करें",
    clear_all_sub: "दुकान का सारा डेटा हटाकर शुरू से सेटअप करें",
    made_for_india: "भारतीय दुकानदारों के लिए गर्व से निर्मित 🇮🇳",
    my_shop: "मेरी दुकान",
    items: "सामान",
    add_product_title: "नया आइटम जोड़ें",
    scan_inst: "आइटम की फोटो खींचें, AI सारी जानकारी भर देगा",
    photo_prompt: "नीचे दी गई फोटो में से एक चुनें या कैमरा चालू करें",
    scanning_ai: "AI सामान पहचान रहा है...",
    select_preset: "जल्दी जांचने के लिए इनमें से एक चुनें:",
    use_camera: "कैमरा चालू करें",
    enter_manually: "बिना फोटो के भरें",
    ai_detected_msg: "AI ने सामान सफलतापूर्वक पहचान लिया है!",
    retake: "दुबारा खींचें",
    label_prod_name: "आइटम का नाम",
    label_prod_brand: "ब्रांड",
    label_prod_category: "कैटेगरी",
    label_prod_qty: "मात्रा (स्टॉक संख्या)",
    label_purchase_price: "खरीद रेट (₹)",
    label_selling_price: "बिक्री रेट (₹)",
    label_min_stock: "न्यूनतम मात्रा (चेतावनी सीमा)",
    min_stock_sub: "जब स्टॉक इससे कम होगा, तो ऐप अलर्ट करेगा",
    cancel: "रद्द करें",
    save_product: "आइटम सेव करें",
    quantity: "क्वांटिटी",
    restock: "स्टॉक बढ़ाएं",
    action: "क्या करना है",
    need_attention: "स्टॉक वार्निंग",
    card_total_value: "कुल कीमत:",
    camera_denied: "कैमरा एरर या परमिशन ब्लॉक है। प्रीसेट मोड चालू है।",
    success_save: "आइटम सफलतापूर्वक सेव हो गया!",
    success_restock: "स्टॉक सफलतापूर्वक बढ़ गया!",
    edit_product_title: "आइटम की जानकारी",
    delete_product: "आइटम हटाएं"
  }
};

// --------------------------------------------------------------------------
// 2. Mock Preset Database for Simulated AI Detection
// --------------------------------------------------------------------------
const mockPresetAIResponse = {
  led_bulb: {
    name: "Havells LED Bulb 9W",
    brand: "Havells",
    category: "Lighting",
    purchasePrice: 85,
    sellingPrice: 140,
    qty: 25,
    minQty: 10,
    image: "./assets/led_bulb.png"
  },
  modular_switch: {
    name: "Anchor Modular Switch 6A",
    brand: "Anchor",
    category: "Switches & Sockets",
    purchasePrice: 22,
    sellingPrice: 45,
    qty: 60,
    minQty: 15,
    image: "./assets/modular_switch.png"
  },
  wire_coil: {
    name: "Finolex 1.5sqmm Red Wire Coil 90m",
    brand: "Finolex",
    category: "Wires & Cables",
    purchasePrice: 820,
    sellingPrice: 1250,
    qty: 12,
    minQty: 5,
    image: "./assets/wire_coil.png"
  },
  brass_tap: {
    name: "Jaquar Brass Faucet Water Tap 0.5 Inch",
    brand: "Jaquar",
    category: "Taps & Fittings",
    purchasePrice: 450,
    sellingPrice: 750,
    qty: 8,
    minQty: 4,
    image: "./assets/brass_tap.png"
  },
  pvc_elbow: {
    name: "Supreme PVC Pipe Elbow 90° 3 Inch",
    brand: "Supreme",
    category: "Pipes & Fittings",
    purchasePrice: 35,
    sellingPrice: 65,
    qty: 30,
    minQty: 12,
    image: "./assets/pvc_elbow.png"
  }
};

// --------------------------------------------------------------------------
// 3. Demo Stock Categories Starter Data
// --------------------------------------------------------------------------
const starterCategoryItems = {
  electrical: [
    { id: "e1", name: "Havells LED Bulb 9W", brand: "Havells", category: "Lighting", quantity: 3, purchasePrice: 85, sellingPrice: 140, minStock: 10, image: "./assets/led_bulb.png" },
    { id: "e2", name: "Anchor Modular Switch 6A", brand: "Anchor", category: "Switches", quantity: 75, purchasePrice: 22, sellingPrice: 45, minStock: 20, image: "./assets/modular_switch.png" },
    { id: "e3", name: "Finolex 1.5sqmm Red Wire Coil 90m", brand: "Finolex", category: "Wires", quantity: 2, purchasePrice: 820, sellingPrice: 1250, minStock: 5, image: "./assets/wire_coil.png" },
    { id: "e4", name: "Anchor 3-Pin Socket 16A", brand: "Anchor", category: "Switches", quantity: 18, purchasePrice: 45, sellingPrice: 80, minStock: 10, image: "./assets/modular_switch.png" },
    { id: "e5", name: "Philips LED Tube Light 20W", brand: "Philips", category: "Lighting", quantity: 0, purchasePrice: 180, sellingPrice: 290, minStock: 8, image: "./assets/led_bulb.png" }
  ],
  hardware: [
    { id: "h1", name: "Jaquar Brass Faucet Water Tap 0.5 Inch", brand: "Jaquar", category: "Fittings", quantity: 3, purchasePrice: 450, sellingPrice: 750, minStock: 6, image: "./assets/brass_tap.png" },
    { id: "h2", name: "Supreme PVC Pipe Elbow 90° 3 Inch", brand: "Supreme", category: "Pipes", quantity: 11, purchasePrice: 35, sellingPrice: 65, minStock: 15, image: "./assets/pvc_elbow.png" },
    { id: "h3", name: "Brass Screw Packet 2 Inch (100pcs)", brand: "Tata", category: "Fasteners", quantity: 45, purchasePrice: 120, sellingPrice: 190, minStock: 10, image: "./assets/pvc_elbow.png" },
    { id: "h4", name: "Link Heavy Brass Padlock 65mm", brand: "Link", category: "Locks", quantity: 0, purchasePrice: 220, sellingPrice: 380, minStock: 5, image: "./assets/brass_tap.png" }
  ],
  sanitary: [
    { id: "s1", name: "Jaquar Brass Faucet Water Tap 0.5 Inch", brand: "Jaquar", category: "Taps", quantity: 2, purchasePrice: 450, sellingPrice: 750, minStock: 8, image: "./assets/brass_tap.png" },
    { id: "s2", name: "Supreme PVC Pipe Elbow 90° 3 Inch", brand: "Supreme", category: "Pipes", quantity: 14, purchasePrice: 35, sellingPrice: 65, minStock: 15, image: "./assets/pvc_elbow.png" },
    { id: "s3", name: "Hindware Ceramic Wash Basin White", brand: "Hindware", category: "Ceramic", quantity: 5, purchasePrice: 1100, sellingPrice: 1850, minStock: 2, image: "./assets/brass_tap.png" },
    { id: "s4", name: "Teflon Thread Seal Tape 10m roll", brand: "Zoloto", category: "Taps", quantity: 80, purchasePrice: 12, sellingPrice: 25, minStock: 20, image: "./assets/pvc_elbow.png" }
  ],
  appliances: [
    { id: "a1", name: "Bajaj DX7 1000W Dry Iron Black", brand: "Bajaj", category: "Iron", quantity: 8, purchasePrice: 450, sellingPrice: 700, minStock: 5, image: "./assets/modular_switch.png" },
    { id: "a2", name: "Usha Mist Table Fan 400mm White", brand: "Usha", category: "Fans", quantity: 1, purchasePrice: 1600, sellingPrice: 2400, minStock: 4, image: "./assets/led_bulb.png" },
    { id: "a3", name: "Prestige Electric Kettle 1.5L", brand: "Prestige", category: "Kettles", quantity: 12, purchasePrice: 650, sellingPrice: 990, minStock: 5, image: "./assets/brass_tap.png" }
  ]
};

// --------------------------------------------------------------------------
// 4. Global State variables
// --------------------------------------------------------------------------
let state = {
  language: "hi", // Default language (Hindi)
  shopName: "Sharma Electricals",
  shopCategory: "electrical",
  products: [],
  activeTab: "dashboard",
  activeFilterCategory: "all",
  searchQuery: "",
  onboardingCompleted: false
};

// Camera streams variables
let localVideoStream = null;
let selectedPresetAIKey = null;

// --------------------------------------------------------------------------
// 5. Initial App Startup & Routing
// --------------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  loadStateFromLocalStorage();
  applyLanguageUI();
  
  if (state.onboardingCompleted) {
    showScreen("app-core");
    initializeDashboard();
    initializeInventoryView();
    initializeLowStockView();
    initializeSettingsView();
  } else {
    showScreen("screen-onboarding");
  }

  // Register PWA Service Worker for full offline and install support
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker
      .register("./sw.js")
      .then(reg => console.log("Service Worker registered successfully!", reg.scope))
      .catch(err => console.error("Service Worker registration failed:", err));
  }
});

// Load state from browser local storage
function loadStateFromLocalStorage() {
  const savedState = localStorage.getItem("myshop_state");
  if (savedState) {
    try {
      const parsed = JSON.parse(savedState);
      state = { ...state, ...parsed };
    } catch (e) {
      console.error("Failed to parse LocalStorage state:", e);
    }
  }
}

// Write state back to local storage
function saveStateToLocalStorage() {
  localStorage.setItem("myshop_state", JSON.stringify(state));
}

// Render selected screen viewport
function showScreen(screenId) {
  document.querySelectorAll(".screen, #app-core").forEach(el => el.classList.add("hidden"));
  if (screenId === "app-core") {
    document.getElementById("app-core").classList.remove("hidden");
  } else {
    document.getElementById(screenId).classList.remove("hidden");
    document.getElementById(screenId).classList.add("active");
  }
}

// --------------------------------------------------------------------------
// 6. Translation / Multilingual Engine
// --------------------------------------------------------------------------
function setLanguage(lang) {
  state.language = lang;
  saveStateToLocalStorage();
  
  // Apply language state styling
  if (lang === "hi") {
    document.body.classList.add("lang-hindi");
  } else {
    document.body.classList.remove("lang-hindi");
  }
  
  // Toggle UI language options buttons active states
  const btnEn = document.getElementById("toggle-lang-en");
  const btnHi = document.getElementById("toggle-lang-hi");
  if (btnEn && btnHi) {
    if (lang === "en") {
      btnEn.classList.add("active");
      btnHi.classList.remove("active");
    } else {
      btnHi.classList.add("active");
      btnEn.classList.remove("active");
    }
  }

  // Toggle quick lang switcher text in header
  const quickBtn = document.getElementById("quick-lang-btn");
  if (quickBtn) {
    quickBtn.innerText = lang === "hi" ? "EN" : "HI";
  }

  // Re-translate all elements
  applyLanguageUI();
  
  // Re-render UI elements
  if (state.onboardingCompleted) {
    renderDashboardValuations();
    renderProductsGrid();
    renderCategoryFilterChips();
    renderLowStockView();
  }
}

// Quick click toggle in header
function toggleLanguageQuick() {
  const nextLang = state.language === "hi" ? "en" : "hi";
  setLanguage(nextLang);
}

// Scrape HTML and translate matching data-tr key tags
function applyLanguageUI() {
  const dict = translations[state.language];
  
  // Normal Translation Text Content
  document.querySelectorAll("[data-tr]").forEach(el => {
    const key = el.getAttribute("data-tr");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  // Placeholder Translation
  document.querySelectorAll("[data-tr-placeholder]").forEach(el => {
    const key = el.getAttribute("data-tr-placeholder");
    if (dict[key]) {
      el.setAttribute("placeholder", dict[key]);
    }
  });
}

// Native Indian Currency formatting wrapper ( lakhs/thousands, e.g. 2,54,300 )
function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(value);
}

// --------------------------------------------------------------------------
// 7. Onboarding Flow Methods
// --------------------------------------------------------------------------
function nextOnboardingStep(step) {
  // Step transition
  document.querySelectorAll(".onboarding-step").forEach(el => el.classList.add("hidden"));
  document.getElementById(`onboarding-step-${step}`).classList.remove("hidden");
}

function prevOnboardingStep(step) {
  document.querySelectorAll(".onboarding-step").forEach(el => el.classList.add("hidden"));
  document.getElementById(`onboarding-step-${step}`).classList.remove("hidden");
}

function finishOnboarding() {
  const shopNameInput = document.getElementById("shop-name-input").value.trim();
  const selectedType = document.querySelector('input[name="store-type"]:checked').value;
  
  state.shopName = shopNameInput || (selectedType === "electrical" ? "My Electricals" : "My Hardware");
  state.shopCategory = selectedType;
  state.onboardingCompleted = true;
  
  // Seed demo items based on category selection
  state.products = starterCategoryItems[selectedType] || starterCategoryItems["electrical"];
  
  saveStateToLocalStorage();
  
  // Render views
  initializeDashboard();
  initializeInventoryView();
  initializeLowStockView();
  initializeSettingsView();
  
  // Move to core app screen
  showScreen("app-core");
}

// --------------------------------------------------------------------------
// 8. Dashboard View logic ("My Shop" / मेरी दुकान)
// --------------------------------------------------------------------------
function initializeDashboard() {
  document.getElementById("shop-display-name").innerText = state.shopName;
  
  // Display category badge localized text
  const catKey = `type_${state.shopCategory}`;
  const localizedCat = translations[state.language][catKey] || state.shopCategory;
  document.getElementById("shop-display-category").innerText = localizedCat;
  
  renderDashboardValuations();
  renderDashboardRecentGrid();
}

function renderDashboardValuations() {
  let purchaseSum = 0;
  let sellingSum = 0;
  let lowStockCount = 0;
  let outStockCount = 0;

  state.products.forEach(p => {
    const qty = Number(p.quantity) || 0;
    purchaseSum += qty * (Number(p.purchasePrice) || 0);
    sellingSum += qty * (Number(p.sellingPrice) || 0);
    
    if (qty === 0) {
      outStockCount++;
    } else if (qty <= (Number(p.minStock) || 0)) {
      lowStockCount++;
    }
  });

  const expectedProfit = sellingSum - purchaseSum;

  // Use full numbers in Indian format (25000 instead of 25k)
  document.getElementById("dash-store-value").innerText = formatCurrency(sellingSum);
  document.getElementById("dash-purchase-value").innerText = formatCurrency(purchaseSum);
  document.getElementById("dash-selling-value").innerText = formatCurrency(sellingSum);
  
  // Style profit green/red based on values
  const profitEl = document.getElementById("dash-expected-profit");
  profitEl.innerText = formatCurrency(expectedProfit);
  if (expectedProfit >= 0) {
    profitEl.className = "val-sub-num profit-num";
  } else {
    profitEl.className = "val-sub-num profit-num danger-text";
  }

  // Set counts
  document.getElementById("dash-total-count").innerText = state.products.length;
  document.getElementById("dash-low-count").innerText = lowStockCount;
  document.getElementById("dash-out-count").innerText = outStockCount;

  // Sync lower tab bar badge
  const lowBadge = document.getElementById("nav-low-badge");
  const attentionCount = lowStockCount + outStockCount;
  if (attentionCount > 0) {
    lowBadge.innerText = attentionCount;
    lowBadge.classList.remove("hidden");
  } else {
    lowBadge.classList.add("hidden");
  }
}

// Show a small feed of recent additions on dashboard
function renderDashboardRecentGrid() {
  const recentGrid = document.getElementById("dash-recent-grid");
  recentGrid.innerHTML = "";
  
  // Get last 4 added products in reverse order
  const recents = [...state.products].slice(-4).reverse();
  
  if (recents.length === 0) {
    // If empty show a placeholder link card
    recentGrid.innerHTML = `
      <div class="product-card" onclick="openAddProductModal()" style="grid-column: span 2; display: flex; align-items: center; justify-content: center; padding: 24px; text-align: center; border-style: dashed; border-color: var(--primary);">
        <span style="font-size: 24px; margin-bottom: 8px;">➕</span>
        <strong style="font-size: 13px;">${translations[state.language].add_product_title}</strong>
      </div>
    `;
    return;
  }
  
  recents.forEach(p => {
    recentGrid.appendChild(createProductVisualCard(p));
  });
}

// Helper: generate a beautiful, responsive visual product card element
function createProductVisualCard(product) {
  const card = document.createElement("div");
  card.className = "product-card";
  card.id = `prod-card-${product.id}`;
  card.style.cursor = "pointer";
  card.onclick = () => openEditProductModal(product.id);
  
  // Stock level assessment tags
  const qty = Number(product.quantity) || 0;
  const min = Number(product.minStock) || 0;
  let badgeClass = "ok";
  let badgeLabel = "OK";
  let stockValueClass = "";

  if (qty === 0) {
    badgeClass = "out";
    badgeLabel = translations[state.language].out_of_stock;
    stockValueClass = "danger";
  } else if (qty <= min) {
    badgeClass = "low";
    badgeLabel = translations[state.language].low_stock;
    stockValueClass = "warning";
  } else {
    badgeLabel = translations[state.language].all_stock_ok;
  }

  // Format single product valuations
  const purchasePrice = Number(product.purchasePrice) || 0;
  const sellingPrice = Number(product.sellingPrice) || 0;
  const totalVal = qty * sellingPrice;

  // Use a default icon-placeholder image if no image path exists
  const imgPath = product.image || "data:image/svg+xml;utf8,<svg viewBox='0 0 24 24' fill='%2364748b' xmlns='http://www.w3.org/2000/svg'><path d='M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0-2-.9-2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zm-5.04-6.71l-2.75 3.54-1.96-2.36L6.5 17h11l-3.54-4.71z'/></svg>";

  card.innerHTML = `
    <div class="product-badge ${badgeClass}">${badgeLabel}</div>
    <div class="product-image-container">
      <img src="${imgPath}" alt="${product.name}" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22%2394a3b8%22><rect width=%22100%%22 height=%22100%%22 fill=%22%23f1f5f9%22/><text x=%2250%%22 y=%2255%%22 font-size=%2228%22 text-anchor=%22middle%22>📦</text></svg>'">
    </div>
    <div class="product-details-content">
      <div class="prod-meta-tags">
        <span class="tag-brand">${product.brand || "Local"}</span>
      </div>
      <h4 class="prod-card-name" title="${product.name}">${product.name}</h4>
      
      <div class="stock-meter-container">
        <span class="stock-meter-label">${translations[state.language].quantity}</span>
        <span class="stock-meter-value ${stockValueClass}">${qty}</span>
      </div>

      <div class="prod-pricing-row">
        <div class="price-sub">
          <span class="price-lbl">${translations[state.language].purchase_value.split(" ")[0]}</span>
          <span class="price-amt">₹${purchasePrice}</span>
        </div>
        <div class="price-sub">
          <span class="price-lbl">${translations[state.language].selling_value.split(" ")[0]}</span>
          <span class="price-amt">₹${sellingPrice}</span>
        </div>
        
        <div class="prod-card-total-val">
          <span>${translations[state.language].card_total_value}</span>
          <strong>${formatCurrency(totalVal)}</strong>
        </div>
      </div>
    </div>
  `;
  
  return card;
}

// --------------------------------------------------------------------------
// 9. Inventory View logic ("Items" / सामान)
// --------------------------------------------------------------------------
function initializeInventoryView() {
  renderCategoryFilterChips();
  renderProductsGrid();
}

function renderCategoryFilterChips() {
  const chipsContainer = document.getElementById("category-filter-chips");
  chipsContainer.innerHTML = "";

  // Get list of unique categories
  const categories = new Set();
  state.products.forEach(p => {
    if (p.category) categories.add(p.category.trim());
  });

  // Create "All" Chip
  const allChip = document.createElement("div");
  allChip.className = `filter-chip ${state.activeFilterCategory === "all" ? "active" : ""}`;
  allChip.innerText = state.language === "hi" ? "सभी सामान" : "All Items";
  allChip.onclick = () => selectFilterCategory("all");
  chipsContainer.appendChild(allChip);

  // Add individual category chips
  categories.forEach(cat => {
    const chip = document.createElement("div");
    chip.className = `filter-chip ${state.activeFilterCategory === cat ? "active" : ""}`;
    chip.innerText = cat;
    chip.onclick = () => selectFilterCategory(cat);
    chipsContainer.appendChild(chip);
  });
}

function selectFilterCategory(cat) {
  state.activeFilterCategory = cat;
  
  // Highlight active chip
  document.querySelectorAll(".filter-chip").forEach(el => {
    if (el.innerText === cat || (cat === "all" && (el.innerText === "All Items" || el.innerText === "सभी सामान"))) {
      el.classList.add("active");
    } else {
      el.classList.remove("active");
    }
  });

  renderProductsGrid();
}

function handleSearch() {
  const query = document.getElementById("inventory-search").value.trim().toLowerCase();
  state.searchQuery = query;

  // Show/Hide search clear cross
  const clearBtn = document.getElementById("search-clear");
  if (query.length > 0) {
    clearBtn.classList.remove("hidden");
  } else {
    clearBtn.classList.add("hidden");
  }

  renderProductsGrid();
}

function clearSearch() {
  document.getElementById("inventory-search").value = "";
  state.searchQuery = "";
  document.getElementById("search-clear").classList.add("hidden");
  renderProductsGrid();
}

// Render inventory grid products based on category and search query
function renderProductsGrid() {
  const grid = document.getElementById("inventory-products-grid");
  const emptyState = document.getElementById("inventory-empty-state");
  grid.innerHTML = "";

  const query = state.searchQuery.toLowerCase();
  const filterCat = state.activeFilterCategory;

  const filtered = state.products.filter(p => {
    // 1. Category Filter
    if (filterCat !== "all" && p.category !== filterCat) {
      return false;
    }
    // 2. Search Text filter (name, brand, or category)
    if (query.length > 0) {
      const matchName = p.name ? p.name.toLowerCase().includes(query) : false;
      const matchBrand = p.brand ? p.brand.toLowerCase().includes(query) : false;
      const matchCat = p.category ? p.category.toLowerCase().includes(query) : false;
      return matchName || matchBrand || matchCat;
    }
    return true;
  });

  if (filtered.length === 0) {
    grid.classList.add("hidden");
    emptyState.classList.remove("hidden");
  } else {
    grid.classList.remove("hidden");
    emptyState.classList.add("hidden");
    
    // Sort so out-of-stock and low-stock items bubbles up to top for easy management
    const sorted = [...filtered].sort((a, b) => {
      const aQty = Number(a.quantity) || 0;
      const bQty = Number(b.quantity) || 0;
      const aMin = Number(a.minStock) || 0;
      const bMin = Number(b.minStock) || 0;

      const aLevel = aQty === 0 ? 0 : (aQty <= aMin ? 1 : 2);
      const bLevel = bQty === 0 ? 0 : (bQty <= bMin ? 1 : 2);

      return aLevel - bLevel; // ascending level (0 first, then 1, then 2)
    });

    sorted.forEach(p => {
      grid.appendChild(createProductVisualCard(p));
    });
  }
}

// --------------------------------------------------------------------------
// 10. Low Stock View logic ("Low Stock" / कम स्टॉक)
// --------------------------------------------------------------------------
function initializeLowStockView() {
  renderLowStockView();
}

function renderLowStockView() {
  const container = document.getElementById("low-stock-items-container");
  const emptyState = document.getElementById("lowstock-empty-state");
  container.innerHTML = "";

  // Filter items where quantity <= minStock
  const lowStockProducts = state.products.filter(p => {
    const qty = Number(p.quantity) || 0;
    const min = Number(p.minStock) || 0;
    return qty <= min;
  });

  if (lowStockProducts.length === 0) {
    container.classList.add("hidden");
    emptyState.classList.remove("hidden");
  } else {
    container.classList.remove("hidden");
    emptyState.classList.add("hidden");

    lowStockProducts.forEach(p => {
      const card = document.createElement("div");
      card.className = "low-stock-item-card";
      card.id = `low-stock-card-${p.id}`;
      card.style.cursor = "pointer";
      card.onclick = (e) => {
        if (!e.target.classList.contains("btn-restock")) {
          openEditProductModal(p.id);
        }
      };

      const qty = Number(p.quantity) || 0;
      const min = Number(p.minStock) || 0;
      const imgPath = p.image || "data:image/svg+xml;utf8,<svg viewBox='0 0 24 24' fill='%2364748b' xmlns='http://www.w3.org/2000/svg'><path d='M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0-2-.9-2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zm-5.04-6.71l-2.75 3.54-1.96-2.36L6.5 17h11l-3.54-4.71z'/></svg>";

      card.innerHTML = `
        <div class="low-stock-thumb">
          <img src="${imgPath}" alt="${p.name}" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22%2394a3b8%22><rect width=%22100%%22 height=%22100%%22 fill=%22%23f1f5f9%22/><text x=%2250%%22 y=%2255%%22 font-size=%2222%22 text-anchor=%22middle%22>📦</text></svg>'">
        </div>
        <div class="low-stock-details">
          <span class="low-stock-brand">${p.brand || "Local"}</span>
          <h4 title="${p.name}">${p.name}</h4>
          <div class="low-stock-meta">
            <span class="low-stock-qty">${qty === 0 ? (state.language === "hi" ? "खत्म" : "OUT") : `${qty} Pcs`}</span>
            <span class="low-stock-min">${translations[state.language].label_min_stock.split(" ")[0]}: ${min}</span>
          </div>
        </div>
        <div class="quick-restock-action">
          <button class="btn-restock" onclick="quickRestockItem('${p.id}', 10)">+10</button>
        </div>
      `;
      container.appendChild(card);
    });
  }
}

// In one click, shop owner can add stock (+10) to make them feel instantly in control
function quickRestockItem(productId, increment) {
  state.products = state.products.map(p => {
    if (p.id === productId) {
      return {
        ...p,
        quantity: (Number(p.quantity) || 0) + increment
      };
    }
    return p;
  });

  saveStateToLocalStorage();
  
  // Refresh UI
  renderDashboardValuations();
  renderDashboardRecentGrid();
  renderProductsGrid();
  renderLowStockView();
}

// --------------------------------------------------------------------------
// 11. Settings Tab logic ("Settings" / सेटिंग्स)
// --------------------------------------------------------------------------
function initializeSettingsView() {
  document.getElementById("settings-shop-name").value = state.shopName;
  document.getElementById("settings-shop-category").value = state.shopCategory;
  
  // Set language toggle class highlight
  setLanguage(state.language);
}

function saveSettingsChange() {
  const newName = document.getElementById("settings-shop-name").value.trim();
  const newCat = document.getElementById("settings-shop-category").value;

  if (newName) {
    state.shopName = newName;
  }
  state.shopCategory = newCat;
  
  saveStateToLocalStorage();
  initializeDashboard();
}

function resetToDemoData() {
  if (confirm(state.language === "hi" ? "क्या आप डेमो प्रोडक्ट्स लोड करना चाहते हैं?" : "Do you want to reload the demo products?")) {
    state.products = starterCategoryItems[state.shopCategory] || starterCategoryItems["electrical"];
    saveStateToLocalStorage();
    
    // Refresh
    renderDashboardValuations();
    renderDashboardRecentGrid();
    renderCategoryFilterChips();
    renderProductsGrid();
    renderLowStockView();
  }
}

function clearAllData() {
  if (confirm(state.language === "hi" ? "चेतावनी: क्या आप सारा डेटा डिलीट करके फिर से शुरुआत करना चाहते हैं?" : "Warning: Do you want to delete all data and start onboarding again?")) {
    localStorage.removeItem("myshop_state");
    
    // Reset defaults
    state = {
      language: "hi",
      shopName: "Sharma Electricals",
      shopCategory: "electrical",
      products: [],
      activeTab: "dashboard",
      activeFilterCategory: "all",
      searchQuery: "",
      onboardingCompleted: false
    };
    
    // Reset fields in form
    document.getElementById("shop-name-input").value = "";
    document.getElementById("inventory-search").value = "";
    
    // Set language back to hi
    setLanguage("hi");
    
    // Go to onboarding
    showScreen("screen-onboarding");
    nextOnboardingStep(1);
  }
}

// --------------------------------------------------------------------------
// 12. Bottom Tab Navigation controller
// --------------------------------------------------------------------------
function switchTab(tabId) {
  state.activeTab = tabId;
  
  // Switch visual tab classes
  document.querySelectorAll(".tab-panel").forEach(el => el.classList.remove("active"));
  document.getElementById(`tab-${tabId}`).classList.add("active");
  
  // Toggle bottom button highlights
  document.querySelectorAll(".nav-item").forEach(btn => {
    if (btn.id === `nav-${tabId}`) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  // Load and refresh specific view content
  if (tabId === "dashboard") {
    renderDashboardValuations();
    renderDashboardRecentGrid();
  } else if (tabId === "inventory") {
    renderCategoryFilterChips();
    renderProductsGrid();
  } else if (tabId === "lowstock") {
    renderLowStockView();
  } else if (tabId === "settings") {
    initializeSettingsView();
  }
}

// --------------------------------------------------------------------------
// 13. Camera & AI Product Scanner Simulator
// --------------------------------------------------------------------------
function openAddProductModal() {
  const modal = document.getElementById("add-product-modal");
  modal.classList.add("active");
  
  // Set default modal flow stage: Scan first
  backToScan();
}

function closeAddProductModal() {
  stopCameraHardware();
  const modal = document.getElementById("add-product-modal");
  modal.classList.remove("active");
}

function backToScan() {
  // Show scan flow tab, hide confirm form
  document.getElementById("add-flow-scan").classList.remove("hidden");
  document.getElementById("add-flow-form").classList.add("hidden");
  document.getElementById("modal-title").innerText = translations[state.language].add_product_title;
  
  // Reset preview states
  document.getElementById("simulated-photo-view").classList.add("hidden");
  document.getElementById("simulated-photo-view").src = "";
  document.getElementById("photo-prompt-text").classList.remove("hidden");
  document.getElementById("laser-scanner").classList.add("hidden");
  document.getElementById("mock-presets-group").classList.remove("hidden");
  
  selectedPresetAIKey = null;
}

// Trigger simulated AI recognition timeline using preset image items
function selectMockPhoto(presetKey) {
  selectedPresetAIKey = presetKey;
  const data = mockPresetAIResponse[presetKey];
  if (!data) return;

  const photoView = document.getElementById("simulated-photo-view");
  const promptText = document.getElementById("photo-prompt-text");
  const scanner = document.getElementById("laser-scanner");
  const presetsGroup = document.getElementById("mock-presets-group");

  // Load simulated path
  photoView.src = data.image;
  photoView.classList.remove("hidden");
  promptText.classList.add("hidden");
  presetsGroup.classList.add("hidden");

  // Start scanning laser animation
  scanner.classList.remove("hidden");

  // Timeout simulator (1.5 seconds) to mimic high-performance AI classification
  setTimeout(() => {
    scanner.classList.add("hidden");
    loadAIPresetsIntoForm(data);
  }, 1500);
}

// Autofill details form with AI classifications results
function loadAIPresetsIntoForm(data) {
  document.getElementById("add-flow-scan").classList.add("hidden");
  document.getElementById("add-flow-form").classList.remove("hidden");
  document.getElementById("modal-title").innerText = translations[state.language].confirm_details || "Confirm Details";

  // Form thumbnails preview
  document.getElementById("form-img-preview").src = data.image || "";
  
  // Fill details fields
  document.getElementById("prod-name").value = data.name;
  document.getElementById("prod-brand").value = data.brand;
  document.getElementById("prod-category").value = data.category;
  document.getElementById("prod-qty").value = data.qty;
  document.getElementById("prod-purchase").value = data.purchasePrice;
  document.getElementById("prod-selling").value = data.sellingPrice;
  document.getElementById("prod-min-qty").value = data.minQty;
}

function openManualFormDirect() {
  document.getElementById("add-flow-scan").classList.add("hidden");
  document.getElementById("add-flow-form").classList.remove("hidden");
  document.getElementById("modal-title").innerText = translations[state.language].add_product_title;

  // Clear fields for fresh manual entry
  document.getElementById("form-img-preview").src = "data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22%2394a3b8%22><rect width=%22100%%22 height=%22100%%22 fill=%22%23f1f5f9%22/><text x=%2250%%22 y=%2255%%22 font-size=%2228%22 text-anchor=%22middle%22>📦</text></svg>";
  
  document.getElementById("prod-name").value = "";
  document.getElementById("prod-brand").value = "";
  document.getElementById("prod-category").value = "";
  document.getElementById("prod-qty").value = 10;
  document.getElementById("prod-purchase").value = "";
  document.getElementById("prod-selling").value = "";
  document.getElementById("prod-min-qty").value = 5;
  
  selectedPresetAIKey = null;
}

// Adjust quantity up/down inside details form
function adjustFormQty(amount) {
  const qtyInput = document.getElementById("prod-qty");
  let val = Number(qtyInput.value) || 0;
  val = Math.max(0, val + amount);
  qtyInput.value = val;
}

// Save product object to state array and persist
function saveProduct(event) {
  event.preventDefault();
  
  const name = document.getElementById("prod-name").value.trim();
  const brand = document.getElementById("prod-brand").value.trim() || "Local";
  const category = document.getElementById("prod-category").value.trim() || "General";
  const quantity = Number(document.getElementById("prod-qty").value) || 0;
  const purchasePrice = Number(document.getElementById("prod-purchase").value) || 0;
  const sellingPrice = Number(document.getElementById("prod-selling").value) || 0;
  const minStock = Number(document.getElementById("prod-min-qty").value) || 0;
  
  // Keep preset image or set null (empty image triggers default SVG box)
  let imagePath = null;
  if (selectedPresetAIKey && mockPresetAIResponse[selectedPresetAIKey]) {
    imagePath = mockPresetAIResponse[selectedPresetAIKey].image;
  }

  const newProd = {
    id: "p_" + Date.now(),
    name,
    brand,
    category,
    quantity,
    purchasePrice,
    sellingPrice,
    minStock,
    image: imagePath
  };

  // Prepend to display at the top of recent additions feed
  state.products.unshift(newProd);
  saveStateToLocalStorage();

  // Refresh layouts
  renderDashboardValuations();
  renderDashboardRecentGrid();
  renderCategoryFilterChips();
  renderProductsGrid();
  renderLowStockView();

  // Alert and close
  closeAddProductModal();
}

// Real WebRTC hardware interface wrapper
async function toggleCameraHardware() {
  const videoEl = document.getElementById("webcam-video");
  const fallbackEl = document.getElementById("webcam-fallback");
  const camBtn = document.getElementById("btn-camera-toggle");
  const shutterBtn = document.getElementById("capture-shutter-btn");

  if (localVideoStream) {
    // Turn off
    stopCameraHardware();
  } else {
    // Turn on
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error("getUserMedia not supported in this browser context");
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: false
      });
      localVideoStream = stream;
      videoEl.srcObject = stream;
      videoEl.classList.remove("hidden");
      fallbackEl.classList.add("hidden");
      shutterBtn.classList.remove("hidden");
      camBtn.innerHTML = `<span class="icon">📹</span> <span>${state.language === "hi" ? "कैमरा बंद करें" : "Turn off Camera"}</span>`;
    } catch (err) {
      console.warn("WebRTC camera failed, opening native device camera:", err);
      triggerCameraCapture();
    }
  }
}

function stopCameraHardware() {
  const videoEl = document.getElementById("webcam-video");
  const fallbackEl = document.getElementById("webcam-fallback");
  const camBtn = document.getElementById("btn-camera-toggle");
  const shutterBtn = document.getElementById("capture-shutter-btn");

  if (localVideoStream) {
    localVideoStream.getTracks().forEach(track => track.stop());
    localVideoStream = null;
  }
  
  videoEl.srcObject = null;
  videoEl.classList.add("hidden");
  fallbackEl.classList.remove("hidden");
  shutterBtn.classList.add("hidden");
  
  if (camBtn) {
    camBtn.innerHTML = `<span class="icon">📹</span> <span>${translations[state.language].use_camera}</span>`;
  }
}

// Simulated capture from live WebRTC video feed
function captureLivePhoto() {
  const videoEl = document.getElementById("webcam-video");
  const fallbackEl = document.getElementById("webcam-fallback");
  const photoView = document.getElementById("simulated-photo-view");
  const promptText = document.getElementById("photo-prompt-text");
  const scanner = document.getElementById("laser-scanner");
  const presetsGroup = document.getElementById("mock-presets-group");
  const shutterBtn = document.getElementById("capture-shutter-btn");

  // Create canvas capture frame
  const canvas = document.createElement("canvas");
  canvas.width = videoEl.videoWidth || 640;
  canvas.height = videoEl.videoHeight || 480;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(videoEl, 0, 0, canvas.width, canvas.height);
  
  const dataURL = canvas.toDataURL("image/png");

  // Stop camera feed and show preview frame
  stopCameraHardware();
  photoView.src = dataURL;
  photoView.classList.remove("hidden");
  promptText.classList.add("hidden");
  presetsGroup.classList.add("hidden");
  shutterBtn.classList.add("hidden");

  // Laser scan animation
  scanner.classList.remove("hidden");

  setTimeout(() => {
    scanner.classList.add("hidden");
    
    // Since it's a dynamic live capture, let's suggest a standard general item details
    const suggestedItem = {
      name: "Generic Retail Item",
      brand: "Local",
      category: "General",
      purchasePrice: 100,
      sellingPrice: 150,
      qty: 10,
      minQty: 5,
      image: dataURL
    };
    
    // We can also pick a random preset from electrical list just for presentation if it is electrical shop
    if (state.shopCategory === "electrical") {
      Object.assign(suggestedItem, mockPresetAIResponse.led_bulb);
      suggestedItem.image = dataURL; // keep the actual captured canvas frame thumbnail!
    } else if (state.shopCategory === "hardware") {
      Object.assign(suggestedItem, mockPresetAIResponse.brass_tap);
      suggestedItem.image = dataURL;
    }
    
    // For local photo we simulate saving the data URL as key
    selectedPresetAIKey = "captured_live";
    mockPresetAIResponse["captured_live"] = suggestedItem;

    loadAIPresetsIntoForm(suggestedItem);
  }, 1500);
}

// --------------------------------------------------------------------------
// 14. Product Details & Editing Modal Controller
// --------------------------------------------------------------------------
function openEditProductModal(productId) {
  const product = state.products.find(p => p.id === productId);
  if (!product) return;

  const modal = document.getElementById("edit-product-modal");
  modal.classList.add("active");

  // Populate hidden id
  document.getElementById("edit-prod-id").value = product.id;

  // Set image preview
  const imgPath = product.image || "data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22%2394a3b8%22><rect width=%22100%%22 height=%22100%%22 fill=%22%23f1f5f9%22/><text x=%2250%%22 y=%2255%%22 font-size=%2228%22 text-anchor=%22middle%22>📦</text></svg>";
  document.getElementById("edit-form-img-preview").src = imgPath;

  // Fill details fields
  document.getElementById("edit-prod-name").value = product.name;
  document.getElementById("edit-prod-brand").value = product.brand || "";
  document.getElementById("edit-prod-category").value = product.category || "";
  document.getElementById("edit-prod-qty").value = product.quantity;
  document.getElementById("edit-prod-purchase").value = product.purchasePrice;
  document.getElementById("edit-prod-selling").value = product.sellingPrice;
  document.getElementById("edit-prod-min-qty").value = product.minStock;

  // Apply translations for the title
  document.getElementById("edit-modal-title").innerText = translations[state.language].edit_product_title;
}

function closeEditProductModal() {
  const modal = document.getElementById("edit-product-modal");
  modal.classList.remove("active");
}

function adjustEditFormQty(amount) {
  const qtyInput = document.getElementById("edit-prod-qty");
  let val = Number(qtyInput.value) || 0;
  val = Math.max(0, val + amount);
  qtyInput.value = val;
}

function saveEditedProduct(event) {
  event.preventDefault();

  const id = document.getElementById("edit-prod-id").value;
  const name = document.getElementById("edit-prod-name").value.trim();
  const brand = document.getElementById("edit-prod-brand").value.trim() || "Local";
  const category = document.getElementById("edit-prod-category").value.trim() || "General";
  const quantity = Number(document.getElementById("edit-prod-qty").value) || 0;
  const purchasePrice = Number(document.getElementById("edit-prod-purchase").value) || 0;
  const sellingPrice = Number(document.getElementById("edit-prod-selling").value) || 0;
  const minStock = Number(document.getElementById("edit-prod-min-qty").value) || 0;

  state.products = state.products.map(p => {
    if (p.id === id) {
      return {
        ...p,
        name,
        brand,
        category,
        quantity,
        purchasePrice,
        sellingPrice,
        minStock
      };
    }
    return p;
  });

  saveStateToLocalStorage();

  // Refresh layouts
  renderDashboardValuations();
  renderDashboardRecentGrid();
  renderCategoryFilterChips();
  renderProductsGrid();
  renderLowStockView();

  closeEditProductModal();
}

function deleteProductDirect() {
  const id = document.getElementById("edit-prod-id").value;
  const product = state.products.find(p => p.id === id);
  if (!product) return;

  const confirmMsg = state.language === "hi" 
    ? `क्या आप सचमुच "${product.name}" को हटाना चाहते हैं?` 
    : `Are you sure you want to delete "${product.name}"?`;

  if (confirm(confirmMsg)) {
    state.products = state.products.filter(p => p.id !== id);
    saveStateToLocalStorage();

    // Refresh layouts
    renderDashboardValuations();
    renderDashboardRecentGrid();
    renderCategoryFilterChips();
    renderProductsGrid();
    renderLowStockView();

    closeEditProductModal();
  }
}

// --------------------------------------------------------------------------
// 15. Native Device Camera File Capture Handler
// --------------------------------------------------------------------------
function triggerCameraCapture() {
  document.getElementById("camera-file-input").click();
}

function handleCameraFileSelect(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    const dataURL = e.target.result;
    
    // Show preview and run scan animation
    const photoView = document.getElementById("simulated-photo-view");
    const promptText = document.getElementById("photo-prompt-text");
    const scanner = document.getElementById("laser-scanner");
    const presetsGroup = document.getElementById("mock-presets-group");
    const shutterBtn = document.getElementById("capture-shutter-btn");

    photoView.src = dataURL;
    photoView.classList.remove("hidden");
    promptText.classList.add("hidden");
    presetsGroup.classList.add("hidden");
    shutterBtn.classList.add("hidden");
    
    // Start scan animation
    scanner.classList.remove("hidden");

    setTimeout(() => {
      scanner.classList.add("hidden");
      
      // Determine what product it is based on shop type
      let suggestedItem = {
        name: "New Product Item",
        brand: "Local",
        category: "General",
        purchasePrice: 100,
        sellingPrice: 150,
        qty: 10,
        minQty: 5,
        image: dataURL
      };

      // Match preset for electrical/hardware if possible
      if (state.shopCategory === "electrical") {
        Object.assign(suggestedItem, mockPresetAIResponse.led_bulb);
        suggestedItem.image = dataURL;
      } else if (state.shopCategory === "hardware") {
        Object.assign(suggestedItem, mockPresetAIResponse.brass_tap);
        suggestedItem.image = dataURL;
      } else if (state.shopCategory === "sanitary") {
        Object.assign(suggestedItem, mockPresetAIResponse.pvc_elbow);
        suggestedItem.image = dataURL;
      } else if (state.shopCategory === "appliances") {
        suggestedItem = {
          name: "Bajaj DX7 Dry Iron",
          brand: "Bajaj",
          category: "Iron",
          purchasePrice: 450,
          sellingPrice: 700,
          qty: 15,
          minQty: 5,
          image: dataURL
        };
      }

      selectedPresetAIKey = "captured_file";
      mockPresetAIResponse["captured_file"] = suggestedItem;

      loadAIPresetsIntoForm(suggestedItem);
    }, 1500);
  };
  reader.readAsDataURL(file);
}
