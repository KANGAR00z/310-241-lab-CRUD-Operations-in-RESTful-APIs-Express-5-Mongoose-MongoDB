import express from 'express';
import { create, list, read, update, remove } from '../Controllers/product.js';

const router = express.Router();

router.post('/product', create);
router.get('/product', list);
router.get('/product/:id', read);
router.put('/product/:id', update);
router.delete('/product/:id', remove);

export default router;