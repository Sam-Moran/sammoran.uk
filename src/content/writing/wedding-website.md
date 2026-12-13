---
title: Building our wedding website
summary: Invitations, RSVPs and an admin dashboard for our own wedding, built and self-hosted.
date: 2026-12-12
draft: false
---

## Problem

We needed to invite our guests, give them the details of the day and collect their
replies, including who was coming, dietary needs and song requests. We also needed to
see at a glance who had not replied.

Venues often include this as part of the package, but ours did not. The services we
looked at did not quite meet our needs. They either showed a bit too much to the world,
or asked guests to register and log in for something that should be as easy as possible.
Some of our friends have strict dietary requirements or visual impairments, so we wanted
it to be as inclusive as we could make it.

## Approach

Each printed invitation carried a three-word passphrase and a QR code. Guests had no
account to create. Scanning the code signed them straight in, and typing the passphrase
did the same.

![The RSVP form on a phone](../../assets/writing/wedding/rsvp-mobile.png)

Behind it were two Astro apps, an API, a database and a queue, all running in Docker on
a single server. Professionally I have used AWS CloudFormation and CDK, but for the
wedding I used a VPS and hosted as many of the services myself as I could.
Weddings are expensive enough, so it kept the cost down, and it kept as much of our
guests' data under our control as possible.

![Diagram showing how guests and the couple connect through Caddy to the guest site, admin and API, which stores data in MongoDB and queues email through RabbitMQ](../../assets/writing/wedding/architecture.svg)

Replying to an RSVP and sending email are separate jobs. The API saves the reply and
publishes an event, and a worker sends the emails, so a slow email provider never keeps
a guest waiting. An email that fails goes to a dead-letter queue, where it can be
inspected and replayed.

The admin app showed totals, recent replies and an audit log of every change, by guests
or by us.

![The dashboard, showing reply totals and charts](../../assets/writing/wedding/dashboard-desktop.png)

![The invitation list, with a passphrase and reply status for each](../../assets/writing/wedding/invites-desktop.png)

_All names and figures in these screenshots are made up._

The forms use labelled fields and grouped questions, errors are announced to screen
readers, and the focused field is clearly outlined.

## How it shipped

It was only our wedding, but I treated it as I would any piece of work, to keep good habits
sharp. It was also a chance to go further with GitHub Actions, having used other CI/CD tools at
work.

- **Checks first.** Linting and tests had to pass before anything was deployed.
- **A preview for each pull request.** The changed apps were deployed to their own
  temporary address, using staging data, and removed when the pull request closed.
- **Staging, then production.** Merging to the main branch deployed to staging.
  Production only changed when I published a release.

## What went wrong

After replying, guests saw a summary with each name followed by whatever they had typed
about allergies. Someone with none would often type "no", so the summary showed their
name followed by "no". It looked as though they had said they were not coming.

I changed the summary to put dietary notes on their own line, labelled
"Allergens/dietary". I fixed it on the morning of the wedding, and it was live within
minutes through the same release process.

Something which makes sense in the database can be confusing on screen if nothing says what
it is.

## Trade-offs

- **Passphrases instead of accounts.** Easy for every guest, but anyone holding the
  invitation can reply. Sign-in attempts were rate limited to slow down guessing, and
  passphrases were kept out of the audit log.
- **A queue for a small site.** RabbitMQ was one more service to run. In return, email
  problems could not break the RSVP form.
- **One server.** Cheap and simple, with staging and production side by side, and a
  single point of failure.

## Result, and what I would change

I built it between March and September 2026. All but three of our guests replied through
the site, and it had no downtime. Having the song requests as a CSV was handy, as our DJ
used it to curate a banging playlist.

Everyone loved it. On the day, lots of people told us they had gone back to it to check
the ceremony timings, and that they loved the confetti it set off.

It was also my first real test of agentic development outside of work. I would ask Claude
to explain things as if I were doing them in AWS, which helped me understand how OpenTofu
worked, or RabbitMQ when I am used to SQS. It showed me what can be self-hosted, though
there are still things I would change.

- **Events could be lost.** If the queue was unavailable, the reply was saved but its
  email was dropped. I would write the event to the database first and publish from
  there.
- **The admin was built for a laptop.** On a phone, parts of the dashboard and
  invitation list are cut off.
