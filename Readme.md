# Сайт IX-Ray Platform

Исходники сайта https://ixray-team.github.io/. Репозиторий движка: https://github.com/ixray-team/ixray-1.6-stcop

- `docs` — страницы, `components` — компоненты Vue, `config/.vitepress` — настройки и меню.
- `scripts/old-links.mjs` — после сборки создаёт переходы со старых адресов `/ixray-1.6-stcop/...` на новые.
- Ветка `default` публикуется автоматически. Документация веток `default` и `develop` движка ведётся здесь вместе: то, чего нет в `default`, помечается на странице.

## Зависимости
- NodeJS (https://nodejs.org/en/download)

## Запуск
```
#установка зависимостей
npm install

#запуск для разработки
npm run docs:dev
```

## Компоненты
 ``` html
 # Видео
 <Video url="" />
 
 # Изображение
 ![image](url)
 ```

## Документация

https://vitepress.dev/ru/guide/what-is-vitepress
