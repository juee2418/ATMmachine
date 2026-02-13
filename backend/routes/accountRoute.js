import { Router } from "express";
const router = Router();
import { createAccount, getAllAccounts, getAccountById, updateAccount, deleteAccount } from '../controller/accountController';

// Create a new account
router.post('/accounts', createAccount);
router.get("/accounts", getAllAccounts);
router.get("/accounts/:id", getAccountById);
router.put("/accounts/:id", updateAccount);
router.delete("/accounts/:id", deleteAccount);

export default router;