# Admin Portal access and roles prototype

Clickable prototype of who can open the Admin Portal and what they can do in it. All people are made up. Plain HTML, CSS and JavaScript, no build step.

**Open it:** https://mhuynh-agentsonly.github.io/admin-portal-access/

## Pages

| Page | What it shows | Link |
| --- | --- | --- |
| Start page | A list of every flow, in order | https://mhuynh-agentsonly.github.io/admin-portal-access/ |
| Users | Everyone who can open the Admin Portal, with their role. Invite someone, change their role or remove them | https://mhuynh-agentsonly.github.io/admin-portal-access/compare.html#users/new |
| Roles | What each role can view or edit. Create, edit or delete a role | https://mhuynh-agentsonly.github.io/admin-portal-access/compare.html#roles/new |
| History | Who changed access, and when | https://mhuynh-agentsonly.github.io/admin-portal-access/compare.html#history/new |
| Accept an invitation | The email, account and code pages the invited person sees | https://mhuynh-agentsonly.github.io/admin-portal-access/compare.html#join/new |
| Other Admin Portal pages | What people with Edit and with View only see on each page | https://mhuynh-agentsonly.github.io/admin-portal-access/compare.html#vo-agents/new |

## How to use it

- The bar at the top jumps between topics. **Hide bar** leaves only the product on screen.
- **Design notes** (bottom right) shows the rules and assumptions for the current screen.
- **Prototype** (bottom right) lets you sign in as another role or start over. These buttons aren't part of the design.
- For email codes, any 6 digits work. Enter 000000 to see the error.

The client side of this work lives in [client-portal-access](https://github.com/mhuynh-agentsonly/client-portal-access).
