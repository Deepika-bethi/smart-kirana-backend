import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { User, UserRole } from '../types';

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

// In-memory user storage
let users: User[] = [];

export const signup = async (req: Request, res: Response) => {
  try {
    const { name, email, password, role } = req.body;
    const existingUser = users.find(u => u.email === email);
    if (existingUser) return res.status(400).json({ message: 'User already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser: User = {
      id: uuidv4(),
      name,
      email,
      password: hashedPassword,
      role
    };

    users.push(newUser);
    const token = jwt.sign({ userId: newUser.id, role: newUser.role }, JWT_SECRET, { expiresIn: '7d' });
    const { password: _, ...userData } = newUser;
    res.status(201).json({ user: userData, token });
  } catch (error) {
    res.status(500).json({ message: 'Error signing up' });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email);
    if (!user || !user.password) return res.status(400).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ userId: user.id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    const { password: _, ...userData } = user;
    res.json({ user: userData, token });
  } catch (error) {
    res.status(500).json({ message: 'Error logging in' });
  }
};

export const googleLogin = async (req: Request, res: Response) => {
  try {
    const { name, email, picture, googleId, role } = req.body;
    let user = users.find(u => u.email === email);

    if (!user) {
      user = {
        id: uuidv4(),
        name,
        email,
        picture,
        googleId,
        role
      };
      users.push(user);
    }

    const token = jwt.sign({ userId: user.id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ user, token });
  } catch (error) {
    res.status(500).json({ message: 'Error with Google login' });
  }
};
