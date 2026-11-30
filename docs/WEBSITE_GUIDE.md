# WiCS Website Guide

How to update, deploy, and manage the NJIT Women in Computing Society website. Written for current and future e-board members.

## Quick Reference

| Item | Details |
|---|---|
| Live site | https://wicsnjit.com |
| Code repository | https://github.com/WicsNJIT/njitwics-website |
| Repo owner | The `WicsNJIT` club GitHub account |
| Hosting | GitHub Pages (free) |
| Domain registrar | GoDaddy (`wicsnjit.com`) |
| Branch that publishes | `main`, root folder |
| Time for changes to go live | About 1 to 2 minutes after a commit to `main` |

Account logins (GitHub, GoDaddy) are kept privately by the e-board. Never put passwords, keys, or personal contact info in this repo. **The repo is public**, so anyone can read every file in it.

## How the Site Is Organized

It is a plain HTML/CSS/JavaScript site. There is no build step, no framework, and nothing to install.

| Path | What it is |
|---|---|
| `index.html` | Home page |
| `about.html` | About page |
| `events.html` | Events page |
| `resources.html` | Resources page |
| `team.html` | Our Team page (e-board members) |
| `get-involved.html` | Get Involved page |
| `sponsors.html` | Sponsors page |
| `css/styles.css` | All styling for every page |
| `js/main.js` | Shared JavaScript (navigation, interactions) |
| `assets/` | Images used by the site |
| `assets/team/` | E-board headshots (the site uses the `sq_` square versions) |
| `assets/sponsors/` | Sponsor logos |
| `README.md` | Public overview of the repo |
| `docs/WEBSITE_GUIDE.md` | This guide |
| `CNAME` | Tells GitHub Pages to serve the site at `wicsnjit.com`. **Do not delete or edit.** |

**Note:** Put all new images inside `assets/`. Do not leave image files loose at the top level of the repo.

## Making Changes

Deployment is automatic. Any commit to the `main` branch republishes the site. You do not need to "deploy" anything by hand.

### Option 1: Edit in the browser (best for small changes)

1. Go to https://github.com/WicsNJIT/njitwics-website and sign in.
2. Click the file you want to change (for example `events.html`).
3. Click the pencil icon (Edit this file).
4. Make your change.
5. Click **Commit changes**, write a short message (for example "Add spring GBM date"), and commit to `main`.

To upload an image: open the folder (for example `assets/team`), click **Add file > Upload files**, drag the image in, and commit.

### Option 2: Edit on your computer (best for bigger changes)

```bash
git clone https://github.com/WicsNJIT/njitwics-website.git
cd njitwics-website

# Preview locally: just open index.html in your browser

git add .
git commit -m "Describe what you changed"
git push
```

Always `git pull` before you start editing, in case someone else made changes.

## Checking That a Change Is Live

1. Open the repo's **Actions** tab.
2. Look for the latest **pages build and deployment** run.
   - Green check: published.
   - Red X: something failed. Click it to see why.
3. Visit https://wicsnjit.com and hard refresh (**Ctrl+Shift+R** on Windows, **Cmd+Shift+R** on Mac) so your browser does not show an old cached copy.

## Common Tasks

### Update the e-board on the Team page

1. Crop each new headshot to a square and name it to match the role, for example `sq_president.jpg`.
2. Upload it to `assets/team/`. Using the same file name replaces the old photo automatically.
3. In `team.html`, update each member's name, the image `alt` text (the person's name), and role.
4. Commit.

Keep image files reasonably small (under about 500 KB) so the page loads fast. Use `.jpg` or `.png`. Browsers cannot display `.HEIC` files from iPhones, so convert them first.

### Add or update events

Edit `events.html`. Copy an existing event block, paste it, and change the details. Event photos go in `assets/`.

### Add a sponsor

1. Upload the logo to `assets/sponsors/`.
2. In `sponsors.html`, copy an existing sponsor entry and update the image path and name.

### Change the navigation bar or footer

The nav bar and footer are written out separately in **each** of the 7 HTML pages. If you change a link, email, or social account there, update it in all 7 files so the pages stay consistent.

### Change styling

Edit `css/styles.css`. Every page loads it with a version tag like `css/styles.css?v=5`. After changing the CSS, bump that number (for example to `?v=6`) in all 7 HTML files so visitors' browsers load the new styles instead of an old cached copy.

## Domain and DNS

The domain `wicsnjit.com` is registered through GoDaddy and points to GitHub Pages. These DNS records must stay in GoDaddy (**My Products > wicsnjit.com > DNS**):

| Type | Name | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | wicsnjit.github.io |

Leave GoDaddy's other default records (NS, SOA, `_domainconnect`, `_dmarc`) alone.

**Renewal:** The domain must be renewed every year or the site goes offline. Keep auto-renew on in GoDaddy and confirm the payment method before it expires. Whoever manages club finances should know the renewal date.

## GitHub Pages Settings

Found at **repo > Settings > Pages**. These should already be set and normally never need changing:

| Setting | Value |
|---|---|
| Source | Deploy from a branch |
| Branch | `main` / `(root)` |
| Custom domain | `wicsnjit.com` |
| Enforce HTTPS | Checked |

The repo must stay **public**. GitHub Pages is only free for public repositories, so making it private takes the site down.

## Managing Access

Instead of sharing the `WicsNJIT` login with everyone, add e-board members as collaborators on the repo:

1. Go to **repo > Settings > Collaborators > Add people**.
2. Enter their GitHub username.
3. Choose a role:

| Role | Give to |
|---|---|
| Admin | President, VP |
| Write | Tech/operations chair, anyone who edits content |

Remove people who are no longer on the e-board.

## E-Board Transition Checklist

Do this every time the e-board changes:

- [ ] Pass the `WicsNJIT` GitHub login and the GoDaddy login to the new president through a private channel, not in this repo.
- [ ] Add the new president and tech chair as collaborators. Remove outgoing members.
- [ ] Update `team.html` and the photos in `assets/team/`.
- [ ] Confirm the domain auto-renew and payment method in GoDaddy.
- [ ] Make sure at least two current e-board members can sign in to both GitHub and GoDaddy, so the club never gets locked out.
- [ ] Walk the new tech chair through this guide.

## Troubleshooting

| Problem | Fix |
|---|---|
| Change does not show up | Wait 2 minutes, check the Actions tab, then hard refresh. |
| Image is broken | Check the path and capitalization. `photo.JPG` and `photo.jpg` are different on the live site. |
| Site shows a 404 | Make sure `index.html` and `CNAME` are still in the top level of the repo and the repo is public. |
| "Not secure" warning | In Settings > Pages, make sure **Enforce HTTPS** is checked. If the box is grayed out, wait an hour after any DNS change. |
| Site down entirely | Check that the domain has not expired in GoDaddy and the DNS records above are unchanged. |
| Custom domain got removed in Settings | Re-enter `wicsnjit.com` under Settings > Pages > Custom domain and save. |

## Contact

Questions about the site: wicsnjit@gmail.com
