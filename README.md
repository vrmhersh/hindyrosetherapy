# Therapy website (two brands, one codebase)
npm install
npm run dev                      # Hindy Rose
VITE_BRAND=helen npm run dev     # Helen Rose
Deploy each as its own Vercel project from this repo. For the Helen project add the environment variable VITE_BRAND = helen.
Brand details (name, email, LinkedIn) live at the top of src/content.js.

## Adding your LinkedIn link
The LinkedIn links (footer, About page, Contact page) stay hidden until you add your real profile address.
1. Open your LinkedIn profile in a browser and copy the address from the address bar. It looks like `https://www.linkedin.com/in/your-name-123456`.
2. Open `src/content.js` and find the line `linkedin: "https://www.linkedin.com/in/REPLACE-WITH-YOUR-PROFILE",`. There is one under `hindy` and one under `helen`.
3. Replace the address between the quotes with yours. Keep the quotes and the comma at the end.
4. Save, commit and push. The LinkedIn links appear on the site automatically.

## Hosting the photos yourself (instead of Base44)
All the photos currently load from Base44's servers. To copy them into this site:
1. Run `npm install` (first time only), then `npm run photos`.
   This downloads every photo into `images-source/`, makes small, fast versions in `public/img/`, and switches the site over to them.
2. Run `npm run dev` and check the photos appear.
3. Commit and push, making sure the new files in `public/img/` are included.

To use a different photo for the page headers or office, put your own file in `images-source/` named hero, about-hero or office (.jpg/.png/.webp), then run `npm run images`.

## Box photos
The service boxes and the four small "What you can expect" tiles use the original photos. Like the other photos they load from Base44 until you run `npm run photos` (see above), which copies them into this site.
To change one later, put your photo in `images-source/` named pct, cbt, eft (service boxes) or dew, stone, linen, fern (the four tiles), run `npm run images`, then commit and push.

## Link preview picture (WhatsApp, Facebook, LinkedIn)
Each brand has a preview picture at `public/hindy/og.png` and `public/helen/og.png`. For it to show when the site is shared, add an environment variable in Vercel called `VITE_SITE_URL` set to the site's full address, for example `https://www.example.co.uk` (no slash at the end), then redeploy.

## Logos and favicons
Each brand has its own folder in `public/` (`public/helen`, `public/hindy`) and uses only its own files:
- `logo-mark.webp` is the round "HR" roundel in the header, `logo.webp` is the full logo in the footer.
- `favicon.ico`, `favicon-32.png`, `icon-192.png` and `apple-touch-icon.png` are the browser-tab and phone home-screen icons. They are linked from `vite.config.js`.
- To swap a logo, replace those files (keep the names) and redeploy.

### Without a computer: let GitHub do it
You can also copy the photos without installing anything. On GitHub open this repository, go to **Actions**, choose **Save photos** and click **Run workflow**. After a minute or two it saves the photos into `images-source/` and `public/img/`, switches the site over to them, and the website rebuilds itself. Run it again after replacing any photo in `images-source/`.
