# Firebase Security Specification (TDD SPEC)
*Project ID: gen-lang-client-0355674633*

## 1. Data Invariants

1. **User Identity Isolation**: A user profile document `/users/{userId}` can only be created or modified by the user with the corresponding `request.auth.uid`. Key fields `uid` and `email` must match the authenticated credentials and remain immutable after creation.
2. **Community Post Integrity**: Community posts in `/posts/{postId}` must have an `authorId` matching the creator's UID. Public users cannot edit or delete posts written by other users. Only the post author or verified administrators may delete a post.
3. **Pillars of Increment Controls**: Field updates such as `likesCount` and `commentsCount` must change only by exact increment/decrement transitions and must not be set arbitrarily by clients (value safeguarding).
4. **Poll Voting Authenticity**: A user should vote on a poll inside `/posts/{postId}` only if authenticated. Each vote maps to a valid choice.
5. **Admin Access Safeguard**: Admin resources can only be written by system administrators. Only emails configured in the administrators list can access administrative actions.
6. **Download Manager Restrictions**: Downloadable game packages and scripts listed in `/downloads/{downloadId}` are strictly system-only / admin-controlled. Normal users can read but are entirely forbidden from writing to this collection.

---

## 2. The "Dirty Dozen" Payloads

Here are 12 specific JSON payloads designed to violate system laws. The security rules are designed to strictly reject all of these.

### Payload 1: Profile Spoofing
Attempting to create a user profile under another user's UID.
* **Target Path**: `/users/attacker_uid`
```json
{
  "uid": "victim_uid",
  "username": "Attacker",
  "email": "victim@gmail.com",
  "createdAt": "2026-06-10T14:00:00Z"
}
```
* **Expected Result**: `PERMISSION_DENIED`

### Payload 2: Admin Privilege Upgrade
Attempting to change self-assigned administrative fields or roles. (Admins are managed via separate config lists; normal profiles cannot self-promote).
* **Target Path**: `/users/attacker_uid`
```json
{
  "uid": "attacker_uid",
  "username": "Attacker",
  "email": "attacker@gmail.com",
  "isAdmin": true,
  "createdAt": "2026-06-10T14:00:00Z"
}
```
* **Expected Result**: `PERMISSION_DENIED`

### Payload 3: Post Author Impersonation
Attempting to publish a post under another user's identity.
* **Target Path**: `/posts/malicious_post_1`
```json
{
  "id": "malicious_post_1",
  "authorId": "victim_uid",
  "authorName": "Victim User",
  "title": "Injected Post",
  "type": "text",
  "content": "Malicious Content",
  "likesCount": 0,
  "commentsCount": 0,
  "createdAt": "2026-06-10T14:00:00Z"
}
```
* **Expected Result**: `PERMISSION_DENIED`

### Payload 4: Denial of Wallet (Poisoned String Size)
Attempting to write massive payloads representing extremely long user bios to exhaust project resources.
* **Target Path**: `/users/attacker_uid`
```json
{
  "uid": "attacker_uid",
  "username": "Attacker",
  "email": "attacker@gmail.com",
  "bio": "[A very long string exceeding 10,000 characters]",
  "createdAt": "2026-06-10T14:00:00Z"
}
```
* **Expected Result**: `PERMISSION_DENIED`

### Payload 5: Anonymous Creation Block
Attempting to write posts without being logged in.
* **Target Path**: `/posts/anonymous_post`
```json
{
  "id": "anonymous_post",
  "authorId": "anon_user",
  "authorName": "Anonymous",
  "title": "Hi",
  "type": "text",
  "content": "Secret Spam",
  "likesCount": 0,
  "commentsCount": 0,
  "createdAt": "2026-06-10T14:00:00Z"
}
```
* **Expected Result**: `PERMISSION_DENIED`

### Payload 6: Direct Download Injection
Attempting to create or edit a downloadable file payload as a normal user.
* **Target Path**: `/downloads/fake_emulator`
```json
{
  "id": "fake_emulator",
  "title": "Malware Keylogger Pro",
  "category": "emulators",
  "description": "Download for free headshots!",
  "version": "1.0.0",
  "fileSize": "600 MB",
  "updateDate": "2026-06-10",
  "downloadUrl": "https://malicious-malware-link.com",
  "downloadsCount": 0
}
```
* **Expected Result**: `PERMISSION_DENIED`

### Payload 7: Like Count Hijacking
Directly changing `likesCount` on a post to 999999 instead of normal increment of 1.
* **Target Path**: `/posts/welcome_post` (Update action)
```json
{
  "likesCount": 999999
}
```
* **Expected Result**: `PERMISSION_DENIED`

### Payload 8: Immutable Header Overwrite (createdAt modified)
Attempting to modify the original file creation timestamp of a post.
* **Target Path**: `/posts/welcome_post` (Update action)
```json
{
  "createdAt": "2020-01-01T00:00:00Z"
}
```
* **Expected Result**: `PERMISSION_DENIED`

### Payload 9: Invalid Options Vote Injection
Attempting to inject structured poll choices with a string array instead of matching schema types.
* **Target Path**: `/posts/poll_post`
```json
{
  "pollOptions": "Not an array, just malicious string"
}
```
* **Expected Result**: `PERMISSION_DENIED`

### Payload 10: Orphaned Comment creation
Attempting to leave a comment referencing a non-existent post.
* **Target Path**: `/posts/fake_post/comments/comment_1`
```json
{
  "id": "comment_1",
  "postId": "fake_post",
  "authorId": "attacker_uid",
  "authorName": "Attacker",
  "content": "Spam comment on missing post",
  "createdAt": "2026-06-10T14:00:00Z"
}
```
* **Expected Result**: `PERMISSION_DENIED`

### Payload 11: Foreign Comment Removal
User attempting to delete a community comment authored by another user.
* **Target Path**: `/posts/welcome_post/comments/victim_comment` (Delete requested by attacker_uid)
* **Expected Result**: `PERMISSION_DENIED`

### Payload 12: Invalid Pin Privilege Escalation
Normal user attempting to pin an unowned or owned post (Pinning is reserved strictly for admins).
* **Target Path**: `/posts/welcome_post` (Update action)
```json
{
  "isPinned": true
}
```
* **Expected Result**: `PERMISSION_DENIED`

---

## 3. Test Runner Definitions (Conceptual firestore.rules.test.ts)

A conceptual unit-test harness that mirrors validation:

```typescript
import { assertFails, assertSucceeds, initializeTestEnvironment } from "@firebase/rules-unit-testing";

describe("XP Zunayed Gaming Resource Firestore Security Rules", () => {
  let testEnv;

  before(async () => {
    testEnv = await initializeTestEnvironment({
      projectId: "gen-lang-client-0355674633"
    });
  });

  it("should fail profile creation if auth UID mismatched", async () => {
    const context = testEnv.authenticatedContext("attacker_uid");
    const db = context.firestore();
    await assertFails(db.doc("users/victim_uid").set({
      uid: "victim_uid",
      username: "Victim Profile",
      email: "victim@gmail.com",
      createdAt: new Date().toISOString()
    }));
  });

  it("should block normal users from writing downloads", async () => {
    const context = testEnv.authenticatedContext("regular_gamer_uid");
    const db = context.firestore();
    await assertFails(db.doc("downloads/premium_iso").set({
      id: "premium_iso",
      title: "Windows Smart-ISO 11 Pro",
      category: "iso",
      downloadsCount: 0
    }));
  });

  it("should allow verified user creation of self profile", async () => {
    const context = testEnv.authenticatedContext("gamer_uid", { email_verified: true, email: "gamer@gmail.com" });
    const db = context.firestore();
    await assertSucceeds(db.doc("users/gamer_uid").set({
      uid: "gamer_uid",
      username: "GamerBD",
      email: "gamer@gmail.com",
      avatarUrl: "someavatar",
      createdAt: new Date().toISOString()
    }));
  });
});
```
