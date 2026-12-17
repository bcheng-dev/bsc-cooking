# Cooking Portfolio

A simple static site for showing off dishes and recipes, hosted free on GitHub Pages.

## Making it yours

| What | Where |
| --- | --- |
| Your name, intro, about text, email, Instagram | `index.html` (search for "Your Name" and `you@example.com`) |
| Dishes and recipes | `dishes.js` |
| Food photos | Drop them in `images/`, then set `image: "images/your-photo.jpg"` in `dishes.js` |
| Your portrait | Save it as `images/me.jpg` |
| Colors and fonts | Top of `styles.css` |

## Publishing on GitHub Pages

1. Push this folder to a GitHub repository.
2. On GitHub, go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
4. After a minute your site is live at `https://<your-username>.github.io/<repo-name>/`.

Every push to `main` updates the site automatically.

## Preview locally

Open `index.html` in your browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.
