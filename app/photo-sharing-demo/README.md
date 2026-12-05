# Photo-sharing client demo

This is a standalone, public demonstration inside the existing Next.js website.

- Simple gallery: `/photo-sharing-demo`
- Named albums: `/photo-sharing-demo?package=album`
- Existing packages: ₱600 simple gallery; ₱700 with named albums.

The fictional couple, event date, contributor names and gallery entries are explicitly sample content. The four example photographs reuse the repository's existing Eric & Li gallery assets; originals are untouched. The demo copies are isolated under `assets/` and imported statically so production thumbnails use the existing image optimizer and content-hashed URLs.

## What clients can try

Open either version through its direct link, browse the sample gallery, download individual photos and videos, create a named album, filter by album, select or drop local photos/videos, try the built-in sample photo, see simulated progress, pause/retry, and reset the demonstration. Downloads save the sample source image or the locally selected file with its filename and extension. They use native browser downloads without uploading local files. Package selection, prices and sharing tools are not displayed on the demo page.

**There are no upload requests, API routes, database writes, authentication changes or storage integrations.** Chosen files become browser-local object URLs after the simulation completes. Files, albums and names reset on refresh or package change; they are not shared with other visitors. Reset and unmount revoke the object URLs. HEIC/HEIF preview and video playback depend on browser support.

## Deploy and share

Push this folder with the existing Next.js application and deploy through the usual Vercel workflow. No new environment variables, Supabase SQL, R2 bucket or dependencies are needed for this demo. The rest of the application retains its existing deployment requirements.

The public URLs will be:

```text
https://www.moderninvites.com/photo-sharing-demo
https://www.moderninvites.com/photo-sharing-demo?package=album
```

Share either deployed demo URL directly to preview it on another device. Files selected in one browser are never shared with another visitor. Metadata requests search engines not to index this route; the demo is publicly accessible without a guest login.

Keep the commit scoped to `app/photo-sharing-demo/` and its `.impeccable/surfaces/app-photo-sharing-demo.md` brief. The earlier real-event backend, portal modifications, migrations and backend tests have been removed from this change set; they are not required for this preview. Unrelated invitation work is outside this demo.
