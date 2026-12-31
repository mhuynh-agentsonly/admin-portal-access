/* Every flow in the prototype, in the order to review them. Used by the start page.
   Each step: [name, short description, flows]. Each flow: [id, label], or [edit id, page, view only id]. */
const FLOWS = [
  ['See who has access', 'List of users and their details', [
    ['users','Super Admin: list of users'],
    ['role-filter','Filter the list by role'],
    ['details','User details'],
    ['no-menu','Operations: no Admin Users in the menu'],
    ['no-link','Operations: opens a link without access']]],
  ['Invite someone', 'Invitations and email errors', [
    ['invite','Invite someone'],
    ['invite-newrole','Create a new role while inviting'],
    ['invite-super','Invite a Super Admin: needs a code'],
    ['invite-invalid','Error: invalid email'],
    ['invite-domain','Error: email from another company'],
    ['invite-user','Error: already has access'],
    ['invite-pending','Error: already invited'],
    ['pending','Pending invitation: resend or revoke'],
    ['expired','Expired invitation: send again or remove']]],
  ['Accept the invitation', 'What the invited person sees', [
    ['join','Email, account and code'],
    ['join-account','Already uses the Agent or Client Portal'],
    ['link-other','Signed in with a different email'],
    ['link-expired','Expired link'],
    ['link-revoked','Revoked link'],
    ['link-used','Already accepted']]],
  ['Change or remove access', 'Needs an email code', [
    ['change','Change a role and confirm with a code'],
    ['change-less','Change a role: access decreases'],
    ['change-super','Make someone a Super Admin'],
    ['code-recent','Code entered in the last 2 hours'],
    ['code-wrong','Error: wrong email code'],
    ['changed','What the person with a new role gets'],
    ['remove','Remove a user'],
    ['removed','What the removed person gets']]],
  ['See what changed', 'Who changed access, and when', [
    ['history','History tab: every change to users and roles'],
    ['history-filter','Show only some types of change'],
    ['history-role','Details: a role was edited'],
    ['history-removed','Details: someone was removed, with the reason']]],
  ['Manage roles', 'What each role can view or edit', [
    ['roles','Roles tab: all roles and their access'],
    ['add-role','Create a role'],
    ['role-used','Error: role name in use'],
    ['edit-role','Edit a role and confirm with a code'],
    ['delete-used','Delete a role: people have it'],
    ['delete-role','Delete a role: no one has it']]],
  ['See the other pages', 'With Edit, and with View only', [
    ['pg-agents','Agents','vo-agents'],
    ['pg-projects','Projects','vo-projects'],
    ['pg-training','Training','vo-training'],
    ['pg-wallet','Wallet','vo-wallet'],
    ['pg-deposits','Deposits','vo-deposits'],
    ['pg-referrals','Referrals','vo-referrals'],
    ['pg-platformrates','Platform Rates','vo-platformrates'],
    ['pg-countryadmin','Country Admin','vo-countryadmin'],
    ['pg-viewasuser','View as User','vo-viewasuser'],
    ['pg-aiassistants','AI Assistants','vo-aiassistants']]],
  ['Expired transcripts', 'Transcripts older than 60 days', [
    ['tx-ok','Ticket Downloader: ticket still available'],
    ['tx-ticket','Ticket Downloader: expired ticket'],
    ['tx-some','Ticket Downloader: some tickets expired'],
    ['tx-all','Ticket Downloader: all tickets expired'],
    ['tx-preview','AI Config: preview with an expired contact']]]
];
