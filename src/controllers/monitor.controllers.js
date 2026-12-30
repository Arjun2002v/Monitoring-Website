const monitorService = require("../services/monitor.service")


// Stops one user from reading or changing another user's monitors.
const requireOwnedMonitor = async (req, res, next) => {
    try {
        const id = Number(req.params.id ?? req.body?.monitorId);
        const monitor = Number.isInteger(id) ? await monitorService.getMonitorsById(id) : null;

        if (!monitor || monitor.userId !== req.user.userId) {
            return res.status(404).json({ success: false, message: "Monitor not found" });
        }
        next();
    } catch (error) {
        next(error);
    }
};

const createMonitor = async (req,res)=>{
    const{url,name,interval} = req.body;

    try{
           if(!url||!name||!interval){
        return res.status(400).json({
                        success: false,
                message: "Name, URL and interval are required",
        })


    }

    const monitor = await monitorService.createMonitor({
        url,name,interval,userId:req.user.userId
    })
    return res.status(201).json({
        success:true,
        message:"Monitor Uploaded SuccessFully",
        data:monitor
    })

    }
   catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }

 }

 const checkWebsite = async (req,res) =>{
    const {url,monitorId } = req.body || {}
    console.log(url)

    try{
         if (!url) {
            return res.status(400).json({
                success: false,
                message: "URL not found"
            });
        }

    const result = await monitorService.checkWebsite(url)

    const storeResults = await monitorService.storeResults(monitorId,result)

    res.status(200).json({
        success:true,
        message:"Response time found",
        data:storeResults

    })

    }catch(error){
               res.status(500).json({
            success:false,
            message:error.message
        })

    }
  
 }

 const storeResults = async (req, res) => {
    const { monitorId, result } = req.body || {};

    if (!result || typeof result !== "object") {
        return res.status(400).json({
            success: false,
            message: "A result object is required"
        });
    }

    const storedResult = await monitorService.storeResults(monitorId, result);
    return res.status(201).json({
        success: true,
        data: storedResult
    });
 };

 const getAllMonitors = async (req,res)=>{
    try{
         const result = await monitorService.getMonitors(req.user.userId)
         res.status(200).json({
            success:true,
            data:result
         })

    }catch(error){
        res.status(500).json({
               success:false,
            message:error.message
        })

    }
   

 }
const deleteMonitorController = async (req, res) => {
    try {
        const deletedMonitor = await monitorService.deleteMonitor(req.params.id);

        res.json({
            success: true,
            data: deletedMonitor
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Failed to delete monitor"
        });
    }
};

const getMonitorChecksController = async (req, res) => {
    try {
        const { id } = req.params;

        const { page = 1, limit = 20, status } = req.query;

        const pageNumber = Number(page);
        const limitNumber = Number(limit);

        const { result, total } = await monitorService.getMonitorChecks(
            id,
            pageNumber,
            limitNumber,
            status
        );

        const totalPages = Math.ceil(total / limitNumber);

        res.status(200).json({
            success: true,
            page: pageNumber,
            limit: limitNumber,
            total,
            totalPages,
            checks: result
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
const updateMonitorController = async (req, res) => {
    try {
        const { id } = req.params;

        const updatedMonitor = await monitorService.updateMonitor(
            id,
            req.body
        );

        res.json({
            success: true,
            data: updatedMonitor
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Failed to update monitor"
        });
    }
};

 module.exports = {
    requireOwnedMonitor,
    createMonitor,
    checkWebsite,
    storeResults,
    getAllMonitors,
    deleteMonitorController,
    updateMonitorController,
    getMonitorChecksController
    
};
