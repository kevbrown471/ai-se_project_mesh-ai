import { Router } from 'express';
import {
  createDocument,
  listDocuments,
  getDocument,
  deleteDocument,
  ingestDocument
} from '../controllers/documents.js';

const router = Router();

router.post('/', createDocument);
router.get('/', listDocuments);
router.get('/:id', getDocument);
router.delete('/:id', deleteDocument);

// POST /:id/ingest — trigger ingestion for a specific document
router.post('/:id/ingest', ingestDocument);


export default router;