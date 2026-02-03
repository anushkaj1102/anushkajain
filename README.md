# Anushka Jain Portfolio

This is a professional portfolio website built with React and Vite, based on Anushka Jain's resume.

## Project Setup

**Note**: You need to have Node.js installed to run this project.
If you don't have it, download it from [nodejs.org](https://nodejs.org/).

### 1. Install Dependencies
Open your terminal in this folder and run:
```bash
npm install
```

### 2. Run Locally
To preview the website locally:
```bash
npm run dev
```
Open the link shown in the terminal (usually `http://localhost:5173`) to view the site.

### 3. Deploy to GitHub Pages
1. Create a repository on GitHub (e.g., `portfolio`).
2. Push this code to the repository.
3. In your repository on GitHub, go to **Settings > Pages**.
4. Source: `GitHub Actions` or `Deploy from a branch` (usually `main` / `root` works if you build it, but for React apps, using a workflow is better).

**Simpler Manual Deploy**:
1. Run `npm run build`.
2. This creates a `dist` folder.
3. You can host the contents of `dist` on any static host, or enable GitHub Pages on the `dist` folder (requires some git subtree magic or a workflow).

**Recommended GitHub Pages Workflow**:
Create a file `.github/workflows/deploy.yml` with standard Vite deploy action content to automate this.

## Customization
- **Content**: Edit files in `src/components/` to update your information.
- **Styles**: Edit `src/index.css` to change colors or fonts.
