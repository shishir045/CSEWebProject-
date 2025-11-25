const express = require('express');
const cors = require('cors');
const { MongoClient } = require('mongodb');
const app = express();

app.use(cors());
app.use(express.json());

// ⬇️ PASTE YOUR MONGODB CONNECTION STRING HERE ⬇️
const uri = 'mongodb+srv://admin123:Pass1234@cluster0.qzyaaix.mongodb.net/legalAidDB?appName=Cluster0';

// Replace <password> with your actual password

const client = new MongoClient(uri);

let db, queriesCollection, appointmentsCollection, lawyersCollection;

// Initial lawyers data
const initialLawyers = [
    {
        _id: '1',
        name: 'Adv. Rajesh Kumar',
        email: 'rajesh@example.com',
        phone: '9876543210',
        specialization: 'Consumer Rights & Civil Law',
        experience: 15,
        bio: 'Expert in consumer protection',
        isVerified: true
    },
    {
        _id: '2',
        name: 'Adv. Priya Sharma',
        email: 'priya@example.com',
        phone: '9876543211',
        specialization: "Women's Rights & Family Law",
        experience: 12,
        bio: 'Specialized in family law',
        isVerified: true
    },
    {
        _id: '3',
        name: 'Adv. Amit Patel',
        email: 'amit@example.com',
        phone: '9876543212',
        specialization: 'Cybercrime & IT Law',
        experience: 10,
        bio: 'Handling cybercrimes',
        isVerified: true
    },
    {
        _id: '4',
        name: 'Adv. Meera Reddy',
        email: 'meera@example.com',
        phone: '9876543213',
        specialization: 'Property & Real Estate Law',
        experience: 18,
        bio: 'Property law specialist',
        isVerified: true
    },
    {
        _id: '5',
        name: 'Adv. Vikram Singh',
        email: 'vikram@example.com',
        phone: '9876543214',
        specialization: 'Criminal Law & Legal Aid',
        experience: 20,
        bio: 'Criminal defense expert',
        isVerified: true
    },
    {
        _id: '6',
        name: 'Adv. Anjali Desai',
        email: 'anjali@example.com',
        phone: '9876543215',
        specialization: 'Labor & Employment Law',
        experience: 14,
        bio: 'Employment rights advocate',
        isVerified: true
    },
    {
        _id: '7',
        name: 'Adv. Karan Malhotra',
        email: 'karan@example.com',
        phone: '9876543216',
        specialization: 'Corporate & Business Law',
        experience: 16,
        bio: 'Corporate legal consultant',
        isVerified: true
    },
    {
        _id: '8',
        name: 'Adv. Sneha Iyer',
        email: 'sneha@example.com',
        phone: '9876543217',
        specialization: 'Immigration & Visa Law',
        experience: 8,
        bio: 'Immigration specialist',
        isVerified: true
    },
    {
        _id: '9',
        name: 'Adv. Rohit Verma',
        email: 'rohit@example.com',
        phone: '9876543218',
        specialization: 'Tax & Financial Law',
        experience: 13,
        bio: 'Tax law expert',
        isVerified: true
    }
];

// Connect to MongoDB
async function connectDB() {
    try {
        await client.connect();
        console.log('✅ Connected to MongoDB!');
        
        db = client.db('legalAidDB');
        queriesCollection = db.collection('queries');
        appointmentsCollection = db.collection('appointments');
        lawyersCollection = db.collection('lawyers');
        
        // Insert initial lawyers if collection is empty
        const lawyerCount = await lawyersCollection.countDocuments();
        if (lawyerCount === 0) {
            await lawyersCollection.insertMany(initialLawyers);
            console.log('✅ Initial lawyers data loaded');
        }
    } catch (error) {
        console.error('❌ MongoDB connection error:', error);
    }
}

connectDB();

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Backend working!' });
});

// Get all lawyers
app.get('/api/lawyers', async (req, res) => {
    try {
        const lawyers = await lawyersCollection.find({}).toArray();
        console.log('✓ Lawyers list requested');
        res.json({ lawyers, count: lawyers.length });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Submit legal query (POST)
app.post('/api/queries', async (req, res) => {
    try {
        const query = {
            ...req.body,
            _id: Date.now().toString(),
            status: 'pending',
            createdAt: new Date()
        };
        await queriesCollection.insertOne(query);
        console.log('✓ Query received from:', query.name, '-', query.issueType);
        res.status(201).json({ 
            message: 'Query submitted successfully', 
            queryId: query._id 
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get all queries (GET - for admin)
app.get('/api/queries', async (req, res) => {
    try {
        const queries = await queriesCollection.find({}).toArray();
        console.log('✓ Admin viewing queries - Total:', queries.length);
        res.json({ queries, count: queries.length });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Book appointment (POST)
app.post('/api/appointments', async (req, res) => {
    try {
        const appointment = {
            ...req.body,
            _id: Date.now().toString(),
            status: 'scheduled',
            createdAt: new Date()
        };
        await appointmentsCollection.insertOne(appointment);
        console.log('✓ Appointment booked for:', appointment.date, appointment.time);
        res.status(201).json({ 
            message: 'Appointment booked successfully', 
            appointment 
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get all appointments (GET - for admin)
app.get('/api/appointments', async (req, res) => {
    try {
        const appointments = await appointmentsCollection.find({}).toArray();
        console.log('✓ Admin viewing appointments - Total:', appointments.length);
        res.json({ appointments, count: appointments.length });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log('========================================');
    console.log('🚀 Backend is RUNNING!');
    console.log('📍 URL: http://localhost:5000');
    console.log('✅ MongoDB connected');
    console.log('========================================');
});
