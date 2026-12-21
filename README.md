# k6 Performance & Load Testing CI

[![k6 Performance & Load CI](https://github.com/PinoJoel/k6-load-testing-ci/actions/workflows/k6-load.yml/badge.svg)](https://github.com/PinoJoel/k6-load-testing-ci/actions/workflows/k6-load.yml)
![k6](https://img.shields.io/badge/Grafana%20k6-7D64FF?style=flat-square&logo=k6&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![CI/CD](https://img.shields.io/badge/GitHub%20Actions-2088FF?style=flat-square&logo=github-actions&logoColor=white)

Suite de **pruebas de carga y performance** con **Grafana k6**, validación automática de **SLA Thresholds** (`p95`, tasa de errores y checks) y generación de reporte HTML ejecutivo en **GitHub Actions CI/CD**.

---

## 🎯 Cobertura y Umbrales SLA

| ID | Escenario / Métrica | Tipo | Umbral SLA |
| :--- | :--- | :--- | :--- |
| **PERF-01** | Ramp-up `5 → 10 VUs` (`GET /posts`, `GET /posts/1`) | Load Test | `p(95) < 2000 ms` |
| **PERF-02** | Tasa de fallos HTTP | Estabilidad | `http_req_failed < 1%` |
| **PERF-03** | Validación funcional bajo carga | Checks | `checks > 99%` |

---

## 🗂️ Arquitectura del Proyecto

```text
k6-load-testing-ci/
├── .github/workflows/
│   └── k6-load.yml            # Pipeline CI/CD con Grafana k6 + artefacto HTML
└── scripts/
    └── api_load_test.js       # Script k6 (stages, thresholds, handleSummary HTML)
```

---

## 🚀 Cómo ejecutar localmente

```bash
git clone https://github.com/PinoJoel/k6-load-testing-ci.git
cd k6-load-testing-ci
mkdir -p reports
k6 run scripts/api_load_test.js
```

---

👨‍💻 **Autor:** [Joel Pino](https://www.linkedin.com/in/pinojoe/) — QA Automation Engineer & SDET
