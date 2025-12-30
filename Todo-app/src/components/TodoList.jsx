import { Suspense, useMemo } from 'react';
import List from './List.jsx';
import { filterTodos } from '../util/utils.jsx';

export default function TodoList({ todos, theme, tab }) {
  const visibleTodos = useMemo(
    () => filterTodos(todos, tab),
    [todos, tab]
  );
  return (
    <div className={theme}>
        <List items={visibleTodos} />
    </div>
  );
}

