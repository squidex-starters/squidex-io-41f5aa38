# Website for squidex.io

A website with [Next.js](https://nextjs.org) and [Squidex](https://squidex.io), created from https://squidex.io/.

![Screenshot of the start page](screenshot.webp)

[Open the preview](https://starters.squidex.io/ff7f494e6159b05369c46696eaec011d), it is available until 2027-01-06.

**This repository is deleted on 2027-03-30.** Copy it to your own account before.

- `website`: the code of the website.
- `template`: the schemas, contents and images for Squidex.

## Start

You need Node.js 22 or newer.

1. Create an empty app in [Squidex Cloud](https://cloud.squidex.io) and import the template. You need the [.NET SDK](https://dotnet.microsoft.com/download) for it. Open **Settings > Clients** in your app and use the client ID and the client secret of the client **default**:

   ```bash
   dotnet tool install --global squidex.cli
   sq config add <app> <client-id> <client-secret> --use
   sq sync in template
   ```

2. Copy `website/.env.example` to `website/.env.local`.
3. Open **Settings > Clients** in your app and copy the name of the app, the client ID and the client secret of the client **Website** to `.env.local`.
4. Start the website:

```bash
cd website
npm install
npm run dev
```

Open http://localhost:3000 to see it. Changes in Squidex are visible after about one minute.
