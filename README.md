# GOMYCODE React Class Component and Lifecycle Checkpoint

A simple Create React App project implementing the checkpoint instructions.

## Run

1. Open this folder in VS Code.
2. In a terminal run `npm install`.
3. Run `npm start`.
4. Open http://localhost:3000 if it does not open automatically.

## What the project demonstrates

- `App.js` is a class component: `class App extends Component`.
- State contains `Person` (`fullName`, `bio`, `imgSrc`, `profession`) and a boolean `shows`.
- Clicking the button toggles the profile with `this.setState()`.
- `componentDidMount()` starts a `setInterval()` timer every 1000 milliseconds.
- `componentWillUnmount()` clears the interval to prevent an abandoned timer.
- `render()` displays the profile conditionally and shows seconds since mounting.

The image is an illustrative stock photo loaded from an external image URL, not a photo of the person named. Internet is needed for the photo. You can replace `fullName`, `bio`, `profession`, and `imgSrc` in `src/App.js`.

Note: Create React App is a legacy tool and can show deprecation warnings. It is used here because the checkpoint specifically requires it.
