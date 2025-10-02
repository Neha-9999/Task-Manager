
import { User, Task, Role } from '../types';

// --- In-memory database simulation ---
let users: User[] = JSON.parse(localStorage.getItem('mock_users') || '[]');
let tasks: Task[] = JSON.parse(localStorage.getItem('mock_tasks') || '[]');

const persistUsers = () => localStorage.setItem('mock_users', JSON.stringify(users));
const persistTasks = () => localStorage.setItem('mock_tasks', JSON.stringify(tasks));
const persistToken = (token: string | null) => {
  if (token) {
    localStorage.setItem('mock_jwt', token);
  } else {
    localStorage.removeItem('mock_jwt');
  }
};
const getToken = () => localStorage.getItem('mock_jwt');

// --- Helper Functions ---
const simulateDelay = <T,>(data: T, delay: number = 500): Promise<T> => {
    return new Promise(resolve => setTimeout(() => resolve(data), delay));
}
const simulateError = <T,>(message: string, delay: number = 500): Promise<T> => {
    return new Promise((_, reject) => setTimeout(() => reject(new Error(message)), delay));
}
const generateId = () => Math.random().toString(36).substring(2, 11);
const generateJWT = (user: {id: string, email: string}) => `fake-jwt-for-${user.email}-${Date.now()}`;

// --- Auth API ---

export const register = async (email: string, password: string): Promise<User> => {
    if (!email || !password) {
        return simulateError('Email and password are required.');
    }
    if (users.find(u => u.email === email)) {
        return simulateError('User with this email already exists.');
    }
    const newUser: Omit<User, 'token'> = {
        id: generateId(),
        email,
        role: users.length === 0 ? Role.ADMIN : Role.USER, // First user is an admin
    };
    
    // In a real app, you would hash the password here.
    // We are just storing the user object.
    
    const userWithToken: User = { ...newUser, token: generateJWT(newUser) };
    users.push(userWithToken);
    persistUsers();
    persistToken(userWithToken.token);

    return simulateDelay(userWithToken);
};

export const login = async (email: string, password: string): Promise<User> => {
    if (!email || !password) {
        return simulateError('Email and password are required.');
    }
    const user = users.find(u => u.email === email);
    // In a real app, you would compare a hashed password here.
    if (!user) {
        return simulateError('Invalid credentials.');
    }

    // Generate a new token on each login
    user.token = generateJWT(user);
    persistUsers();
    persistToken(user.token);
    
    return simulateDelay(user);
};

export const logout = (): void => {
    persistToken(null);
};

export const checkAuthStatus = async (): Promise<User> => {
    const token = getToken();
    if (!token) {
        return simulateError('No active session.', 100);
    }
    const user = users.find(u => u.token === token);
    if (!user) {
        persistToken(null);
        return simulateError('Invalid session token.', 100);
    }
    return simulateDelay(user, 100);
};

// --- Task CRUD API ---

const getAuthenticatedUser = async (): Promise<User> => {
    try {
        return await checkAuthStatus();
    } catch {
        throw new Error("Unauthorized. Please log in.");
    }
};

export const getTasks = async (): Promise<Task[]> => {
    const user = await getAuthenticatedUser();
    
    let userTasks: Task[];
    if (user.role === Role.ADMIN) {
        userTasks = tasks;
    } else {
        userTasks = tasks.filter(t => t.ownerId === user.id);
    }
    return simulateDelay(userTasks);
};

export const createTask = async (title: string, description: string): Promise<Task> => {
    const user = await getAuthenticatedUser();
    if (!title) {
        return simulateError('Task title is required.');
    }
    const newTask: Task = {
        id: generateId(),
        title,
        description,
        completed: false,
        ownerId: user.id
    };
    tasks.unshift(newTask); // Add to the beginning of the list
    persistTasks();
    return simulateDelay(newTask);
};

export const updateTask = async (taskId: string, updates: Partial<Omit<Task, 'id' | 'ownerId'>>): Promise<Task> => {
    await getAuthenticatedUser(); // Authorization check
    
    const taskIndex = tasks.findIndex(t => t.id === taskId);
    if (taskIndex === -1) {
        return simulateError('Task not found.');
    }
    
    // In a real API, further permission checks would be here (e.g., user owns task)
    tasks[taskIndex] = { ...tasks[taskIndex], ...updates };
    persistTasks();
    return simulateDelay(tasks[taskIndex]);
};

export const deleteTask = async (taskId: string): Promise<{ id: string }> => {
    await getAuthenticatedUser(); // Authorization check
    
    const initialLength = tasks.length;
    tasks = tasks.filter(t => t.id !== taskId);
    
    if (tasks.length === initialLength) {
        return simulateError('Task not found or permission denied.');
    }
    
    persistTasks();
    return simulateDelay({ id: taskId });
};
