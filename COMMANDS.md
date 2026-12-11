# Все команды терминала

Ниже — готовый сценарий для macOS/Linux/Git Bash. Команды нужно выполнять по порядку.

## 1. Создать папку проекта

```bash
mkdir nyanmp3-site
cd nyanmp3-site
```

## 2. Создать файлы сайта

```bash
touch index.html style.css script.js README.md COMMANDS.md
```

После этого вставить содержимое файлов из этого проекта в соответствующие файлы.

## 3. Проверить проект локально

Если установлен Python:

```bash
python3 -m http.server 8000
```

Открыть в браузере:

```text
http://localhost:8000
```

Остановить сервер:

```text
Ctrl + C
```

## 4. Подготовить Git

```bash
git init
git branch -M main
git add .
git commit -m "Create nyan.mp3 artist website"
```

## 5A. Вариант через GitHub CLI

Сначала войти:

```bash
gh auth login
```

Создать публичный репозиторий и отправить код:

```bash
gh repo create nyanmp3-site --public --source=. --remote=origin --push
```

## 5B. Вариант через обычный Git

1. На GitHub создать новый публичный репозиторий с именем `nyanmp3-site`.
2. Не добавлять README, `.gitignore` и лицензию, потому что файлы уже есть локально.
3. Выполнить, заменив `YOUR_USERNAME` на свой логин:

```bash
git remote add origin https://github.com/YOUR_USERNAME/nyanmp3-site.git
git push -u origin main
```

## 6. Включить GitHub Pages

В репозитории открыть:

```text
Settings → Pages
```

В блоке `Build and deployment` выбрать:

```text
Source: Deploy from a branch
Branch: main
Folder: / (root)
```

Нажать `Save`.

Через некоторое время сайт будет доступен по адресу:

```text
https://YOUR_USERNAME.github.io/nyanmp3-site/
```

## 7. Обновить сайт после изменений

```bash
git add .
git commit -m "Update nyan.mp3 website"
git push
```
