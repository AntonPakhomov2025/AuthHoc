import React from 'react';
import { CurrentUser } from '../types';

type AdminPanelProps = {
  currentUser: CurrentUser | null;
};

export default function AdminPanel({ currentUser }: AdminPanelProps) {
  // currentUser гарантированно есть — доступ проверил HOC
  return (
    <div className="panel">
      <h2>Админская панель</h2>
      <p>Ваши роли: {currentUser!.roles.join(', ')}</p>
    </div>
  );
}
