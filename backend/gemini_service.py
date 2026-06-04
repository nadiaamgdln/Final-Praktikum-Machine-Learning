import os
from google import genai
from google.genai import types


class GeminiExpert:
    def __init__(self, api_key: str | None = None):
        self.api_key = api_key or os.getenv("GEMINI_API_KEY")

        if not self.api_key:
            raise ValueError("GEMINI_API_KEY belum diatur di file .env")

        self.client = genai.Client(api_key=self.api_key)

    def get_insect_info(self, insect_name: str) -> str:
        prompt = f"""
        Berdasarkan hasil identifikasi gambar, serangga ini adalah "{insect_name}".

        Gunakan Google Search Grounding untuk membantu memberikan informasi yang lebih akurat.
        Berikan wawasan dalam Bahasa Indonesia dengan format Markdown yang rapi.

        Isi wajib:

        ## Ringkasan
        Jelaskan secara singkat serangga ini.

        ## Taksonomi
        - Nama umum:
        - Nama ilmiah:
        - Ordo:
        - Famili:
        - Genus/Spesies jika tersedia:

        ## Habitat
        Jelaskan habitat umum dan lingkungan tempat serangga ini sering ditemukan.

        ## Peran Ekologis atau Dampak
        Jelaskan apakah serangga ini bermanfaat, hama, predator, penyerbuk, atau memiliki dampak tertentu.

        ## Fun Facts
        Berikan 2 fakta unik yang menarik.

        Jawab langsung, ringkas, jelas, dan jangan menambahkan pembuka yang tidak perlu.
        """

        config = types.GenerateContentConfig(
            tools=[
                types.Tool(
                    google_search=types.GoogleSearch()
                )
            ],
            thinking_config=types.ThinkingConfig(
                thinking_budget=512
            ),
            temperature=0.4,
            top_p=0.9,
        )

        response = self.client.models.generate_content(
            model="gemini-2.5-flash-lite",
            contents=prompt,
            config=config,
        )

        return response.text or "Informasi AI tidak tersedia saat ini."