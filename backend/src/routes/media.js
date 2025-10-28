import { Router } from 'express';
import {
  getMedia,
  getMediaDetail,
  requestPlayback,
  servePlaylist,
  serveThumbnail,
  triggerScan,
} from '../controllers/mediaController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

router.get('/', authMiddleware, getMedia);
router.post('/scan', authMiddleware, triggerScan);
router.get('/:id', authMiddleware, getMediaDetail);
router.post('/:id/play', authMiddleware, requestPlayback);
router.get('/:id/hls/:file', authMiddleware, servePlaylist);
router.get('/:id/thumbnail', authMiddleware, serveThumbnail);

export default router;
