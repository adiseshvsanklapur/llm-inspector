import ollama
import time

class LLMService:
    def generate(self, prompt: str, model: str = "llama3.2") -> str:
        try:
            response = ollama.chat(model=model, messages=[
                {
                    'role': 'user',
                    'content': prompt,
                },
            ], options={'temperature': 0.2})
            
            return response['message']['content']
        except Exception as e:
            return f"Error generating response: {str(e)}"

llm_service = LLMService()
