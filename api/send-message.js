// Gerekli Google AI kütüphanesini içeri aktar
const { GoogleGenerativeAI } = require("@google/generative-ai");

// Bu fonksiyon Vercel tarafından çalıştırılacak
module.exports = async (req, res) => {
  try {
    // 1. API Anahtarını güvenli bir şekilde ortam değişkenlerinden al
    const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // 2. Frontend'den gelen kullanıcı mesajını al
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Mesaj bulunamadı." });
    }

    // 3. Mesajı Gemini API'a gönder ve cevap bekle
    const result = await model.generateContent(message);
    const response = await result.response;
    const text = response.text();

    // 4. Aldığın cevabı frontend'e geri gönder
    res.status(200).json({ reply: text });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Yapay zeka ile konuşurken bir hata oluştu." });
  }
};