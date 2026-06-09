// PeakFPS Main Application
class PeakFPSApp {
  constructor() {
    this.api = window.peakFpsApi;
    this.currentOptimization = null;
    this.licenseKey = null;
    this.init();
  }

  init() {
    console.log("🎮 PeakFPS Application initialized");

    // Initialize components
    this.initNavbar();
    this.initScrollEffects();
    this.initInteractiveElements();
    this.initAPIChecks();

    // Load saved state
    this.loadState();
  }

  // Initialize navbar scroll effect
  initNavbar() {
    const navbar = document.getElementById("navbar");
    if (navbar) {
      window.addEventListener("scroll", () => {
        if (window.scrollY > 20) {
          navbar.setAttribute("data-scrolled", "true");
        } else {
          navbar.setAttribute("data-scrolled", "false");
        }
      });
    }
  }

  // Initialize scroll reveal effects
  initScrollEffects() {
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.15,
    };

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    document.querySelectorAll(".reveal").forEach((el, index) => {
      el.style.transitionDelay = `${(index % 5) * 100}ms`;
      observer.observe(el);
    });
  }

  // Initialize interactive elements
  initInteractiveElements() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute("href"));
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        }
      });
    });

    // Button click effects
    document.querySelectorAll("button, a.btn-primary").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        // Add ripple effect
        this.createRipple(e);
      });
    });

    // Initialize demo features
    this.initDemoFeatures();
  }

  // Create ripple effect on button click
  createRipple(e) {
    const button = e.currentTarget;
    const circle = document.createElement("span");
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${e.clientX - button.getBoundingClientRect().left - radius}px`;
    circle.style.top = `${e.clientY - button.getBoundingClientRect().top - radius}px`;
    circle.classList.add("ripple");

    const ripple = button.getElementsByClassName("ripple")[0];
    if (ripple) {
      ripple.remove();
    }

    circle.classList.add("ripple");
    button.appendChild(circle);

    setTimeout(() => {
      circle.remove();
    }, 600);
  }

  // Initialize demo features
  initDemoFeatures() {
    // Scan button (in mockup)
    const scanButton = document.querySelector(
      'button:contains("Injetar Otimização")',
    );
    if (scanButton) {
      scanButton.addEventListener("click", () => this.simulateScan());
    }

    // Add scan button functionality to the mockup
    const injectButton = document.querySelector("button.flex.w-full");
    if (injectButton && injectButton.textContent.includes("Injetar")) {
      injectButton.addEventListener("click", () => this.simulateScan());
    }

    // Setup purchase button
    const purchaseButton = document.querySelector(
      'button:contains("Comprar e Baixar")',
    );
    const buyButton = document.querySelector("button.w-full.btn-primary");
    if (buyButton && buyButton.textContent.includes("Comprar")) {
      buyButton.addEventListener("click", () => this.simulatePurchase());
    }

    // Setup optimization buttons
    const optimizeButtons = document.querySelectorAll('a:contains("Otimizar")');
    optimizeButtons.forEach((btn) => {
      if (btn.href.includes("#pricing")) {
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          this.showOptimizationPrompt();
        });
      }
    });

    // Add CSS for ripple effect
    this.addRippleCSS();
  }

  // Add ripple effect CSS
  addRippleCSS() {
    if (!document.getElementById("ripple-css")) {
      const style = document.createElement("style");
      style.id = "ripple-css";
      style.textContent = `
        .ripple {
          position: absolute;
          border-radius: 50%;
          background-color: rgba(0, 255, 102, 0.3);
          transform: scale(0);
          animation: ripple 0.6s linear;
          pointer-events: none;
          z-index: 9999;
        }

        @keyframes ripple {
          to {
            transform: scale(4);
            opacity: 0;
          }
        }

        button {
          position: relative;
          overflow: hidden;
        }
      `;
      document.head.appendChild(style);
    }
  }

  // Simulate system scan
  async simulateScan() {
    try {
      // Show loading
      this.showLoading("Scanning system...");

      // Get analysis from API
      const analysis = await this.api.simulateScan();

      // Hide loading
      this.hideLoading();

      // Show results
      this.showScanResults(analysis);

      return analysis;
    } catch (error) {
      this.hideLoading();
      this.showNotification("Error scanning system", "error");
      console.error("Scan error:", error);
    }
  }

  // Show scan results in a modal
  showScanResults(analysis) {
    const { system, currentPerformance, potentialGain, display } = analysis;

    // Create modal
    const modal = document.createElement("div");
    modal.className =
      "fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4";
    modal.id = "scan-results-modal";

    modal.innerHTML = `
      <div class="glass-panel rounded-2xl p-8 max-w-2xl w-full relative">
        <button class="absolute top-4 right-4 w-8 h-8 rounded-full bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-white" onclick="peakFpsApp.closeModal()">
          <i class="ph-fill ph-x"></i>
        </button>

        <div class="text-center mb-8">
          <div class="w-16 h-16 rounded-2xl bg-neon-green/10 border border-neon-green/30 flex items-center justify-center mx-auto mb-4">
            <i class="ph ph-cpu text-2xl text-neon-green"></i>
          </div>
          <h3 class="text-2xl font-display font-bold text-white mb-2">System Analysis Complete</h3>
          <p class="text-zinc-400 text-sm">Here's what we found on your system</p>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div class="bg-zinc-900/50 rounded-xl p-4 text-center">
            <div class="text-xs text-zinc-500 mb-1">Current FPS</div>
            <div class="text-2xl font-display font-bold text-white">${display.currentFps}</div>
          </div>
          <div class="bg-zinc-900/50 rounded-xl p-4 text-center">
            <div class="text-xs text-zinc-500 mb-1">Potential FPS</div>
            <div class="text-2xl font-display font-bold text-neon-green">${display.potentialFps}</div>
          </div>
          <div class="bg-zinc-900/50 rounded-xl p-4 text-center">
            <div class="text-xs text-zinc-500 mb-1">Input Lag</div>
            <div class="text-2xl font-display font-bold text-white">${display.inputLagBefore}ms</div>
          </div>
          <div class="bg-zinc-900/50 rounded-xl p-4 text-center">
            <div class="text-xs text-zinc-500 mb-1">Can Close</div>
            <div class="text-2xl font-display font-bold text-white">${display.processesToClose}</div>
          </div>
        </div>

        <div class="bg-zinc-900/30 rounded-xl p-4 mb-6">
          <div class="text-sm text-zinc-500 mb-2">Improvement Potential</div>
          <div class="h-2 bg-zinc-800 rounded-full overflow-hidden">
            <div class="h-full bg-gradient-to-r from-neon-green/50 to-neon-green w-[42%]" style="width: ${potentialGain.fpsIncrease}%"></div>
          </div>
          <div class="flex justify-between text-xs text-zinc-400 mt-2">
            <span>+${potentialGain.fpsIncrease} FPS</span>
            <span>+${potentialGain.inputLagReduction}ms Lag Reduction</span>
          </div>
        </div>

        <button class="w-full btn-primary py-3 rounded-xl font-bold" onclick="peakFpsApp.startOptimization()">
          Start Optimization
        </button>
      </div>
    `;

    document.body.appendChild(modal);
  }

  // Start optimization
  async startOptimization() {
    try {
      this.closeModal();
      this.showLoading("Starting optimization...");

      const optimization = await this.api.simulateOptimization();
      this.currentOptimization = optimization;

      // Setup progress tracking
      this.showOptimizationProgress(optimization.id);

      // Start polling for updates
      optimization.checkStatus((status) => {
        this.updateOptimizationStatus(status);
      });
    } catch (error) {
      this.hideLoading();
      this.showNotification("Error starting optimization", "error");
    }
  }

  // Show optimization progress
  showOptimizationProgress(optimizationId) {
    const modal = document.createElement("div");
    modal.className =
      "fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4";
    modal.id = "optimization-modal";

    modal.innerHTML = `
      <div class="glass-panel rounded-2xl p-8 max-w-xl w-full relative">
        <div class="text-center mb-8">
          <div class="w-16 h-16 rounded-2xl bg-neon-blue/10 border border-neon-blue/30 flex items-center justify-center mx-auto mb-4">
            <i class="ph ph-gauge text-2xl text-neon-blue"></i>
          </div>
          <h3 class="text-2xl font-display font-bold text-white mb-2">Optimizing Your System</h3>
          <p class="text-zinc-400 text-sm">Please wait while we apply optimizations</p>
        </div>

        <div id="optimization-steps" class="flex flex-col gap-4">
          <div class="optimization-step flex items-center gap-3 p-3 bg-zinc-900/50 rounded-lg">
            <div class="w-6 h-6 rounded-full bg-neon-green flex items-center justify-center text-black text-xs font-bold">✓</div>
            <span class="text-white text-sm">Scanning system...</span>
          </div>
          <div class="optimization-step flex items-center gap-3 p-3 bg-zinc-900/30 rounded-lg">
            <div class="w-6 h-6 rounded-full border-2 border-neon-blue text-neon-blue animate-spin rounded-full"></div>
            <span class="text-white text-sm">Closing background processes...</span>
          </div>
          <div class="optimization-step flex items-center gap-3 p-3 bg-zinc-900/30 rounded-lg opacity-50">
            <div class="w-6 h-6 rounded-full border-2 border-zinc-600"></div>
            <span class="text-zinc-500 text-sm">Applying Windows optimizations...</span>
          </div>
          <div class="optimization-step flex items-center gap-3 p-3 bg-zinc-900/30 rounded-lg opacity-50">
            <div class="w-6 h-6 rounded-full border-2 border-zinc-600"></div>
            <span class="text-zinc-500 text-sm">Optimizing network settings...</span>
          </div>
        </div>

        <div class="mt-6">
          <div class="flex justify-between text-xs text-zinc-500 mb-2">
            <span>Progress</span>
            <span id="optimization-progress">0%</span>
          </div>
          <div class="h-2 bg-zinc-800 rounded-full overflow-hidden">
            <div id="optimization-bar" class="h-full bg-neon-green w-0 transition-all duration-300"></div>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
  }

  // Update optimization status
  updateOptimizationStatus(status) {
    const progressBar = document.getElementById("optimization-bar");
    const progressText = document.getElementById("optimization-progress");
    const steps = document.querySelectorAll(".optimization-step");

    if (progressBar && progressText) {
      progressBar.style.width = `${status.progress}%`;
      progressText.textContent = `${status.progress}%`;
    }

    // Update steps based on progress
    if (status.progress >= 25) {
      steps[0].classList.remove("opacity-50");
      steps[1].classList.remove("opacity-50");
    }
    if (status.progress >= 50) {
      steps[2].classList.remove("opacity-50");
    }
    if (status.progress >= 75) {
      steps[3].classList.remove("opacity-50");
    }

    // If completed
    if (status.status === "completed") {
      this.closeModal();
      this.showOptimizationComplete(status.results);
    }
  }

  // Show optimization complete
  showOptimizationComplete(results) {
    const modal = document.createElement("div");
    modal.className =
      "fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4";
    modal.id = "complete-modal";

    modal.innerHTML = `
      <div class="glass-panel rounded-2xl p-8 max-w-xl w-full relative text-center">
        <button class="absolute top-4 right-4 w-8 h-8 rounded-full bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-white" onclick="peakFpsApp.closeModal()">
          <i class="ph-fill ph-x"></i>
        </button>

        <div class="w-20 h-20 rounded-full bg-neon-green/10 border-2 border-neon-green flex items-center justify-center mx-auto mb-6 animate-pulse">
          <i class="ph-fill ph-check text-3xl text-neon-green"></i>
        </div>

        <h3 class="text-3xl font-display font-bold text-white mb-2">✓ Optimization Complete!</h3>
        <p class="text-zinc-400 mb-8">Your system has been optimized for peak performance</p>

        <div class="grid grid-cols-2 gap-4 mb-8">
          <div class="bg-zinc-900/50 rounded-xl p-4">
            <div class="text-xs text-zinc-500 mb-1">FPS Improvement</div>
            <div class="text-2xl font-display font-bold text-neon-green">+${results.fpsImprovement}%</div>
          </div>
          <div class="bg-zinc-900/50 rounded-xl p-4">
            <div class="text-xs text-zinc-500 mb-1">Input Lag Reduction</div>
            <div class="text-2xl font-display font-bold text-neon-green">-${results.inputLagReduction}ms</div>
          </div>
          <div class="bg-zinc-900/50 rounded-xl p-4">
            <div class="text-xs text-zinc-500 mb-1">Processes Closed</div>
            <div class="text-2xl font-display font-bold text-white">${results.processesClosed}</div>
          </div>
          <div class="bg-zinc-900/50 rounded-xl p-4">
            <div class="text-xs text-zinc-500 mb-1">Boot Time</div>
            <div class="text-2xl font-display font-bold text-white">+${results.bootTimeImprovement}%</div>
          </div>
        </div>

        <button class="w-full btn-primary py-3 rounded-xl font-bold mb-4" onclick="peakFpsApp.closeModal()">
          Continue
        </button>

        <button class="w-full text-zinc-400 hover:text-white transition-colors py-2" onclick="peakFpsApp.restartComputer()">
          Restart Computer Now
        </button>
      </div>
    `;

    document.body.appendChild(modal);
  }

  // Simulate computer restart
  restartComputer() {
    this.showNotification("Restarting computer...", "info");
    // In a real app, this would trigger a system restart
    setTimeout(() => {
      this.showNotification(
        "Your computer will restart in 5 seconds...",
        "warning",
      );
    }, 2000);
  }

  // Simulate purchase
  async simulatePurchase() {
    try {
      this.showLoading("Processing purchase...");

      const result = await this.api.purchaseLicense("PRO");

      this.hideLoading();
      this.licenseKey = result.license.key;

      // Save license
      localStorage.setItem("peakfps_license", result.license.key);

      // Show success
      this.showPurchaseSuccess(result);
    } catch (error) {
      this.hideLoading();
      this.showNotification("Purchase failed", "error");
    }
  }

  // Show purchase success
  showPurchaseSuccess(result) {
    const modal = document.createElement("div");
    modal.className =
      "fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4";
    modal.id = "purchase-modal";

    modal.innerHTML = `
      <div class="glass-panel rounded-2xl p-8 max-w-xl w-full relative text-center">
        <button class="absolute top-4 right-4 w-8 h-8 rounded-full bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-white" onclick="peakFpsApp.closeModal()">
          <i class="ph-fill ph-x"></i>
        </button>

        <div class="w-20 h-20 rounded-full bg-gradient-to-br from-neon-green to-neon-blue flex items-center justify-center mx-auto mb-6">
          <i class="ph-fill ph-crown text-3xl text-white"></i>
        </div>

        <h3 class="text-3xl font-display font-bold text-white mb-2">🎉 Purchase Successful!</h3>
        <p class="text-zinc-400 mb-6">Thank you for purchasing PeakFPS PRO</p>

        <div class="bg-zinc-900/50 rounded-xl p-4 mb-6 break-all">
          <div class="text-xs text-zinc-500 mb-2">Your License Key</div>
          <div class="text-lg font-mono font-bold text-neon-green">${result.license.key}</div>
        </div>

        <button class="w-full btn-primary py-3 rounded-xl font-bold mb-4" onclick="peakFpsApp.downloadOptimizer()">
          <i class="ph-fill ph-download-simple"></i> Download Optimizer
        </button>

        <div class="flex items-center justify-center gap-2 text-xs text-zinc-500">
          <i class="ph-fill ph-shield-check"></i>
          <span>Lifetime License | 1 Device | Free Updates</span>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
  }

  // Download optimizer
  async downloadOptimizer() {
    try {
      this.showLoading("Getting download link...");

      const result = await this.api.getDownloadUrl();

      this.hideLoading();

      // In a real app, this would trigger the actual download
      this.showNotification(`Download: ${result.fileName}`, "success");

      // Simulate download
      setTimeout(() => {
        window.open(result.downloadUrl, "_blank");
      }, 1000);
    } catch (error) {
      this.hideLoading();
      this.showNotification("Failed to get download link", "error");
    }
  }

  // Show optimization prompt
  showOptimizationPrompt() {
    const modal = document.createElement("div");
    modal.className =
      "fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4";
    modal.id = "optimization-prompt-modal";

    modal.innerHTML = `
      <div class="glass-panel rounded-2xl p-8 max-w-xl w-full relative">
        <button class="absolute top-4 right-4 w-8 h-8 rounded-full bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-white" onclick="peakFpsApp.closeModal()">
          <i class="ph-fill ph-x"></i>
        </button>

        <div class="text-center mb-8">
          <div class="w-16 h-16 rounded-2xl bg-neon-green/10 border border-neon-green/30 flex items-center justify-center mx-auto mb-4">
            <i class="ph-fill ph-lightning text-2xl text-neon-green"></i>
          </div>
          <h3 class="text-2xl font-display font-bold text-white mb-2">Ready to Optimize?</h3>
          <p class="text-zinc-400 text-sm">Scan your system and unlock maximum performance</p>
        </div>

        <div class="bg-zinc-900/50 rounded-xl p-4 mb-6">
          <div class="text-sm text-zinc-400 mb-2">What PeakFPS will do:</div>
          <ul class="text-sm text-zinc-300 space-y-2">
            <li class="flex items-center gap-2">
              <i class="ph-bold ph-check-circle text-neon-green"></i>
              Scan your hardware configuration
            </li>
            <li class="flex items-center gap-2">
              <i class="ph-bold ph-check-circle text-neon-green"></i>
              Close unnecessary background processes
            </li>
            <li class="flex items-center gap-2">
              <i class="ph-bold ph-check-circle text-neon-green"></i>
              Apply Windows optimizations
            </li>
            <li class="flex items-center gap-2">
              <i class="ph-bold ph-check-circle text-neon-green"></i>
              Optimize network settings
            </li>
          </ul>
        </div>

        <div class="flex gap-4">
          <button class="flex-1 btn-primary py-3 rounded-xl font-bold" onclick="peakFpsApp.simulateScan()">
            <i class="ph-fill ph-magnifying-glass"></i> Scan Now
          </button>
          <button class="flex-1 py-3 rounded-xl font-bold border border-white/10 hover:bg-white/5 transition-colors" onclick="peakFpsApp.closeModal()">
            Cancel
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
  }

  // Close modal
  closeModal() {
    const modals = document.querySelectorAll('[id$="-modal"]');
    modals.forEach((modal) => modal.remove());
  }

  // Show loading
  showLoading(message = "Loading...") {
    this.hideLoading(); // Remove existing

    const loading = document.createElement("div");
    loading.className =
      "fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50";
    loading.id = "loading-overlay";

    loading.innerHTML = `
      <div class="bg-zinc-900 rounded-xl p-6 flex items-center gap-4">
        <div class="w-8 h-8 rounded-full border-4 border-neon-green border-t-transparent animate-spin"></div>
        <span class="text-white font-medium">${message}</span>
      </div>
    `;

    document.body.appendChild(loading);
  }

  // Hide loading
  hideLoading() {
    const loading = document.getElementById("loading-overlay");
    if (loading) loading.remove();
  }

  // Show notification
  showNotification(message, type = "info") {
    const colors = {
      info: "bg-neon-blue/20 border-neon-blue/50 text-neon-blue",
      success: "bg-neon-green/20 border-neon-green/50 text-neon-green",
      error: "bg-red-500/20 border-red-500/50 text-red-400",
      warning: "bg-yellow-500/20 border-yellow-500/50 text-yellow-400",
    };

    const notification = document.createElement("div");
    notification.className = `fixed top-4 right-4 z-50 bg-zinc-900 rounded-xl p-4 border ${colors[type]} shadow-lg animate-[slideIn_0.3s_ease-out]`;
    notification.id = "notification";

    notification.innerHTML = `
      <div class="flex items-center gap-3">
        <i class="ph-fill ${type === "success" ? "ph-check-circle" : type === "error" ? "ph-warning-circle" : "ph-info"}"></i>
        <span class="text-sm font-medium">${message}</span>
      </div>
    `;

    document.body.appendChild(notification);

    // Auto remove
    setTimeout(() => {
      notification.classList.add("animate-[slideOut_0.3s_ease-in]");
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }

  // Initialize API checks
  async initAPIChecks() {
    try {
      const status = await this.api.checkStatus();
      if (status && status.status === "online") {
        console.log("✓ API is online and ready");
        // Optionally show a small notification
      }
    } catch (error) {
      console.warn(
        "API check failed (might be running in static mode):",
        error,
      );
    }
  }

  // Load saved state
  loadState() {
    this.licenseKey = localStorage.getItem("peakfps_license");

    // Auto-load scan results if available
    const savedScan = localStorage.getItem("peakfps_last_scan");
    if (savedScan) {
      try {
        const scan = JSON.parse(savedScan);
        // Could auto-display or show a notification
      } catch (e) {
        console.error("Failed to load saved scan:", e);
      }
    }
  }

  // Save state
  saveState() {
    if (this.licenseKey) {
      localStorage.setItem("peakfps_license", this.licenseKey);
    }
  }
}

// Initialize app when DOM is ready
let peakFpsApp;
document.addEventListener("DOMContentLoaded", () => {
  peakFpsApp = new PeakFPSApp();
  window.peakFpsApp = peakFpsApp;
});

// Also expose API globally
window.peakFpsApi = new PeakFPSApi();
