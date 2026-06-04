import io
import json
from pathlib import Path

import torch
import torch.nn.functional as F
from PIL import Image
import torchvision.transforms as transforms


class InsectClassifier:
    def __init__(self, model_path: str, metadata_path: str):
        self.device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

        self.model_path = Path(model_path)
        self.metadata_path = Path(metadata_path)

        if not self.model_path.exists():
            raise FileNotFoundError(f"Model tidak ditemukan: {self.model_path}")

        if not self.metadata_path.exists():
            raise FileNotFoundError(f"Metadata tidak ditemukan: {self.metadata_path}")

        with open(self.metadata_path, "r", encoding="utf-8") as f:
            self.metadata = json.load(f)

        idx_to_class = self.metadata.get("idx_to_class")

        if idx_to_class is None:
            raise KeyError("Metadata harus memiliki key 'idx_to_class'.")

        self.class_names = [
            idx_to_class[str(i)] for i in range(len(idx_to_class))
        ]

        self.img_size = int(self.metadata.get("img_size", 300))
        self.mean = self.metadata.get("imagenet_mean", [0.485, 0.456, 0.406])
        self.std = self.metadata.get("imagenet_std", [0.229, 0.224, 0.225])

        self.transform = transforms.Compose([
            transforms.Resize((self.img_size, self.img_size)),
            transforms.ToTensor(),
            transforms.Normalize(mean=self.mean, std=self.std),
        ])

        self.model = torch.jit.load(str(self.model_path), map_location=self.device)
        self.model.to(self.device)
        self.model.eval()

    def _preprocess(self, image_bytes: bytes):
        image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
        tensor = self.transform(image).unsqueeze(0)
        return tensor.to(self.device)

    def predict(self, image_bytes: bytes, top_k: int = 3):
        image_tensor = self._preprocess(image_bytes)

        with torch.no_grad():
            outputs = self.model(image_tensor)
            probs = F.softmax(outputs, dim=1)[0]

        top_k = min(top_k, len(self.class_names))
        top_probs, top_indices = torch.topk(probs, k=top_k)

        predictions = []

        for prob, idx in zip(top_probs, top_indices):
            class_name = self.class_names[idx.item()]
            predictions.append({
                "class": class_name,
                "confidence": round(float(prob.item()) * 100, 2),
                "probability": float(prob.item())
            })

        return predictions