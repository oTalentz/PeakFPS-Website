// PeakFPS API Client
class PeakFPSApi {
  constructor(baseUrl = '') {
    this.baseUrl = baseUrl || window.location.origin + '/api';
    this.headers = {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    };
  }

  // Generate a unique user ID (for demo purposes)
  getUserId() {
    const userId = localStorage.getItem('peakfps_user_id');
    if (!userId) {
      const newId = 'user_' + Math.random().toString(36).substr(2, 9);
      localStorage.setItem('peakfps_user_id', newId);
      return newId;
    }
    return userId;
  }

  // GET request
  async get(endpoint, params = {}) {
    const url = new URL(`${this.baseUrl}${endpoint}`);
    Object.keys(params).forEach(key => url.searchParams.append(key, params[key]));

    try {
      const response = await fetch(url.toString(), {
        method: 'GET',
        headers: this.headers
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API GET error:', error);
      throw error;
    }
  }

  // POST request
  async post(endpoint, data = {}) {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        method: 'POST',
        headers: this.headers,
        body: JSON.stringify(data)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API POST error:', error);
      throw error;
    }
  }

  // PUT request
  async put(endpoint, data = {}) {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        method: 'PUT',
        headers: this.headers,
        body: JSON.stringify(data)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API PUT error:', error);
      throw error;
    }
  }

  // Check API status
  async checkStatus() {
    return this.get('/status');
  }

  // Get system analysis
  async getSystemAnalysis() {
    return this.get('/analysis');
  }

  // Start optimization
  async startOptimization(settings = {}) {
    const userId = this.getUserId();
    return this.post('/optimize', { userId, settings });
  }

  // Get optimization status
  async getOptimizationStatus(optimizationId) {
    return this.get(`/optimize/${optimizationId}`);
  }

  // Purchase license
  async purchaseLicense(plan = 'PRO') {
    const userId = this.getUserId();
    return this.post('/purchase', { userId, plan });
  }

  // Validate license
  async validateLicense(licenseKey) {
    return this.post('/license/validate', { licenseKey });
  }

  // Get download URL
  async getDownloadUrl() {
    return this.get('/download/optimizer');
  }

  // Get supported games
  async getSupportedGames() {
    return this.get('/games');
  }

  // Send feedback
  async sendFeedback(rating, comment = '', metadata = {}) {
    const userId = this.getUserId();
    return this.post('/feedback', { rating, comment, userId, metadata });
  }

  // Report error
  async reportError(error, systemInfo = {}) {
    const userId = this.getUserId();
    return this.post('/errors', { error, userId, systemInfo });
  }

  // Simulate system scan
  async simulateScan() {
    const analysis = await this.getSystemAnalysis();

    // Format for display
    return {
      ...analysis,
      display: {
        currentFps: analysis.currentPerformance.avgFps,
        potentialFps: analysis.currentPerformance.avgFps + analysis.potentialGain.fpsIncrease,
        inputLagBefore: analysis.currentPerformance.inputLag,
        inputLagAfter: analysis.currentPerformance.inputLag - analysis.potentialGain.inputLagReduction,
        processesToClose: analysis.potentialGain.processesToClose
      }
    };
  }

  // Simulate optimization
  async simulateOptimization() {
    const optimization = await this.startOptimization();

    // Poll for status updates
    const checkStatus = async (optimizationId, callback) => {
      const status = await this.getOptimizationStatus(optimizationId);
      callback(status);

      if (status.status === 'in_progress') {
        setTimeout(() => checkStatus(optimizationId, callback), 1000);
      }
    };

    return {
      id: optimization.id,
      checkStatus: (callback) => checkStatus(optimization.id, callback)
    };
  }

  // Format FPS improvement
  formatFpsImprovement(before, after) {
    const improvement = after - before;
    const percentage = ((improvement / before) * 100).toFixed(0);
    return { improvement, percentage };
  }

  // Format latency reduction
  formatLatencyReduction(before, after) {
    const reduction = before - after;
    const percentage = ((reduction / before) * 100).toFixed(0);
    return { reduction, percentage };
  }
}

// Create global instance
const peakFpsApi = new PeakFPSApi();

// Export for use in modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PeakFPSApi;
  module.exports.default = PeakFPSApi;
}
