import express from 'express';
import { getVideoInfo, downloadVideo, streamVideo } from '../controllers/videoController.js';

const router = express.Router();

router.post('/video-info', getVideoInfo);
router.post('/download', downloadVideo);
router.get('/stream/:videoId', streamVideo); // New streaming route

export default router;