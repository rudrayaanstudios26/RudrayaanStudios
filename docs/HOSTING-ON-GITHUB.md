# Hosting the Rudrayaan Studios website on GitHub Pages

This folder is ready to be a GitHub repository: `index.html` sits at the root, every link is relative, and there is no build step.

```
rudrayaan-studios-website/        <- repository root (what GitHub Pages serves)
├── index.html                    homepage
├── work.html                     portfolio
├── ai-visual-worlds.html         old link, forwards to work.html
├── 404.html                      "page not found"
├── style.css  portfolio.css  protection.css
├── app.js  work.js  player.js  portfolio-data.js  protection.js  scene.js
├── assets/
│   ├── logo-mark.png  logo-full.png  favicon.png  cinema.jpg
│   ├── three.module.js  three.core.js
│   ├── clients/        8 client logos (.webp)
│   ├── posters/<category>/*.jpg
│   └── videos/<category>/*.mp4
├── docs/                         notes for the team (this file, etc.)
├── README.md
├── .nojekyll                     serve files as-is
├── .gitignore
└── .htaccess                     only used on Hostinger; GitHub ignores it
```

---

## Before you start: three things to know

1. **Don't use the "Upload files" button on github.com.** The browser upload takes at most 25 MB per file. Six of the videos are bigger (the largest is 75 MB). Use **GitHub Desktop** (Step 2A) or the **command line** (Step 2B). Both handle files up to 100 MB.
2. **On the free plan the repository has to be public**, which means anyone can open the repo and download the MP4s. The `.htaccess` video protection also does nothing on GitHub. If that's a problem, see "Keeping the videos private" at the end.
3. **Size limits:** the site is about 412 MB. GitHub Pages allows up to 1 GB per site and about 100 GB of traffic a month. That's fine for a portfolio, but a viral video could hit the traffic limit.

---

## Step 1: Create the repository

1. Sign in at github.com (or create a free account).
2. Click **+** (top right), then **New repository**.
3. Name it `rudrayaan-studios-website`, or name it `<your-username>.github.io` if you want the site at the root address.
4. Choose **Public**. **Don't** tick "Add a README", ".gitignore" or "license", because this folder already has them.
5. Click **Create repository**.

## Step 2A: Upload with GitHub Desktop (easiest)

1. Install GitHub Desktop from desktop.github.com and sign in.
2. **File → Add local repository…** and choose this `rudrayaan-studios-website` folder.
3. When it says "this directory does not appear to be a Git repository", click **create a repository**, then **Create repository**. Leave the other settings as they are.
4. Type a summary such as `First upload of website` and click **Commit to main**.
5. Click **Publish repository**. Untick **Keep this code private** (needed on the free plan), then click **Publish**.
   If you already created the repo in Step 1, use **Repository → Repository settings → Remote** and paste its URL instead, then **Push origin**.
6. Wait for the upload to finish. It's about 412 MB, so it can take a while.

## Step 2B: Upload from the command line (Terminal)

```bash
cd path/to/rudrayaan-studios-website
git init -b main
git add .
git commit -m "First upload of website"
git remote add origin https://github.com/<your-username>/rudrayaan-studios-website.git
git push -u origin main
```

GitHub prints a warning for files over 50 MB (`cfca-trailer-2025.mp4`, `vishvak-ck.mp4`). This is only a warning and the push still succeeds. If the push stalls on a slow connection, run `git config http.postBuffer 524288000` and push again.

## Step 3: Turn on GitHub Pages

1. On the repository page, go to **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Set **Branch** to `main` and the folder to `/ (root)`, then click **Save**.
4. Wait 1 to 3 minutes and refresh. The address appears at the top:
   - `https://<your-username>.github.io/rudrayaan-studios-website/`
   - or `https://<your-username>.github.io/` if you named the repo `<your-username>.github.io`
5. Check progress under the **Actions** tab: a green tick means the site is live.

## Step 4 (optional): Use your own domain, e.g. rudrayaanstudios.com

1. **Settings → Pages → Custom domain**: type `www.yourdomain.com` and click **Save**. GitHub adds a `CNAME` file to the repo. Pull it into your copy before your next push: in GitHub Desktop click **Fetch / Pull origin**, or run `git pull` on the command line.
2. At your domain provider (Hostinger: **hPanel → Domains → DNS / Nameservers → DNS records**):
   - Delete any existing `A` records for `@` and any `CNAME` for `www`.
   - Add four **A** records, Name `@`, pointing to:
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - Add one **CNAME** record, Name `www`, pointing to `<your-username>.github.io`
3. DNS changes can take up to 24 hours. When GitHub shows "DNS check successful", tick **Enforce HTTPS**.

## Updating the site later

Edit the files (see `PORTFOLIO-UPLOAD-GUIDE.md` to add a film), then:

- **GitHub Desktop:** write a summary, click **Commit to main**, then **Push origin**.
- **Command line:** `git add . && git commit -m "Add new film" && git push`

The live site updates within a couple of minutes. Bump the `?v=` tags in `index.html` and `work.html` when you change CSS/JS so visitors don't see old cached files.

Don't put videos in Git LFS. GitHub Pages doesn't serve LFS files, so the videos would break.

---

## Keeping the videos private

On free GitHub Pages anyone can download the MP4s straight from the repository. Options:

- **GitHub Pro (paid):** Pages works from a **private** repo, so the code and videos aren't browsable on GitHub. The live MP4 links are still public.
- **Private repo + Vercel, Netlify or Cloudflare Pages (free tiers):** keep the repo private and connect it to one of these hosts. They deploy on every push.
- **Keep Hostinger for the live site:** the `.htaccess` direct-link blocking only works on Apache hosting like Hostinger. You can still use GitHub as a private backup with version history.
- **Move the videos to a video host** (Vimeo with domain-restricted embeds, Bunny Stream, Cloudflare Stream) and keep only the website code on GitHub. This also keeps the repo small and avoids the 100 GB/month traffic limit.
