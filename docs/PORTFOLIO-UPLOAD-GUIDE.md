# Adding a new film to the portfolio

1. Make a web copy (720p, watermarked). Example with ffmpeg:

       ffmpeg -i "Master.mov" -vf "scale=w='if(gt(iw,ih),min(1280,iw),min(720,iw))':h=-2,drawtext=fontfile=Arial.ttf:text='RUDRAYAAN STUDIOS':fontsize=h/34:fontcolor=white@0.55:x=w-tw-h/28:y=h/28" -c:v libx264 -crf 24 -preset medium -c:a aac -b:a 128k -movflags +faststart new-film.mp4

2. Save it as `assets/videos/<category>/<file>.mp4` and a poster frame as `assets/posters/<category>/<file>.jpg`.
   Category folders: `ai-visual-worlds`, `celebration-ai`, `award-shows`, `ugc`.
3. Open `portfolio-data.js`, find the category, and add a line to a project's `videos` (or add a new project):

       { file: "new-film", title: "Film title", version: "Trailer", duration: "1:30", format: "landscape" },

   `format` is `vertical` (9:16), `landscape` (16:9) or `wide` (LED / ultra-wide).
4. Upload (or `git push`) the changed files. The homepage counts, category cards and the portfolio page update automatically.

To add a whole new category, copy one category block in `portfolio-data.js`, give it a new `id`, and create the matching folders.

Never upload original masters to the web server — only the watermarked web copies.
