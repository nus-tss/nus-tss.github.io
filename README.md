# nus-tss.github.io

This website uses [Jekyll](https://jekyllrb.com).

In order to test the website locally, you can use:
```
bundle exec jekyll serve
```

The website will be hosted locally under `localhost:4000`.


## Setting up for development and update

1. Install ruby version 3.3.8 (or just version 3.3). Installation guide can be found at `https://www.ruby-lang.org/en/documentation/installation/`. After installation, run `ruby -v` in terminal to check whether ruby has been installed successfully.
2. Install bundler and jekyll with `gem install bundler jekyll`.
3. In this directory, run `bundle install` to install depedencies.
4. Run `bundle exec jekyll serve` to start the server. If everything works ok, the local website can be accessed at `http://127.0.0.1:4000/`.

Now the local setup is complete. To make changes to the website, make changes to the source code and save it. The locally deployed site should automatically reflect the change after refreshing. Sometimes bigger changes may not be automatically rendered; in this case, stop the server with ctrl-c and restart it.

After checking the changes on the local server, stop the local server with ctrl-c. Commit the changes with `git add ...` and `git commit -m "..."`. Then push the committed changes to github with `git push`. The production site should be updated with the new changes after a few minutes.

## Editing tips

- **News items** (`_pages/news.md`, `_pages/fuzzing_news.md`): copy an existing item. Each item starts with `<hr>` and puts its anchor on the row, e.g. `<div class="row" id="may-2026">`. Anchor ids must be unique on the page. Do not use `<div id='…'/>` (HTML has no self-closing `<div>`) or `---` between HTML blocks (Markdown does not turn it into a line there).
- **Team members** (`_data/team/*.yml`): put the photo in `images/team/individuals/`. If the file is missing, a grey placeholder is shown instead of a broken image.
- **Images**: please resize photos before uploading — about 1600 px wide for photos and 800 px for headshots is plenty. Phone and camera originals (5–16 MB) make pages very slow to load.
- **Fuzz Testing tab bar**: its links come from the "Fuzz Testing" entry in `_data/navigation.yml`.
