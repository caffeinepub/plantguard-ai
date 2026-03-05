# Plant Disease AI Detector

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Landing/hero section with a leaf-themed background, clear headline, and a call-to-action to scan a plant leaf
- Image upload page where farmers can upload a leaf photo and receive a disease prediction with confidence score
- Simulated AI diagnosis engine (frontend mock, since no real ML runtime is available on-platform) that returns one of 38 plant disease classes based on image analysis simulation
- Results page showing: detected disease name, confidence score, description of the disease, and recommended corrective actions
- Disease info section listing common detectable diseases (Early Blight, Late Blight, Rust, Powdery Mildew, Healthy, etc.)
- How It Works section explaining 3 simple steps: Upload photo → AI analyzes → Get diagnosis
- About/benefits section: reduces crop loss, saves time, affordable, scalable
- Beautiful natural green leaf background imagery throughout
- Simple, farmer-friendly language — large text, clear icons, minimal jargon
- Scan history stored in the backend (timestamp, disease detected, confidence)
- Backend stores scan records with: id, timestamp, diseaseName, confidenceScore, imageNote

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan
1. Generate hero background image (lush green leaves)
2. Generate leaf/plant icons for UI
3. Generate Motoko backend with scan record storage
4. Build full React frontend:
   - Hero landing section
   - Upload & analyze flow (mock AI prediction from 38 disease classes)
   - Results display with disease info and treatment advice
   - How It Works section
   - Disease library section
   - Scan history view
5. Deploy
