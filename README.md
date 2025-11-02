# Geetha Narapareddygari - Personal Portfolio

This is the source code for my personal portfolio website, built as part of the IWP Assignment-2. It showcases my skills, projects, and educational background as a Computer Science and Engineering student at VNIT Nagpur.

**Live Website URL:** [**https://geethanarapareddygari.github.io/my-portfolio/**](https://github.com/GeethaNarapareddygari/my-portfolio/)


---

### Features

* **About Me:** A short bio, my photo, and my passion for development.
* **Skills & Knowledge:** A breakdown of my technical skills.
* **Personal Projects:** A grid of projects I've built, dynamically loaded from a `projects.json` file. Each card links to the source code.
* **Education:** My academic background.
* **Awards & Recognition:** A list of my achievements.
* **Responsive Design:** Fully responsive layout for mobile, tablet, and desktop screens.
* **Dark/Light Mode:** A theme-toggle switch that saves the user's preference in `localStorage`.
* **Scroll Animations:** Subtle fade-in animations as the user scrolls down the page, implemented with `IntersectionObserver`.

---

### Technologies Used

* **HTML5:** For the structure and content of the site.
* **CSS3:** For all styling, including CSS Grid for layouts, variables for theming, and animations.
* **Vanilla JavaScript (ES6+):** For all interactivity, including:
    * Dark mode toggle
    * Mobile navigation (hamburger menu)
    * Dynamically fetching and rendering project data from `projects.json`
    * Scroll-to-top button
    * Active link highlighting on scroll (`IntersectionObserver`)
