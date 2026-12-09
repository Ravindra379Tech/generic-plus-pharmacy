/**
 * Palnadu Construction & Real Estate - Master Application Logic
 * Interactive Land Buying, Selling, Extent Converter & Construction Cost Estimator
 */

// Global App State
const state = {
  properties: PALNADU_PROPERTIES,
  filteredProperties: [...PALNADU_PROPERTIES],
  activeCategory: "all",
  activeLocation: "all",
  activeBudget: "all",
  activeApproval: "all",
  searchQuery: "",
  sortBy: "featured",
  favorites: JSON.parse(localStorage.getItem("palnadu_favs") || "[]"),
  mySubmissions: JSON.parse(localStorage.getItem("palnadu_my_submissions") || "[]"),
  activePackageId: "standard",
  whatsappNumber: "919705297287" // Primary official Palnadu Construction helpline
};

// ============================================================================
// Initialization
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
  initLucide();
  renderProperties();
  initUnitConverter();
  initConstructionCalculator();
  initFilterListeners();
  updateFavoritesBadge();
  setupSellForm();
  setupModalDismiss();
});

function initLucide() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// ============================================================================
// Toast Notification System
// ============================================================================
function showToast(message, type = "success") {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  
  let icon = "check-circle";
  if (type === "info") icon = "info";
  if (type === "error") icon = "alert-circle";

  toast.innerHTML = `
    <i data-lucide="${icon}" class="w-5 h-5 ${type === 'success' ? 'text-emerald-600' : 'text-amber-600'}"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);
  initLucide();

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(50px)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// ============================================================================
// Property Listings & Filtering
// ============================================================================
function renderProperties() {
  const grid = document.getElementById("propertyGrid");
  const countBadge = document.getElementById("propertyCountBadge");
  if (!grid) return;

  applyFilters();

  if (countBadge) {
    countBadge.textContent = `${state.filteredProperties.length} Properties Available`;
  }

  if (state.filteredProperties.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full py-16 text-center bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
        <div class="w-16 h-16 bg-amber-100 text-amber-700 rounded-full flex items-center justify-center mx-auto mb-4">
          <i data-lucide="search-x" class="w-8 h-8"></i>
        </div>
        <h3 class="text-xl font-bold text-slate-900 mb-2">No Properties Found</h3>
        <p class="text-slate-600 max-w-md mx-auto mb-6">
          No lands or plots match your selected filters in Palnadu. Try adjusting the location, category, or budget.
        </p>
        <button onclick="resetFilters()" class="bg-amber-600 hover:bg-amber-700 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors">
          Reset All Filters (అన్నింటినీ చూడండి)
        </button>
      </div>
    `;
    initLucide();
    return;
  }

  grid.innerHTML = state.filteredProperties.map(property => {
    const isFav = state.favorites.includes(property.id);
    
    // Format extent display
    let extentDisplay = "";
    if (property.extent.acres) {
      extentDisplay = `<span class="font-bold text-slate-900">${property.extent.acres} Acres</span> <span class="text-xs text-slate-500">(${property.extent.cents} Cents)</span>`;
    } else if (property.extent.sqYards) {
      extentDisplay = `<span class="font-bold text-slate-900">${property.extent.sqYards} Sq.Yds</span> <span class="text-xs text-slate-500">(${property.extent.cents} Cents)</span>`;
    }

    return `
      <div class="property-card flex flex-col h-full bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all">
        <!-- Image & Tags -->
        <div class="card-img-container relative">
          <img src="${property.images[0]}" alt="${property.title}" loading="lazy" class="w-full h-full object-cover">
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-black/20"></div>
          
          <!-- Category Badge -->
          <div class="absolute top-3 left-3 flex flex-wrap gap-1.5">
            <span class="bg-amber-600 text-white text-xs font-semibold px-2.5 py-1 rounded-md shadow-sm">
              ${property.categoryLabel}
            </span>
            ${property.featured ? `
              <span class="bg-emerald-600 text-white text-xs font-semibold px-2 py-1 rounded-md shadow-sm flex items-center gap-1">
                <i data-lucide="shield-check" class="w-3.5 h-3.5"></i> Verified
              </span>
            ` : ''}
          </div>

          <!-- Favorite Button -->
          <button onclick="toggleFavorite('${property.id}')" title="Bookmark Property" class="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-slate-700 hover:text-red-500 flex items-center justify-center transition-transform hover:scale-110 shadow-md">
            <i data-lucide="heart" class="w-5 h-5 ${isFav ? 'fill-red-500 text-red-500' : ''}"></i>
          </button>

          <!-- Price & Extent Strip on image bottom -->
          <div class="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
            <div>
              <div class="text-xs text-amber-300 font-medium">${property.pricePerUnit.formatted}</div>
              <div class="text-2xl font-extrabold text-white tracking-tight">${property.priceFormatted}</div>
            </div>
            <div class="text-right">
              <div class="text-xs text-slate-300">Property ID</div>
              <div class="text-sm font-bold text-amber-200">#${property.id}</div>
            </div>
          </div>
        </div>

        <!-- Body -->
        <div class="p-5 flex-1 flex flex-col justify-between">
          <div>
            <!-- Location Pin -->
            <div class="flex items-center gap-1.5 text-xs font-medium text-slate-500 mb-2">
              <i data-lucide="map-pin" class="w-4 h-4 text-amber-600 shrink-0"></i>
              <span class="truncate">${property.locationName}, ${property.district}</span>
            </div>

            <!-- Title -->
            <h3 class="text-base font-bold text-slate-900 leading-snug line-clamp-2 hover:text-amber-700 cursor-pointer transition-colors" onclick="openPropertyModal('${property.id}')">
              ${property.title}
            </h3>
            <p class="text-xs text-slate-500 te-font line-clamp-1 mt-1 mb-4">
              ${property.titleTe}
            </p>

            <!-- Metrics Grid -->
            <div class="grid grid-cols-2 gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100 mb-4 text-xs">
              <div>
                <span class="text-slate-400 block text-[11px]">Extent / Area:</span>
                <div>${extentDisplay}</div>
              </div>
              <div>
                <span class="text-slate-400 block text-[11px]">Facing & Road:</span>
                <span class="font-semibold text-slate-800 truncate block">${property.facing.split(' ')[0]} • ${property.roadWidth.split(' ')[0]}ft</span>
              </div>
              <div class="col-span-2 pt-1 border-t border-slate-200/60 flex items-center justify-between">
                <span class="text-slate-500 text-[11px]">Title Approval:</span>
                <span class="font-medium text-emerald-700 truncate">${property.approval.split(' ')[0]} Cleared</span>
              </div>
            </div>
          </div>

          <!-- Actions -->
          <div class="pt-3 border-t border-slate-100 flex items-center gap-2">
            <button onclick="openPropertyModal('${property.id}')" class="flex-1 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold py-2.5 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-colors">
              <i data-lucide="eye" class="w-4 h-4"></i> View Details
            </button>
            <button onclick="sendPropertyWhatsApp('${property.id}')" title="Chat on WhatsApp" class="bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 px-3 rounded-lg flex items-center justify-center gap-1 transition-colors text-xs font-semibold">
              <i data-lucide="message-circle" class="w-4 h-4"></i> WhatsApp
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  initLucide();
}

function applyFilters() {
  state.filteredProperties = state.properties.filter(prop => {
    // Search query match
    if (state.searchQuery.trim() !== "") {
      const q = state.searchQuery.toLowerCase();
      const match = prop.title.toLowerCase().includes(q) ||
                    prop.titleTe.toLowerCase().includes(q) ||
                    prop.locationName.toLowerCase().includes(q) ||
                    prop.landmark.toLowerCase().includes(q) ||
                    prop.id.toLowerCase().includes(q) ||
                    prop.description.toLowerCase().includes(q);
      if (!match) return false;
    }

    // Category filter
    if (state.activeCategory !== "all") {
      if (prop.category !== state.activeCategory) return false;
    }

    // Location filter
    if (state.activeLocation !== "all") {
      if (prop.location !== state.activeLocation) return false;
    }

    // Budget filter
    if (state.activeBudget !== "all") {
      const p = prop.totalPrice;
      if (state.activeBudget === "under-25l" && p > 2500000) return false;
      if (state.activeBudget === "25l-50l" && (p < 2500000 || p > 5000000)) return false;
      if (state.activeBudget === "50l-1cr" && (p < 5000000 || p > 10000000)) return false;
      if (state.activeBudget === "above-1cr" && p < 10000000) return false;
    }

    // Approval filter
    if (state.activeApproval !== "all") {
      if (prop.approvalType !== state.activeApproval) return false;
    }

    return true;
  });

  // Sorting
  if (state.sortBy === "price-asc") {
    state.filteredProperties.sort((a, b) => a.totalPrice - b.totalPrice);
  } else if (state.sortBy === "price-desc") {
    state.filteredProperties.sort((a, b) => b.totalPrice - a.totalPrice);
  } else if (state.sortBy === "extent-desc") {
    state.filteredProperties.sort((a, b) => (b.extent.sqFeet || 0) - (a.extent.sqFeet || 0));
  } else {
    // featured first
    state.filteredProperties.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  }
}

function initFilterListeners() {
  // Search input
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderProperties();
    });
  }

  // Hero Search Input
  const heroSearchInput = document.getElementById("heroSearchInput");
  if (heroSearchInput) {
    heroSearchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        executeHeroSearch();
      }
    });
  }

  // Sort select
  const sortSelect = document.getElementById("sortSelect");
  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      state.sortBy = e.target.value;
      renderProperties();
    });
  }
}

function setCategoryFilter(category, btnElement) {
  state.activeCategory = category;
  document.querySelectorAll(".category-pill").forEach(el => el.classList.remove("active"));
  if (btnElement) btnElement.classList.add("active");
  renderProperties();
}

function setLocationFilter(loc) {
  state.activeLocation = loc;
  const select = document.getElementById("locationFilterSelect");
  if (select) select.value = loc;
  renderProperties();
}

function setBudgetFilter(budget) {
  state.activeBudget = budget;
  renderProperties();
}

function setApprovalFilter(appr) {
  state.activeApproval = appr;
  renderProperties();
}

function resetFilters() {
  state.activeCategory = "all";
  state.activeLocation = "all";
  state.activeBudget = "all";
  state.activeApproval = "all";
  state.searchQuery = "";
  state.sortBy = "featured";

  const searchInput = document.getElementById("searchInput");
  if (searchInput) searchInput.value = "";
  const locSelect = document.getElementById("locationFilterSelect");
  if (locSelect) locSelect.value = "all";
  const budgetSelect = document.getElementById("budgetFilterSelect");
  if (budgetSelect) budgetSelect.value = "all";
  const apprSelect = document.getElementById("approvalFilterSelect");
  if (apprSelect) apprSelect.value = "all";

  document.querySelectorAll(".category-pill").forEach((el, index) => {
    if (index === 0) el.classList.add("active");
    else el.classList.remove("active");
  });

  renderProperties();
  showToast("Filters have been reset", "info");
}

function executeHeroSearch() {
  const heroInput = document.getElementById("heroSearchInput");
  const heroLoc = document.getElementById("heroLocationSelect");
  const heroCat = document.getElementById("heroCategorySelect");

  if (heroInput && heroInput.value) state.searchQuery = heroInput.value;
  if (heroLoc && heroLoc.value) state.activeLocation = heroLoc.value;
  if (heroCat && heroCat.value) state.activeCategory = heroCat.value;

  const buySection = document.getElementById("buy-land");
  if (buySection) {
    buySection.scrollIntoView({ behavior: "smooth" });
  }

  // Sync inputs
  const searchInput = document.getElementById("searchInput");
  if (searchInput && heroInput) searchInput.value = heroInput.value;
  const locSelect = document.getElementById("locationFilterSelect");
  if (locSelect && heroLoc) locSelect.value = heroLoc.value;

  renderProperties();
}

// ============================================================================
// AP Land Extent Converter (Andhra Pradesh Units)
// Standard AP Formulae:
// 1 Acre = 100 Cents
// 1 Acre = 4840 Sq. Yards
// 1 Acre = 43560 Sq. Feet
// 1 Acre = 40 Guntas
// 1 Cent = 48.4 Sq. Yards = 435.6 Sq. Feet
// 1 Gunta = 2.5 Cents = 121 Sq. Yards
// 1 Ankanam = 8 Sq. Yards = 72 Sq. Feet
// ============================================================================
function initUnitConverter() {
  const acresInput = document.getElementById("convAcres");
  const centsInput = document.getElementById("convCents");
  const sqYardsInput = document.getElementById("convSqYards");
  const guntasInput = document.getElementById("convGuntas");
  const sqFeetInput = document.getElementById("convSqFeet");
  const ankanamsInput = document.getElementById("convAnkanams");

  if (!acresInput) return;

  function updateAllFromAcres(acres) {
    if (isNaN(acres) || acres < 0) return;
    const cents = acres * 100;
    const sqYards = acres * 4840;
    const guntas = acres * 40;
    const sqFeet = acres * 43560;
    const ankanams = sqYards / 8;

    centsInput.value = roundPrecision(cents);
    sqYardsInput.value = roundPrecision(sqYards);
    guntasInput.value = roundPrecision(guntas);
    sqFeetInput.value = roundPrecision(sqFeet);
    if (ankanamsInput) ankanamsInput.value = roundPrecision(ankanams);

    calculateEstimatedPrice();
  }

  acresInput.addEventListener("input", (e) => {
    const val = parseFloat(e.target.value) || 0;
    updateAllFromAcres(val);
  });

  centsInput.addEventListener("input", (e) => {
    const cents = parseFloat(e.target.value) || 0;
    const acres = cents / 100;
    acresInput.value = roundPrecision(acres);
    updateAllFromAcres(acres);
  });

  sqYardsInput.addEventListener("input", (e) => {
    const sqYd = parseFloat(e.target.value) || 0;
    const acres = sqYd / 4840;
    acresInput.value = roundPrecision(acres);
    updateAllFromAcres(acres);
  });

  guntasInput.addEventListener("input", (e) => {
    const guntas = parseFloat(e.target.value) || 0;
    const acres = guntas / 40;
    acresInput.value = roundPrecision(acres);
    updateAllFromAcres(acres);
  });

  sqFeetInput.addEventListener("input", (e) => {
    const sqFt = parseFloat(e.target.value) || 0;
    const acres = sqFt / 43560;
    acresInput.value = roundPrecision(acres);
    updateAllFromAcres(acres);
  });

  if (ankanamsInput) {
    ankanamsInput.addEventListener("input", (e) => {
      const ank = parseFloat(e.target.value) || 0;
      const sqYd = ank * 8;
      const acres = sqYd / 4840;
      acresInput.value = roundPrecision(acres);
      updateAllFromAcres(acres);
    });
  }

  // Price estimator inside converter
  const rateInput = document.getElementById("convRateInput");
  const rateUnitSelect = document.getElementById("convRateUnit");
  if (rateInput && rateUnitSelect) {
    rateInput.addEventListener("input", calculateEstimatedPrice);
    rateUnitSelect.addEventListener("change", calculateEstimatedPrice);
  }
}

function roundPrecision(num) {
  if (num % 1 === 0) return num.toString();
  return (Math.round(num * 100) / 100).toString();
}

function calculateEstimatedPrice() {
  const rateInput = document.getElementById("convRateInput");
  const rateUnitSelect = document.getElementById("convRateUnit");
  const outputBox = document.getElementById("convCalculatedValue");
  const acresInput = document.getElementById("convAcres");
  const centsInput = document.getElementById("convCents");
  const sqYardsInput = document.getElementById("convSqYards");

  if (!rateInput || !outputBox) return;

  const rate = parseFloat(rateInput.value) || 0;
  const unit = rateUnitSelect ? rateUnitSelect.value : "cent";
  let totalVal = 0;

  if (unit === "cent") {
    const cents = parseFloat(centsInput.value) || 0;
    totalVal = cents * rate;
  } else if (unit === "acre") {
    const acres = parseFloat(acresInput.value) || 0;
    totalVal = acres * rate;
  } else if (unit === "sqyard") {
    const sqYards = parseFloat(sqYardsInput.value) || 0;
    totalVal = sqYards * rate;
  }

  if (totalVal > 0) {
    outputBox.innerHTML = `
      <div class="text-xs text-amber-800 font-semibold uppercase tracking-wider">Estimated Total Value</div>
      <div class="text-2xl font-black text-amber-950">${formatIndianCurrency(totalVal)}</div>
      <div class="text-xs text-amber-700">(${formatInLakhsCrores(totalVal)})</div>
    `;
  } else {
    outputBox.innerHTML = `<span class="text-slate-400 text-sm">Enter rate above to see estimated property valuation</span>`;
  }
}

function formatIndianCurrency(amount) {
  return "₹" + Math.round(amount).toLocaleString("en-IN");
}

function formatInLakhsCrores(amount) {
  if (amount >= 10000000) {
    const cr = (amount / 10000000).toFixed(2);
    return `${cr} Crores`;
  } else if (amount >= 100000) {
    const lk = (amount / 100000).toFixed(2);
    return `${lk} Lakhs`;
  }
  return "₹" + amount.toLocaleString("en-IN");
}

// Preset Quick Converter values
function loadQuickConversion(acres) {
  const acresInput = document.getElementById("convAcres");
  if (acresInput) {
    acresInput.value = acres;
    acresInput.dispatchEvent(new Event("input"));
  }
}

// ============================================================================
// Construction Cost & Material Calculator
// ============================================================================
function initConstructionCalculator() {
  const areaSlider = document.getElementById("calcAreaSlider");
  const areaInput = document.getElementById("calcAreaInput");
  const floorsSelect = document.getElementById("calcFloorsSelect");
  const wallCheckbox = document.getElementById("calcIncludeWall");
  const wallFtBox = document.getElementById("calcWallLengthContainer");
  const wallFtInput = document.getElementById("calcWallFeetInput");

  if (!areaSlider) return;

  // Sync slider and input
  areaSlider.addEventListener("input", (e) => {
    if (areaInput) areaInput.value = e.target.value;
    calculateConstructionCost();
  });

  if (areaInput) {
    areaInput.addEventListener("input", (e) => {
      const v = Math.min(10000, Math.max(300, parseInt(e.target.value) || 300));
      if (areaSlider) areaSlider.value = v;
      calculateConstructionCost();
    });
  }

  if (floorsSelect) floorsSelect.addEventListener("change", calculateConstructionCost);
  if (wallCheckbox) {
    wallCheckbox.addEventListener("change", (e) => {
      if (wallFtBox) wallFtBox.style.display = e.target.checked ? "block" : "none";
      calculateConstructionCost();
    });
  }
  if (wallFtInput) wallFtInput.addEventListener("input", calculateConstructionCost);

  calculateConstructionCost();
}

function selectConstructionPackage(pkgId) {
  state.activePackageId = pkgId;
  document.querySelectorAll(".package-card-btn").forEach(btn => {
    if (btn.dataset.pkg === pkgId) {
      btn.classList.add("ring-2", "ring-amber-500", "bg-amber-50", "border-amber-500");
    } else {
      btn.classList.remove("ring-2", "ring-amber-500", "bg-amber-50", "border-amber-500");
    }
  });
  calculateConstructionCost();
}

function calculateConstructionCost() {
  const areaInput = document.getElementById("calcAreaInput");
  const floorsSelect = document.getElementById("calcFloorsSelect");
  const wallCheckbox = document.getElementById("calcIncludeWall");
  const wallFtInput = document.getElementById("calcWallFeetInput");

  const areaPerFloor = parseInt(areaInput ? areaInput.value : 1500) || 1500;
  const floorsMultiplier = parseFloat(floorsSelect ? floorsSelect.value : 1) || 1;
  const totalBuiltUpArea = areaPerFloor * floorsMultiplier;

  // Find active package rate
  const pkg = PALNADU_CONSTRUCTION_PACKAGES.find(p => p.id === state.activePackageId) || PALNADU_CONSTRUCTION_PACKAGES[1];
  const rate = pkg.ratePerSqFt;

  const baseCivilCost = totalBuiltUpArea * rate;

  // Compound wall calculation
  let wallCost = 0;
  if (wallCheckbox && wallCheckbox.checked) {
    const runningFeet = parseInt(wallFtInput ? wallFtInput.value : 140) || 140;
    wallCost = runningFeet * 420; // Avg 420/running foot for RCC compound wall
  }

  const grandTotal = baseCivilCost + wallCost;

  // Breakdown percentages (standard civil engineering benchmarks for Palnadu AP)
  const breakdown = {
    steelAndCement: Math.round(baseCivilCost * 0.35),
    sandBricksAgg: Math.round(baseCivilCost * 0.20),
    laborMasonry: Math.round(baseCivilCost * 0.18),
    flooringTiles: Math.round(baseCivilCost * 0.10),
    doorsWindows: Math.round(baseCivilCost * 0.07),
    electricalPlumbing: Math.round(baseCivilCost * 0.06),
    paintingFinishing: Math.round(baseCivilCost * 0.04)
  };

  // Update DOM elements
  const totalDisplay = document.getElementById("calcTotalCostDisplay");
  const totalLakhsDisplay = document.getElementById("calcTotalLakhsDisplay");
  const builtUpDisplay = document.getElementById("calcBuiltUpDisplay");
  const pkgNameDisplay = document.getElementById("calcSelectedPkgName");
  const breakdownContainer = document.getElementById("calcBreakdownContainer");

  if (totalDisplay) totalDisplay.textContent = formatIndianCurrency(grandTotal);
  if (totalLakhsDisplay) totalLakhsDisplay.textContent = `Approx. ${formatInLakhsCrores(grandTotal)}`;
  if (builtUpDisplay) builtUpDisplay.textContent = `${totalBuiltUpArea.toLocaleString()} Sq.Ft (${floorsSelect ? floorsSelect.options[floorsSelect.selectedIndex].text : ''})`;
  if (pkgNameDisplay) pkgNameDisplay.textContent = `${pkg.name} (@ ₹${rate}/sq.ft)`;

  if (breakdownContainer) {
    breakdownContainer.innerHTML = `
      <div class="flex justify-between py-1.5 border-b border-slate-100 text-xs">
        <span class="text-slate-600 flex items-center gap-1.5"><i data-lucide="layers" class="w-3.5 h-3.5 text-amber-600"></i> Steel & Cement (Tata / UltraTech):</span>
        <span class="font-bold text-slate-900">${formatIndianCurrency(breakdown.steelAndCement)}</span>
      </div>
      <div class="flex justify-between py-1.5 border-b border-slate-100 text-xs">
        <span class="text-slate-600 flex items-center gap-1.5"><i data-lucide="box" class="w-3.5 h-3.5 text-amber-600"></i> Bricks, River Sand & Aggregates:</span>
        <span class="font-bold text-slate-900">${formatIndianCurrency(breakdown.sandBricksAgg)}</span>
      </div>
      <div class="flex justify-between py-1.5 border-b border-slate-100 text-xs">
        <span class="text-slate-600 flex items-center gap-1.5"><i data-lucide="users" class="w-3.5 h-3.5 text-amber-600"></i> Expert Civil Labor & Shuttering:</span>
        <span class="font-bold text-slate-900">${formatIndianCurrency(breakdown.laborMasonry)}</span>
      </div>
      <div class="flex justify-between py-1.5 border-b border-slate-100 text-xs">
        <span class="text-slate-600 flex items-center gap-1.5"><i data-lucide="grid" class="w-3.5 h-3.5 text-amber-600"></i> Tiles & Flooring:</span>
        <span class="font-bold text-slate-900">${formatIndianCurrency(breakdown.flooringTiles)}</span>
      </div>
      <div class="flex justify-between py-1.5 border-b border-slate-100 text-xs">
        <span class="text-slate-600 flex items-center gap-1.5"><i data-lucide="door-closed" class="w-3.5 h-3.5 text-amber-600"></i> Teak Wood Doors & Hardware:</span>
        <span class="font-bold text-slate-900">${formatIndianCurrency(breakdown.doorsWindows)}</span>
      </div>
      <div class="flex justify-between py-1.5 border-b border-slate-100 text-xs">
        <span class="text-slate-600 flex items-center gap-1.5"><i data-lucide="zap" class="w-3.5 h-3.5 text-amber-600"></i> Electrical, Switches & Sanitary:</span>
        <span class="font-bold text-slate-900">${formatIndianCurrency(breakdown.electricalPlumbing)}</span>
      </div>
      <div class="flex justify-between py-1.5 border-b border-slate-100 text-xs">
        <span class="text-slate-600 flex items-center gap-1.5"><i data-lucide="paint-brush" class="w-3.5 h-3.5 text-amber-600"></i> Painting & Finishing (Asian Paints):</span>
        <span class="font-bold text-slate-900">${formatIndianCurrency(breakdown.paintingFinishing)}</span>
      </div>
      ${wallCost > 0 ? `
        <div class="flex justify-between py-1.5 border-b border-slate-100 text-xs text-amber-800 font-semibold bg-amber-50/50 px-1 rounded">
          <span class="flex items-center gap-1.5"><i data-lucide="shield" class="w-3.5 h-3.5 text-amber-600"></i> Compound Wall (${wallFtInput.value} rft):</span>
          <span>${formatIndianCurrency(wallCost)}</span>
        </div>
      ` : ''}
    `;
    initLucide();
  }
}

function sendConstructionQuoteWhatsApp() {
  const areaInput = document.getElementById("calcAreaInput");
  const floorsSelect = document.getElementById("calcFloorsSelect");
  const pkg = PALNADU_CONSTRUCTION_PACKAGES.find(p => p.id === state.activePackageId) || PALNADU_CONSTRUCTION_PACKAGES[1];
  const totalDisplay = document.getElementById("calcTotalCostDisplay");
  const area = areaInput ? areaInput.value : "1500";
  const floors = floorsSelect ? floorsSelect.options[floorsSelect.selectedIndex].text : "Ground Floor";
  const cost = totalDisplay ? totalDisplay.textContent : "";

  const msg = encodeURIComponent(
    `Hello Palnadu Construction Team,\n\n` +
    `I used your Website Construction Calculator and I want a detailed quotation:\n\n` +
    `* Plot / Built-up Area: ${area} Sq.Ft\n` +
    `* Structure: ${floors}\n` +
    `* Selected Package: ${pkg.name} (@ ₹${pkg.ratePerSqFt}/sq.ft)\n` +
    `* Estimated Cost: ${cost}\n\n` +
    `Please arrange a site visit / architectural consultation in Palnadu.`
  );

  window.open(`https://wa.me/${state.whatsappNumber}?text=${msg}`, "_blank");
}

// ============================================================================
// Sell Land / Post Property Form System
// ============================================================================
function setupSellForm() {
  const form = document.getElementById("sellPropertyForm");
  if (!form) return;

  // Photo upload simulator preview
  const fileInput = document.getElementById("sellPhotosInput");
  const previewBox = document.getElementById("sellPhotosPreview");
  if (fileInput && previewBox) {
    fileInput.addEventListener("change", (e) => {
      previewBox.innerHTML = "";
      const files = Array.from(e.target.files).slice(0, 4);
      if (files.length === 0) return;

      files.forEach((file) => {
        const reader = new FileReader();
        reader.onload = (re) => {
          const div = document.createElement("div");
          div.className = "relative rounded-lg overflow-hidden h-16 w-20 border border-slate-200 shadow-sm shrink-0";
          div.innerHTML = `<img src="${re.target.result}" class="w-full h-full object-cover">`;
          previewBox.appendChild(div);
        };
        reader.readAsDataURL(file);
      });
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const category = form.sellCategory.value;
    const location = form.sellTown.value;
    const village = form.sellVillage.value.trim();
    const extentVal = form.sellExtent.value.trim();
    const extentUnit = form.sellExtentUnit.value;
    const facing = form.sellFacing.value;
    const roadWidth = form.sellRoadWidth.value.trim();
    const expectedPrice = form.sellPrice.value.trim();
    const legalTitle = form.sellLegalStatus.value;
    const ownerName = form.sellOwnerName.value.trim();
    const phone = form.sellPhone.value.trim();
    const notes = form.sellNotes ? form.sellNotes.value.trim() : "";

    if (!ownerName || !phone || !extentVal) {
      showToast("Please fill in owner name, mobile number, and land extent.", "error");
      return;
    }

    const submissionId = "PLN-POST-" + Math.floor(1000 + Math.random() * 9000);
    const submissionData = {
      id: submissionId,
      date: new Date().toLocaleDateString("en-IN"),
      category,
      location,
      village,
      extent: `${extentVal} ${extentUnit}`,
      facing,
      roadWidth,
      expectedPrice,
      legalTitle,
      ownerName,
      phone,
      notes
    };

    // Save to localStorage
    state.mySubmissions.unshift(submissionData);
    localStorage.setItem("palnadu_my_submissions", JSON.stringify(state.mySubmissions));

    // Open Success Modal with WhatsApp Send Trigger
    showSellSuccessModal(submissionData);

    form.reset();
    if (previewBox) previewBox.innerHTML = "";
  });
}

function showSellSuccessModal(data) {
  const modal = document.getElementById("sellSuccessModal");
  const content = document.getElementById("sellSuccessContent");
  if (!modal || !content) return;

  content.innerHTML = `
    <div class="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
      <i data-lucide="check-circle" class="w-9 h-9"></i>
    </div>
    <h3 class="text-xl font-bold text-slate-900 mb-1">Land Registered Successfully!</h3>
    <p class="text-xs text-slate-500 mb-4 te-font">మీ భూమి వివరాలు పల్నాడు కన్‌స్ట్రక్షన్స్ సిస్టమ్‌లో నమోదయ్యాయి.</p>
    
    <div class="bg-slate-50 p-4 rounded-xl border border-slate-200 text-left text-xs space-y-1.5 mb-6">
      <div class="flex justify-between"><span class="text-slate-500">Listing Reference:</span> <strong class="text-amber-700">#${data.id}</strong></div>
      <div class="flex justify-between"><span class="text-slate-500">Property Type:</span> <strong class="text-slate-800 capitalize">${data.category.replace('-', ' ')}</strong></div>
      <div class="flex justify-between"><span class="text-slate-500">Location:</span> <strong class="text-slate-800">${data.village}, ${data.location}</strong></div>
      <div class="flex justify-between"><span class="text-slate-500">Extent:</span> <strong class="text-slate-800">${data.extent}</strong></div>
      <div class="flex justify-between"><span class="text-slate-500">Expected Price:</span> <strong class="text-emerald-700">${data.expectedPrice}</strong></div>
      <div class="flex justify-between"><span class="text-slate-500">Owner Contact:</span> <strong class="text-slate-800">${data.ownerName} (${data.phone})</strong></div>
    </div>

    <div class="space-y-2">
      <button onclick="dispatchSellToWhatsApp('${data.id}')" class="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-lg transition-transform hover:scale-[1.02]">
        <i data-lucide="message-circle" class="w-5 h-5"></i> Forward to Palnadu Team on WhatsApp
      </button>
      <button onclick="closeModal('sellSuccessModal')" class="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-2.5 px-4 rounded-xl transition-colors text-xs">
        Done (సరే)
      </button>
    </div>
  `;

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  initLucide();
}

function dispatchSellToWhatsApp(subId) {
  const item = state.mySubmissions.find(s => s.id === subId);
  if (!item) return;

  const msg = encodeURIComponent(
    `*NEW PROPERTY SALE LISTING FOR PALNADU CONSTRUCTION*\n` +
    `--------------------------------------------------\n` +
    `*Ref ID:* #${item.id}\n` +
    `*Category:* ${item.category}\n` +
    `*Location:* ${item.village}, ${item.location}, Palnadu Dist.\n` +
    `*Extent:* ${item.extent}\n` +
    `*Facing:* ${item.facing} | Road: ${item.roadWidth}\n` +
    `*Expected Price:* ${item.expectedPrice}\n` +
    `*Legal Status:* ${item.legalTitle}\n` +
    `*Owner:* ${item.ownerName}\n` +
    `*Phone:* ${item.phone}\n` +
    (item.notes ? `*Notes:* ${item.notes}\n` : '') +
    `--------------------------------------------------\n` +
    `Please inspect the land and verify genuine buyers.`
  );

  window.open(`https://wa.me/${state.whatsappNumber}?text=${msg}`, "_blank");
  closeModal('sellSuccessModal');
  showToast("Opening WhatsApp with your land details...", "success");
}

// ============================================================================
// Property Details Modal
// ============================================================================
function openPropertyModal(propId) {
  const prop = state.properties.find(p => p.id === propId);
  if (!prop) return;

  const modal = document.getElementById("propertyDetailModal");
  const container = document.getElementById("propertyDetailContainer");
  if (!modal || !container) return;

  let extentBadge = "";
  if (prop.extent.acres) {
    extentBadge = `${prop.extent.acres} Acres (${prop.extent.cents} Cents / ${prop.extent.sqYards?.toLocaleString()} Sq.Yds)`;
  } else {
    extentBadge = `${prop.extent.sqYards} Sq. Yards (${prop.extent.cents} Cents)`;
  }

  container.innerHTML = `
    <!-- Modal Header -->
    <div class="relative bg-slate-900 text-white p-6 rounded-t-2xl">
      <button onclick="closeModal('propertyDetailModal')" class="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors">
        <i data-lucide="x" class="w-5 h-5"></i>
      </button>

      <div class="flex items-center gap-2 mb-2">
        <span class="bg-amber-600 text-white text-xs font-semibold px-2.5 py-0.5 rounded">
          ${prop.categoryLabel}
        </span>
        <span class="bg-emerald-600/90 text-white text-xs font-semibold px-2.5 py-0.5 rounded flex items-center gap-1">
          <i data-lucide="check" class="w-3.5 h-3.5"></i> ${prop.approval}
        </span>
        <span class="text-xs text-slate-400 ml-auto font-mono">#${prop.id}</span>
      </div>

      <h2 class="text-xl md:text-2xl font-black leading-tight text-white mb-1">${prop.title}</h2>
      <p class="text-xs text-amber-300 te-font">${prop.titleTe}</p>
    </div>

    <!-- Modal Body -->
    <div class="p-6 overflow-y-auto max-h-[75vh] space-y-6">
      
      <!-- Photo Carousel / Main Image -->
      <div class="space-y-3">
        <div class="w-full h-64 md:h-80 rounded-xl overflow-hidden shadow-md relative group">
          <img id="modalMainImg" src="${prop.images[0]}" class="w-full h-full object-cover">
          <div class="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-white px-3 py-1 rounded-md text-xs font-semibold">
            ${prop.priceFormatted} • ${prop.pricePerUnit.formatted}
          </div>
        </div>
        ${prop.images.length > 1 ? `
          <div class="flex gap-2 overflow-x-auto pb-1">
            ${prop.images.map((img, idx) => `
              <img src="${img}" onclick="document.getElementById('modalMainImg').src='${img}'" class="h-16 w-24 object-cover rounded-lg cursor-pointer border-2 border-transparent hover:border-amber-500 transition-all shrink-0">
            `).join('')}
          </div>
        ` : ''}
      </div>

      <!-- Quick Highlights Grid -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs">
        <div>
          <span class="text-slate-400 block text-[11px]">Total Extent:</span>
          <strong class="text-slate-900">${extentBadge}</strong>
        </div>
        <div>
          <span class="text-slate-400 block text-[11px]">Facing:</span>
          <strong class="text-slate-900">${prop.facing}</strong>
        </div>
        <div>
          <span class="text-slate-400 block text-[11px]">Road Width:</span>
          <strong class="text-slate-900">${prop.roadWidth}</strong>
        </div>
        <div>
          <span class="text-slate-400 block text-[11px]">Total Price:</span>
          <strong class="text-emerald-700 font-extrabold text-sm">${prop.priceFormatted}</strong>
        </div>
      </div>

      <!-- Legal & Technical Details -->
      <div class="space-y-3">
        <h4 class="font-bold text-slate-900 text-sm flex items-center gap-1.5 border-b pb-2">
          <i data-lucide="file-check-2" class="w-4 h-4 text-emerald-600"></i> Legal & Government Clearance
        </h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="bg-white p-3 rounded-lg border border-slate-200">
            <span class="text-slate-400 block">Survey Number / Layout:</span>
            <span class="font-semibold text-slate-800">${prop.surveyNumber}</span>
          </div>
          <div class="bg-white p-3 rounded-lg border border-slate-200">
            <span class="text-slate-400 block">Encumbrance (EC) Status:</span>
            <span class="font-semibold text-emerald-700">${prop.ecStatus}</span>
          </div>
          <div class="bg-white p-3 rounded-lg border border-slate-200">
            <span class="text-slate-400 block">Water & Groundwater:</span>
            <span class="font-semibold text-slate-800">${prop.waterFacility}</span>
          </div>
          <div class="bg-white p-3 rounded-lg border border-slate-200">
            <span class="text-slate-400 block">Electricity / Grid:</span>
            <span class="font-semibold text-slate-800">${prop.electricity}</span>
          </div>
        </div>
      </div>

      <!-- Description -->
      <div class="space-y-2">
        <h4 class="font-bold text-slate-900 text-sm flex items-center gap-1.5">
          <i data-lucide="info" class="w-4 h-4 text-amber-600"></i> Property Overview
        </h4>
        <p class="text-slate-600 text-sm leading-relaxed">${prop.description}</p>
      </div>

      <!-- Key Amenities / Features -->
      <div class="space-y-2">
        <h4 class="font-bold text-slate-900 text-sm flex items-center gap-1.5">
          <i data-lucide="check-circle-2" class="w-4 h-4 text-amber-600"></i> Property Highlights
        </h4>
        <div class="flex flex-wrap gap-2">
          ${prop.amenities.map(a => `
            <span class="bg-slate-100 text-slate-700 text-xs px-3 py-1.5 rounded-lg flex items-center gap-1 font-medium">
              <i data-lucide="check" class="w-3.5 h-3.5 text-emerald-600"></i> ${a}
            </span>
          `).join('')}
        </div>
      </div>

      <!-- Location on Map Link -->
      <div class="bg-amber-50 p-4 rounded-xl border border-amber-200 flex items-center justify-between">
        <div>
          <div class="text-xs font-bold text-amber-900">Land Location & Landmark</div>
          <div class="text-xs text-amber-700">${prop.locationName} (${prop.landmark})</div>
        </div>
        <a href="https://maps.google.com/?q=${encodeURIComponent(prop.mapQuery)}" target="_blank" class="bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold px-3 py-2 rounded-lg flex items-center gap-1 shadow-sm transition-colors">
          <i data-lucide="external-link" class="w-3.5 h-3.5"></i> Open Maps
        </a>
      </div>

      <!-- Palnadu Construction Value-Add -->
      <div class="bg-slate-900 text-white p-4 rounded-xl flex items-center justify-between">
        <div>
          <div class="text-xs font-bold text-amber-400">Need Turnkey Construction on this Land?</div>
          <div class="text-xs text-slate-300">Palnadu Construction builds luxury homes, boundary fencing & commercial complexes.</div>
        </div>
        <button onclick="closeModal('propertyDetailModal'); document.getElementById('construction-packages').scrollIntoView({behavior: 'smooth'})" class="bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold px-3 py-2 rounded-lg transition-colors shrink-0">
          Explore Packages
        </button>
      </div>
    </div>

    <!-- Modal Footer -->
    <div class="p-4 bg-slate-50 border-t border-slate-200 rounded-b-2xl flex flex-wrap items-center justify-between gap-3">
      <div>
        <div class="text-xs text-slate-500">Fixed / Negotiable Rate:</div>
        <div class="text-xl font-extrabold text-slate-900">${prop.priceFormatted} <span class="text-xs font-normal text-slate-500">(${prop.pricePerUnit.formatted})</span></div>
      </div>

      <div class="flex items-center gap-2">
        <a href="tel:+919705297287" class="bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold px-4 py-2.5 rounded-lg flex items-center gap-1.5 transition-colors">
          <i data-lucide="phone-call" class="w-4 h-4"></i> Call Agent
        </a>
        <button onclick="sendPropertyWhatsApp('${prop.id}')" class="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-4 py-2.5 rounded-lg flex items-center gap-1.5 shadow-md transition-colors">
          <i data-lucide="message-circle" class="w-4 h-4"></i> WhatsApp Enquiry
        </button>
      </div>
    </div>
  `;

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  initLucide();
}

function sendPropertyWhatsApp(propId) {
  const prop = state.properties.find(p => p.id === propId);
  if (!prop) return;

  const msg = encodeURIComponent(
    `Hello Palnadu Construction & Real Estate,\n\n` +
    `I am interested in Property ID: *#${prop.id}*\n` +
    `*Title:* ${prop.title}\n` +
    `*Location:* ${prop.locationName}, ${prop.district}\n` +
    `*Price:* ${prop.priceFormatted} (${prop.pricePerUnit.formatted})\n\n` +
    `Please share the survey copy, passbook / layout approval, and schedule a site visit.`
  );

  window.open(`https://wa.me/${state.whatsappNumber}?text=${msg}`, "_blank");
}

// ============================================================================
// Shortlist / Favorites System
// ============================================================================
function toggleFavorite(propId) {
  const index = state.favorites.indexOf(propId);
  if (index > -1) {
    state.favorites.splice(index, 1);
    showToast("Removed from your saved shortlist", "info");
  } else {
    state.favorites.push(propId);
    showToast("Saved to your shortlist ❤️", "success");
  }
  localStorage.setItem("palnadu_favs", JSON.stringify(state.favorites));
  updateFavoritesBadge();
  renderProperties();
}

function updateFavoritesBadge() {
  const count = state.favorites.length;
  const badges = document.querySelectorAll(".fav-count-badge");
  badges.forEach(b => {
    b.textContent = count;
    b.style.display = count > 0 ? "inline-flex" : "none";
  });
}

function openFavoritesModal() {
  const modal = document.getElementById("favoritesModal");
  const container = document.getElementById("favoritesListContainer");
  if (!modal || !container) return;

  const favProps = state.properties.filter(p => state.favorites.includes(p.id));

  if (favProps.length === 0) {
    container.innerHTML = `
      <div class="text-center py-12 text-slate-500">
        <i data-lucide="heart-off" class="w-12 h-12 text-slate-300 mx-auto mb-3"></i>
        <p class="font-bold text-slate-800">Your shortlist is currently empty</p>
        <p class="text-xs text-slate-500 mt-1">Tap the heart icon on any land or property card to save it here.</p>
      </div>
    `;
  } else {
    container.innerHTML = `
      <div class="space-y-3">
        ${favProps.map(p => `
          <div class="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
            <img src="${p.images[0]}" class="w-16 h-16 rounded-lg object-cover">
            <div class="flex-1 min-w-0">
              <h4 class="font-bold text-slate-900 text-xs truncate">${p.title}</h4>
              <p class="text-xs text-slate-500">${p.locationName}</p>
              <div class="text-xs font-bold text-amber-700">${p.priceFormatted}</div>
            </div>
            <div class="flex items-center gap-1">
              <button onclick="openPropertyModal('${p.id}'); closeModal('favoritesModal')" class="p-2 text-slate-600 hover:text-slate-900" title="View">
                <i data-lucide="eye" class="w-4 h-4"></i>
              </button>
              <button onclick="toggleFavorite('${p.id}'); openFavoritesModal()" class="p-2 text-red-500 hover:text-red-700" title="Remove">
                <i data-lucide="trash-2" class="w-4 h-4"></i>
              </button>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  initLucide();
}

// ============================================================================
// Modal Dismiss Helpers
// ============================================================================
function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove("flex");
    modal.classList.add("hidden");
  }
}

function setupModalDismiss() {
  document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) {
        backdrop.classList.remove("flex");
        backdrop.classList.add("hidden");
      }
    });
  });

  // ESC key to close
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-backdrop").forEach(m => {
        m.classList.remove("flex");
        m.classList.add("hidden");
      });
    }
  });
}

// Quick WhatsApp message sender for general inquiry form
function sendGeneralInquiry(e) {
  e.preventDefault();
  const name = document.getElementById("contactName").value.trim();
  const phone = document.getElementById("contactPhone").value.trim();
  const purpose = document.getElementById("contactPurpose").value;
  const message = document.getElementById("contactMessage").value.trim();

  if (!name || !phone) {
    showToast("Please provide your name and phone number.", "error");
    return;
  }

  const text = encodeURIComponent(
    `Hello Palnadu Construction,\n\n` +
    `*Inquiry from Website:*\n` +
    `*Name:* ${name}\n` +
    `*Phone:* ${phone}\n` +
    `*Interested in:* ${purpose}\n` +
    `*Message:* ${message || 'Please call me back regarding land and construction options.'}`
  );

  window.open(`https://wa.me/${state.whatsappNumber}?text=${text}`, "_blank");
  showToast("Launching WhatsApp to connect with our team...", "success");
  e.target.reset();
}
