# GitHub Pages package

Папка полностью готова к публикации как статический сайт GitHub Pages.

## Контакты и адрес

- Разработчик / GitHub username: `PolyakovaMargarita`
- Support email: `margaritka251289@gmail.com`
- Адрес сайта: `https://polyakovamargarita.github.io/BIP_Path_Isle_Logic_Puzzle`
- Дата политики: `13 December 2026`

## Файлы

- `index.html` — главная страница приложения.
- `privacy.html` — Privacy Policy на английском и русском с учётом Google AdMob, UMP и ATT.
- `support.html` — поддержка и FAQ на английском и русском.
- `styles.css` — общие стили, без внешних библиотек и трекеров.
- `site.js` — переключатель EN / RU; английский используется по умолчанию.
- `favicon.png` и `bip-friendly.webp` лежат рядом со страницами.
- `.nojekyll` — GitHub Pages отдаёт файлы без обработки Jekyll.

## Публикация

1. Скопируйте содержимое этой папки в `/docs` публичного GitHub-репозитория либо в отдельную ветку `gh-pages`.
2. GitHub → Settings → Pages → Deploy from a branch.
3. Выберите нужную ветку и папку `/docs` или `/root`.
4. Проверьте три публичных URL:
   - `https://polyakovamargarita.github.io/BIP_Path_Isle_Logic_Puzzle/`
   - `https://polyakovamargarita.github.io/BIP_Path_Isle_Logic_Puzzle/privacy.html`
   - `https://polyakovamargarita.github.io/BIP_Path_Isle_Logic_Puzzle/support.html`
5. После публикации убедитесь, что адрес совпадает с `LEGAL_BASE_URL` в `src/shared/config/legal.ts`.
6. Эти же Privacy и Support URL укажите в App Store Connect и Google Play Console.

## Важно для AdMob

В AdMob → Privacy & messaging должна быть опубликована European regulations message. Приложение уже использует UMP и показывает доступ к Privacy choices, когда это требуется. Если позже добавится аналитика, crash reporting, аккаунты, облачная синхронизация или новая рекламная сеть, Privacy Policy нужно обновить до выпуска такой версии.

Эта заготовка описывает фактическую текущую реализацию, но не является индивидуальной юридической консультацией.

