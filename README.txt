RAWWAVE — запуск только с iPhone через GitHub Pages

1. В Safari открой github.com и войди в аккаунт.
2. Нажми + → New repository.
3. Название: rawwave. Выбери Public, затем Create repository.
4. В репозитории нажми Add file → Upload files.
5. Распакуй этот ZIP в приложении «Файлы» на iPhone. Загрузи ВСЕ файлы из папки проекта в корень репозитория (index.html должен лежать в корне, не внутри дополнительной папки).
6. Нажми Commit changes.
7. Открой Settings → Pages.
8. В Build and deployment выбери Deploy from a branch; Branch: main; Folder: /(root); Save.
9. Подожди публикации и открой адрес вида https://ТВОЙ-ЛОГИН.github.io/rawwave/
10. В Safari нажми «Поделиться» → «На экран Домой» → «Добавить».

Сейчас интерфейс, тёмная/светлая тема и базовый каркас плеера готовы. Для поиска музыки нужен Jamendo Client ID: https://developer.jamendo.com/
В app.js замени PASTE_YOUR_JAMENDO_CLIENT_ID_HERE на полученный ID. Это можно сделать через GitHub: открой app.js → карандаш Edit → измени строку → Commit changes.

Важно: PWA не становится нативным iOS-приложением из App Store. Это веб-приложение, которое устанавливается на экран Домой. Каталог Jamendo — независимая музыка; популярные коммерческие треки доступны только при наличии соответствующих прав/лицензий. Никакой обход геоблокировок или восстановление вырезанных фрагментов не предусмотрено.
