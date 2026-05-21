# 🧮 Simuladores Interactivos — Desafío Técnico Programación Web I

Plataforma web interactiva con dos simuladores matemáticos desarrollados con **HTML5, CSS3 y JavaScript puro**, sin librerías externas.

---

## 🔴 Live Demo

> 🔗 **[Ver proyecto en vivo](https://tu-usuario.github.io/simuladores-interactivos)**
> *(Reemplazar con el enlace de GitHub Pages al publicar)*

---

## 📁 Estructura del Proyecto

```
simuladores-interactivos/
│
├── index.html       # Estructura semántica HTML5
├── styles.css       # Estilos CSS3 (diseño responsive y animaciones)
├── script.js        # Lógica JavaScript (cálculos y manipulación del DOM)
├── README.md        # Este archivo
```

---

## ⚙️ Ejercicios Implementados

### Ejercicio 1 — Simulador de Transferencia de Calor

Calcula la temperatura final de un objeto según la **Ley de Enfriamiento de Newton**.

**Fórmula utilizada:**

```
T = Ts + (T₀ − Ts) × e^(−k × t)
```

| Parámetro | Descripción              | Valor de prueba |
|-----------|--------------------------|-----------------|
| `T₀`      | Temperatura inicial (°F) | 120             |
| `Ts`      | Temperatura del entorno  | 38              |
| `k`       | Constante de enfriamiento| 0.45            |
| `t`       | Tiempo en horas          | 3               |

**Resultado esperado con valores de prueba:** `59 °F`

**Funciones JS clave:**
```js
const T = Math.round(Ts + (T0 - Ts) * Math.exp(-k * t));
```

---

### Ejercicio 2 — Calculador de Combinaciones (Caso Sorteo)

Calcula el total de combinaciones posibles para un sorteo en dos grupos independientes, usando la fórmula estándar de combinatoria.

**Fórmula utilizada:**

```
C(n, r) = n! / (r! × (n − r)!)
Total   = C(n1, r1) × C(n2, r2)
```

| Parámetro | Descripción            | Valor de prueba |
|-----------|------------------------|-----------------|
| `n1`      | Total Grupo 1          | 59              |
| `r1`      | Elegidos Grupo 1       | 5               |
| `n2`      | Total Grupo 2          | 35              |
| `r2`      | Elegidos Grupo 2       | 1               |

**Resultado esperado con valores de prueba:** `175,223,510`

**Función factorial propia (iterativa, sin librerías):**
```js
function factorial(n) {
  let resultado = 1;
  for (let i = 2; i <= n; i++) {
    resultado *= i;
  }
  return resultado;
}
```

---

## 🛠️ Tecnologías Utilizadas

| Tecnología   | Uso                                          |
|--------------|----------------------------------------------|
| HTML5        | Estructura semántica con `<form>`, `<input>`, `<label>`, `<button>` |
| CSS3         | Box Model, variables CSS, diseño responsive  |
| JavaScript   | Lógica matemática, DOM con `document.getElementById`, validaciones |

---

## ✅ Requisitos Técnicos Cubiertos

- [x] Etiquetas semánticas: `<form>`, `<input>`, `<label>`, `<button>`
- [x] Captura de datos con `document.getElementById().value`
- [x] `Math.exp()` y `Math.round()` para la ley de enfriamiento
- [x] Función factorial propia iterativa (sin librerías externas)
- [x] Validación: `r > n` muestra mensaje de error
- [x] Resultados renderizados dinámicamente en contenedores visuales
- [x] Control de Box Model (márgenes, rellenos, bordes)
- [x] Diseño responsive con CSS Grid
- [x] Separación de responsabilidades: HTML, CSS y JavaScript en archivos independientes

---

## 🚀 Publicación en GitHub Pages

1. Subir los archivos (`index.html`, `styles.css`, `script.js` y `README.md`) a un repositorio público en GitHub.
2. Ir a **Settings → Pages**.
3. En **Source**, seleccionar la rama `main` y carpeta `/ (root)`.
4. Guardar y esperar ~1 minuto. GitHub generará la URL pública.

---

## 👨‍💻 Autor

**Mauricio Alejandro Flores Tapia**
Estudiante de Informática — UMSA
Programación Web I
