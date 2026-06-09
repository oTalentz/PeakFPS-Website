require("dotenv").config();
const express = require("express");
const path = require("path");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const { v4: uuidv4 } = require("uuid");

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(helmet());
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Additional static paths
app.use("/images", express.static(path.join(__dirname, "../public/images")));
app.use("/assets", express.static(path.join(__dirname, "../../assets")));

// API Routes
const apiRouter = express.Router();

// Mock database for users/licenses
const licenses = new Map();
const users = new Map();

// Generate a license key
function generateLicenseKey() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let key = "";
  for (let i = 0; i < 16; i++) {
    key += chars.charAt(Math.floor(Math.random() * chars.length));
    if ((i + 1) % 4 === 0 && i < 15) key += "-";
  }
  return key;
}

// API Endpoints
apiRouter.get("/status", (req, res) => {
  res.json({
    status: "online",
    version: process.env.APP_VERSION || "2.5.0",
    timestamp: new Date().toISOString(),
    message: "PeakFPS API is running",
  });
});

// Get system analysis (mock)
apiRouter.get("/analysis", (req, res) => {
  const mockAnalysis = {
    id: uuidv4(),
    timestamp: new Date().toISOString(),
    status: "completed",
    system: {
      os: "Windows 11 Pro",
      cpu: "Intel Core i5-12400F",
      ram: "16GB DDR4",
      gpu: "NVIDIA RTX 3060",
      storage: "500GB SSD",
    },
    currentPerformance: {
      avgFps: Math.floor(Math.random() * 100) + 150,
      inputLag: Math.floor(Math.random() * 10) + 10,
      networkLatency: Math.floor(Math.random() * 20) + 15,
      backgroundProcesses: Math.floor(Math.random() * 50) + 80,
      cpuUsage: Math.floor(Math.random() * 30) + 40,
      ramUsage: Math.floor(Math.random() * 20) + 60,
    },
    potentialGain: {
      fpsIncrease: Math.floor(Math.random() * 20) + 50,
      inputLagReduction: Math.floor(Math.random() * 10) + 5,
      networkImprovement: Math.floor(Math.random() * 15) + 10,
      processesToClose: Math.floor(Math.random() * 40) + 100,
    },
    recommendations: [
      "Disable Windows telemetry services",
      "Close unnecessary background applications",
      "Optimize NVIDIA control panel settings",
      "Enable Game Mode",
      "Adjust power plan to High Performance",
    ],
  };

  res.json(mockAnalysis);
});

// Start optimization (mock)
apiRouter.post("/optimize", (req, res) => {
  const { userId, settings } = req.body;

  const optimization = {
    id: uuidv4(),
    userId: userId || "anonymous",
    status: "in_progress",
    startedAt: new Date().toISOString(),
    steps: [
      { name: "Scanning system...", status: "completed", progress: 100 },
      {
        name: "Closing background processes...",
        status: "in_progress",
        progress: 0,
      },
      {
        name: "Applying Windows optimizations...",
        status: "pending",
        progress: 0,
      },
      {
        name: "Optimizing network settings...",
        status: "pending",
        progress: 0,
      },
      { name: "Configuring GPU settings...", status: "pending", progress: 0 },
    ],
  };

  // Simulate progress
  setTimeout(() => {
    optimization.status = "completed";
    optimization.completedAt = new Date().toISOString();
    optimization.results = {
      fpsImprovement: 42,
      inputLagReduction: 14.8,
      processesClosed: 142,
      bootTimeImprovement: 25,
    };
  }, 3000);

  res.json(optimization);
});

// Get optimization status
apiRouter.get("/optimize/:id", (req, res) => {
  const { id } = req.params;

  // Mock response
  res.json({
    id,
    status: Math.random() > 0.3 ? "completed" : "in_progress",
    progress: Math.floor(Math.random() * 100),
    currentStep: "Applying optimizations",
    results: {
      fpsImprovement: 42,
      inputLagReduction: 14.8,
      processesClosed: 142,
    },
  });
});

// Generate license key (for purchase simulation)
apiRouter.post("/purchase", (req, res) => {
  const { userId, plan } = req.body;

  const licenseKey = generateLicenseKey();
  const license = {
    id: uuidv4(),
    userId,
    key: licenseKey,
    plan: plan || "PRO",
    status: "active",
    createdAt: new Date().toISOString(),
    expiresAt: null, // Lifetime license
    features: [
      "global_optimization",
      "input_lag_fix",
      "network_tuning",
      "auto_restore_point",
    ],
    maxDevices: 1,
  };

  licenses.set(license.id, license);
  users.set(userId, { userId, licenseId: license.id });

  res.json({
    success: true,
    license,
    downloadUrl: "/api/download/optimizer",
    message: "Purchase successful! Your license is ready.",
  });
});

// Validate license
apiRouter.post("/license/validate", (req, res) => {
  const { licenseKey } = req.body;

  // Find license by key
  let foundLicense = null;
  for (const [id, license] of licenses.entries()) {
    if (license.key === licenseKey) {
      foundLicense = license;
      break;
    }
  }

  if (foundLicense) {
    res.json({
      valid: true,
      license: foundLicense,
      message: "License is valid and active",
    });
  } else {
    res.status(404).json({
      valid: false,
      message: "License key not found or expired",
    });
  }
});

// Download optimizer (mock - would serve actual file in production)
apiRouter.get("/download/optimizer", (req, res) => {
  res.json({
    downloadUrl:
      "https://github.com/peakfps/optimizer/releases/latest/download/PeakFPS_Optimizer_v2.5.exe",
    fileName: "PeakFPS_Optimizer_v2.5.exe",
    fileSize: "12MB",
    checksum: "sha256:abc123...",
    version: "2.5.0",
    releaseNotes: [
      "Added support for latest Windows 11 builds",
      "Improved input lag reduction algorithm",
      "Fixed network tuning for wireless connections",
      "Enhanced CPU-RAM communication optimization",
    ],
  });
});

// Games supported
apiRouter.get("/games", (req, res) => {
  const games = [
    { id: 1, name: "VALORANT", supported: true, avgFpsImprovement: 85 },
    { id: 2, name: "CS2", supported: true, avgFpsImprovement: 75 },
    { id: 3, name: "Fortnite", supported: true, avgFpsImprovement: 65 },
    {
      id: 4,
      name: "League of Legends",
      supported: true,
      avgFpsImprovement: 90,
    },
    { id: 5, name: "Apex Legends", supported: true, avgFpsImprovement: 70 },
    {
      id: 6,
      name: "Call of Duty: Warzone",
      supported: true,
      avgFpsImprovement: 60,
    },
    { id: 7, name: "Overwatch 2", supported: true, avgFpsImprovement: 75 },
    {
      id: 8,
      name: "Rainbow Six Siege",
      supported: true,
      avgFpsImprovement: 80,
    },
    { id: 9, name: "PUBG", supported: true, avgFpsImprovement: 55 },
    { id: 10, name: "GTA V", supported: true, avgFpsImprovement: 50 },
  ];

  res.json(games);
});

// User feedback
apiRouter.post("/feedback", (req, res) => {
  const { rating, comment, userId, metadata } = req.body;

  console.log("Feedback received:", { rating, comment, userId, metadata });

  res.json({
    success: true,
    message: "Thank you for your feedback!",
  });
});

// Error tracking
apiRouter.post("/errors", (req, res) => {
  const { error, userId, systemInfo } = req.body;

  console.error("Error reported:", { error, userId, systemInfo });

  res.json({
    success: true,
    message: "Error logged. Our team will investigate.",
  });
});

// Mount API routes
app.use("/api", apiRouter);
app.use("/api/v1", apiRouter);

// Static files - serve everything from public directory
app.use(express.static(path.join(__dirname, "../public")));


// Error handling middleware
app.use((err, req, res, next) => {
  console.error("Server error:", err);
  res.status(500).json({
    error: "Internal Server Error",
    message:
      process.env.NODE_ENV === "development"
        ? err.message
        : "Something went wrong",
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: "Not Found",
    message: "The requested resource was not found",
  });
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`
╔══════════════════════════════════════════════════════════╗
║                                                           ║
║   ██████╗ ███████╗ █████╗ ██╗   ██╗██████╗                ║
║   ██╔══██╗██╔════╝██╔══██╗██║   ██║██╔══██╗               ║
║   ██████╔╝█████╗  ███████║██║   ██║██████╔╝               ║
║   ██╔═══╝ ██╔══╝  ██╔══██║██║   ██║██╔══██╗               ║
║   ██║     ███████╗██║  ██║╚██████╔╝██║  ██║               ║
║   ╚═╝     ╚══════╝╚═╝  ╚═╝ ╚═════╝ ╚═╝  ╚═╝               ║
║                                                           ║
║   🎮 PeakFPS Server v${process.env.APP_VERSION || "2.5.0"}          ║
║                                                           ║
║   Server running at: http://localhost:${PORT}                   ║
║   Environment: ${process.env.NODE_ENV || "development"}                            ║
║   API Base URL: http://localhost:${PORT}/api                       ║
║                                                           ║
╚══════════════════════════════════════════════════════════╝
  `);
});

module.exports = app;
