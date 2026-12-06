# Git Lessons

Учебный проект по курсу ITDoctor «Git и GitHub для начинающих». В репозитории собрана история упражнений с коммитами, ветками и слияниями.

## Что открыть

- [Учебная страница](index.html) показывает несколько команд Git. Для локального просмотра откройте файл в браузере.
- [Примеры Markdown](docs/markdown.md) содержат разметку из урока 18.
- [Шаблон профиля GitHub](profile/README.md) подготовлен для урока 22.

## Как посмотреть историю

```bash
git status --short
git log --graph --oneline --decorate --all
git show --stat HEAD
```

Из корня комплекта откройте папку `git-lessons` в VS Code. Расширение Git Graph показывает, где разошлись `main`, `develop` и `fix-conflict`. Команда `git remote -v` покажет учебные remotes внутри комплекта.

## Источник

[Плейлист ITDoctor](https://www.youtube.com/playlist?list=PLuY6eeDuleIMtvOvJBAbakwcIdEt7IAXT)
