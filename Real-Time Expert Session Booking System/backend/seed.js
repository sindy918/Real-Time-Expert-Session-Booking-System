require('dotenv').config();
const mongoose = require('mongoose');
const Expert = require('./models/Expert');

const experts = [
    {
        name: "Rahul Sharma",
        category: "Career Mentor",
        experience: 8,
        rating: 4.9,
        description: "Expert in tech career growth and interview prep.",
        profileImage: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul"
    },
    {
        name: "Priya Reddy",
        category: "Fitness Coach",
        experience: 5,
        rating: 4.8,
        description: "Specialized in holistic wellness and strength training.",
        profileImage: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya"
    },
    {
        name: "Amit Patel",
        category: "Coding Expert",
        experience: 10,
        rating: 4.9,
        description: "Full-stack architect with a passion for teaching MERN stack.",
        profileImage: "https://api.dicebear.com/7.x/avataaars/svg?seed=Amit"
    },
    {
        name: "Sneha Kapoor",
        category: "Doctor",
        experience: 12,
        rating: 4.7,
        description: "Experienced pediatrician focusing on child health and nutrition.",
        profileImage: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha"
    },
    {
        name: "Vikram Singh",
        category: "Career Mentor",
        experience: 6,
        rating: 4.5,
        description: "Helping students transition from college to corporate life.",
        profileImage: "https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram"
    },
    {
        name: "Anjali Gupta",
        category: "Coding Expert",
        experience: 4,
        rating: 4.6,
        description: "Data Structures and Algorithms enthusiast.",
        profileImage: "https://api.dicebear.com/7.x/avataaars/svg?seed=Anjali"
    }
];

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        await Expert.deleteMany();
        await Expert.insertMany(experts);
        console.log('Data Seeded Successfully');
        process.exit();
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedData();
