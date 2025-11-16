export const mockResponses = [
  {
    id: 1,
    question: "What are the top programming languages in 2024?",
    description: "Here's a comprehensive analysis of the most popular programming languages based on various metrics including GitHub activity, job postings, and developer surveys.",
    tableData: {
      headers: ["Language", "Popularity %", "Primary Use Case", "Trend"],
      rows: [
        ["JavaScript", "65%", "Web Development", "↑ Stable"],
        ["Python", "62%", "AI/ML & Backend", "↑ Rising"],
        ["Java", "45%", "Enterprise Apps", "→ Stable"],
        ["TypeScript", "42%", "Large-scale Web Apps", "↑ Rising"],
        ["C#", "35%", "Game Dev & Enterprise", "→ Stable"],
        ["Go", "28%", "Cloud & Microservices", "↑ Rising"]
      ]
    }
  },
  {
    id: 2,
    question: "Compare cloud providers",
    description: "A detailed comparison of major cloud service providers based on market share, pricing, and key features. This analysis helps in making informed decisions for cloud infrastructure.",
    tableData: {
      headers: ["Provider", "Market Share", "Starting Price", "Key Strength", "Rating"],
      rows: [
        ["AWS", "32%", "$0.0116/hour", "Comprehensive Services", "4.5/5"],
        ["Azure", "23%", "$0.012/hour", "Enterprise Integration", "4.3/5"],
        ["Google Cloud", "10%", "$0.01/hour", "Data Analytics & AI", "4.4/5"],
        ["DigitalOcean", "2%", "$0.007/hour", "Developer-Friendly", "4.2/5"],
        ["IBM Cloud", "3%", "$0.013/hour", "Hybrid Cloud", "4.0/5"]
      ]
    }
  },
  {
    id: 3,
    question: "Best frontend frameworks in 2024",
    description: "An overview of the leading frontend frameworks, their performance metrics, learning curves, and community support. This helps developers choose the right tool for their projects.",
    tableData: {
      headers: ["Framework", "Downloads/Month", "Learning Curve", "Performance", "Community"],
      rows: [
        ["React", "18M", "Medium", "Excellent", "Very Large"],
        ["Vue.js", "5M", "Easy", "Excellent", "Large"],
        ["Angular", "3M", "Hard", "Good", "Large"],
        ["Svelte", "1.2M", "Easy", "Excellent", "Growing"],
        ["Next.js", "6M", "Medium", "Excellent", "Large"]
      ]
    }
  },
  {
    id: 4,
    question: "Database comparison for web applications",
    description: "A comprehensive comparison of popular database systems, evaluating their performance, scalability, and ideal use cases for modern web applications.",
    tableData: {
      headers: ["Database", "Type", "Best For", "Scalability", "Performance"],
      rows: [
        ["PostgreSQL", "SQL", "Complex Queries", "Vertical", "Excellent"],
        ["MongoDB", "NoSQL", "Flexible Schema", "Horizontal", "Very Good"],
        ["MySQL", "SQL", "Web Applications", "Vertical", "Good"],
        ["Redis", "Key-Value", "Caching", "Horizontal", "Excellent"],
        ["Cassandra", "NoSQL", "Big Data", "Horizontal", "Excellent"]
      ]
    }
  },
  {
    id: 5,
    question: "Top AI tools for developers",
    description: "Explore the latest AI-powered tools that are transforming software development, from code generation to bug detection and testing automation.",
    tableData: {
      headers: ["Tool", "Category", "Free Tier", "Integration", "Rating"],
      rows: [
        ["GitHub Copilot", "Code Generation", "No", "VS Code, JetBrains", "4.6/5"],
        ["ChatGPT", "Assistant", "Yes", "API Available", "4.7/5"],
        ["Tabnine", "Code Completion", "Yes", "Multiple IDEs", "4.3/5"],
        ["CodeWhisperer", "Code Generation", "Yes", "AWS, VS Code", "4.2/5"],
        ["Codeium", "Code Completion", "Yes", "Multiple IDEs", "4.4/5"]
      ]
    }
  },
  {
    id: 6,
    question: "Mobile development frameworks comparison",
    description: "Compare cross-platform mobile development frameworks based on performance, developer experience, and community ecosystem.",
    tableData: {
      headers: ["Framework", "Language", "Performance", "Native Feel", "Popularity"],
      rows: [
        ["React Native", "JavaScript", "Good", "Very Good", "Very High"],
        ["Flutter", "Dart", "Excellent", "Excellent", "High"],
        ["Ionic", "JavaScript", "Fair", "Good", "Medium"],
        ["Xamarin", "C#", "Good", "Very Good", "Medium"],
        ["NativeScript", "JavaScript", "Good", "Excellent", "Low"]
      ]
    }
  }
];

export const getRandomResponse = () => {
  const randomIndex = Math.floor(Math.random() * mockResponses.length);
  return mockResponses[randomIndex];
};

export const getResponseForQuestion = (question) => {
  // Simple keyword matching to return relevant response
  const lowerQuestion = question.toLowerCase();
  
  if (lowerQuestion.includes('language') || lowerQuestion.includes('programming')) {
    return mockResponses[0];
  } else if (lowerQuestion.includes('cloud') || lowerQuestion.includes('aws') || lowerQuestion.includes('azure')) {
    return mockResponses[1];
  } else if (lowerQuestion.includes('framework') || lowerQuestion.includes('react') || lowerQuestion.includes('vue')) {
    return mockResponses[2];
  } else if (lowerQuestion.includes('database') || lowerQuestion.includes('sql')) {
    return mockResponses[3];
  } else if (lowerQuestion.includes('ai') || lowerQuestion.includes('copilot')) {
    return mockResponses[4];
  } else if (lowerQuestion.includes('mobile') || lowerQuestion.includes('app')) {
    return mockResponses[5];
  }
  
  // Default to random response
  return getRandomResponse();
};
