# Security Spec

## Data Invariants
1. A user profile can only be read by the owner or an admin.
2. Users can only write their own profile data.
3. Timestamps must be server-generated.

## The Dirty Dozen Payloads (Conceptual)
1. Attempt to create a user profile with someone else's UID. (FAIL)
2. Attempt to update another user's email. (FAIL)
3. Attempt to inject a massive string into displayName. (FAIL)
4. Attempt to change createdAt timestamp. (FAIL)
5. Attempt to read list of all users as a guest. (FAIL)
...and so on.

## Test Runner
I'll generate the rules now.
