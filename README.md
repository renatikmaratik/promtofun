# Promt of Fun

Весёлая игра на FastAPI: нажимаешь кнопку — получаешь случайный шуточный промт для ИИ. Можно скопировать в буфер обмена и отправить в любой чат с LLM.

В базе более 200 промтов — от «Объясни квантовую физику голосом пирата» до «Напиши трагикомедию о пульте от телевизора, который ушёл из дома».

## Стек

- **Backend:** Python 3.9+, FastAPI, Uvicorn
- **Frontend:** HTML + CSS + ванильный JavaScript (никакой сборки)

## Запуск в Docker

Самый простой способ — собрать и запустить контейнер:

```bash
docker build -t promtofun .
docker run --rm -p 8000:8000 --name promtofun promtofun
```

Затем открой [http://localhost:8000](http://localhost:8000).

Остановить: `docker stop promtofun` (флаг `--rm` автоматически удалит контейнер).

## Запуск локально (без Docker)

### 1. Склонировать репозиторий

```bash
git clone git@github.com:renatikmaratik/promtofun.git
cd promtofun
```

### 2. (Рекомендуется) Создать виртуальное окружение

```bash
python3 -m venv .venv
source .venv/bin/activate         # macOS / Linux
# .venv\Scripts\activate          # Windows
```

### 3. Установить зависимости

```bash
pip install -r requirements.txt
```

### 4. Запустить сервер

```bash
uvicorn main:app --reload
```

Сервер поднимется на `http://localhost:8000`. Флаг `--reload` перезапускает приложение при изменении файлов — удобно для разработки.

### 5. Открыть игру

Перейти в браузере на [http://localhost:8000](http://localhost:8000) и нажать «Сгенерировать».

## Структура проекта

```
.
├── main.py              # FastAPI-приложение
├── prompts.py           # Большой список шуточных промтов
├── requirements.txt     # Python-зависимости
├── Dockerfile           # Сборка контейнера
├── .dockerignore        # Что не попадает в образ
└── static/
    ├── index.html       # Страница
    ├── style.css        # Стили
    └── app.js           # Логика кнопок и fetch к API
```

## API

| Метод | Путь           | Ответ                                         |
|-------|----------------|-----------------------------------------------|
| GET   | `/`            | HTML-страница игры                            |
| GET   | `/api/prompt`  | `{"prompt": "...", "total": <число промтов>}` |

## Как добавить свои промты

Открой [prompts.py](prompts.py) и добавь новые строки в список `PROMPTS`. При запущенном сервере с `--reload` изменения подхватятся автоматически.

## Остановка сервера

`Ctrl+C` в терминале, где запущен `uvicorn`.
