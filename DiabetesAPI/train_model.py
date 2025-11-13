import numpy as np
from tensorflow import keras
from tensorflow.keras import layers
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
import pickle

# ✅ Simular dataset (reemplaza con tu Pima Indians dataset real)
# Descargar: https://www.kaggle.com/uciml/pima-indians-diabetes-database

# Para demo, usamos dataset de cáncer
data = load_breast_cancer()
X = data.data[:, :8]  # Usar solo 8 features para simular diabetes
y = (data.target == 0).astype(int)  # Binario

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Normalizar
scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)

# ✅ CREAR MODELO
model = keras.Sequential([
    layers.Dense(64, activation='relu', input_shape=(8,)),
    layers.Dropout(0.3),
    layers.Dense(32, activation='relu'),
    layers.Dropout(0.3),
    layers.Dense(16, activation='relu'),
    layers.Dense(1, activation='sigmoid')
])

model.compile(
    optimizer='adam',
    loss='binary_crossentropy',
    metrics=['accuracy']
)

# ✅ ENTRENAR
print("Entrenando modelo...")
model.fit(X_train, y_train, epochs=20, batch_size=32, validation_split=0.2)

# ✅ EVALUAR
loss, accuracy = model.evaluate(X_test, y_test)
print(f"Accuracy: {accuracy:.4f}")

# ✅ GUARDAR
model.save('diabetes_model.h5')
pickle.dump(scaler, open('scaler.pkl', 'wb'))
print("✅ Modelo guardado!")