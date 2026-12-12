# Deploy this prototype on Netlify

This is a dependency-free static website. The complete deployable website is in `dist/`; there is no server or database to configure.

## Import the GitHub repository

1. In Netlify, add a new project and import `ShateshSoni/Urban-Company-MVP` from GitHub.
2. Select the `main` branch and leave the base directory empty (repository root).
3. The included `netlify.toml` supplies these settings:

   | Setting | Value |
   | --- | --- |
   | Build command | `npm run build` |
   | Publish directory | `dist` |
   | Node version | `22` |
   | Environment variables / API keys | None required |

4. Deploy. The build runs JavaScript syntax checks and behaviour tests, then publishes the existing static files.
5. Open the generated Netlify URL. Try Profile → Dashboard, a service combination, checkout and Help → Raise a ticket.

See Netlify's [file-based configuration documentation](https://docs.netlify.com/build/configure-builds/file-based-configuration/) for the configuration format. `netlify.toml` lives at the repository root and defines the build command and publish directory.

## Manual deployment

Run `npm run build` locally, then drag the **dist folder** into Netlify's manual deployment interface. Upload its contents as the website root; do not upload the parent project folder as the website root. Keep the assets directory intact.

## Local preview

```sh
npm start
```

Open `http://127.0.0.1:5174`. To choose another port, set the `PORT` environment variable before starting. The development server binds only to your local computer.

## Hosting behaviour

- Routes use URL fragments such as `#dashboard`, `#bookings` and `#help?ticket=...`, so refresh works without a server rewrite.
- Images, icons and sample portraits are included locally. There are no required external app APIs.
- Cart, favourites, bookings and tickets use browser local storage. A new Netlify domain starts with its own empty data; data does not migrate from the previous prototype domain or another device.
- Clearing browser data removes demo records. Anyone using the same browser profile can see those records; this is not an authenticated customer account.
- The `.openai/hosting.json` file supports the existing ChatGPT Sites preview and is not needed by Netlify.
- The build does not enable real payments, support agents, refunds or professional dispatch. Connect authenticated server APIs and durable storage before using this for real customers.

## Suggested smoke test after deployment

1. Add an electrician task, then use **Create a combination** to add plumbing and carpentry tasks.
2. Use **Repeat at another time** for an extra visit, then select **Separate visit times** at checkout.
3. Confirm a demo booking and inspect its visit schedule, assigned professionals and labour/product prices.
4. Open Profile → Help, create a ticket, send an unsupported request, and escalate the same ticket to the grievance officer.
5. Refresh and check that your local bookings, product choices, favourites and tickets persist.
