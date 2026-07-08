# Plan de estudio — Crear mi propia IA desde cero

**Dedicación:** 2-3 horas/día
**Duración estimada:** 8-10 semanas
**Objetivo:** Entender y construir un modelo de lenguaje (GPT) desde cero

---

## Fase 1 — Matemáticas visuales (Semana 1)

Las bases que hacen que todo lo demás tenga sentido. No hay que memorizar fórmulas, sino entender qué hacen y por qué.

### Álgebra lineal
- [ ] 3Blue1Brown — "Essence of Linear Algebra" (serie completa)
  - https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab
  - ~3h total. Vectores, matrices, transformaciones, espacios vectoriales.
  - **Clave para IA:** las redes neuronales son multiplicaciones de matrices. Sin esto, lo demás es magia negra.

### Cálculo
- [ ] 3Blue1Brown — "Essence of Calculus" (capítulos 1-7)
  - https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr
  - ~2.5h. Derivadas, regla de la cadena, gradientes.
  - **Clave para IA:** backpropagation = regla de la cadena aplicada. Sin cálculo no entiendes cómo aprende la red.

### Probabilidad básica
- [ ] StatQuest — "Probability vs Likelihood", "Maximum Likelihood", "Cross Entropy"
  - Canal: https://www.youtube.com/@statquest
  - ~1.5h. Distribuciones, softmax, entropía cruzada.
  - **Clave para IA:** así es como el modelo "decide" la siguiente palabra.

**Meta de la semana:** ver un vector y una matriz sin miedo. Entender intuitivamente qué es una derivada y un gradiente.

---

## Fase 2 — Redes neuronales desde cero con Karpathy (Semanas 2-5)

Esta es la columna vertebral del plan. Andrej Karpathy (ex-director de IA de Tesla) creó esta serie específicamente para entender cómo funciona todo por dentro, escribiendo cada línea a mano.

### Semana 2: Backpropagation y micrograd
- [ ] Vídeo 1: "The spelled-out intro to neural networks and backpropagation"
  - https://www.youtube.com/watch?v=VMj-3S1tku0
  - ~2.5h. Construyes un motor de autodiferenciación desde cero.
  - **Ejercicio:** replica micrograd tú mismo sin mirar el código. Repo: https://github.com/karpathy/micrograd

### Semana 3: Modelos de lenguaje (Makemore parte 1-2)
- [ ] Vídeo 2: "The spelled-out intro to language modeling: building makemore"
  - https://www.youtube.com/watch?v=PaCmpygFfXo
  - Bigramas, conteo de frecuencias, tu primer modelo de lenguaje.
- [ ] Vídeo 3: "Building makemore Part 2: MLP"
  - https://www.youtube.com/watch?v=TCH_1BHY58I
  - Perceptrón multicapa, embeddings, redes feedforward.
  - **Ejercicio:** entrena makemore con nombres en español.

### Semana 4: Redes más profundas (Makemore parte 3-5)
- [ ] Vídeo 4: "Building makemore Part 3: Activations & Gradients, BatchNorm"
  - https://www.youtube.com/watch?v=P6sfmUTpUmc
- [ ] Vídeo 5: "Building makemore Part 4: Becoming a Backprop Ninja"
  - https://www.youtube.com/watch?v=q8SA3rM6ckI
- [ ] Vídeo 6: "Building makemore Part 5: Building a WaveNet"
  - https://www.youtube.com/watch?v=t3YJ5hKiMQ0
  - **Estos tres** te dan intuición profunda sobre cómo se entrenan las redes en la práctica.

### Semana 5: El Transformer — el evento principal
- [ ] Vídeo 7: "Let's build GPT: from scratch, in code, spelled out"
  - https://www.youtube.com/watch?v=kCc8FmEb1nY
  - ~2h. Construyes un GPT completo: tokenización, self-attention, transformer blocks, generación.
  - **Ejercicio:** entrénalo con el dataset de Shakespeare incluido. Luego cambia el dataset por algo tuyo.
- [ ] Repo nanoGPT: https://github.com/karpathy/nanoGPT
  - Clona, lee el código, entiende cada archivo.

**Meta de la fase:** haber construido un GPT funcional con tus propias manos y entender cada componente.

---

## Fase 3 — Refuerzo teórico (Semana 6)

Con la práctica de Karpathy como base, ahora la teoría cobra sentido.

- [ ] "The Illustrated Transformer" — Jay Alammar
  - https://jalammar.github.io/illustrated-transformer/
  - La mejor explicación visual del mecanismo de atención.
- [ ] "The Illustrated GPT-2" — Jay Alammar
  - https://jalammar.github.io/illustrated-gpt2/
- [ ] Paper original: "Attention Is All You Need" (Vaswani et al., 2017)
  - https://arxiv.org/abs/1706.03762
  - Léelo con calma. Después de Karpathy y Alammar, lo vas a entender.
- [ ] "The Little Book of Deep Learning" — François Fleuret
  - https://fleuret.org/francois/lbdl.html
  - PDF gratis, 170 páginas. Denso pero excelente como referencia.

**Meta de la semana:** conectar lo que construiste a mano con la teoría formal.

---

## Fase 4 — PyTorch y experimentación (Semanas 7-8)

Ahora que sabes qué pasa por debajo, usar un framework tiene sentido.

- [ ] Tutorial oficial PyTorch: "Learn the Basics"
  - https://pytorch.org/tutorials/beginner/basics/intro.html
  - Tensores, autograd, datasets, modelos.
- [ ] Reimplementar tu GPT de nanoGPT usando PyTorch idiomático
  - Compara tu versión "a mano" con la versión framework.
- [ ] Experimentar:
  - [ ] Cambiar hiperparámetros (capas, heads, learning rate, context length)
  - [ ] Entrenar con distintos datasets (código Python, letras de canciones, textos en español)
  - [ ] Entrenar tu propio tokenizer con SentencePiece
  - [ ] Medir y comparar resultados (loss, calidad del texto generado)

**Meta de la fase:** tener intuición sobre cómo cada decisión de diseño afecta al resultado.

---

## Fase 5 — Proyecto propio (Semanas 9-10)

- [ ] Elegir un dominio que te motive
- [ ] Recopilar y curar un dataset
- [ ] Diseñar la arquitectura (tamaño, tokenizer, hiperparámetros)
- [ ] Entrenar, evaluar, iterar
- [ ] Documentar lo aprendido

---

## Recursos de referencia rápida

| Recurso | Tipo | Para qué |
|---|---|---|
| 3Blue1Brown | YouTube | Intuición matemática |
| Karpathy "Zero to Hero" | YouTube + código | Construir desde cero |
| Jay Alammar blog | Blog visual | Entender attention |
| "Attention Is All You Need" | Paper | La fuente original |
| "The Little Book of DL" | PDF/libro | Referencia teórica compacta |
| Dive into Deep Learning (d2l.ai) | Libro online | Profundizar con código |
| nanoGPT repo | GitHub | Código de referencia |
| StatQuest | YouTube | Estadística/probabilidad clara |

---

## Consejos

- **No avances sin entender.** Es mejor repetir un vídeo que pasar al siguiente sin pillar el concepto.
- **Escribe código.** Ver un vídeo ≠ entenderlo. Replicar el código a mano = entenderlo.
- **Toma notas de lo que te sorprende.** Las sorpresas son donde está el aprendizaje real.
- **No te obsesiones con las mates.** Con la intuición visual de 3Blue1Brown es suficiente para empezar. La formalidad viene después si quieres.

---

*Plan creado 2026-06-23 por KAIROS para Javier.*
