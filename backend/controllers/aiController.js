const Complaint = require("../models/Complaint");

const analyzeComplaint = async (req, res) => {
  const { complaintId } = req.body;

  try {
    let complaintData;

    if (complaintId) {
      complaintData = await Complaint.findById(complaintId);
      if (!complaintData) {
        return res.status(404).json({ success: false, message: "Complaint not found" });
      }
    } else {
      complaintData = req.body;
    }

    const { title, description, category, location } = complaintData;

    const prompt = `You are a smart government complaint management AI. Analyze the following complaint and respond ONLY in valid JSON format with no extra text.

Complaint Details:
- Title: ${title}
- Description: ${description}
- Category: ${category}
- Location: ${location}

Return this exact JSON structure:
{
  "priority": "Low | Medium | High | Critical",
  "department": "Name of the government department responsible",
  "summary": "One concise sentence summarizing the complaint",
  "autoResponse": "A professional, empathetic response message to send to the citizen"
}`;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "http://localhost:3000",
        "X-Title": "Complaint Management System"
      },
      body: JSON.stringify({
        model: "meta-llama/llama-3.1-8b-instruct",
        messages: [{ role: "user", content: prompt }],
      }),
    });

    const data = await response.json();
    console.log("OpenRouter response:", JSON.stringify(data)); // debug log

    // Check for API errors
    if (!data.choices || !data.choices[0]) {
      return res.status(500).json({ 
        success: false, 
        message: "AI API error: " + JSON.stringify(data) 
      });
    }

    const rawText = data.choices[0].message.content.trim();

    // Extract JSON from response
    const jsonStart = rawText.indexOf("{");
    const jsonEnd = rawText.lastIndexOf("}") + 1;
    const aiResult = JSON.parse(rawText.slice(jsonStart, jsonEnd));

    // Save AI results to complaint if ID was given
    if (complaintId) {
      await Complaint.findByIdAndUpdate(complaintId, {
        aiPriority: aiResult.priority,
        aiDepartment: aiResult.department,
        aiSummary: aiResult.summary,
        aiResponse: aiResult.autoResponse,
      });
    }

    res.json({
      success: true,
      analysis: {
        priority: aiResult.priority,
        department: aiResult.department,
        summary: aiResult.summary,
        autoResponse: aiResult.autoResponse,
      },
    });
  } catch (err) {
    console.error("AI Analysis Error:", err.message);
    res.status(500).json({ success: false, message: "AI analysis failed: " + err.message });
  }
};

module.exports = { analyzeComplaint };