// --- 🎨 Site Styling ---

// Colors (recommendation: choose a color suitable for dark and light modes)
// Should be inputted as a hex value. Use https://g.co/kgs/XCcs7T for choosing colors with hex.
const colors = {
    buttonColor: "#4305ba",
    LinkHighlightColor: "#4305ba"
}

// Transitions
const transitions = {
    active: true, // activate for all sections
    onlyLanding: false, // activate only for initial load of landing page
    showOnce: true, // transition only once
    thresholdOption: 0.2 // indicates at what percentage of the sections visibility the transition should start
}

// Splash Screen
const splashScreen = true // recommended: for best behavior after refresh

// --- 👋 Greeting Section ---
const greeting = {
    intro: "Hello 👋, my name is",
    name: "Phann Sokchea",
    message: "Previously, I studied Computer Science at the Royal University of Phnom Penh, where I developed strong skills in programming, problem-solving, and web development. Now working at Pethyoeung Healthtech Co., LTD as a Web Developer.",
    basedLocation: "Phnom Penh (Cambodia)",
    resumeLink: "https://drive.google.com/file/d/1BEiPuAOCQPWc1RVN5Bn_7KyxhR0HL_bv/view?usp=sharing", // recommended: google drive file share link (change to "anyone on the internet can view")
    logo: {
        link: "images/initials.png", // use relative path from  parent directory -> ex: images/image.ext
        custom: true // takes precedence over image logo and allows for custom HTML logo (./components/Navbar.vue)
    },
    portraitLink: 'images/1.jpg'
}

const socialMediaLinks = {
    github: "https://github.com/sokcheait",
    linkedin: "https://www.linkedin.com/in/maxim-shelepov1",
    medium: "https://medium.com/@mimaishel",
    stackoverflow: "",
    xtwitter: "https://twitter.com/mimaishel"
} // to add any additional social media links check out the README.md or src/icons.js file

// --- 😎 About Section ---
const about = {
    autobiography: [
        "My name is Sokchea, a web developer, currently working at Pethyoeung Healthtech Co., LTD based in Phnom Penh. I have a knack for solving problems and creating impactful software solutions. I enjoy building practical software solutions and continuously improving my knowledge in modern technologies.",
        "Nowadays working on next-generation AI products and enterprise software solutions."
    ], // Separated items are paragraphs
    techStack: [
        "JavaScript",
        "Vue.js",
        "PHP",
        "Laravel",
        "Inertia.js",
        "Tailwind CSS",
        "CSS",
        "HTML"
    ],
    photo1Link: "images/1.jpg",
    photo2Link: "images/2.jpg",
    photo3Link: "images/3.jpg"
}

// --- 🛡️ Experience Section ---
const experiences = [
    {
        position: "Web Developer",
        company: {
            name: "Pethyoeung Healthtech Co., LTD",
            link: "https://pethyoeung.com/"
        },
        duration: "Jan 2022 - Present",
        content: [
            {
                sectionHeader: "",
                bulletPoints: [
                    "Developed and maintained multi-tenant applications using Laravel, Jetstream, and PostgreSQL.",
                    "Worked closely with UI/UX team to build responsive interfaces with Tailwind CSS and Alpine.js",
                ]
            }
        ],
        hashtags: [
            "JavaScript",
            "Vue.js",
            "PHP",
            "Laravel",
            "Tailwind CSS",
            "Inertia.js",
            "CSS",
            "HTML"
        ]
    },
]

// --- 💻 Work Section ---
const works = [
    
    {
        projectName: "Portfolio",
        yearCompleted: "2025",
        description: "Designed and developed an open-sourced single page application template to help web developers create visually appealing personal portfolios, focusing on ease of use and customization. Built with Vue.js, JS, HTML, Tailwind CSS, the project achieved 27 stars and 14 forks on GitHub.",
        techStack: "Vue.js, JS, HTML, Tailwind.css",
        links: [
            {
                label: "",
                type: "git",
                url: "https://github.com/sokcheait/sokchea_portfolio"
            },
            // {
            //     label: "",
            //     type: "external",
            //     url: ""
            // }
        ],
        imageLink: "images/sokchea.png",
        alignLeft: false
    }
]

const archiveLink = "https://github.com/sokcheait"

// --- 📭 Contact Section ---
// 2 Options available - Choose 1
const contact = {
    externalLink: {
        shortTitle: "Get in Touch",
        note: [
            "Reach out if you have any questions or want to collaborate on a project.",
        ], // paragraph breaks will be entered after each item,
        link: {
            email: "sokcheaitcoputer122@gmail.com", // email takes precedance
            other: "https://forms.gle/W3MswTKsPWMxEbn58"
        },
        responseTimeMessage: ""
    },
    formEmbedLink: "" // inclusion of this link will take precedance
}

export default {
    colors,
    transitions,
    splashScreen,
    greeting,
    socialMediaLinks,
    about,
    experiences,
    works,
    archiveLink,
    contact
}