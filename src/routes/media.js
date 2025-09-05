import express from 'express';
import MediaAsset from "../model/MediaAsset.js";
import MediaViewLog from "../model/MediaViewLog.js";
import authMiddleware from "../middleware/auth.js"

const router = express.Router();

router.post('/:id/view', authMiddleware, async (req,res) => {
     try{
        const media = await MediaAsset.findById(req.params.id);
        if(!media){
            return res.status(404).json({message: 'Media not found'});
        }

        const ip = req.ip || req.headers['x-forwarded-for'] || req.connection.remoteAddress;
        await MediaViewLog.create({
            media_id: media._id,
            viewed_by_id: ip,
            timestamp: new Date()
        });
        return res.status(200).json({message: 'View logged successfully'});
     } catch (error) {
         console.error(error);
         return res.status(500).json({message: 'Internal server error'});
     }
});

router.get('/:id/analytics', authMiddleware, async (req,res) => {
    try{
       const media = await MediaAsset.findById(req.params.id);
       if(!media){
           return res.status(404).json({message: 'Media not found'});
       }
       const logs = await MediaViewLog.find({media_id: media._id});
        const totalViews = logs.length;
        const unique_ips = new Set(logs.map(log => log.viewed_by_id)).size;

        const views_per_day = {};
        logs.forEach(log => {
            const day = log.timestamp.toISOString().split('T')[0];
            views_per_day[day] = (views_per_day[day] || 0) + 1;
        });

        return res.status(200).json({
            totalViews,
            unique_ips,
            views_per_day
        });
    }catch (error) {
        return res.status(500).json({message: 'Internal server error'});
    }
});

export default router;