# html details summary

### html details summary

The HTML **`<details>` and `<summary>` elements create a native collapsible disclosure widget** that expands and collapses content without JavaScript. [](https://web.dev/learn/html/details)

#### Basic Syntax

Place `<summary>` as the first child inside `<details>`. The summary text remains visible as a clickable toggle, while everything else inside `<details>` is hidden until clicked. [](https://www.youtube.com/watch?v=idoaw75xjhU)

html

```
<details>
  <summary>Click to view details</summary>
  <p>This content is hidden until the user clicks the summary.</p>
</details>

```



#### Key Attributes

* **`open`.** A boolean attribute added to `<details>` to make the content visible by default on page load (`<details open>`). Browsers automatically add or remove this attribute when a user toggles the widget.
* **`name`.** Groups multiple `<details>` elements into an exclusive accordion. Giving several `<details>` tags the exact same `name` attribute ensures only one can stay open at a time. [](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details)

html

```
<details name="faq-group" open>
  <summary>Question 1</summary>
  <p>Answer 1 (open by default).</p>
</details>
<details name="faq-group">
  <summary>Question 2</summary>
  <p>Opening this automatically closes Question 1.</p>
</details>

```



#### Common CSS Styling

You can customize the appearance and state transitions using standard CSS selectors: [](https://blog.logrocket.com/styling-html-modern-css/)

* **State styling.** Use `details[open]` to apply styles only when the widget is expanded.
* **Cursor feedback.** Add `cursor: pointer;` to `summary` so users recognize it is clickable.
* **Disclosure arrow.** Customize or hide the default triangle icon using the `summary::marker` pseudo-element (and `summary::-webkit-details-marker` for older Safari versions).
* **Content wrapper.** Target the expandable body using the `::details-content` pseudo-element in modern browsers, or wrap the inner content in a `<div>`. [](https://css-tricks.com/exploring-what-the-details-and-summary-elements-can-do/)

For full browser compatibility tables and technical references, see the 

[MDN <details> documentation](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details)

, the 

[web.dev guide on details and summary](https://web.dev/learn/html/details)

, or try out live code snippets in the 

[W3Schools <summary> editor](https://www.w3schools.com/tags/tag%5Fsummary.asp)

. [](https://www.w3schools.com/tags/tag%5Fsummary.asp)

If you're building a specific component, let me know if you need help with:

**Smooth open/close animations** using modern CSS**Custom toggle icons** (like plus/minus signs or rotating chevrons)**JavaScript event listeners** to track when a user opens or closes a section

+6

* [](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details)  
MDN Web Docs  
<details> HTML details disclosure element - HTML | MDN  
Nov 12, 2026 — To start the box in its open state, add the Boolean open attribute: This CSS creates a look similar to a tabbed interface, where c...
* [](https://web.dev/learn/html/details)  
web.dev  
Details and summary | web.dev  
Feb 21, 2023 — HTML details and summary: disclosure widgets expanding/collapsing content without JavaScript; summary acts as first-child toggle b...
* [](https://www.youtube.com/watch?v=idoaw75xjhU)  
YouTube·CSS Weekly  
Animate HTML Details & Summary Elements Using Pure CSS  
Jun 7, 2024 — The details element hides content by default, showing only a label, which is the summary element. Clicking the label reveals the h...  
17:07

Show all

# url push replace

### url push replace

**`push` adds a new entry to the browser's history stack, while `replace` overwrites the current entry without adding a new one.** [](https://developer.mozilla.org/en-US/docs/Web/API/Location/replace)

In web development (both the native Browser History API and frontend routers like React Router, Next.js, or Vue Router), the choice determines what happens when a user clicks their browser's **Back** button. 

#### Key Differences

| Feature              | URL Push (pushState / router.push)          | URL Replace (replaceState / router.replace)               |
| -------------------- | ------------------------------------------- | --------------------------------------------------------- |
| **History Stack**    | Adds a new URL on top of the stack.         | Overwrites the active URL in place.                       |
| **Back Button**      | Returns the user to the previous URL.       | Skips the replaced URL and goes to the one before it.     |
| **Primary Use Case** | Standard navigation between pages or views. | Redirects, login flows, or updating filters/query params. |

Key Differences

#### When to Use Which

* **Use Push** when navigating to a distinct page, article, or step where the user expects the **Back** button to return them to where they just were.
* **Use Replace** for redirects (like after a login or form submission), invalid routes, or rapidly changing query parameters (like live search filters) so you don't trap the user in a redirect loop or clutter their back history. [](https://willschenk.com/labnotes/2024/using%5Fpush%5Fstate/)

#### Native JavaScript Syntax

Both methods update the URL in the address bar without triggering a full page reload (provided the new URL is on the same origin): [](https://www.youtube.com/watch?v=j1ZHuyhHApg&t=358)

javascript

```
// Adds a new entry to browser history
window.history.pushState({ page: 2 }, '', '/page-2');

// Overwrites the current entry in browser history
window.history.replaceState({ page: 2 }, '', '/page-2');

```



_(Note: To trigger a full page reload while overwriting history, use_ 

_[window.location.replace(url)](https://developer.mozilla.org/en-US/docs/Web/API/Location/replace)_

_. See the MDN documentation for_ 

_[History.replaceState()](https://developer.mozilla.org/en-US/docs/Web/API/History/replaceState)_

 _for full parameter and exception details.)_ [](https://developer.mozilla.org/en-US/docs/Web/API/History/replaceState)

Are you working with **vanilla JavaScript** or a specific framework (like **React**, **Next.js**, or **Vue**)? Let me know your stack and what you're building so I can share exact code examples.

+5

* [](https://stackoverflow.com/questions/39340108/what-is-the-trade-off-between-history-push-and-replace)  
Stack Overflow  
What is the trade off between history push and replace?  
Sep 6, 2016 — Post-Action Navigation: One commenter suggests using \`.replace()\` after performing definitive actions—such as deleting an item fro...
* [](https://developer.mozilla.org/en-US/docs/Web/API/Location/replace)  
MDN Web Docs  
Location: replace() method - Web APIs | MDN  
Oct 26, 2024 — after using replace() the current page will not be saved in session History , meaning the user won't be able to use the back butto...
* [](https://www.youtube.com/shorts/2p7P7ZtSfrc)  
YouTube·Leela Web Dev  
router push vs router replace in vue router composition api ...  
Jun 1, 2023 — URL the previous URL into the windows into the browser history stack so that when you click on the browser back button the URL  
0:59

Show all

# react router examples

### react router examples

Here are core 

[React Router](https://reactrouter.com/)

 examples covering basic setup, nested layouts, dynamic URL parameters, and data routing. Note that modern React Router (`v7+`) consolidates everything into the single `react-router` package. [](https://www.w3schools.com/react/react%5Frouter.asp)

#### 1\. Basic Routing & Navigation (Declarative Mode)

This is the standard setup for client-side routing using `<BrowserRouter>`, `<Routes>`, `<Route>`, and `<Link>`. [](https://www.geeksforgeeks.org/reactjs/reactjs-router/)

jsx

```
import { BrowserRouter, Routes, Route, Link } from "react-router";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> | <Link to="/about">About</Link>
      </nav>
      <Routes>
        <Route path="/" element={<h1>Welcome</h1>} />
        <Route path="/about" element={<h1>About Us</h1>} />
        <Route path="*" element={<h1>404 Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

```



#### 2\. Nested Routes & Shared Layouts

Use an `<Outlet />` inside a parent layout component to render child routes while keeping shared UI (like headers or sidebars) visible. [](https://blog.logrocket.com/react-router-v7-guide/)

jsx

```
import { Routes, Route, Outlet } from "react-router";

function DashboardLayout() {
  return (
    <div>
      <h2>Dashboard Menu</h2>
      <Outlet /> {/* Renders matching child route */}
    </div>
  );
}

// Inside your router config:
<Routes>
  <Route path="dashboard" element={<DashboardLayout />}>
    <Route index element={<p>Overview</p>} />
    <Route path="settings" element={<p>Settings</p>} />
  </Route>
</Routes>

```



#### 3\. Dynamic URL Parameters (`useParams`)

Prefix a path segment with a colon (`:`) to capture dynamic values from the URL. [](https://www.youtube.com/watch?v=oTIJunBa6MA&t=257)

jsx

```
import { useParams } from "react-router";

// Route definition: <Route path="/users/:userId" element={<UserProfile />} />
function UserProfile() {
  const { userId } = useParams();
  return <h2>Viewing profile for user: {userId}</h2>;
}

```



#### 4\. Programmatic Navigation (`useNavigate`)

Use the `useNavigate` hook when you need to redirect users after an action, such as submitting a form or logging out. [](https://www.contentful.com/blog/react-routing/)

jsx

```
import { useNavigate } from "react-router";

function LogoutButton() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Perform auth cleanup, then redirect:
    navigate("/login");
  };

  return <button onClick={handleLogout}>Log Out</button>;
}

```



#### 5\. Data Router Setup (`createBrowserRouter`)

If you want built-in data loading (`loader`) and mutations (`action`), define your routes as an array of objects instead of JSX components. [](https://medium.com/@dcortesio/practical-guide-get-started-with-react-router-dom-and-create-routes-in-a-simple-way-%EF%B8%8F-7529b937d315)

jsx

```
import { createBrowserRouter, RouterProvider } from "react-router";

const router = createBrowserRouter([
  {
    path: "/",
    element: <h1>Home</h1>,
  },
  {
    path: "/posts",
    loader: async () => fetch("/api/posts"),
    element: <PostsList />,
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}

```



For full walkthroughs and interactive setups, check out the 

[React Router Quick Start](https://reactrouter.com/tutorials/quickstart)

 or the 

[W3Schools React Router Guide](https://www.w3schools.com/react/react%5Frouter.asp)

.

For a step-by-step visual walkthrough covering basic setup, nested layouts, dynamic parameters, and data loaders, watch these tutorials:

01:46:40

[React Routing For Beginners | React Router DOM Tutorial2 years ago · 162K viewsGreatStackYouTube](https://www.youtube.com/watch?v=943D7U74%5FsQ)

53:26

[React Router Made Easy for Beginners!1 year agoLearn Web Dev with NorbertYouTube](https://www.youtube.com/watch?v=kXlDTBW-eQ4)

1m

[React Router V7 FullStack CRUD Tutorial1 year ago · 29K viewsPedroTechYouTube](https://www.youtube.com/watch?v=waI5CDisiuM&t=481)

If you're working on a specific feature, let me know:

* **Protected routes / authentication** (redirecting unauthenticated users)
* **Query strings** (`useSearchParams` for filters and pagination)
* **Full-stack Framework mode** (file-based routing with `routes.js`)

I can share targeted examples for your setup.

+7

* [](https://reactrouter.com/tutorials/quickstart)  
React Router  
Quick Start - React Router  
Summary. Congrats, you can add React Router to your resume! Summing things up, we've learned: React Router framework mode compiles...
* [](https://www.youtube.com/watch?v=oTIJunBa6MA&t=257)  
YouTube·Cosden Solutions  
React Router - Complete Tutorial  
Jan 31, 2024 — Design Pattern Document (Newsletter) → https://cosden.solutions/newsletter?s=ytd-midp Join The Discord!  
1m
* [](https://www.w3schools.com/react/react%5Frouter.asp)  
W3Schools  
React Router  
Example import { BrowserRouter, Routes, Route, Link, Outlet } from 'react-router'; function Home() function Contact() { return

Show all

# react router examples

December 20, 2026

### react router examples

Here are core [React Router](https://reactrouter.com/) examples covering basic setup, nested layouts, dynamic URL parameters, and data routing. Note that modern React Router (`v7+`) consolidates everything into the single `react-router` package. [](https://www.w3schools.com/react/react%5Frouter.asp)

#### 1\. Basic Routing & Navigation (Declarative Mode)

This is the standard setup for client-side routing using `<BrowserRouter>`, `<Routes>`, `<Route>`, and `<Link>`. [](https://www.geeksforgeeks.org/reactjs/reactjs-router/)

jsx

```
import { BrowserRouter, Routes, Route, Link } from "react-router";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> | <Link to="/about">About</Link>
      </nav>
      <Routes>
        <Route path="/" element={<h1>Welcome</h1>} />
        <Route path="/about" element={<h1>About Us</h1>} />
        <Route path="*" element={<h1>404 Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

```



#### 2\. Nested Routes & Shared Layouts

Use an `<Outlet />` inside a parent layout component to render child routes while keeping shared UI (like headers or sidebars) visible. [](https://blog.logrocket.com/react-router-v7-guide/)

jsx

```
import { Routes, Route, Outlet } from "react-router";

function DashboardLayout() {
  return (
    <div>
      <h2>Dashboard Menu</h2>
      <Outlet /> {/* Renders matching child route */}
    </div>
  );
}

// Inside your router config:
<Routes>
  <Route path="dashboard" element={<DashboardLayout />}>
    <Route index element={<p>Overview</p>} />
    <Route path="settings" element={<p>Settings</p>} />
  </Route>
</Routes>

```



#### 3\. Dynamic URL Parameters (`useParams`)

Prefix a path segment with a colon (`:`) to capture dynamic values from the URL. [](https://www.youtube.com/watch?v=oTIJunBa6MA&t=257)

jsx

```
import { useParams } from "react-router";

// Route definition: <Route path="/users/:userId" element={<UserProfile />} />
function UserProfile() {
  const { userId } = useParams();
  return <h2>Viewing profile for user: {userId}</h2>;
}

```



#### 4\. Programmatic Navigation (`useNavigate`)

Use the `useNavigate` hook when you need to redirect users after an action, such as submitting a form or logging out. [](https://www.contentful.com/blog/react-routing/)

jsx

```
import { useNavigate } from "react-router";

function LogoutButton() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Perform auth cleanup, then redirect:
    navigate("/login");
  };

  return <button onClick={handleLogout}>Log Out</button>;
}

```



#### 5\. Data Router Setup (`createBrowserRouter`)

If you want built-in data loading (`loader`) and mutations (`action`), define your routes as an array of objects instead of JSX components. [](https://medium.com/@dcortesio/practical-guide-get-started-with-react-router-dom-and-create-routes-in-a-simple-way-%EF%B8%8F-7529b937d315)

jsx

```
import { createBrowserRouter, RouterProvider } from "react-router";

const router = createBrowserRouter([
  {
    path: "/",
    element: <h1>Home</h1>,
  },
  {
    path: "/posts",
    loader: async () => fetch("/api/posts"),
    element: <PostsList />,
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}

```



For full walkthroughs and interactive setups, check out the [React Router Quick Start](https://reactrouter.com/tutorials/quickstart) or the [W3Schools React Router Guide](https://www.w3schools.com/react/react%5Frouter.asp).

For a step-by-step visual walkthrough covering basic setup, nested layouts, dynamic parameters, and data loaders, watch these tutorials:

01:46:40

[React Routing For Beginners | React Router DOM Tutorial2 years ago · 162K viewsGreatStackYouTube](https://www.youtube.com/watch?v=943D7U74%5FsQ)

53:26

[React Router Made Easy for Beginners!1 year agoLearn Web Dev with NorbertYouTube](https://www.youtube.com/watch?v=kXlDTBW-eQ4)

1m

[React Router V7 FullStack CRUD Tutorial1 year ago · 29K viewsPedroTechYouTube](https://www.youtube.com/watch?v=waI5CDisiuM&t=481)

If you're working on a specific feature, let me know:

* **Protected routes / authentication** (redirecting unauthenticated users)
* **Query strings** (`useSearchParams` for filters and pagination)
* **Full-stack Framework mode** (file-based routing with `routes.js`)

I can share targeted examples for your setup.

+7

* [](https://reactrouter.com/tutorials/quickstart)  
React Router  
Quick Start - React Router  
Summary. Congrats, you can add React Router to your resume! Summing things up, we've learned: React Router framework mode compiles...
* [](https://www.youtube.com/watch?v=oTIJunBa6MA&t=257)  
YouTube·Cosden Solutions  
React Router - Complete Tutorial  
The \`:profileId\` syntax indicates a dynamic parameter in the URL. used to access the dynamic \`profileId\` from the URL.  
1m
* [](https://www.w3schools.com/react/react%5Frouter.asp)  
W3Schools  
React Router  
Example import { BrowserRouter, Routes, Route, Link, Outlet } from 'react-router'; function Home() function Contact() { return

Show all

# vanillajs routing

December 20, 2026

### vanillajs routing

Client-side routing in  \[Highlight start\] Vanilla JavaScript lets you update the URL and swap out page views dynamically without triggering a full browser reload \[Highlight end\] . [](https://github.com/jscodelover/vanilla-routing)

There are two main ways to implement this using native browser APIs, depending on your server setup and URL preferences: [](https://www.youtube.com/watch?v=JmSb1VFoP7w&vl=en-US)

#### 1\. History API Routing (Recommended)

This approach produces clean, standard URLs (e.g., `https://example.com`) by manipulating the browser's session history. [](https://stackoverflow.com/questions/54231533/how-to-create-a-vanilla-js-routing-for-spa)

* **Intercept link clicks.** Attach an event listener to internal links, call `event.preventDefault()`, and update the URL bar using `window.history.pushState()`.
* **Render the view.** Match `window.location.pathname` against a route map and inject the corresponding HTML or component into a root DOM container.
* **Handle browser navigation.** Listen for the `window` `popstate` event so your app renders the right view when a user clicks the browser's Back or Forward buttons.
* **Server fallback caveat.** Because clean paths look like real directories to a web server, you must configure your server (or host like Netlify/Vercel/Nginx) to redirect all unknown paths back to `index.html` so direct links and page refreshes don't throw a 404 error. [](https://dev.to/rohanbagchi/how-to-write-a-vanillajs-router-hk3)

#### 2\. Hash-Based Routing

This approach uses the URL fragment identifier (e.g., `https://example.com`). 

* **Zero server configuration.** Browsers never send the `#` fragment to the server, making this ideal for static hosts (like GitHub Pages) or opening files locally without a backend fallback.
* **Simple event listening.** Instead of intercepting link clicks or using `pushState`, you only need to listen to the `window` `hashchange` event and read `window.location.hash` to render the matching view. [](https://daily.dev/posts/a-vanilla-routing-experiment-lsxnwdz1j)

---

#### Minimal History API Example

html

```
<!-- index.html -->
<nav>
  <a href="/" data-link>Home</a>
  <a href="/about" data-link>About</a>
</nav>
<main id="app"></main>

```



javascript

```
// router.js
const routes = {
  '/': '<h1>Home</h1><p>Welcome to the home page.</p>',
  '/about': '<h1>About</h1><p>Built with Vanilla JS.</p>',
  404: '<h1>404</h1><p>Page not found.</p>'
};

const render = (path) => {
  const app = document.getElementById('app');
  app.innerHTML = routes[path] || routes[404];
};

const navigate = (url) => {
  window.history.pushState(null, null, url);
  render(window.location.pathname);
};

// Intercept navigation clicks
document.addEventListener('click', (e) => {
  if (e.target.matches('[data-link]')) {
    e.preventDefault();
    navigate(e.target.href);
  }
});

// Handle browser back/forward buttons and initial load
window.addEventListener('popstate', () => render(window.location.pathname));
window.addEventListener('DOMContentLoaded', () => render(window.location.pathname));

```



Watch this walkthrough to see a complete History API router built from scratch, including dynamic route matching and `popstate` handling:

41s

[](https://www.youtube.com/watch?v=4L01SkX54sE&t=1050)

Want a Custom Router? Watch Me Build One from Scratch with ...

4K views · 2 years ago

YouTube · SelfTaughtDev

#### Further Reading & Tools

* **Deep-dive guide:** [A Vanilla Routing Experiment by Daniela Baron](https://danielabaron.me/blog/a-vanilla-routing-experiment/) covers dynamic ES6 module imports, GitHub Pages subpath handling, and 404 redirects.
* **Modular Vite setup:** [Julien Reichel's Vanilla JS Router guide](https://medium.com/@julienreichel/building-a-vanilla-js-router-with-vite-243e06b26cbd) walks through adding `onLoad()` and `cleanup()` lifecycle hooks to prevent memory leaks.
* **Lightweight library:** If you need dynamic URL parameters (like `/users/:id`) or nested routes without writing regex parsers yourself, check out [vanilla-routing on GitHub](https://github.com/jscodelover/vanilla-routing). [](https://danielabaron.me/blog/a-vanilla-routing-experiment/)

If you'd like to expand this code, let me know if you need:

**Dynamic URL parameters** (e.g., `/posts/:id`)**Async HTML template fetching** or modular JS views**Server fallback rules** (Nginx, Apache, or Vite/Express)

I can tailor a working implementation for your setup.

+7

* [](https://stackoverflow.com/questions/54231533/how-to-create-a-vanilla-js-routing-for-spa)  
Stack Overflow  
How to create a vanilla JS routing for SPA? - Stack Overflow  
One commenter outlines a modern approach using the History API for cleaner URLs without a \`#\` character by attaching click listene...
* [](https://www.youtube.com/watch?v=JmSb1VFoP7w&vl=en-US)  
YouTube·Dev Drawer  
Vanilla JS Single Page Application Routes | # or URL  
This video provides a step-by-step tutorial on building a single-page application (SPA) router using vanilla JavaScript, without f...  
33:38
* [](https://www.youtube.com/watch?v=ZleShIpv5zQ)  
YouTube·Mitch Dev  
Creating an SPA Router in Vanilla JS  
Create a simple router for single-page applications (SPAs) using vanilla JavaScript by setting up HTML markup with a root containe...  
3:42

Show all

## examples

examples

December 20, 2026

### examples

Here are **three practical Vanilla JS routing examples** covering the most common patterns:

---

#### 1\. Hash-Based Router (Zero Server Config)

Use this if you are hosting on static platforms like GitHub Pages or opening `index.html` directly without a backend server to handle fallback routes.

html

```
<!-- index.html -->
<nav>
  <a href="#/">Home</a>
  <a href="#/contact">Contact</a>
</nav>
<main id="app"></main>

```



javascript

```
// hash-router.js
const routes = {
  '/': () => '<h1>Home</h1><p>Works without server rewrites.</p>',
  '/contact': () => '<h1>Contact</h1><p>Email us at hello@example.com.</p>',
  404: () => '<h1>404</h1><p>Page not found.</p>'
};

const router = () => {
  // Strip the '#' symbol; default to '/' if empty
  const path = window.location.hash.slice(1) || '/';
  const view = routes[path] || routes[404];
  document.getElementById('app').innerHTML = view();
};

window.addEventListener('hashchange', router);
window.addEventListener('DOMContentLoaded', router);

```



---

#### 2\. Dynamic Route Parameters (`/users/:id`)

When building blogs, profiles, or product pages, you need to extract variables directly from the URL path using Regex.

javascript

```
// dynamic-router.js
const routes = [
  { path: /^\/$/, view: () => '<h1>Home</h1>' },
  { 
    // Matches /users/42 or /users/alice and captures the ID
    path: /^\/users\/([^/]+)$/, 
    view: (id) => `<h1>User Profile</h1><p>Viewing user ID: <strong>${id}</strong></p>` 
  }
];

const render = (pathname) => {
  const app = document.getElementById('app');

  for (const route of routes) {
    const match = pathname.match(route.path);
    if (match) {
      // match[1] contains the first captured regex group (:id)
      app.innerHTML = route.view(match[1]);
      return;
    }
  }

  app.innerHTML = '<h1>404 - User Not Found</h1>';
};

const navigate = (url) => {
  window.history.pushState(null, null, url);
  render(window.location.pathname);
};

// Example usage: navigate('/users/42');
window.addEventListener('popstate', () => render(window.location.pathname));
window.addEventListener('DOMContentLoaded', () => render(window.location.pathname));

```



---

#### 3\. Modular Async Views (Fetch HTML + Run JS)

For larger apps, keeping all HTML inside strings gets messy. This pattern fetches separate `.html` templates and runs page-specific JavaScript after rendering.

javascript

```
// async-router.js
const routes = {
  '/': {
    template: '/views/home.html',
    init: () => console.log('Home page scripts initialized')
  },
  '/dashboard': {
    template: '/views/dashboard.html',
    init: () => {
      // Attach event listeners specific to the dashboard view
      document.getElementById('refresh-btn')?.addEventListener('click', () => {
        alert('Dashboard data refreshed!');
      });
    }
  }
};

const render = async (pathname) => {
  const app = document.getElementById('app');
  const route = routes[pathname];

  if (!route) {
    app.innerHTML = '<h1>404 - Not Found</h1>';
    return;
  }

  // Fetch the external HTML file and inject it
  const response = await fetch(route.template);
  app.innerHTML = await response.text();

  // Run the view's setup logic once the DOM elements exist
  if (route.init) route.init();
};

document.addEventListener('click', (e) => {
  // Use closest() so clicks on nested icons/spans inside <a> still trigger
  const link = e.target.closest('a[data-link]');
  if (link) {
    e.preventDefault();
    window.history.pushState(null, null, link.href);
    render(window.location.pathname);
  }
});

window.addEventListener('popstate', () => render(window.location.pathname));
window.addEventListener('DOMContentLoaded', () => render(window.location.pathname));

```



If you'd like to adapt one of these for your project, let me know:

* Which **pattern** fits your app best (hash, dynamic params, or async views)
* Any extra features you need, such as **query string parsing** (`?sort=asc`), **auth guards**, or **nested layouts**

I can combine them into a single, ready-to-use router.

