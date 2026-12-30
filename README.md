# Sunshine Ultrasound and Clinic

A mobile-friendly website for a clinic in Piska Nagri, Jharkhand. Visitors can explore ultrasound and consultation services, view the doctor’s qualifications, find the clinic on a satellite map, and request an appointment through WhatsApp.

The site uses HTML, CSS and JavaScript. It runs directly in a browser without a build step, package installation, database or application server.

## How appointment requests work

1. Choose **Book visit** on a service card or open **Book Appointment** and select a service.
2. Enter a name, phone number, preferred date and time. The suggested message can be edited or cleared.
3. Select **Preview WhatsApp Message** to review the request. Use **Edit details** to make changes.
4. Select **Open WhatsApp** to transfer the draft to WhatsApp. Press **Send** in WhatsApp to deliver it.

**The clinic confirms appointments by replying.** The form checks dates and opening hours in Indian Standard Time (IST). It cannot check availability or reserve a time slot.

## Run locally

Open [index.html](index.html) in a modern browser with JavaScript enabled. The embedded Google Maps view and WhatsApp link require internet access.

For an HTTP preview with Python 3 installed, run the following command from the project root.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000/). Press Ctrl+C in the terminal to stop the preview.

## Project files

| File                       | Purpose                                                                        |
| -------------------------- | ------------------------------------------------------------------------------ |
| [index.html](index.html)   | Page sections, appointment form, preview dialog and map container              |
| [clinic.js](clinic.js)     | Clinic details, opening hours, doctor, services, location and booking settings |
| [app.js](app.js)           | Page content, navigation, form validation and WhatsApp draft                   |
| [styles.css](styles.css)   | Responsive layout, colours, animations and reduced-motion support              |
| [clinic.png](clinic.png)   | AI-generated illustration of an ultrasound consultation                        |
| [favicon.svg](favicon.svg) | Browser tab icon                                                               |

## Configuration

Edit the `clinic` object in [clinic.js](clinic.js). Save the file as UTF-8 and refresh the page. Keep the script for `clinic.js` before `app.js` in the HTML.

| Setting                                | Behaviour                                                                                                                                                           |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`, `introduction`, `about`        | Set the clinic name and introductory text. The header uses the first word of the name.                                                                              |
| `phone`, `email`, `address`            | Set the public contact details. Include the country code in the number used for both calls and WhatsApp.                                                            |
| `hours`, `timeZone`                    | Use 24-hour times such as `08:00`. The regular closing time applies Wednesday through Monday. Tuesday uses `tuesdayClose`. The display and form use the same hours. |
| `doctors`                              | Set each displayed name and qualification in the `name` and `role` fields.                                                                                          |
| `services`, `fees`                     | Service names populate the cards and booking menu. Each icon key must match an entry in `app.js`.                                                                   |
| `mapCoordinates`, `mapUrl`, `mapLabel` | Set the satellite pin using latitude and longitude, and the destination and text of the Google Maps link.                                                           |
| `demo`                                 | Set to `true` to preview requests without enabling the WhatsApp link. This does not disable the call or email links.                                                |
| `sampleContent`                        | Set to `true` to label sample content. This setting alone does not disable WhatsApp.                                                                                |

## Deploy from GitHub to Vercel

1. Create a GitHub repository. Upload the project files directly to the repository root, with `index.html` at the top level. Commit the files to the main branch.
2. Open [New Project on Vercel](https://vercel.com/new), connect GitHub and import the repository.
3. Choose **Other** as the framework preset. Keep the repository root as the root directory. Leave the build command empty and use the default output directory (`.` for this project). No environment variables are required.
4. Select **Deploy** and open the generated URL. Check the contact links, satellite map and appointment preview on a phone and a desktop browser.

With the Git integration enabled, pushes to the production branch trigger a new production deployment. See [Vercel build settings](https://vercel.com/docs/builds/configure-a-build) for static sites. For a commercial deployment, choose a [plan that permits commercial use](https://vercel.com/pricing).

## Privacy and testing

The form builds the preview in the browser. Opening WhatsApp passes the draft, including the entered contact details, in the WhatsApp link. The link may appear in browser history. The website has no appointment database. The map loads content from Google Maps.

Use fictional details for testing. Keep patient records, private messages, credentials and real booking screenshots out of the repository. Treat all deployed files as public.

### Quick checks

- Open the mobile menu and follow each section link.
- Choose a service, add a note, then switch services. Check that the service changes and the added note remains.
- Try a past date, a past time today, an invalid phone number and a time outside opening hours. Each should prevent the preview.
- Check that the preview uses day-month-year dates and 12-hour times with AM or PM.
- Verify the WhatsApp recipient before sending anything. Previewing a request alone sends no message.
