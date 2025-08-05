const { GoogleGenerativeAI } = require("@google/generative-ai");

// Initialize the Gemini client
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

const getGeminiResponse = async (message) => {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash", // You can also try "gemini-pro" if needed
      generationConfig: {
        temperature: 0.9,
      },
    });

    const result = await model.generateContent(message);
    const response = await result.response;
    return response.text();
  } catch (err) {
    console.error("Gemini API Error:", err);
    return "Sorry, I couldn't process your request.";
  }
};

module.exports = getGeminiResponse;

    
