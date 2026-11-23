Client hub site starter (DPP)
=============================
One copy of this folder per client. Contents:
  netlify.toml                      Netlify settings
  netlify/functions/board.mjs       Reads the board data from Notion  -> /api/board
  netlify/edge-functions/auth.mjs   Password box in front of the site (free plan)
  public/index.html                 The client view of the hub (built by make-client-page.py)
  make-client-page.py               Builds public/index.html from the hub's HTML

Netlify environment variables needed: NOTION_TOKEN, NOTION_PAGE_ID, SITE_USERNAME, SITE_PASSWORD
Full step-by-step instructions are in the Setup-guide-new-client-hub document.
