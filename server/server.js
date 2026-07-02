import express from 'express' 
import 'dotenv/config' 
import cors from 'cors' 
import connectDB from './configs/db.js'
import userRouter from './routes/UserRoutes.js'
import chateRouter from './routes/ChatRoutes.js'
import messageRouter from './routes/MessageRoutes.js'
import creditsRouter from './routes/CreditRoutes.js'
import { stripeWebhooks } from './controllers/Webhooks.js'

const app = express()

await connectDB()

// Stripe Webhooks

app.post('/api/stripe', express.raw({type:'application/json'}),stripeWebhooks)

// MiddleWare 
app.use(cors())
app.use(express.json())

// routes

app.get('/', (req, res) => res.send('server Live hai bhaiya !'))
app.use('/api/user' , userRouter)
app.use('/api/chat' , chateRouter)
app.use('/api/message' , messageRouter)
app.use('/api/credits' , creditsRouter)


const PORT = process.env.PORT || 5000 ;

app.listen(PORT, ()=>{
console.log(`Server running on port ${PORT}`);
})