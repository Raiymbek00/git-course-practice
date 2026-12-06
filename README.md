# Git Lessons

Учебный проект по курсу ITDoctor «Git и GitHub для начинающих». В репозитории собрана история упражнений с коммитами, ветками и слияниями.

## Что открыть

- [Сайт на GitHub Pages](https://raiymbek00.github.io/git-course-practice/) показывает команды для статуса, истории и веток. Для локального просмотра откройте [index.html](index.html).
- [Задания по всем 24 урокам](docs/course.md) перечислены в порядке видео. У каждого урока указано, что сделано и что открыть для проверки.
- [Примеры Markdown](docs/markdown.md) содержат разметку из урока 18.
- [HTML-фрагмент на GitHub Gist](https://gist.github.com/Raiymbek00/f1963b98cea9f74e1286a53cf3388ff5) опубликован в уроке 20. Изменения видны в разделе Revisions.
- [README профиля](https://github.com/Raiymbek00) опубликован в уроке 22. Для урока 23 можно открыть [слитый Pull Request](https://github.com/Raiymbek00/Spoon-Knife/pull/1).

## Как посмотреть историю

```bash
git status --short
git log --graph --oneline --decorate --all
git show --stat HEAD
```

Из корня комплекта откройте папку `git-lessons` в VS Code. Расширение Git Graph показывает, где разошлись `main`, `develop` и `fix-conflict`. Команда `git remote -v` покажет учебные remotes внутри комплекта.

## Источник

[Плейлист ITDoctor](https://www.youtube.com/playlist?list=PLuY6eeDuleIMtvOvJBAbakwcIdEt7IAXT)
