import React, { useState } from 'react';
import { CurrentUser } from './types';
import withAuthorization from './hoc/withAuthorization';
import AdminPanel from './components/AdminPanel';
import './index.css';

const AdminPanelWithAuth = withAuthorization(AdminPanel, ['admin']);

const USERS: (CurrentUser | null)[] = [
  { roles: ['admin'] },
  { roles: ['user'] },
  { roles: ['admin', 'user'] },
  null, // гость — не авторизован
];

export default function App() {
  const [userIndex, setUserIndex] = useState(0);
  const currentUser = USERS[userIndex];

  return (
    <div className="app">
      <h1>Демо withAuthorization</h1>

      <div className="toolbar">
        <p>
          Текущий пользователь:{' '}
          {currentUser ? currentUser.roles.join(', ') : 'гость'}
        </p>
        <button onClick={() => setUserIndex((i) => (i + 1) % USERS.length)}>
          Сменить пользователя
        </button>
      </div>

      <AdminPanelWithAuth currentUser={currentUser} />
    </div>
  );
}
