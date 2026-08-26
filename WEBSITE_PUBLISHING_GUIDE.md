# SakhiSafe Public Website — Publishing Guide

## What is included

The SakhiSafe public website is implemented as the web-specific root route in the same cross-platform project. It has a responsive editorial landing page, public navigation, a privacy-and-safety narrative, a controlled-pilot section, and clear limitations. iPhone and Android retain their existing native tab navigation because the public web layout is defined in platform-specific files.

## Design and content scope

| Element | Delivered website treatment |
|---|---|
| Public message | A privacy-aware women’s safety companion for controlled pilots, rather than a claim of live emergency dispatch. |
| Visual design | Warm sand, deep teal, quiet coral, high-contrast editorial typography, a custom in-product phone composition, and no identifiable-person imagery. |
| Stakeholder call to action | Explanatory navigation to the approach, privacy model, and governed pilot pathway. |
| Sensitive claims | The site does not promise police attendance, volunteer response, rescue, or confirmed delivery. |
| Responsive behavior | Desktop uses a split hero and three-column privacy model; smaller screens stack content through width-aware layout rules. |

## Verification completed

TypeScript and Expo linting passed after the website implementation. The desktop web route was visually inspected, and the privacy call-to-action was tested to scroll to its corresponding content. The website has no credential dependency and does not alter the native safety workflow.

## Publishing path

Create a new checkpoint after final review, then select the project’s **Publish** control in the management interface to publish the same web root. Before publishing publicly, the content owner should review the pilot description, add approved contact details and partner branding if desired, and confirm that no text implies an unapproved emergency-service relationship.

> **Recommended public description:** “SakhiSafe is a privacy-aware safety companion designed for controlled local pilots. It supports deliberate action, consent-led information sharing, and accountable partnerships.”
