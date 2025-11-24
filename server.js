const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Fake database (stored in memory)
let queries = [];
let appointments = [];
let lawyers = [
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
    // NEW LAWYERS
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

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Backend working!' });
});

// Get all lawyers
app.get('/api/lawyers', (req, res) => {
    console.log('✓ Lawyers list requested');
    res.json({ lawyers, count: lawyers.length });
});

// Submit legal query (POST)
app.post('/api/queries', (req, res) => {
    const query = {
        ...req.body,
        _id: Date.now().toString(),
        status: 'pending',
        createdAt: new Date()
    };
    queries.push(query);
    console.log('✓ Query received from:', query.name, '-', query.issueType);
    res.status(201).json({ 
        message: 'Query submitted successfully', 
        queryId: query._id 
    });
});

// Get all queries (GET - for admin)
app.get('/api/queries', (req, res) => {
    console.log('✓ Admin viewing queries - Total:', queries.length);
    res.json({ queries, count: queries.length });
});

// Book appointment (POST)
app.post('/api/appointments', (req, res) => {
    const appointment = {
        ...req.body,
        _id: Date.now().toString(),
        status: 'scheduled',
        createdAt: new Date()
    };
    appointments.push(appointment);
    console.log('✓ Appointment booked for:', appointment.date, appointment.time);
    res.status(201).json({ 
        message: 'Appointment booked successfully', 
        appointment 
    });
});

// Get all appointments (GET - for admin)
app.get('/api/appointments', (req, res) => {
    console.log('✓ Admin viewing appointments - Total:', appointments.length);
    res.json({ appointments, count: appointments.length });
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log('========================================');
    console.log('🚀 Backend is RUNNING!');
    console.log('📍 URL: http://localhost:5000');
    console.log('✅ ' + lawyers.length + ' lawyers available');
    console.log('========================================');
});
