\# ♻️ ReCycleAI – AI-Powered Waste Classification \& Recycling Assistant



\*\*An intelligent waste classification platform that combines Deep Learning and Generative AI to promote responsible waste segregation and sustainable disposal.\*\*



\[Live Demo](https://re-cycle-ai-frontend.vercel.app/) · \[Backend API](https://recycleai-backend-1.onrender.com) · \[API Documentation](https://recycleai-backend-1.onrender.com/docs)



\---



\## 📌 Overview



ReCycleAI is a full-stack AI-powered waste management application designed to simplify waste identification and recycling.



Users can upload an image of waste, and the trained deep learning model identifies its category. Based on the prediction, the platform provides recycling instructions, disposal recommendations, and environmental impact information.



The application also integrates Google's Gemini API to provide AI-generated explanations and answer recycling-related questions.



The primary objective is to make waste segregation easier, encourage environmentally responsible decisions, and demonstrate the practical integration of Machine Learning with modern web technologies.



\## ✨ Key Features



\- \*\*AI-Based Waste Classification:\*\* Identifies waste from uploaded images using a trained MobileNetV2 model.

\- \*\*Seven Waste Categories:\*\* Classifies images into Plastic, Paper, Cardboard, Glass, Metal, Organic, and Trash.

\- \*\*Recycling Guidance:\*\* Provides category-specific recycling instructions and disposal recommendations.

\- \*\*Environmental Impact:\*\* Displays information about the environmental implications of waste disposal.

\- \*\*AI Recycling Assistant:\*\* Uses Google Gemini to generate contextual explanations and answer recycling-related questions.

\- \*\*Analysis History:\*\* Stores previous analysis results for future reference.

\- \*\*Interactive Dashboard:\*\* Presents waste analysis information through a user-friendly interface.

\- \*\*Responsive UI:\*\* Designed for a smooth experience across different screen sizes.



\## 🛠️ Technology Stack



| Layer | Technologies |

|---|---|

| Frontend | React.js, Vite |

| Styling | Tailwind CSS |

| Data Visualization | Recharts |

| Backend | Python, FastAPI |

| Machine Learning | TensorFlow, Keras, MobileNetV2 |

| Database | MongoDB Atlas |

| Generative AI | Google Gemini API |

| Deployment | Vercel, Render |

| Version Control | Git, GitHub |



\## 🧠 Machine Learning Architecture



ReCycleAI uses a transfer-learning-based image classification approach with MobileNetV2.



\*\*Model Details:\*\*



| Parameter | Details |

|---|---|

| Architecture | MobileNetV2 |

| Framework | TensorFlow / Keras |

| Input Dimensions | 224 × 224 |

| Classification Type | Multi-class image classification |

| Number of Classes | 7 |

| Test Accuracy | Approximately 90.46% |



\*\*Classification Pipeline:\*\*



1\. User uploads a waste image.

2\. Backend validates the uploaded image.

3\. Image preprocessing resizes the image to 224 × 224.

4\. The trained MobileNetV2 model generates class probabilities.

5\. The class with the highest probability is selected.

6\. Recycling guidance and environmental information are generated.

7\. Results are returned to the frontend through the REST API.



\## 🏗️ System Architecture



```text

&#x20;                USER

&#x20;                  |

&#x20;                  v

&#x20;         React Frontend

&#x20;                  |

&#x20;                  v

&#x20;            FastAPI Backend

&#x20;                  |

&#x20;         Image Validation

&#x20;                  |

&#x20;         Image Preprocessing

&#x20;                  |

&#x20;                  v

&#x20;       MobileNetV2 Classifier

&#x20;                  |

&#x20;         Predicted Category

&#x20;                  |

&#x20;         +--------+--------+

&#x20;         |                 |

&#x20;         v                 v

&#x20;   Recycling Service   Gemini API

&#x20;         |                 |

&#x20;         +--------+--------+

&#x20;                  |

&#x20;                  v

&#x20;           MongoDB Atlas

&#x20;                  |

&#x20;                  v

&#x20;            JSON Response

&#x20;                  |

&#x20;                  v

&#x20;           React Dashboard

```



\## 📂 Project Repositories



| Component | Repository |

|---|---|

| Frontend | \[ReCycleAI-Frontend](https://github.com/csevarsharani/ReCycleAI-Frontend) |

| Backend | \[ReCycleAI-Backend](https://github.com/csevarsharani/ReCycleAI-Backend) |



\## 🚀 Live Deployment



| Service | URL |

|---|---|

| Live Application | https://re-cycle-ai-frontend.vercel.app/ |

| Backend Server | https://recycleai-backend-1.onrender.com |

| API Documentation | https://recycleai-backend-1.onrender.com/docs |

| Health Check | https://recycleai-backend-1.onrender.com/api/v1/health |



\## ⚙️ Local Development Setup



\### Prerequisites



\- Node.js and npm

\- Python 3.10

\- MongoDB Atlas account

\- Google Gemini API key



\### 1. Clone the repositories



```bash

git clone https://github.com/csevarsharani/ReCycleAI-Frontend.git



git clone https://github.com/csevarsharani/ReCycleAI-Backend.git

```



\### 2. Configure the Backend



```bash

cd ReCycleAI-Backend



python -m venv .venv

```



Activate the virtual environment on Windows:



```powershell

.venv\\Scripts\\Activate.ps1

```



Install dependencies:



```bash

pip install -r requirements.txt

```



Create a `.env` file using `.env.example` and configure the required environment variables:



```env

MONGO\_URI=your\_mongodb\_connection\_string

DATABASE\_NAME=recycleai

GEMINI\_API\_KEY=your\_gemini\_api\_key

GEMINI\_MODEL=gemini-2.0-flash

CLIENT\_ORIGINS=\["http://localhost:5173"]

```



Ensure the trained model and class labels are available in the configured model directory.



Start the backend:



```bash

python -m uvicorn app.main:app --reload

```



Backend runs at:



`http://localhost:8000`



\### 3. Configure the Frontend



```bash

cd ReCycleAI-Frontend



npm install

```



Create a `.env` file:



```env

VITE\_API\_BASE\_URL=http://localhost:8000/api/v1

```



Start the frontend:



```bash

npm run dev

```



Frontend runs at:



`http://localhost:5173`



\## 🔌 API Endpoints



| Method | Endpoint | Description |

|---|---|---|

| GET | `/api/v1/health` | Checks backend, database and model file status |

| GET | `/api/v1/model/status` | Returns model availability and supported categories |

| POST | `/api/v1/analyze` | Analyzes an uploaded waste image |

| POST | `/api/v1/assistant` | Provides AI-powered recycling explanations |



Interactive API documentation is available at `/docs`.



\## 🔒 Security \& Reliability



\- Environment variables are used for sensitive configuration.

\- `.env` files and generated uploads are excluded from version control.

\- Uploaded images are validated before processing.

\- File size and image dimension limits help protect the API.

\- CORS is configured for authorized frontend origins.

\- API errors are handled using structured responses.



\## ⚠️ Current Scope \& Limitations



\- The current classifier predicts one dominant waste category per image.

\- It is an image classification system, not an object detection system.

\- Classification results depend on image quality and the training dataset.

\- Recycling rules may vary by location.

\- Gemini-powered explanations depend on API availability; a fallback response is provided when Gemini is unavailable.



\## 🔮 Future Enhancements



\- Object detection for identifying multiple waste items in a single image.

\- Location-based recycling center recommendations.

\- Multilingual recycling assistance.

\- Improved classification using larger and more diverse datasets.

\- Real-time waste segregation assistance.



\## 👩‍💻 Developer



\*\*Varsha Rani\*\*



Computer Science \& Engineering



\[GitHub Profile](https://github.com/csevarsharani)



\---



\*\*Built with the vision of making waste segregation smarter and recycling more accessible. 🌱\*\*

