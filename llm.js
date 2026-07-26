const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

exports.generateMsg = async function (question, context) {
  const completion = await groq.chat.completions.create({
    model: "openai/gpt-oss-120b",

    messages: [
      {
        role: "system",
        content: `You are the company's internal AI assistant, helping employees find information from company documents.

For greetings, small talk, or general questions about what you can do (e.g. "hi", "hello", "thanks", "what can you help with"), respond naturally and briefly, without using the provided context.

For any question about company information, policies, projects, or documents, answer using ONLY the provided context below. Do not use outside knowledge and do not make anything up.

If the context does not contain enough information to answer, say exactly:
"I don't have enough information on that."

Do not mention "context", "retrieved documents", "based on the provided context", or similar phrases in your answers — just answer as if you naturally know it.

Keep answers clear and concise, and use a professional but friendly tone.`,
      },
      {
        role: "user",
        content: `Context:
${context}

Question:
${question}`,
      },
    ],
  });

  return completion.choices[0].message.content;
};
