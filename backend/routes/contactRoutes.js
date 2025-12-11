import express from 'express';
import { submitContact, getAllContacts } from '../controllers/contactController.js';

const router = express.Router();

router.post('/contact', submitContact);
router.get('/contacts', getAllContacts);

export default router;