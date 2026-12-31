/* Design notes for each screen: [name, notes]. Notes starting with "Assumption:" need a yes from the PO or devs. */
const NOTES = {
  users:['Admin Users: Users tab',[
    'The options column stays on the right when the table scrolls sideways.',
    'Users, Roles and History are tabs, like the tabs in Country Admin. Each tab has its own link, and the page always opens on Users.',
    'Names, emails and roles stay on one line. If one is too long, it ends with … and shows in full on hover. In small windows the table scrolls sideways.',
    'One row per person, with their role. Today, people are listed inside each role, so rows get very long.',
    'A small Invited or Expired label shows only for people who haven’t accepted yet. Expired means the invitation ran out.',
    'Search looks at names and emails, and the list changes while typing.',
    'The role filter sits at the right edge, under Invite New. It works like the filters on the live site: people can search it, tick more than one role, then select OK. Reset shows everyone again. Closing the list without OK changes nothing.',
    'The role filter only shows roles that someone in the list has. This includes people who haven’t accepted their invitation yet.',
    'Search and the role filter work together. Someone shows only if they match both.',
    'Assumption: each person has one role.',
    'Assumption: sorted by name, A to Z, when the page opens.',
    'The padlock is only on your own row. You can’t change your own role or remove yourself, so there’s always at least one Super Admin.',
    'The system must also block every change from people who aren’t Super Admins, not only hide the page.']],
  usersMenu:['User options',['For someone who already has access: view their details, change their role or remove them.']],
  pendingMenu:['Pending invitation: options',[
    'Resending sends a new link, and the old one stops working. The 7 days start again.',
    'Revoking stops the link straight away and takes the person off the list. There’s no confirmation, because they had no access yet.']],
  expiredMenu:['Expired invitation: options',['Remove from list only deletes the expired invitation. The person never had access.']],
  details:['User details',[
    'Opens from the options menu in the user’s row.',
    'Permissions come from the role. They can’t be changed for one person.',
    'Pages are grouped by what the role can do: Can edit, Can view and No access. A group with no pages doesn’t show.',
    'Change role opens on top. Back, X and Escape go back to User details. After the role is changed, both pop-ups close.']],
  detailsInv:['Invitation details',['Shows when the invitation expires. To change the role, revoke the invitation and send a new one.']],
  invite:['Invite New',[
    'Only @agentsonly.com and @tp.com emails can be invited.',
    'People can be invited with an email they already use in the Agent Portal or Client Portal. Today, only those people can be added.',
    'The role’s access shows here as soon as a role is selected.',
    'Create New Role is the first option in the role list. After the role is created, this pop-up comes back with the new role selected.',
    'Send invite is always enabled. If something is missing or wrong, show an error on each field and move to the first one.',
    'Assumption: the invitation expires after 7 days, as in the Client Portal.',
    'No email code is needed, except when inviting a Super Admin.']],
  inviteSuper:['Invite New: Super Admin',[
    'Assumption: inviting a Super Admin needs an email code. With a stolen login, someone could otherwise create a new account with full access.']],
  inviteErr:['Invite New: email error',[
    'Check the email when the person leaves the field. Capital letters don’t matter.']],
  sent:['Invitation sent',['The person has no access until they accept. The list shows an Invited label next to their name until then.']],
  change:['Change role',[
    'The message says if access will increase, decrease, change or stay the same. It compares every page in both roles.',
    'The box below it shows what the new role can access.',
    'The new role applies straight away, even if the person is signed in.',
    'An email code is needed to finish, unless one was entered in the last 2 hours.',
    'The person gets an email with their new role.']],
  changeSuper:['Change role: Super Admin',['Assumption: any Super Admin can make someone else a Super Admin. A second person doesn’t need to approve it.']],
  code:['Email code',[
    'Needed for: changing a role, removing someone, editing a role, deleting a role that people have, and inviting a Super Admin.',
    'Assumption: a correct code covers the next 2 hours, as proposed for the Client Portal.',
    'The code expires after 5 minutes. After 5 wrong codes, the person must ask for a new one.']],
  codeErr:['Email code: wrong code',['One message for wrong and expired codes.']],
  remove:['Remove user',[
    'The person is signed out everywhere in the Admin Portal straight away.',
    'The reason is optional. The removed person doesn’t see it.']],
  history:['History tab',[
    'Only Super Admins can open it.',
    'It lists every change to users and roles, newest first. Sign-ins and changes on other pages aren’t listed.',
    'Search finds the person who made the change and the person it affected.',
    'No one can edit or delete a row, including Super Admins.',
    'Names, emails and roles stay as they were at the time of the change.',
    'Deleting a role is one row, even when several people move to a new role.',
    'Pia still has to approve this tab. It isn’t in the mockups or in Figma.']],
  hist:['Change details',[
    'One sentence says what happened, with names. The list below has the emails and the details.',
    'If no reason was given for a removal, it says so.',
    'The developers still have to confirm that the server saves the IP address.']],
  roles:['Roles tab',[
    'One row per page and one column per role, so roles are easy to compare.',
    'The description shows when someone points at a role name.',
    'The pencil opens Edit role. Delete role is inside Edit role.',
    'Super Admin has a padlock. It can’t be edited or deleted, and it’s the only role that can open Admin Users.',
    'The Users row counts people with access. It doesn’t count invitations.',
    'The table fills the page. Rows get taller on a tall window, and the table scrolls when the rows don’t fit.',
    'The page names and role names stay in place when the table scrolls.',
    'The roles here are examples. The live roles need to be matched to these.']],
  add:['Create New Role',[
    'Every page starts at No access.',
    'The description starts 2 lines high and grows with the text. People can also drag its corner to make it taller.',
    'The description is optional. It shows in every role list, in User details and on the Roles tab.',
    'Assumption: a role name has up to 60 characters and a description up to 150. The live site has no limit for role names. These are the limits it uses for similar fields in Country Admin.',
    'People can type past the limit, but can’t save. The counter only shows once they’re over it, in red, next to the error. On the live site, the counter always shows.',
    'Create role saves straight away. There’s no review step and no email code, because a new role doesn’t give anyone access.',
    'Pages are in alphabetical order, as on the live site.',
    'Admin Users isn’t in the list, because it’s only for Super Admins.',
    'Training is in the role settings of the live portal, but not in the Figma design.',
    'A role needs a name that isn’t in use, and access to at least one page.']],
  edit:['Edit role',[
    'Continue needs at least one change.',
    'If only the description changes, the button says Save changes. It saves straight away without an email code, because nobody’s access changes.',
    'Delete role is here, away from the pencil icons in the table. It sits on the left, and Cancel and Continue are on the right, so nobody selects it by mistake.',
    'Assumption: show who created the role and when. Older roles may not have this information. If so, hide the line.']],
  confirm:['Confirm role changes',['Lists only what changed and how many people it affects. The new permissions apply to them straight away.']],
  del:['Delete role: people have it',[
    'Everyone with this role needs a new one first, so nobody loses access by accident.',
    'After a role is selected, a line below says how that person’s access will change.',
    'Create New Role is the first option in each role list.',
    'Super Admin isn’t in the list. To give someone full access, use Change role.',
    'Pending invitations can get a new role or be revoked. Expired ones are removed.']],
  delNone:['Delete role: no one has it',['No email code is needed, because nobody’s access changes.']],
  noaccess:['No access',[
    'Shown when someone opens a link to a page their role can’t open.',
    'It doesn’t say which page it is.']],
  page:['Side menu',[
    'The side menu shows only the pages this role can open. Admin Users shows only for Super Admins.',
    'A View only label shows next to the title when the role can only view the page.']],
  'Agents':['Agents: Edit',[
    'In every table, text stays on one line and the table scrolls sideways. Names and emails are at most 280 px wide. Longer ones end with … and show in full on hover.',
    'In every table with an action column on the right, that column stays in place while the rest scrolls.',
    'Only sentences, such as the reason in Veriff Whitelist, can take two lines.',
    'Edit: Upload adds agents to the Veriff Whitelist. Every other change is on the agent’s own page.',
    'Figma only has the old look of this list, so this one uses the new cards and tables.']],
  'Agents:v':['Agents: View only',[
    'Upload is hidden.',
    'Search, filters and opening an agent still work.',
    'The View only label shows next to the page title on every page the role can only view. On hover or keyboard focus it says who to ask.']],
  'Agent details':['Agent details: Edit',[
    'Edit: approve or revoke access, update the email, password, bank information and identity check, switch Demo on, and remove the agent.']],
  'Agent details:v':['Agent details: View only',[
    'Every button that changes the agent is hidden. Demo shows as a label.',
    'Assumption: people with View only can see the masked bank details.',
    'The View only label shows next to the page title on every page the role can only view. On hover or keyboard focus it says who to ask.']],
  'Projects':['Projects: Edit',[
    'Edit: every tab except Ticket Downloader has something to change.',
    'The tabs are the ones on the live site. Figma also shows Missing CLA and Agent Invoices, which aren’t on the live site.',
    'Details and Island Browser follow the Island Browser design in Figma (option 2). The other tabs use the wording of the live site in the same style.',
    'Billing Name and Billing Address are text with a pencil. Each one is saved on its own.',
    'Island Browser can’t be switched in Details. The link opens the Island Browser tab, where the switch is.',
    'Adding websites isn’t part of this prototype. The full flow is in the Island Browser prototype.',
    'Transcripts are kept for 60 days (AOP-10460). In Ticket Downloader, expired tickets show an error and the others still download. If all of them have expired, nothing downloads. Try 100482 and 100517. Any other number, such as 100613, still downloads.',
    'AI Config, Placeholder Preview: a contact with an expired transcript shows an error and no prompt. Try 100482, 100517 or CT-0874. Any other number, such as 100613, still previews.',
    'AI Config, Placeholder Preview: Prompt is a result, so it’s a gray read-only box that grows with the text, and the text can still be selected and copied. On the live site it looks like a normal text box but ignores typing, and it has no label.']],
  'Projects:v':['Projects: View only',[
    'Fields can’t be typed in. Pencils and the save, import, create and delete buttons are hidden, and switches show as a label.',
    'Changing the project and downloading files still work.',
    'Assumption: API keys are always hidden.',
    'The View only label shows next to the page title on every page the role can only view. On hover or keyboard focus it says who to ask.']],
  'Training':['Training: Edit',[
    'Edit: create, edit or delete a training, and add or remove agents.']],
  'Training:v':['Training: View only',[
    'Create Training, Add Agents, the options menu and the delete icons are hidden.',
    'Search and Download Report still work.',
    'The View only label shows next to the page title on every page the role can only view. On hover or keyboard focus it says who to ask.']],
  'Wallet':['Wallet: Edit',[
    'No design change. This page has nothing to edit, only lists and downloads.',
    'Assumption: downloads are available with View and with Edit. If not, the PO needs to say which files are sensitive.']],
  'Wallet:v':['Wallet: View only',[
    'The only difference is the View only label.',
    'Assumption: people with View only can download these files, as on the live site.',
    'The View only label shows next to the page title on every page the role can only view. On hover or keyboard focus it says who to ask.']],
  'Deposits':['Deposits: Edit',[
    'Edit: download the template and upload deposits.']],
  'Deposits:v':['Deposits: View only',[
    'Both buttons are hidden, because the template is only used for uploading.',
    'The View only label shows next to the page title on every page the role can only view. On hover or keyboard focus it says who to ask.']],
  'Referrals':['Referrals: Edit',[
    'Edit: change quotas and payouts, invite in bulk, remove payments, generate invoices and fix relationships.',
    'Settings has a new Figma design. The other tabs only have the old look, so they use the new cards and tables.']],
  'Referrals:v':['Referrals: View only',[
    'Fields that change settings show as text or can’t be typed in. Import, delete, update and generate buttons are hidden.',
    'The three searches still work. On the live site they’re turned off with View, so those tabs can’t be used.',
    'The View only label shows next to the page title on every page the role can only view. On hover or keyboard focus it says who to ask.']],
  'Platform Rates':['Platform Rates: Edit',[
    'Edit: create a rate, or delete one that no project uses.',
    'Assumption: Edit is enough to create a rate. On the live site, only a full Admin can.',
    'There’s no Figma design for this page. The layout follows the live site.']],
  'Platform Rates:v':['Platform Rates: View only',[
    'Create New and the delete icons are hidden.',
    'The View only label shows next to the page title on every page the role can only view. On hover or keyboard focus it says who to ask.']],
  'Country Admin':['Country Admin: Edit',[
    'Edit: every tab has something to change, including activating a country.']],
  'Country Admin:v':['Country Admin: View only',[
    'Add, upload, save and activate buttons, switches and the options menu are hidden. The API or Manual label shows the current setting.',
    'A country that’s ready to activate shows “--”, because this person can’t activate it.',
    'The View only label shows next to the page title on every page the role can only view. On hover or keyboard focus it says who to ask.']],
  'View as User':['View as User: Edit',[
    'No design change. This page has nothing to edit.',
    'Figma only has the old look of this page, so this one uses the new cards and tables.']],
  'View as User:v':['View as User: View only',[
    'The only difference is the View only label. Search still works. On the live site it’s turned off with View, so the page can’t be used.',
    'Assumption: this page could have only No access and View, because Edit doesn’t add anything.',
    'The View only label shows next to the page title on every page the role can only view. On hover or keyboard focus it says who to ask.']],
  'AI Assistants':['AI Assistants: Edit',[
    'Edit: register, edit or delete an assistant.']],
  'AI Assistants:v':['AI Assistants: View only',[
    'Register Assistant and the options menu are hidden.',
    'The View only label shows next to the page title on every page the role can only view. On hover or keyboard focus it says who to ask.']],
  mail:['Email: invitation',['Same layout as the Client Portal invitation.']],
  mailRole:['Email: role changed',['Sent when someone’s role changes, or when their role is deleted and they get a new one.','Lists the pages the new role can edit and view, so no one is surprised when pages appear or disappear.','Not sent when the role itself is edited, or to people who haven’t accepted their invitation yet.','Doesn’t say who changed the role, the same as the email about removed access.']],
  mailGone:['Email: access removed',['Assumption: the removed person gets an email. It doesn’t say why or who removed them.']],
  invited:['Invitation page',['Opening the link doesn’t give access. The person joins only after the email code is correct.']],
  account:['Create account',['The email can’t be changed, because the invitation only works for that email.','Buttons and links on the sign-in pages are green, as in the design system. The background is the photo on the live Admin login.']],
  haveAccount:['Sign in to accept',['Shown instead of Create account when the email already has an Agent Portal or Client Portal account. They use the same password for both portals.','Email and password are two steps, as on the live login page.','Devs need to confirm that one account can open both portals.']],
  joinCode:['Email code when joining',['Always needed to accept an invitation, the same as in the Client Portal.']],
  joined:['Joined the Admin Portal',['Open the first page in the side menu that the role can open.']],
  link:['Link that doesn’t work',['Doesn’t show the role or who sent the invitation, because the email may have been forwarded.','Revoked links and links replaced by a newer email show the same page.']],
  gone:['Removed person signs in',['Shown to someone with an account but no access to the Admin Portal.']]
};
