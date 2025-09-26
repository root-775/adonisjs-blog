import { BaseSeeder } from '@adonisjs/lucid/seeders'
import Category from '#models/category'
import Tag from '#models/tag'
import Blog from '#models/blog'
import User from '#models/user'
import Hash from '@adonisjs/core/services/hash'

export default class extends BaseSeeder {
  async run() {
    /**
     * 🌟 Step 1: Seed Users
     */
    const users = await User.createMany([
      {
        fullName: 'Admin User',
        email: 'admin@example.com',
        password: await Hash.make('password123'),
        role: 'admin',
      },
      {
        fullName: 'Editor User',
        email: 'editor@example.com',
        password: await Hash.make('password123'),
        role: 'editor',
      },
      {
        fullName: 'Reader User',
        email: 'reader@example.com',
        password: await Hash.make('password123'),
        role: 'reader',
      },
    ])

    /**
     * 🌟 Step 2: Seed Categories
     */
    const categories = await Category.createMany([
      { name: 'Technology', slug: 'technology' },
      { name: 'Lifestyle', slug: 'lifestyle' },
      { name: 'Business', slug: 'business' },
      { name: 'Travel', slug: 'travel' },
    ])

    /**
     * 🌟 Step 3: Seed Tags
     */
    const tags = await Tag.createMany([
      { name: 'JavaScript', slug: 'javascript' },
      { name: 'NodeJS', slug: 'nodejs' },
      { name: 'React', slug: 'react' },
      { name: 'AdonisJS', slug: 'adonisjs' },
      { name: 'Productivity', slug: 'productivity' },
    ])

    /**
     * 🌟 Step 4: Seed Blogs
     */
    const blogs = await Blog.createMany([
      {
        title: 'Getting Started with AdonisJS 6',
        slug: 'getting-started-with-adonisjs-6',
        content:
          'AdonisJS is a powerful Node.js framework that makes building full-stack apps simple...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'technology')?.id || null,
        excerpt: 'Learn the basics of AdonisJS 6 in this beginner-friendly guide.',
        metaTitle: 'AdonisJS 6 Tutorial',
        metaDescription: 'Step-by-step tutorial for building with AdonisJS 6.',
      },
      {
        title: '10 Productivity Hacks for Developers',
        slug: '10-productivity-hacks-for-developers',
        content: 'Staying productive as a developer can be tough. Here are 10 practical tips...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'lifestyle')?.id || null,
        excerpt: 'Boost your productivity with these proven tips for developers.',
        metaTitle: 'Developer Productivity Hacks',
        metaDescription: 'Improve efficiency with these productivity tips for programmers.',
      },
      {
        title: 'Mastering React Hooks in 2025',
        slug: 'mastering-react-hooks-2025',
        content: 'React Hooks have transformed how we build components. This guide covers...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'technology')?.id || null,
        excerpt: 'A deep dive into using React Hooks effectively in modern applications.',
        metaTitle: 'React Hooks Guide 2025',
        metaDescription: 'Learn to master React Hooks with this comprehensive guide.',
      },
      {
        title: 'Top 5 Node.js Best Practices',
        slug: 'top-5-nodejs-best-practices',
        content: 'Building scalable Node.js applications requires following best practices...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'technology')?.id || null,
        excerpt: 'Discover the top 5 best practices for Node.js development.',
        metaTitle: 'Node.js Best Practices',
        metaDescription: 'Essential tips for building robust Node.js applications.',
      },
      {
        title: 'Why Minimalism Boosts Productivity',
        slug: 'minimalism-boosts-productivity',
        content: 'Minimalism can transform your workspace and mindset for better productivity...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'lifestyle')?.id || null,
        excerpt: 'Learn how minimalism can enhance your daily productivity.',
        metaTitle: 'Minimalism for Productivity',
        metaDescription: 'Explore how minimalism leads to better focus and efficiency.',
      },
      {
        title: 'Scaling Your Startup with Technology',
        slug: 'scaling-startup-technology',
        content: 'Technology is key to scaling startups efficiently. This article explores...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'business')?.id || null,
        excerpt: 'Tips for leveraging technology to scale your startup.',
        metaTitle: 'Scale Startups with Tech',
        metaDescription: 'How to use technology to grow your startup effectively.',
      },
      {
        title: 'Exploring Japan: A Travel Guide',
        slug: 'exploring-japan-travel-guide',
        content: 'Japan offers a unique blend of tradition and modernity. Plan your trip...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'travel')?.id || null,
        excerpt: 'A comprehensive guide to exploring Japan’s culture and cities.',
        metaTitle: 'Japan Travel Guide',
        metaDescription: 'Plan your perfect trip to Japan with this guide.',
      },
      {
        title: 'Building REST APIs with AdonisJS',
        slug: 'building-rest-apis-adonisjs',
        content: 'AdonisJS simplifies REST API development with its robust features...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'technology')?.id || null,
        excerpt: 'Learn to build REST APIs with AdonisJS in this tutorial.',
        metaTitle: 'AdonisJS REST API Guide',
        metaDescription: 'Step-by-step guide to creating REST APIs with AdonisJS.',
      },
      {
        title: 'Work-Life Balance for Developers',
        slug: 'work-life-balance-developers',
        content: 'Balancing coding and personal life is crucial for long-term success...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'lifestyle')?.id || null,
        excerpt: 'Tips to achieve work-life balance as a developer.',
        metaTitle: 'Developer Work-Life Balance',
        metaDescription: 'How developers can maintain a healthy work-life balance.',
      },
      {
        title: 'SEO Strategies for Small Businesses',
        slug: 'seo-strategies-small-businesses',
        content: 'Effective SEO can drive growth for small businesses. Learn key strategies...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'business')?.id || null,
        excerpt: 'Boost your business with these SEO strategies.',
        metaTitle: 'SEO for Small Businesses',
        metaDescription: 'Learn SEO techniques to grow your small business.',
      },
      {
        title: 'Top 10 European Travel Destinations',
        slug: 'top-10-european-travel-destinations',
        content: 'Europe is full of breathtaking destinations. Here are the top 10...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'travel')?.id || null,
        excerpt: 'Discover the top 10 must-visit places in Europe.',
        metaTitle: 'Top European Destinations',
        metaDescription: 'Explore the best travel spots in Europe for 2025.',
      },
      {
        title: 'Introduction to TypeScript',
        slug: 'introduction-to-typescript',
        content: 'TypeScript adds types to JavaScript, making it more robust...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'technology')?.id || null,
        excerpt: 'A beginner’s guide to getting started with TypeScript.',
        metaTitle: 'TypeScript Introduction',
        metaDescription: 'Learn the basics of TypeScript in this guide.',
      },
      {
        title: 'Debugging JavaScript Like a Pro',
        slug: 'debugging-javascript-pro',
        content: 'Debugging JavaScript can be challenging. Here are pro tips...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'technology')?.id || null,
        excerpt: 'Master JavaScript debugging with these techniques.',
        metaTitle: 'JavaScript Debugging Guide',
        metaDescription: 'Learn advanced JavaScript debugging techniques.',
      },
      {
        title: 'Healthy Habits for Remote Workers',
        slug: 'healthy-habits-remote-workers',
        content: 'Remote work requires discipline. Adopt these healthy habits...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'lifestyle')?.id || null,
        excerpt: 'Stay healthy while working remotely with these tips.',
        metaTitle: 'Remote Work Health Tips',
        metaDescription: 'Healthy habits for remote workers to stay productive.',
      },
      {
        title: 'Digital Marketing Trends for 2025',
        slug: 'digital-marketing-trends-2025',
        content: 'Stay ahead with the latest digital marketing trends...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'business')?.id || null,
        excerpt: 'Explore the top digital marketing trends for 2025.',
        metaTitle: '2025 Marketing Trends',
        metaDescription: 'Key digital marketing trends to watch in 2025.',
      },
      {
        title: 'Backpacking Through Southeast Asia',
        slug: 'backpacking-southeast-asia',
        content: 'Southeast Asia is a backpacker’s paradise. Plan your adventure...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'travel')?.id || null,
        excerpt: 'A guide to backpacking through Southeast Asia.',
        metaTitle: 'Southeast Asia Backpacking',
        metaDescription: 'Tips for an unforgettable Southeast Asia adventure.',
      },
      {
        title: 'GraphQL vs REST: Which to Choose?',
        slug: 'graphql-vs-rest',
        content: 'GraphQL and REST are popular API approaches. Compare them...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'technology')?.id || null,
        excerpt: 'Understand the differences between GraphQL and REST.',
        metaTitle: 'GraphQL vs REST Comparison',
        metaDescription: 'Choose between GraphQL and REST for your API.',
      },
      {
        title: 'Mindfulness for Stress Relief',
        slug: 'mindfulness-stress-relief',
        content: 'Mindfulness can reduce stress and improve focus. Learn how...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'lifestyle')?.id || null,
        excerpt: 'Discover mindfulness techniques for stress relief.',
        metaTitle: 'Mindfulness Guide',
        metaDescription: 'Learn mindfulness to reduce stress and improve focus.',
      },
      {
        title: 'Bootstrapping Your Startup',
        slug: 'bootstrapping-your-startup',
        content: 'Bootstrapping can be tough but rewarding. Here’s how...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'business')?.id || null,
        excerpt: 'Tips for bootstrapping your startup successfully.',
        metaTitle: 'Bootstrapping Guide',
        metaDescription: 'How to bootstrap your startup on a budget.',
      },
      {
        title: 'Top 5 Hidden Gems in South America',
        slug: 'hidden-gems-south-america',
        content: 'Discover lesser-known destinations in South America...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'travel')?.id || null,
        excerpt: 'Explore hidden travel gems in South America.',
        metaTitle: 'South America Hidden Gems',
        metaDescription: 'Top 5 hidden destinations in South America.',
      },
      {
        title: 'Building Microservices with Node.js',
        slug: 'building-microservices-nodejs',
        content: 'Microservices architecture is powerful. Learn to build them with Node.js...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'technology')?.id || null,
        excerpt: 'A guide to building microservices with Node.js.',
        metaTitle: 'Node.js Microservices Guide',
        metaDescription: 'Learn to build microservices using Node.js.',
      },
      {
        title: 'Time Management Tips for Freelancers',
        slug: 'time-management-freelancers',
        content: 'Freelancers need strong time management skills. Here’s how...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'lifestyle')?.id || null,
        excerpt: 'Effective time management tips for freelancers.',
        metaTitle: 'Freelancer Time Management',
        metaDescription: 'Boost productivity with these freelancer time tips.',
      },
      {
        title: 'How to Pitch to Investors',
        slug: 'how-to-pitch-to-investors',
        content: 'A great pitch can secure funding. Learn the key elements...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'business')?.id || null,
        excerpt: 'Learn how to create a winning investor pitch.',
        metaTitle: 'Investor Pitch Guide',
        metaDescription: 'Tips for pitching your startup to investors.',
      },
      {
        title: 'Solo Travel Tips for Beginners',
        slug: 'solo-travel-tips-beginners',
        content: 'Solo travel is rewarding but requires preparation. Start here...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'travel')?.id || null,
        excerpt: 'Essential tips for first-time solo travelers.',
        metaTitle: 'Solo Travel Guide',
        metaDescription: 'Beginner’s guide to safe and fun solo travel.',
      },
      {
        title: 'Optimizing Node.js Performance',
        slug: 'optimizing-nodejs-performance',
        content: 'Performance is critical for Node.js apps. Learn optimization techniques...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'technology')?.id || null,
        excerpt: 'Boost your Node.js app’s performance with these tips.',
        metaTitle: 'Node.js Performance Guide',
        metaDescription: 'Optimize Node.js applications for better performance.',
      },
      {
        title: 'Morning Routines for Success',
        slug: 'morning-routines-success',
        content: 'A strong morning routine sets the tone for your day...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'lifestyle')?.id || null,
        excerpt: 'Build a morning routine for success and productivity.',
        metaTitle: 'Morning Routine Tips',
        metaDescription: 'How to create a morning routine for success.',
      },
      {
        title: 'Financial Planning for Startups',
        slug: 'financial-planning-startups',
        content: 'Financial planning is critical for startup success. Learn how...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'business')?.id || null,
        excerpt: 'Key financial planning tips for startups.',
        metaTitle: 'Startup Financial Planning',
        metaDescription: 'Guide to financial planning for new businesses.',
      },
      {
        title: 'Best Beaches in the Caribbean',
        slug: 'best-beaches-caribbean',
        content: 'The Caribbean is home to stunning beaches. Discover the best...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'travel')?.id || null,
        excerpt: 'Explore the top beaches in the Caribbean.',
        metaTitle: 'Caribbean Beach Guide',
        metaDescription: 'Best beaches to visit in the Caribbean.',
      },
      {
        title: 'Introduction to Serverless Computing',
        slug: 'introduction-serverless-computing',
        content: 'Serverless computing simplifies development. Learn the basics...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'technology')?.id || null,
        excerpt: 'A beginner’s guide to serverless computing.',
        metaTitle: 'Serverless Computing Guide',
        metaDescription: 'Learn the basics of serverless computing.',
      },
      {
        title: 'How to Stay Motivated as a Developer',
        slug: 'stay-motivated-developer',
        content: 'Staying motivated in coding can be tough. Here’s how...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'lifestyle')?.id || null,
        excerpt: 'Tips to stay motivated as a software developer.',
        metaTitle: 'Developer Motivation Tips',
        metaDescription: 'How to stay motivated in your coding career.',
      },
      {
        title: 'Branding for Small Businesses',
        slug: 'branding-small-businesses',
        content: 'Strong branding sets your business apart. Learn key strategies...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'business')?.id || null,
        excerpt: 'Build a strong brand for your small business.',
        metaTitle: 'Small Business Branding',
        metaDescription: 'Effective branding strategies for small businesses.',
      },
      {
        title: 'Top 5 African Safari Destinations',
        slug: 'top-5-african-safari-destinations',
        content: 'Africa offers incredible safari experiences. Discover the best...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'travel')?.id || null,
        excerpt: 'Explore the top 5 African safari destinations.',
        metaTitle: 'African Safari Guide',
        metaDescription: 'Best places for an African safari adventure.',
      },
      {
        title: 'Building Real-Time Apps with WebSockets',
        slug: 'realtime-apps-websockets',
        content: 'WebSockets enable real-time apps. Learn how to use them...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'technology')?.id || null,
        excerpt: 'Guide to building real-time apps with WebSockets.',
        metaTitle: 'WebSockets Real-Time Guide',
        metaDescription: 'Learn to build real-time apps with WebSockets.',
      },
      {
        title: 'Adopting a Growth Mindset',
        slug: 'adopting-growth-mindset',
        content: 'A growth mindset can transform your life. Learn how...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'lifestyle')?.id || null,
        excerpt: 'Discover the power of a growth mindset.',
        metaTitle: 'Growth Mindset Guide',
        metaDescription: 'How to adopt a growth mindset for success.',
      },
      {
        title: 'Customer Retention Strategies',
        slug: 'customer-retention-strategies',
        content: 'Retaining customers is key to business growth. Learn how...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'business')?.id || null,
        excerpt: 'Effective strategies for customer retention.',
        metaTitle: 'Customer Retention Guide',
        metaDescription: 'How to retain customers for business growth.',
      },
      {
        title: 'Cultural Experiences in India',
        slug: 'cultural-experiences-india',
        content: 'India is rich in culture and history. Explore top experiences...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'travel')?.id || null,
        excerpt: 'Discover cultural experiences in India.',
        metaTitle: 'India Cultural Guide',
        metaDescription: 'Top cultural experiences to explore in India.',
      },
      {
        title: 'Unit Testing in JavaScript',
        slug: 'unit-testing-javascript',
        content: 'Unit testing ensures robust code. Learn JavaScript testing...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'technology')?.id || null,
        excerpt: 'Guide to unit testing in JavaScript.',
        metaTitle: 'JavaScript Unit Testing',
        metaDescription: 'Learn unit testing for JavaScript applications.',
      },
      {
        title: 'Managing Burnout in Tech',
        slug: 'managing-burnout-tech',
        content: 'Burnout is common in tech. Learn to manage it...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'lifestyle')?.id || null,
        excerpt: 'Tips to prevent and manage burnout in tech.',
        metaTitle: 'Tech Burnout Guide',
        metaDescription: 'How to manage burnout in the tech industry.',
      },
      {
        title: 'E-commerce Trends for 2025',
        slug: 'ecommerce-trends-2025',
        content: 'E-commerce is evolving rapidly. Stay ahead with these trends...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'business')?.id || null,
        excerpt: 'Top e-commerce trends to watch in 2025.',
        metaTitle: '2025 E-commerce Trends',
        metaDescription: 'Key trends shaping e-commerce in 2025.',
      },
      {
        title: 'Adventure Travel in New Zealand',
        slug: 'adventure-travel-new-zealand',
        content: 'New Zealand is an adventure lover’s dream. Plan your trip...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'travel')?.id || null,
        excerpt: 'Guide to adventure travel in New Zealand.',
        metaTitle: 'New Zealand Adventure Guide',
        metaDescription: 'Top adventure activities in New Zealand.',
      },
      {
        title: 'Securing Your Node.js Applications',
        slug: 'securing-nodejs-applications',
        content: 'Security is critical for Node.js apps. Learn best practices...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'technology')?.id || null,
        excerpt: 'Guide to securing your Node.js applications.',
        metaTitle: 'Node.js Security Guide',
        metaDescription: 'Best practices for securing Node.js apps.',
      },
      {
        title: 'Building Resilience in Life',
        slug: 'building-resilience-life',
        content: 'Resilience helps you overcome challenges. Learn how...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'lifestyle')?.id || null,
        excerpt: 'Tips for building resilience in daily life.',
        metaTitle: 'Resilience Guide',
        metaDescription: 'How to build resilience for a stronger life.',
      },
      {
        title: 'Scaling E-commerce with Technology',
        slug: 'scaling-ecommerce-technology',
        content: 'Technology can supercharge your e-commerce business...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'business')?.id || null,
        excerpt: 'How to scale your e-commerce business with tech.',
        metaTitle: 'E-commerce Scaling Guide',
        metaDescription: 'Use technology to grow your e-commerce business.',
      },
      {
        title: 'Exploring Iceland’s Natural Wonders',
        slug: 'exploring-iceland-natural-wonders',
        content: 'Iceland’s landscapes are breathtaking. Plan your trip...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'travel')?.id || null,
        excerpt: 'Discover Iceland’s natural wonders.',
        metaTitle: 'Iceland Travel Guide',
        metaDescription: 'Explore Iceland’s stunning natural landscapes.',
      },
      {
        title: 'Introduction to CI/CD Pipelines',
        slug: 'introduction-cicd-pipelines',
        content: 'CI/CD pipelines streamline development. Learn the basics...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'technology')?.id || null,
        excerpt: 'Guide to setting up CI/CD pipelines.',
        metaTitle: 'CI/CD Pipeline Guide',
        metaDescription: 'Learn to set up CI/CD pipelines for development.',
      },
      {
        title: 'Healthy Eating for Busy Professionals',
        slug: 'healthy-eating-busy-professionals',
        content: 'Eating healthy with a busy schedule is possible...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'lifestyle')?.id || null,
        excerpt: 'Tips for healthy eating for busy professionals.',
        metaTitle: 'Healthy Eating Guide',
        metaDescription: 'How busy professionals can eat healthy.',
      },
      {
        title: 'Effective Social Media Marketing',
        slug: 'effective-social-media-marketing',
        content: 'Social media is key for businesses. Learn effective strategies...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'business')?.id || null,
        excerpt: 'Boost your business with social media marketing.',
        metaTitle: 'Social Media Marketing Guide',
        metaDescription: 'Effective social media strategies for businesses.',
      },
      {
        title: 'Top 5 Asian Cultural Festivals',
        slug: 'top-5-asian-cultural-festivals',
        content: 'Asia’s cultural festivals are vibrant. Discover the top 5...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'travel')?.id || null,
        excerpt: 'Explore Asia’s top cultural festivals.',
        metaTitle: 'Asian Festival Guide',
        metaDescription: 'Top 5 cultural festivals to experience in Asia.',
      },
      {
        title: 'Building Scalable React Apps',
        slug: 'building-scalable-react-apps',
        content: 'Scalability is key for React apps. Learn best practices...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'technology')?.id || null,
        excerpt: 'Guide to building scalable React applications.',
        metaTitle: 'Scalable React Guide',
        metaDescription: 'Best practices for scalable React apps.',
      },
      {
        title: 'Balancing Fitness and Work',
        slug: 'balancing-fitness-work',
        content: 'Staying fit while working is challenging but doable...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'lifestyle')?.id || null,
        excerpt: 'Tips for balancing fitness and work life.',
        metaTitle: 'Fitness and Work Balance',
        metaDescription: 'How to stay fit while managing a busy work schedule.',
      },
      {
        title: 'Negotiation Skills for Entrepreneurs',
        slug: 'negotiation-skills-entrepreneurs',
        content: 'Negotiation is critical for business success. Learn key skills...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'business')?.id || null,
        excerpt: 'Master negotiation skills as an entrepreneur.',
        metaTitle: 'Entrepreneur Negotiation Guide',
        metaDescription: 'Key negotiation skills for business success.',
      },
      {
        title: 'Budget Travel in Europe',
        slug: 'budget-travel-europe',
        content: 'Europe can be affordable. Learn budget travel tips...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'travel')?.id || null,
        excerpt: 'Tips for traveling Europe on a budget.',
        metaTitle: 'Europe Budget Travel Guide',
        metaDescription: 'How to travel Europe on a tight budget.',
      },
      {
        title: 'Advanced AdonisJS Techniques',
        slug: 'advanced-adonisjs-techniques',
        content: 'Take your AdonisJS skills to the next level with these techniques...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'technology')?.id || null,
        excerpt: 'Advanced techniques for AdonisJS developers.',
        metaTitle: 'Advanced AdonisJS Guide',
        metaDescription: 'Learn advanced AdonisJS development techniques.',
      },
      {
        title: 'Creating a Productive Home Office',
        slug: 'productive-home-office',
        content: 'A productive home office boosts efficiency. Learn how...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'lifestyle')?.id || null,
        excerpt: 'Tips for setting up a productive home office.',
        metaTitle: 'Home Office Productivity',
        metaDescription: 'How to create a productive home office space.',
      },
      {
        title: 'Lean Startup Methodology',
        slug: 'lean-startup-methodology',
        content: 'The lean startup approach can accelerate growth. Learn how...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'business')?.id || null,
        excerpt: 'Guide to applying the lean startup methodology.',
        metaTitle: 'Lean Startup Guide',
        metaDescription: 'How to use the lean startup methodology.',
      },
      {
        title: 'Hiking Trails in the Alps',
        slug: 'hiking-trails-alps',
        content: 'The Alps offer stunning hiking trails. Discover the best...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'travel')?.id || null,
        excerpt: 'Explore the top hiking trails in the Alps.',
        metaTitle: 'Alps Hiking Guide',
        metaDescription: 'Best hiking trails to explore in the Alps.',
      },
      {
        title: 'Deploying Apps with Docker',
        slug: 'deploying-apps-docker',
        content: 'Docker simplifies app deployment. Learn how to use it...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'technology')?.id || null,
        excerpt: 'Guide to deploying apps with Docker.',
        metaTitle: 'Docker Deployment Guide',
        metaDescription: 'Learn to deploy applications using Docker.',
      },
      {
        title: 'Effective Goal Setting for 2025',
        slug: 'effective-goal-setting-2025',
        content: 'Set and achieve your goals in 2025 with these tips...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'lifestyle')?.id || null,
        excerpt: 'Learn effective goal-setting strategies for 2025.',
        metaTitle: 'Goal Setting Guide 2025',
        metaDescription: 'How to set and achieve goals in 2025.',
      },
      {
        title: 'Building a Loyal Customer Base',
        slug: 'building-loyal-customer-base',
        content: 'Loyal customers drive business success. Learn how...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'business')?.id || null,
        excerpt: 'Tips for building a loyal customer base.',
        metaTitle: 'Customer Loyalty Guide',
        metaDescription: 'How to build a loyal customer base.',
      },
      {
        title: 'Top 5 Mediterranean Cruise Destinations',
        slug: 'mediterranean-cruise-destinations',
        content: 'The Mediterranean offers stunning cruise destinations...',
        featuredImage: 'https://picsum.photos/1200/630',
        published: true,
        categoryId: categories.find((c) => c.slug === 'travel')?.id || null,
        excerpt: 'Discover the top Mediterranean cruise destinations.',
        metaTitle: 'Mediterranean Cruise Guide',
        metaDescription: 'Top 5 destinations for a Mediterranean cruise.',
      },
    ])

    /**
     * 🌟 Step 5: Attach Tags to Blogs
     */
    const adonisTag = tags.find((t) => t.slug === 'adonisjs')
    const jsTag = tags.find((t) => t.slug === 'javascript')
    const productivityTag = tags.find((t) => t.slug === 'productivity')
    const nodeTag = tags.find((t) => t.slug === 'nodejs')
    const reactTag = tags.find((t) => t.slug === 'react')

    if (!adonisTag || !jsTag || !productivityTag || !nodeTag || !reactTag) {
      console.error('One or more tags not found')
      return
    }

    const attachTags = async (slug: string, tagIds: number[]) => {
      const blog = blogs.find((b) => b.slug === slug)
      if (!blog) {
        console.error(`Blog not found: ${slug}`)
        return
      }
      await blog.related('tags').attach(tagIds)
    }

    await attachTags('getting-started-with-adonisjs-6', [adonisTag.id, jsTag.id])
    await attachTags('10-productivity-hacks-for-developers', [productivityTag.id])
    await attachTags('mastering-react-hooks-2025', [reactTag.id, jsTag.id])
    await attachTags('top-5-nodejs-best-practices', [nodeTag.id, jsTag.id])
    await attachTags('minimalism-boosts-productivity', [productivityTag.id])
    await attachTags('building-rest-apis-adonisjs', [adonisTag.id, jsTag.id])
    await attachTags('work-life-balance-developers', [productivityTag.id])
    await attachTags('debugging-javascript-pro', [jsTag.id])
    await attachTags('healthy-habits-remote-workers', [productivityTag.id])
    await attachTags('optimizing-nodejs-performance', [nodeTag.id, jsTag.id])
    await attachTags('morning-routines-success', [productivityTag.id])
    await attachTags('introduction-to-typescript', [jsTag.id])
    await attachTags('graphql-vs-rest', [jsTag.id])
    await attachTags('mindfulness-stress-relief', [productivityTag.id])
    await attachTags('building-microservices-nodejs', [nodeTag.id, jsTag.id])
    await attachTags('time-management-freelancers', [productivityTag.id])
    await attachTags('introduction-to-serverless-computing', [jsTag.id])
    await attachTags('stay-motivated-developer', [productivityTag.id])
    await attachTags('realtime-apps-websockets', [jsTag.id, nodeTag.id])
    await attachTags('adopting-growth-mindset', [productivityTag.id])
    await attachTags('unit-testing-javascript', [jsTag.id])
    await attachTags('managing-burnout-tech', [productivityTag.id])
    await attachTags('securing-nodejs-applications', [nodeTag.id, jsTag.id])
    await attachTags('building-resilience-life', [productivityTag.id])
    await attachTags('introduction-cicd-pipelines', [jsTag.id])
    await attachTags('healthy-eating-busy-professionals', [productivityTag.id])
    await attachTags('building-scalable-react-apps', [reactTag.id, jsTag.id])
    await attachTags('balancing-fitness-work', [productivityTag.id])
    await attachTags('advanced-adonisjs-techniques', [adonisTag.id, jsTag.id])
    await attachTags('productive-home-office', [productivityTag.id])
    await attachTags('deploying-apps-docker', [jsTag.id])
    await attachTags('effective-goal-setting-2025', [productivityTag.id])

    console.log('✅ Database seeded successfully!')
    console.log('🔑 Login credentials:')
    console.log('   Admin:    admin@example.com / password123')
    console.log('   Editor:   editor@example.com / password123')
    console.log('   Reader:   reader@example.com / password123')
  }
}
