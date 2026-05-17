const axios = require("axios");

const getAIShortlist = async (jobData, candidates) => {

  const prompt = `
You are an AI recruiter.

Job Requirements:
Required Skills: ${jobData.requiredSkills.join(", ")}
Minimum Experience: ${jobData.minExperience} years

Candidates:
${candidates.map((c, index) => `
${index + 1}.
Name: ${c.name}
Skills: ${c.skills.join(", ")}
Experience: ${c.experience} years
Bio: ${c.bio}
`).join("\n")}

Task:
1. Rank the top candidates
2. Explain why each candidate is suitable
3. Mention strengths and weaknesses
4. Return concise recruiter-style feedback
`;

  try {

    const response = await axios.post(
  "https://openrouter.ai/api/v1/chat/completions",
  {
    model: "openai/gpt-3.5-turbo",

    messages: [
      {
        role: "user",
        content: prompt
      }
    ]
  },
  {
    headers: {
      Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",

      "HTTP-Referer": "http://localhost:5000",
      "X-Title": "Candidate Shortlisting System"
    }
  }
);

    return response.data.choices[0].message.content;

  } catch (error) {

     console.log("FULL ERROR:");
  console.log(error.response?.data || error.message);

  throw error;
  }
};

module.exports = getAIShortlist;