const sampleInterviewReport = {
  title: "Full Stack Developer",

  jobDescription: `
We are looking for a Full Stack Developer with experience in React.js,
Node.js, Express.js, MongoDB, and REST API development.

The candidate should understand authentication, database design,
API integration, asynchronous JavaScript, and responsive UI development.
Experience with Redis, Docker, and cloud deployment is a plus.
  `,

  selfDescription: `
I am a Full Stack Developer with hands-on experience building
web applications using React.js, Node.js, Express.js, and MongoDB.
I have worked on REST APIs, authentication, database integration,
and real-time application features. I enjoy solving backend
problems and building scalable software applications.
  `,

  resume: `
Alex Morgan
Full Stack Developer

Technical Skills:
JavaScript, React.js, Node.js, Express.js, MongoDB,
Redis, HTML, CSS, Tailwind CSS, Git, REST APIs.

Projects:
1. Task Management Platform
Built a full-stack task management application with authentication,
CRUD operations, and responsive dashboards.

2. E-commerce Application
Developed product APIs, shopping cart functionality,
and MongoDB-based data management.

Experience:
Open-source contributions and personal full-stack projects.
  `,

  matchScore: 82,

  technicalQuestions: [
    {
      question: "What is the difference between authentication and authorization?",
      intention: "Evaluate understanding of application security and access control.",
      answer: "Authentication verifies who the user is, while authorization determines what resources the authenticated user can access. For example, login verifies identity, while role-based middleware checks whether the user can access an admin route."
    },
    {
      question: "How does the Node.js event loop work?",
      intention: "Evaluate knowledge of asynchronous JavaScript and Node.js internals.",
      answer: "The Node.js event loop enables non-blocking I/O operations. It coordinates callbacks through phases such as timers, poll, and check, allowing Node.js to handle multiple asynchronous operations efficiently."
    },
    {
      question: "How would you optimize a slow MongoDB query?",
      intention: "Assess database optimization and troubleshooting skills.",
      answer: "I would inspect the query using explain(), identify collection scans, create suitable indexes, limit returned fields, optimize filtering, and review schema design."
    }
  ],

  behavioralQuestions: [
    {
      question: "Tell me about a challenging bug you solved in a project.",
      intention: "Evaluate problem-solving ability and debugging methodology.",
      answer: "While developing a task management application, I faced an issue where updates were not reflected correctly in the UI. I inspected the API response, checked the React state update logic, identified the incorrect state handling, and fixed the issue. This improved my debugging and troubleshooting skills."
    },
    {
      question: "How do you handle feedback during code reviews?",
      intention: "Assess communication, teamwork, and willingness to improve.",
      answer: "I carefully review the feedback, understand the suggested improvements, make the necessary changes, and test my implementation before submitting the updated code."
    }
  ],

  skillGaps: [
    {
      skill: "System Design",
      severity: "medium"
    },
    {
      skill: "Docker and Containerization",
      severity: "low"
    },
    {
      skill: "Advanced Database Optimization",
      severity: "medium"
    }
  ],

  preparationPlan: [
    {
      day: 1,
      focus: "Full Stack Developer Interview Preparation",
      tasks: [
        "Revise JavaScript fundamentals, closures, promises, and async/await.",
        "Practice React hooks, component lifecycle, and state management.",
        "Revise Node.js event loop, Express middleware, and REST API design.",
        "Practice MongoDB indexing, aggregation, and database relationships.",
        "Prepare explanations of two major full-stack projects.",
        "Complete one technical mock interview and review weak areas."
      ]
    }
  ]
};