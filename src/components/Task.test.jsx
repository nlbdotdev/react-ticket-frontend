import { fireEvent, render, screen } from '@testing-library/react';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import Task from './Task';
import taskReducer from '../features/taskSlice';

test('selecting a ticket makes it the active task', () => {
    const store = configureStore({ reducer: { task: taskReducer } });
    const timestamp = '2025-07-02T09:00:00Z';

    render(
        <Provider store={store}>
            <Task uid={12} title="Test ticket" desc="Example" status="open" severity="Low"
                time_created={timestamp} time_updated={timestamp} />
        </Provider>
    );

    fireEvent.click(screen.getByText('Test ticket'));
    expect(store.getState().task.activeTask).toBe(12);
});
