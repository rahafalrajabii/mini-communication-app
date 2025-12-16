import React from 'react';

import UsersList from '../components/UsersList';

const Users = () => {
  const USERS = [
    {
      id: 'u1',
      name: 'Rahooofe',
      image:
        'https://upload.wikimedia.org/wikipedia/commons/3/3c/Shaki_waterfall.jpg',
      places: 3
    }
  ];

  return <UsersList items={USERS} />;
};

export default Users;
