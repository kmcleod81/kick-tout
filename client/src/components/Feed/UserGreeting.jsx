import React from 'react';
import Axios from 'axios';
import { AuthContext } from '../../AuthContext';
import '../../App.css';

export default class UserGreeting extends React.Component {
  static contextType = AuthContext;

  state = {
    userName: "",
  }

  componentDidMount() {
    Axios.get('/api/auth/user_data').then((res) => {
      const userName = res.data.firstName;
      this.setState({ userName });
    });
  }

  render() {
    return (
      <>
        <h2 className='page-header'>
          {this.context.isAuth
            ? `Welcome to your Feed Page ${this.state.userName || ''}!`
            : 'Welcome to Kick-Tout!'}
        </h2>
      </>
    );
  }
}
