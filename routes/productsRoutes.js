import express from 'express';
import {
    createProduct,
    getProducts,
    createProducts,
    updateProduct,
    updateManyProducts,
    replaceProduct,
    deleteProduct,
    deleteManyProducts,
    getProductsWithCursor,
    getProductsStats,
    getOutOfStockProducts
} from '../controllers/productsController.js';

const router = express.Router();

router.post('/', createProduct);
router.get('/', getProducts);
router.get('/cursor', getProductsWithCursor);
router.get('/out-of-stock', getOutOfStockProducts);
router.get('/stats', getProductsStats);
router.post('/bulk', createProducts);
router.patch('/update-many', updateManyProducts);
router.patch('/:name', updateProduct);
router.put('/:name', replaceProduct);
router.delete('/bulk', deleteManyProducts);
router.delete('/:name', deleteProduct);


export default router;