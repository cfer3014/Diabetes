from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from tensorflow import keras
import pickle
import numpy as np
from pydantic import BaseModel

# ✅ Cargar modelo
model = keras.models.load_model('diabetes_model.h5')
scaler = pickle.load(open('scaler.pkl', 'rb'))

app = FastAPI(title="Diabetes Prediction API", version="1.0")

# ✅ CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ MODELOS
class PredictionRequest(BaseModel):
    # glucosa: float
    # presionArterial: float
    # espesorPiel: float
    # insulina: float
    # imc: float
    # historialGenético: float
    # edad: int

  
    pacienteId: int
    glucosa: float
    presionArterial: float
    espesorPiel: float
    insulina: float
    imc: float
    historialGenético: float
    edad: int

class PredictionResponse(BaseModel):
    clase: str
    probabilidad: float

# ✅ ENDPOINT
@app.post("/predict", response_model=PredictionResponse)
async def predict(request: PredictionRequest):
    # Preparar datos
    X = np.array([[
        request.glucosa,
        request.presionArterial,
        request.espesorPiel,
        request.insulina,
        request.imc,
        request.historialGenético,
        request.edad,
        0  # Dummy feature
    ]])
    
    # Normalizar
    X = scaler.transform(X)
    
    # Predecir
    probabilidad = float(model.predict(X, verbose=0)[0][0])
    
    # Clasificar
    if probabilidad > 0.7:
        clase = "Alto"
    elif probabilidad > 0.4:
        clase = "Medio"
    else:
        clase = "Bajo"
    
    return PredictionResponse(clase=clase, probabilidad=probabilidad)

@app.get("/health")
def health_check():
    return {"status": "ok", "model": "loaded"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)