📬 Accessible Contact Form
Hey there! 👋 Welcome to my Contact Us form project.

I built this project to practice turning a static design mockup into a living, breathing, and fully responsive web form. While making it look pixel-perfect was a fun challenge, my main focus was on accessibility and user experience.

Instead of just relying on default browser styles or heavy libraries, I built this entirely from scratch using standard web technologies.

✨ What it does
Responsive Design: Looks great and is easy to use whether you're on a massive desktop monitor or tapping away on your phone.

Custom UI Elements: The radio buttons and checkboxes aren't images or SVGs—they are built 100% with CSS. This makes them perfectly scalable and easy to theme.

Client-Side Validation: The form checks that all required fields are filled and that the email address looks like a real email before it lets you hit submit.

Interactive States: Every input has clear hover, focus, and active states so users always know exactly what they are interacting with.

Success Toast: A nice little pop-up notification lets the user know their message actually went through.

♿ Accessibility Spotlight
Building forms that everyone can use is incredibly important. Here are a few things I did under the hood to make this form screen-reader and keyboard friendly:

100% Keyboard Navigable: You can fill out and submit the entire form without touching a mouse.

Smart Focus Management: If you submit the form with errors, the code automatically catches the mistake and jumps your focus directly to the first invalid field so you can fix it immediately.

aria-live Announcements: I set up a visually hidden "announcer" div. When a screen reader user submits the form, it will literally read out "Form submission failed" or "Form submitted successfully" so they aren't left guessing.

Semantic HTML: Used native <form>, <fieldset>, <legend>, and <label> tags linked appropriately with for and id attributes.

🛠️ Built With
Keeping it delightfully simple:

Semantic HTML5

CSS3 (Custom properties, Flexbox, Grid, and pseudo-elements)

Vanilla JavaScript (No React, Vue, or jQuery here—just plain, fast JS)

🚀 How to use it
No npm install or build steps required.

Clone or download this repository.

Open the index.html file in your favorite web browser.

Try filling it out (and try breaking it!) to see the validation and custom styling in action.

Let's Connect

github : - @Koustav2303
frontend mentor:- @Koustav@2303