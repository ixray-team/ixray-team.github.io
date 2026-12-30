# Сайт IX-Ray Platform

Исходники сайта https://ixray-team.github.io/ixray-1.6-stcop/. Репозиторий движка: https://github.com/ixray-team/ixray-1.6-stcop

- `docs` — страницы, `components` — компоненты Vue, `config/.vitepress` — настройки и меню.
- `root` — файлы для корня https://ixray-team.github.io/, сейчас там переадресация на сайт.
- Ветка `default` публикуется автоматически. Документация веток `default` и `develop` движка ведётся здесь вместе: то, чего нет в `default`, помечается на странице.
- Сайт публикуется в подпапку `ixray-1.6-stcop`, чтобы старые ссылки работали. Не меняйте `base` в `config.mts` отдельно от `deploy.yml`.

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
