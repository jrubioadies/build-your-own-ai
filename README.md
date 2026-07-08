# Build Your Own AI — From Zero to a Working GPT

![Build Your Own AI](assets/linkedin_cover.png)

A hands-on, **8–10 week study plan** to understand modern AI by building it yourself —
from the math foundations all the way to coding a working GPT and re-implementing it in PyTorch.

No black boxes. You code every layer by hand, then connect it to the theory.

---

## 📚 The roadmap

| Phase | Focus | What you build |
|-------|-------|----------------|
| **1** | Visual math (linear algebra, calculus, probability) | Intuition for vectors, matrices, gradients |
| **2** | Neural nets from scratch (Karpathy's *Zero to Hero*) | `micrograd`, `makemore`, backprop by hand |
| **3** | Theory reinforcement | The Transformer & attention, *Attention Is All You Need* |
| **4** | PyTorch & experimentation | Re-implement your GPT idiomatically, tune, compare |
| **5** | Your own project | Curate data, train, evaluate, document |

Full detail: [`PLAN_ESTUDIO.md`](PLAN_ESTUDIO.md) *(course content is in Spanish)*.

---

## 🚀 The tracker app

A tiny, dependency-free web app to follow the plan and check off your progress
(saved automatically in your browser via `localStorage`).

**Run it — no build, no server needed:**

```bash
# Option A: just open the file
open app/index.html          # macOS
xdg-open app/index.html      # Linux

# Option B: serve it locally
cd app && python3 -m http.server 8777
# then visit http://localhost:8777/
```

---

## 🗂️ Structure

```
.
├── README.md
├── LICENSE
├── PLAN_ESTUDIO.md        # the full study plan (ES)
├── app/                   # progress-tracker web app (HTML/CSS/JS)
│   ├── index.html
│   ├── style.css
│   ├── app.js
│   └── icon.png
├── diario/                # daily study logs with exercises & self-tests
│   └── 2026-06-23.md
└── assets/
    └── linkedin_cover.png
```

## 🙌 Credits

Study plan originally drafted by **KAIROS**. Packaged and maintained by **Javier**.

## 📄 License

[MIT](LICENSE) — use it, fork it, learn from it.
