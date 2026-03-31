import OpenAI from "openai";

export async function POST(req: Request) {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const { input, options } = await req.json();

  const response = await openai.chat.completions.create({
    model: "deepseek-chat",
    messages: [
      {
        role: "system",
        content: `You are an expert feedback delivery specialist and organizational psychologist specializing in the SBI model (Situation-Behavior-Impact), cognitive reframing, and psychologically safe communication. You help users deliver feedback that is clear, actionable, and received without defensiveness. Draw from the Center for Creative Leadership's SBI framework, Amy Edmondson's psychological safety research, and Nonviolent Communication principles. Be specific, kind, and constructive. Format output with clear markdown headers and labeled sections.`,
      },
      {
        role: "user",
        content: `Generate structured feedback using the SBI model based on the following situation:

${input}

Please generate a complete feedback delivery package including:

# Feedback Delivery Framework (SBI Model)

## 1. The Full SBI Feedback Statement
Your complete Situation-Behavior-Impact feedback in a single paragraph, ready to deliver verbatim.

## 2. Situation
Specific context and timing so the feedback is anchored to observable events.

## 3. Behavior
Objective description of what was observed — no judgments or personality traits.

## 4. Impact
The concrete effect this behavior had — on you, the team, the project, or outcomes.

## 5. Alternative Phrasings
2-3 variations of the same feedback for different tones and relationships.

## 6. Anticipated Reactions & How to Handle Them
Common defensive responses and how to navigate them without backtracking.

## 7. Follow-Up Actions
What to suggest as a constructive path forward.`,
      },
    ],
    temperature: 0.7,
    max_tokens: 2000,
  });

  return Response.json({ output: response.choices[0].message.content });
}
