# Changelog

## 0.1.5

- Remove the pre-0.1.4 Microsoft 365 credential file, which 0.1.4 still shipped in `dist/` alongside the new OAuth2 credential. n8n never loaded it (it is not in `package.json`), but it still contained the old token exchange.

## 0.1.4

- The Microsoft 365 credential now extends n8n's built-in OAuth2 credential with the client-credentials grant, as n8n's verification review requires. n8n requests, caches and refreshes the Microsoft Graph token. Its name is now Captain File Search: Microsoft 365 OAuth2 API (`captainMicrosoft365OAuth2Api`), so a credential saved with an earlier version needs to be created again.

## 0.1.3

- Move optional settings with defaults into each operation's Options collection, as n8n's verification review requires: Processing, Wait for Completion and Timeout (Seconds) on Index and Parse, Return Chunks As and Wait for Result on Parse, Processing on Create Sync, Copy Graph and Chunk Metadata on Copy Collection, and Timeout (Seconds) and Fail on Job Error on Wait for Job to Finish. Defaults are unchanged.
- Remove the notice banners from Delete Collection, Delete All Documents and the trigger. The operation descriptions and the README carry the same information.

## 0.1.2

- Remove the `subcategories` field from both node codex files, as n8n's verification review requires.
- Correct the Replace option's description: it re-indexes every matching file already in the collection, not only changed ones.

## 0.1.1

- Pass n8n's community package scan for verification: operation actions are now in the sentence case n8n requires.
- Add the MIT LICENSE file.

## 0.1.0

First release.

- Captain File Search node: search, index from 14 sources, documents, collections, jobs, continuous syncs and parsing.
- Captain File Search Trigger node for job events, with signature checks.
- Credentials for the API and for each supported storage provider.
- Dropdowns for every location the node can list: buckets, containers, folders, files, manifests, Google Drive, SharePoint sites and libraries, OneDrive users, and Dropbox, plus region, audio language and caption language lists and a metadata filter builder.
