# 💻 Web Developer Portfolio

#### Clone your forked repository
After installing the global packages from the previous step and copying your forked repo clone url.
```sh
# Copy the forked remote repository to your local directory (folder)

git clone https://github.com/sokcheait/sokchea_portfolio.git # the name of the clone repo should match the forked repo name

# Navigate into the project folder within your current directory
cd sokchea_portfolio
```

#### Install necessary project required packages
```sh
npm install
```

## How to Use
Once all is set up, you can start developing by running the vite server and viewing the site from your browser.
### Compile and Hot-Reload for Development
```sh
npm run dev
```
A `localhost:####/webdev_portfolio` link should appear. Paste into your browser and view.

### Making commits, pushing them to your forked remote repository, & syncing changes
To push your local changes to your forked github repository:
```sh
git add . # add all the changes to the stage
git status # shows all the staged changes

git commit -m "Updating portfolio.js content."
git push # automatically points to the origin url / target specified in `git remote -v`
```
Syncing changes between your forked repository and this repository:
```sh
git remote add upstream https://github.com/sokcheait/sokchea_portfolio.git # set a remote url to point to original repository (this one)
git remote -v # shows the set remotes

# When you want to sync new changes/updates from the original repository
git fetch upstream # fetches changes from this repository
git merge upstream/main # merges changes with your code; conflicts may occur
```
🎉 Now watch and enjoy as the latest commit appears in your remote repo and the automatic deployment begins. For deployment, check out the [Deployment](#deployment) section.