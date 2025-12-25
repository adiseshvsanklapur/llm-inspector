import ollama
import json
import re
from models import EvaluationResult

JUDGE_PROMPT = """
You are an expert AI evaluator. Your task is to evaluate the quality of an AI-generated response based on a given prompt.

Prompt:
{prompt}

Response:
{output}

Please evaluate the response on the following criteria:
1. Accuracy: Is the information correct?
2. Clarity: Is the response easy to understand?
3. Relevance: Does it directly answer the prompt?

Return your evaluation in the following JSON format:
{{
    "score": <float between 0 and 10>,
    "feedback": "<feedback string explaining what went wrong in a brief paragraph, grading based on accuracy, clarity, and relevance.>"
}}
"""

class EvaluatorService:
    def evaluate(self, prompt: str, output: str, model: str = "llama3.2") -> EvaluationResult:
        try:
            # Construct the judge prompt
            judge_content = JUDGE_PROMPT.format(prompt=prompt, output=output)
            
            # Call the judge model (using the same model for simplicity, or a stronger one if available)
            response = ollama.chat(model=model, messages=[
                {'role': 'user', 'content': judge_content}
            ], options={'temperature': 0.2})
            
            judge_output = response['message']['content']
            
            # Extract JSON from response (it might be wrapped in markdown code blocks)
            json_match = re.search(r'\{.*\}', judge_output, re.DOTALL)
            if json_match:
                json_str = json_match.group(0)
                result_data = json.loads(json_str)
                
                score = float(result_data.get("score", 0))
                feedback = result_data.get("feedback", "No feedback provided.")
            else:
                # Fallback if JSON parsing fails
                score = 5.0
                feedback = "Failed to parse judge output. Raw output: " + judge_output[:100]
                
            return EvaluationResult(
                score=score,
                feedback=feedback,
                cost=0.0,  # Free with Ollama
                latency=0.0 # Placeholder, overwritten by API
            )
            
        except Exception as e:
            return EvaluationResult(
                score=0.0,
                feedback=f"Evaluation failed: {str(e)}",
                cost=0.0,
                latency=0.0
            )

evaluator_service = EvaluatorService()
