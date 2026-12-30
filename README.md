# Kick-Tout

A marketplace where shoe lovers can buy, sell and trade consignment shoes.

**Live site:** https://kick-tout.vercel.app/feed (browse without an account)

![The Kick-Tout feed, showing shoes with their size, condition and price](./docs/feed.jpg)

Kick-Tout began in 2020 as a [team project by five developers](#the-original-team-project). In December 2026, Karla McLeod modernized, secured and redesigned it [on her own](#karlas-solo-updates) in this fork.

## Contents

- [Features](#features)
- [The original team project](#the-original-team-project)
- [Karla's solo updates](#karlas-solo-updates)
- [Built with](#built-with)
- [Run it locally](#run-it-locally)

## Features

- Browse shoes, search by name or brand, and view seller profiles without an account
- Sign up to post shoes with photos, save favorites and contact sellers by email
- Edit or delete your own posts, and manage your profile and photo

![The Kick-Tout home page](./docs/home.jpg)

## The original team project

Five of us designed and built the first version together: [jbouchard13/kick-tout](https://github.com/jbouchard13/kick-tout).

**The team**

- **John Bouchard** - [jbouchard13](https://github.com/jbouchard13)
- **Hannah Perreault** - [hannahperreault](https://github.com/hannahperreault)
- **Michael Veiga** - [Michael-Veiga](https://github.com/Michael-Veiga)
- **Megan Pardy-Gokcu** - [megan-pg](https://github.com/megan-pg)
- **Karla McLeod** - [kmcleod81](https://github.com/kmcleod81)

**What we built together**

- The React app, Express API and MySQL database
- Sign-up and login with Passport
- Creating, editing and deleting shoe posts, with photo uploads to Cloudinary
- The feed, search, favorites, and user and seller profiles
- The Kick-Tout name, logo and original design

## Karla's solo updates

Everything below was done after the team project, in this fork.

**Design**

- Redesigned every page with a plain, professional look and a photo-first shoe grid
- Improved the layout on phones

**Features**

- Opened the feed, search and seller profiles to visitors without an account, keeping seller emails private
- Fixed bugs in search, favorites, post conditions and page refreshes

**Security**

- Required login for account actions, and limited changes to each user's own posts, profile and favorites
- Kept passwords out of server logs and API responses, and moved the session secret out of the code

**Modernization**

- Upgraded React 16 to 19, Bootstrap 4 to 5, and Create React App to Vite
- Upgraded Express, Sequelize and the other server packages, and removed unused ones

**Hosting**

- Moved the app to Vercel, with the API running as a serverless function
- Moved the data to TiDB Cloud, and stored login sessions in the database
- Compressed the large photos

## Built with

- **Frontend:** React, React Router, React Bootstrap, Vite
- **Backend:** Node.js, Express, Passport, Sequelize
- **Data and photos:** MySQL (TiDB Cloud in production), Cloudinary
- **Hosting:** Vercel

## Run it locally

You need Node.js 20.19 or newer (below 25) and a MySQL database.

1. Install the packages: `npm install`, then `npm --prefix client install`
2. Copy `.env.example` to `.env` and fill in the values. Photo uploads need a Cloudinary account.
3. Build the client: `npm --prefix client run build`
4. Start the app with `npm start`, then open http://localhost:8080

The app creates its database tables the first time it runs.
