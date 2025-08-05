// my-sensia-backend/server.cjs

const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose'); // Import Mongoose

const app = express();
const port = 3001;

// --- MongoDB Connection ---
// REPLACE THIS WITH YOUR ACTUAL MONGODB ATLAS CONNECTION STRING
const MONGODB_URI = "mongodb+srv://anushkavish20044:<woodlsuser@123>@cluster0.zkiydi9.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"

mongoose.connect(MONGODB_URI, {
    // useNewUrlParser: true, // Deprecated in Mongoose 6+
    // useUnifiedTopology: true, // Deprecated in Mongoose 6+
    dbName: 'woodls_db' // You can name your database anything, e.g., 'woodls_db'
})
.then(() => console.log('[BACKEND LOG] Connected to MongoDB Atlas!'))
.catch(err => console.error('[BACKEND LOG] MongoDB connection error:', err));

// --- Define User Schema (Blueprint for User Documents) ---
const userSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true }, // Email must be unique
    passwordHash: { type: String, required: true },
    // You can add more fields here like name, createdAt, etc.
}, { timestamps: true }); // Automatically add createdAt and updatedAt fields

const User = mongoose.model('User', userSchema); // Create a Mongoose Model for 'users' collection

// --- Middleware ---
app.use(cors());
app.use(bodyParser.json());

// --- API Endpoints ---

app.get('/', (req, res) => {
    res.send('My woodls backend is running! 🎉');
});

app.post('/demo-request', (req, res) => {
    const { email } = req.body;
    if (!email) {
        return res.status(400).json({ success: false, message: 'Email is required.' });
    }
    const timestamp = new Date().toISOString();
    const dataToSave = `Timestamp: ${timestamp}, Email: ${email}\n`;
    fs.appendFile('demo-emails.txt', dataToSave, (err) => {
        if (err) {
            console.error('Failed to save demo email:', err);
            return res.status(500).json({ success: false, message: 'Failed to process demo request.' });
        }
        console.log(`[BACKEND LOG] Demo request received: ${email}`);
        res.status(200).json({ success: true, message: 'Demo request received successfully! We will contact you soon.' });
    });
});

// --- Updated: User Signup Endpoint (uses MongoDB) ---
app.post('/signup', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Email and password are required.' });
    }

    try {
        // Check if user already exists in MongoDB
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ success: false, message: 'User with this email already exists.' });
        }

        // Hash the password
        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        // Create a new User document and save to MongoDB
        const newUser = new User({ email, passwordHash });
        await newUser.save();

        console.log(`[BACKEND LOG] New user signed up and saved to DB: ${email}`);
        res.status(201).json({ success: true, message: 'Account created successfully! You can now log in.' });
    } catch (error) {
        console.error('Error during signup:', error);
        res.status(500).json({ success: false, message: 'Server error during signup.' });
    }
});

// --- Updated: User Login Endpoint (uses MongoDB) ---
app.post('/login', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Email and password are required.' });
    }

    try {
        // Find the user in MongoDB
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ success: false, message: 'Invalid credentials.' });
        }

        // Compare the provided password with the stored hashed password
        const isMatch = await bcrypt.compare(password, user.passwordHash);

        if (isMatch) {
            console.log(`[BACKEND LOG] User logged in: ${email}`);
            // In a real app, you would generate and send a JWT token here
            res.status(200).json({ success: true, message: 'Logged in successfully!', user: { email: user.email } });
        } else {
            res.status(401).json({ success: false, message: 'Invalid credentials.' });
        }
    } catch (error) {
        console.error('Error during login:', error);
        res.status(500).json({ success: false, message: 'Server error during login.' });
    }
});

// --- Start the Backend Server ---
app.listen(port, () => {
    console.log(`Backend server is listening on port ${port}`);
});