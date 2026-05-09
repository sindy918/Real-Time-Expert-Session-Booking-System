const experts = [
    {
        _id: "663c7b2e1f4b3c2a8c123451",
        name: "Rahul Sharma",
        category: "Career Mentor",
        experience: 8,
        rating: 4.9,
        description: "Expert in tech career growth and interview prep.",
        profileImage: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul",
        createdAt: new Date().toISOString()
    },
    {
        _id: "663c7b2e1f4b3c2a8c123452",
        name: "Priya Reddy",
        category: "Fitness Coach",
        experience: 5,
        rating: 4.8,
        description: "Specialized in holistic wellness and strength training.",
        profileImage: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya",
        createdAt: new Date().toISOString()
    },
    {
        _id: "663c7b2e1f4b3c2a8c123453",
        name: "Amit Patel",
        category: "Coding Expert",
        experience: 10,
        rating: 4.9,
        description: "Full-stack architect with a passion for teaching MERN stack.",
        profileImage: "https://api.dicebear.com/7.x/avataaars/svg?seed=Amit",
        createdAt: new Date().toISOString()
    },
    {
        _id: "663c7b2e1f4b3c2a8c123454",
        name: "Sneha Kapoor",
        category: "Doctor",
        experience: 12,
        rating: 4.7,
        description: "Experienced pediatrician focusing on child health and nutrition.",
        profileImage: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha",
        createdAt: new Date().toISOString()
    },
    {
        _id: "663c7b2e1f4b3c2a8c123455",
        name: "Vikram Singh",
        category: "Career Mentor",
        experience: 6,
        rating: 4.5,
        description: "Helping students transition from college to corporate life.",
        profileImage: "https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram",
        createdAt: new Date().toISOString()
    },
    {
        _id: "663c7b2e1f4b3c2a8c123456",
        name: "Anjali Gupta",
        category: "Coding Expert",
        experience: 4,
        rating: 4.6,
        description: "Data Structures and Algorithms enthusiast.",
        profileImage: "https://api.dicebear.com/7.x/avataaars/svg?seed=Anjali",
        createdAt: new Date().toISOString()
    }
];

let bookings = [];

module.exports = { experts, bookings };
