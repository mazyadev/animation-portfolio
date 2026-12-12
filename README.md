# MazyaDev Portfolio

Обновлённый статический сайт для GitHub Pages: тёплая редакционная палитра и две вкладки — Combat Bundle и Zombie Bundle.

## Куда добавлять видео

Все MP4-файлы положи в `assets/videos/`.

### Combat Bundle
- `jab-cross.mp4`
- `hook.mp4`
- `uppercut.mp4`
- `front-kick.mp4`
- `block.mp4`
- `hit-reaction.mp4`

### Zombie Bundle
- `zombie-01.mp4`
- `zombie-02.mp4`
- `zombie-03.mp4`

Для Zombie Bundle сейчас добавлены три слота-превью. Когда определишь названия своих zombie-анимаций, поменяй подписи в `index.html` в секции `zombie-panel`. Если видеофайл называется иначе — измени имя в `src="assets/videos/..."`.

## Что менять
- `index.html`: имя, тексты About, ссылки контактов, названия анимаций и имена видеофайлов.
- `css/style.css`: внешний вид и адаптивная верстка.
- `js/main.js`: переключение вкладок и управление воспроизведением видео.

## Публикация
1. Загрузи содержимое папки в корень репозитория GitHub.
2. Открой **Settings → Pages**.
3. Выбери **Deploy from a branch**.
4. Branch: `main`; folder: `/(root)`.
5. Нажми **Save**.

После push/commit в `main` GitHub Pages обновит сайт автоматически.
