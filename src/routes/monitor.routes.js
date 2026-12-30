const express = require("express")
const { requireOwnedMonitor, createMonitor, checkWebsite, storeResults, getAllMonitors, updateMonitorController, deleteMonitorController, getMonitorChecksController } = require("../controllers/monitor.controllers");
const authMiddleware = require("../middlware/auth-middleware");


const router = express.Router()

router.use(authMiddleware);

router.post("/",createMonitor)
router.get("/",getAllMonitors)

router.post("/check",requireOwnedMonitor,checkWebsite)
router.post("/store",requireOwnedMonitor,storeResults)

router.delete("/:id", requireOwnedMonitor, deleteMonitorController);

router.put("/:id", requireOwnedMonitor, updateMonitorController);
router.get("/:id/checks", requireOwnedMonitor, getMonitorChecksController);

    

module.exports = router