let btn = document.querySelector("#btn")
let content = document.querySelector("#content")
let voice = document.querySelector("#voice")
let status = document.querySelector("#status")
let searchBar = document.querySelector("#search-bar")
let searchBtn = document.querySelector("#search-btn")

function speak(text) {
    let text_speak = new SpeechSynthesisUtterance(text)
    text_speak.rate = 1
    text_speak.pitch = 1
    text_speak.volume = 1
    text_speak.lang = "en-GB"
    window.speechSynthesis.speak(text_speak)
}

function wishMe() {
    let day = new Date()
    let hours = day.getHours()
    if (hours >= 0 && hours < 12) {
        speak("Good Morning Sir")
    }
    else if (hours >= 12 && hours < 16) {
        speak("Good afternoon Sir")
    } else {
        speak("Good Evening Sir")
    }
}

let speechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
let recognition = new speechRecognition()

recognition.onresult = (event) => {
    let currentIndex = event.resultIndex
    let transcript = event.results[currentIndex][0].transcript
    content.innerText = transcript
    takeCommand(transcript.toLowerCase())
}

recognition.onstart = () => {
    status.innerText = "Listening..."
}

recognition.onend = () => {
    status.innerText = "Ready to help"
}

btn.addEventListener("click", () => {
    recognition.start()
    voice.style.display = "block"
    btn.style.display = "none"
})

searchBtn.addEventListener("click", () => {
    let query = searchBar.value
    if (query) {
        window.open(`https://www.google.com/search?q=${query}`, "_blank")
    }
})

searchBar.addEventListener("keyup", (event) => {
    if (event.key === "Enter") {
        searchBtn.click()
    }
})

const COMMANDS = {
    "open youtube": { speak: "opening youtube...", url: "https://youtube.com/" },
    "open google": { speak: "opening google...", url: "https://google.com/" },
    "open news": { speak: "opening google news...", url: "https://news.google.com/home?hl=en-IN&ceid=IN:en&gl=IN" },
    "open amazon": { speak: "opening amazon...", url: "https://www.amazon.in/" },
    "open google news": { speak: "opening google news...", url: "https://news.google.com/home?hl=en-IN&ceid=IN:en&gl=IN" },
    "write my home work": { speak: "ok wait...", url: "https://www.deepseek.com/" },
    "today news": { speak: "ok wait...", url: "https://www.bbc.com/news" },
    "bbc news": { speak: "ok wait...", url: "https://www.bbc.com/news" },
    "open bbc news": { speak: "ok wait...", url: "https://www.bbc.com/news" },
    "times of india news": { speak: "ok wait...", url: "https://timesofindia.indiatimes.com/" },
    "open time of india news": { speak: "ok wait...", url: "https://timesofindia.indiatimes.com/" },
    "open flipkart": { speak: "opening flipkart...", url: "https://www.flipkart.com/" },
    "open walmart": { speak: "opening walmart...", url: "https://www.walmart.com/" },
    "open facebook": { speak: "opening facebook...", url: "https://facebook.com/" },
    "open swiggy": { speak: "opening swiggy...", url: "https://www.swiggy.com/" },
    "open trading view": { speak: "opening tradeview...", url: "https://swingview.in/index.html" },
    "open telegram": { speak: "opening telegram...", url: "https://web.telegram.org/k/" },
    "open instagram": { speak: "opening instagram...", url: "https://instagram.com/" },
    "open math solver": { speak: "opening math solver...", url: "https://math-gpt.org/" },
    "open deepseek ai": { speak: "opening deepseek ai...", url: "https://www.deepseek.com/" },
    "solve the maths question": { speak: "wait...", url: "https://brainly.in/" },
    "maths question solution": { speak: "wait...", url: "https://brainly.in/" },
    "history": { speak: "open history page...", url: "https://www.wikipedia.org/" },
    "open bing ai": { speak: "opening bing ai...", url: "https://copilot.microsoft.com/" },
    "chat gpt": { speak: "opening chat gpt...", url: "https://openai.com/chatgpt/overview/" },
    "open gemini": { speak: "opening gemini...", url: "https://gemini.google.com/?hl=en-IN" },
    "open calculator": { speak: "opening calculator..", url: "https://mathsolver.microsoft.com/en/solver?r=bi&ref=bi/" },
    "open whatsapp": { speak: "opening whatsapp..", url: "https://web.whatsapp.com/" }
};

const RESPONSES = [
    { keywords: ["hello", "hey"], response: "hello sir, what can i help you?" },
    { keywords: ["who are you", "what is your name"], response: "i am lucas, a virtual assistant created by nandha" },
    { keywords: ["who created you", "developed by"], response: "i was developed by nandha kumar to assist you" },
    { keywords: ["how are you"], response: "I'm doing great, thank you!" },
    { keywords: ["what can you do"], response: "I can answer questions, tell jokes, and assist with tasks." },
    { keywords: ["tell me a joke"], response: "Why don’t scientists trust atoms? Because they make up everything!" },
    { keywords: ["what is ai"], response: "AI stands for Artificial Intelligence." },
    { keywords: ["what is javascript"], response: "JavaScript is a programming language used to create dynamic website content." },
    { keywords: ["who is elon musk"], response: "Elon Musk is a tech entrepreneur known for Tesla, SpaceX, and more." },
    { keywords: ["fun fact"], response: "Octopuses have three hearts!" },
    { keywords: ["capital of france"], response: "The capital of France is Paris." },
    { keywords: ["tallest mountain"], response: "Mount Everest is the tallest mountain above sea level." },
    { keywords: ["speed of light"], response: "The speed of light is approximately 299,792 kilometers per second." },
    { keywords: ["2 plus 2"], response: "2 plus 2 is 4." },
    { keywords: ["continents"], response: "There are 7 continents." },
    { keywords: ["what is html"], response: "HTML stands for HyperText Markup Language and is used to structure web pages." },
    { keywords: ["what is css"], response: "CSS stands for Cascading Style Sheets and is used to style web pages." },
    { keywords: ["what is react"], response: "React is a JavaScript library for building user interfaces." },
    { keywords: ["what is python"], response: "Python is a popular high-level programming language." },
    { keywords: ["what is a database"], response: "A database is a structured collection of data." },
    { keywords: ["blockchain"], response: "Blockchain is a distributed digital ledger used for secure transactions." },
    { keywords: ["cryptocurrency"], response: "Cryptocurrency is a digital or virtual currency secured by cryptography." },
    { keywords: ["bitcoin"], response: "Bitcoin is a decentralized digital currency invented in 2009." },
    { keywords: ["ethereum"], response: "Ethereum is a decentralized blockchain with smart contract functionality." },
    { keywords: ["nft"], response: "NFT stands for Non-Fungible Token, a unique digital asset stored on a blockchain." },
    { keywords: ["smart contract"], response: "A smart contract is a self-executing program that runs on a blockchain." },
    { keywords: ["mark zuckerberg"], response: "Mark Zuckerberg is the co-founder and CEO of Meta." },
    { keywords: ["what is google"], response: "Google is a search engine and tech company founded in 1998." },
    { keywords: ["what is youtube"], response: "YouTube is a video-sharing platform owned by Google." },
    { keywords: ["java"], response: "Java is a high-level, class-based programming language." },
    { keywords: ["planets"], response: "There are 8 planets in the solar system." },
    { keywords: ["mars"], response: "Mars is the fourth planet from the Sun, often called the Red Planet." },
    { keywords: ["moon"], response: "The Moon is Earth's only natural satellite." },
    { keywords: ["how far is the moon"], response: "The Moon is about 384,400 kilometers from Earth." },
    { keywords: ["how far is the sun"], response: "The Sun is about 149.6 million kilometers from Earth." },
    { keywords: ["star"], response: "A star is a luminous ball of gas held together by gravity." },
    { keywords: ["milky way"], response: "The Milky Way is the galaxy that contains our Solar System." },
    { keywords: ["galaxy"], response: "A galaxy is a system of millions or billions of stars, gas, and dust." },
    { keywords: ["universe"], response: "The universe includes all of space, time, matter, and energy." },
    { keywords: ["gravity"], response: "Gravity is the force that attracts objects towards each other." },
    { keywords: ["photosynthesis"], response: "Photosynthesis is the process by which plants make food using sunlight." },
    { keywords: ["computer"], response: "A computer is an electronic device that processes information." },
    { keywords: ["internet"], response: "The internet is a global network of computers that communicate using standard protocols." }
];

function takeCommand(message) {
    voice.style.display = "none"
    btn.style.display = "flex"
    status.innerText = "Processing..."

    setTimeout(() => {
        status.innerText = "Ready to help"
    }, 2000)

    // Check for direct website commands
    for (const [command, data] of Object.entries(COMMANDS)) {
        if (message.includes(command)) {
            speak(data.speak);
            window.open(data.url, "_blank");
            return;
        }
    }

    // Check for common responses
    for (const item of RESPONSES) {
        if (item.keywords.some(keyword => message.includes(keyword))) {
            speak(item.response);
            return;
        }
    }

    // Special handlers
    if (message.includes("time")) {
        let time = new Date().toLocaleString(undefined, { hour: "numeric", minute: "numeric" })
        speak(time)
    }
    else if (message.includes("date")) {
        let date = new Date().toLocaleString(undefined, { day: "numeric", month: "short" })
        speak(date)
    }
    else {
        let finalText = "this is what i found on internet regarding " + message.replace("lucas", "")
        speak(finalText)
        window.open(`https://www.google.com/search?q=${message.replace("lucas", "")}`, "_blank")
    }
}
