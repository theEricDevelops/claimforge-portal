# ClaimForge - Agent Guidelines

## Project Overview

**ClaimForge** is a Claims Management System for public adjusters built on Twenty CRM. It uses Twenty's standard objects (People, Companies, Opportunities, Tasks, Notes, Messages) extended with custom fields, plus custom objects (Claims, Policies, Coverages, Estimates, Payments, LOR, POL) and junction objects (PolicyInsureds, ClaimPeople, ClaimMortgageCompanies, ClaimAdjusters). The app includes custom views, navigation menu items, and front-end components to provide a seamless user experience for managing insurance claims.

## Base documentation

- Documentation: https://docs.twenty.com/developers/extend/apps/getting-started
- Rich app example: https://github.com/twentyhq/twenty/tree/main/packages/twenty-apps/examples/postcard

## UUID requirement

- All generated UUIDs must be valid UUID v4.

## Common Pitfalls

- Creating an object without an index view associated. Unless this is a technical object, user will need to visualize it.
- Creating a view without a navigationMenuItem associated. This will make the view available on the left sidebar.
- Creating a front-end component that has a scroll instead of being responsive to its fixed widget height and width, unless it is specifically meant to be used in a canvas tab.

## Data Models

- The data model plan for this project specifically is found in the file `docs/ClaimForge-Data-Models.md`. This file contains the data models that we have designed for the ClaimForge app, including the entities, their attributes, and relationships. It serves as a blueprint for how we will structure our data and is essential for ensuring that our app's backend is well-organized and efficient.
