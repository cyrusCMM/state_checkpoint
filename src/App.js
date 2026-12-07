import React, { Component } from 'react';

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      Person: {
        fullName: 'Cyrus Mutuku',
        bio: 'An economist and data scientist interested in research, economic policy, and building forecasting tools.',
        imgSrc: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&auto=format&fit=crop&q=80',
        profession: 'Economist & Data Scientist'
      },
      shows: false,
      seconds: 0
    };
  }

  componentDidMount() {
    // Starts when the component appears on the screen.
    this.timer = setInterval(() => {
      this.setState((previousState) => ({
        seconds: previousState.seconds + 1
      }));
    }, 1000);
  }

  componentWillUnmount() {
    // Stops the timer when the component is removed.
    clearInterval(this.timer);
  }

  toggleProfile = () => {
    this.setState((previousState) => ({
      shows: !previousState.shows
    }));
  };

  render() {
    const { Person, shows, seconds } = this.state;
    const { fullName, bio, imgSrc, profession } = Person;

    return (
      <main className="page">
        <section className="panel">
          <p className="eyebrow">GOMYCODE REACT CHECKPOINT</p>
          <h1>Class Component & Lifecycle</h1>
          <p className="intro">Click the button to show or hide the person's profile.</p>

          <button className="toggle-button" onClick={this.toggleProfile}>
            {shows ? 'Hide Profile' : 'Show Profile'}
          </button>

          {shows && (
            <div className="profile-card">
              <img className="profile-photo" src={imgSrc} alt="Illustrative profile portrait" />
              <div className="profile-details">
                <h2>{fullName}</h2>
                <p className="profession">{profession}</p>
                <p>{bio}</p>
              </div>
            </div>
          )}

          <div className="timer-box" aria-live="off">
            <span className="timer-label">Time since App component mounted</span>
            <strong>{seconds} second{seconds === 1 ? '' : 's'}</strong>
          </div>
          <p className="note">The timer starts when the App mounts. Showing or hiding the profile does not reset it.</p>
        </section>
      </main>
    );
  }
}

export default App;
