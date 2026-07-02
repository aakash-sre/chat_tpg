import express from 'express'
import { createChat, deleteChat, getChat } from '../controllers/ChatController.js';
import { protect } from '../middlewares/auth.js';

const chateRouter =  express.Router();


chateRouter.get('/create', protect, createChat)
chateRouter.get('/get', protect, getChat)
chateRouter.post('/delete', protect, deleteChat )

export default chateRouter;