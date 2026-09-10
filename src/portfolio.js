// --- 🎨 Site Styling ---

const colors = {
    buttonColor: "#c9852b",
    LinkHighlightColor: "#1f9e8b"
}

const transitions = {
    active: true, // activate for all sections
    onlyLanding: false, // activate only for initial load of landing page
    showOnce: true, // transition only once
    thresholdOption: 0.2 // indicates at what percentage of the sections visibility the transition should start
}

// Splash Screen
const splashScreen = true // recommended: for best behavior after refresh


const socialMediaLinks = {
    github: "https://github.com/sokcheait",
    telegram: "https://t.me/phann_sokchea1",
}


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
    socialMediaLinks,
    archiveLink,
    contact
}