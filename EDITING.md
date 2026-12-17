# How to update the TSS website

You do not need to write any code or HTML. You edit the website through
**Pages CMS**, a free website that shows simple forms (title, date, picture, text)
and saves your changes to GitHub for you. The live website updates itself
a few minutes after you save.

## One-time setup

1. Make sure you have a GitHub account, and that it has **write access** to the
   `nus-tss/nus-tss.github.io` repository (ask the website admin to add you).
2. Go to **<https://app.pagescms.org>** and click **Sign in with GitHub**.
3. The first time only, Pages CMS asks to install its GitHub App. Choose the
   **nus-tss** organization and the **nus-tss.github.io** repository.
   (If you are not an owner of the organization, ask the admin to do this step.)
4. Open **nus-tss/nus-tss.github.io**. Make sure the branch shown is **main**.

After that, you only need step 2 and 4.

On the left you will see: **News**, **Team**, **Research projects**,
**Technologies (tools)**, **Media** (pictures and PDFs).

## Add a news item

1. Click **News**, then **Add news**.
2. Fill in:
   - **Title**: the headline, e.g. *Jane Doe receives Best Paper Award*.
   - **Date**: any day in the right month (only month and year are shown).
   - **One-line summary** *(optional)*: the line shown in the short news list on
     the Home and News pages. Leave empty to use the title.
   - **Show on Home and News pages**: normally on.
   - **Show on Fuzz Testing news page**: turn on for fuzzing-related news.
   - **Pictures** *(optional)*: click **Add**, upload or choose a picture, and
     optionally a link to open when someone clicks it. Use width about **120**
     for a portrait photo and **200–300** for a wide photo.
   - **Full text** *(optional)*: the full story. You can make text bold, add links,
     and lists with the toolbar.
     If you leave it empty, the news appears only as one line in the list.
3. Click **Save**. Done. The website shows it in a few minutes.

The newest news is always shown first — the order is by date, so you never
need to move anything around.

## Edit or delete a news item

Click **News**, click the item, change it and **Save**.
To delete it, use the delete option in the item's menu.

## Team members

Click **Team**, then the right list (Current PhD students, PhD alumni, …).

- **Add a person**: scroll to the bottom and click **Add**.
- **Edit a person**: click their name to open their details.
- **Move a person** (e.g. a student who graduated): add them to *PhD alumni*,
  then remove them from *Current PhD students*. Their photo can be chosen again
  from the existing pictures.
- **Order**: people appear on the website in the same order as in the list. Drag
  an entry by its handle to move it.
- **Photo**: click the photo field and upload a picture (a square photo looks best).

Remember to click **Save** after changes.

## Research projects

Click **Research projects**. Each project has a name, website, funding, years
and an optional logo. **Current project** decides whether it is listed under
current or past projects on the Home and Research pages. When a project ends,
just switch it off.

## Technologies (tools)

Click **Technologies (tools)**, open a category, and add or edit a tool.
Papers (venue + PDF link), a note such as *released 2019*, and an award
(shown in red) are optional.

## Tips

- **Preview before saving is not available**, but every save can be undone: the
  website admin can restore any earlier version from GitHub's history.
- If the website does not change after ~10 minutes, tell the admin. A broken
  change does not take the website down — the old version stays online.
- Picture file names: avoid spaces; Pages CMS renames files safely for you.
- Pages that are **not** in Pages CMS (the Home page introduction, the APR and
  Fuzz Testing overview pages) change rarely; ask the admin for those.
