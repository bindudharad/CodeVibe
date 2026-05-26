type Judge0Result = {
  stdout?: string;
  stderr?: string;
  compile_output?: string;
  status?: { description?: string };
};

const languageIds: Record<string, number> = {
  javascript: 63,
  python: 71,
  cpp: 54
};

export async function executeWithJudge0(code: string, language: string): Promise<Judge0Result | null> {
  const apiKey = process.env.JUDGE0_API_KEY;
  const apiUrl = process.env.JUDGE0_API_URL;
  const apiHost = process.env.JUDGE0_API_HOST;

  if (!apiKey || !apiUrl || !apiHost) {
    return null;
  }

  const submission = await fetch(`${apiUrl}/submissions?base64_encoded=false&wait=true`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-RapidAPI-Key": apiKey,
      "X-RapidAPI-Host": apiHost
    },
    body: JSON.stringify({
      source_code: code,
      language_id: languageIds[language] || languageIds.javascript
    })
  });

  if (!submission.ok) {
    throw new Error("Judge0 submission failed");
  }

  return (await submission.json()) as Judge0Result;
}
