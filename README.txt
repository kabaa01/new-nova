New Nova order page: how to put it on GitHub Pages (account kabaa01, repo new-nova)
The page is ONE self-contained file: order/index.html. Put it in a folder called "order" so your existing sign-up site is not overwritten.
It will then open at: https://kabaa01.github.io/new-nova/order/

Option A (website): github.com/kabaa01/new-nova > Add file > Upload files > drag in the "order" folder (path must be order/index.html) > Commit. Wait 1-2 minutes.
Option B (command line): git clone https://github.com/kabaa01/new-nova.git ; copy the "order" folder in ; git add order/index.html ; git commit -m "Add order page" ; git push
If it does not appear: Repo > Settings > Pages shows the Source. If it is a /docs folder or another branch, put the "order" folder there. Hard-refresh (Ctrl+F5).
Updating prices later: edit the CFG block at the top of order/index.html.
