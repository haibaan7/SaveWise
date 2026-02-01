require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());


// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/savewise', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Import routes
const userRoutes = require('./routes/user');
const goalRoutes = require('./routes/goal');
const expenseRoutes = require('./routes/expense');
const incomeRoutes = require('./routes/income');
const savingRoutes = require('./routes/saving');

// Use routes
app.use('/api/users', userRoutes);
app.use('/api/goals', goalRoutes);
app.use('/api/expenses', expenseRoutes);
app.use('/api/incomes', incomeRoutes);
app.use('/api/savings', savingRoutes);

const PORT = process.env.PORT || 5000;

app.get('/', (req, res) => {
  res.send('SaveWise backend is running');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
