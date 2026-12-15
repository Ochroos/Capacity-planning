CAPACITY — Android app (installable web app)

NEW IN THIS VERSION
  Arrows between related cards on the whiteboard; notes can be edited with a finger;
  "Not planned yet" grouped per category; repeated tasks appear on their own day;
  reminders with Snooze 5 / 15 / 30 minutes (Settings > Alerts to allow notifications).
  Earlier:   Style B colours throughout; drag and drop planning (touch and hold a task, then drag);
  Today with bubbles; Week with two category diagrams; bigger project whiteboard;
  a day (and a week) now starts at 4:00 am.

UPDATING FROM AN EARLIER VERSION
  Upload this folder to the same web address as before and open the app twice.
  Your data is kept; older projects are converted automatically.
  Tip: make a backup first (Settings > Data > Back up now).

INSTALL ON ANDROID (first time)
  1. Put this whole folder on a website host that gives you an https:// address
     (for example Netlify Drop, or GitHub Pages).
  2. Open that address in Chrome on your phone.
  3. Chrome menu (three dots) -> "Install app" (or "Add to Home screen").

WHERE YOUR DATA LIVES
  On the phone only, in the app's private folder "capacity-data":
    settings.json, tasks.json, projects.json, plan.json   small everyday files, rewritten only when changed
    history/YYYY-MM.json                                  finished work, one file per month, loaded only when viewed
    board/<id>.jpg                                        pictures on project whiteboards, one small file each (shrunk to 1280px)
  Nothing is uploaded anywhere.

IMPORTANT
  - Always open the app from the same address; data belongs to that address.
  - Clearing Chrome's site data or uninstalling the app erases the data.
    Use Settings > Data > "Back up now" now and then (file lands in Downloads).
