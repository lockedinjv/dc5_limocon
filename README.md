**1. Which of your files are Client Components, and why?**

The `FavoriteButton.tsx` and `SearchBox.tsx` files are Client Components because they use `useState` and `onChange` to make the page interactive.

**2. Why is your&#x20;**`/projects`**&#x20;page not a Client Component?**

Because the `/projects` page only displays project data from the server and does not need client-side features.

**3. How does the list get from the server page to the search box?**

The server page gets the project list and passes it to the search box as props. The search box uses the list to display and filter the projects.