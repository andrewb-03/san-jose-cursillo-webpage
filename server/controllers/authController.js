const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const SALT_ROUNDS = 12;
const JWT_EXPIRES_IN = '8h';

function signToken(payload) {
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

/**
 * POST /api/auth/register
 * Create a new admin account. In production this endpoint should be
 * protected (e.g. only callable by a super-admin or disabled after setup).
 */
async function register(req, res, next) {
  try {
    const { name, email, password } = req.body;

    const existing = await prisma.admin.findUnique({ where: { email } });
    if (existing) {
      return res.status(409).json({ error: 'An account with that email already exists.' });
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

    const admin = await prisma.admin.create({
      data: { name, email, passwordHash },
      select: { id: true, name: true, email: true, createdAt: true },
    });

    const token = signToken({ id: admin.id, email: admin.email });

    res.status(201).json({ admin, token });
  } catch (err) {
    next(err);
  }
}

/**
 * POST /api/auth/login
 * Authenticate an existing admin and return a JWT.
 */
async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    const admin = await prisma.admin.findUnique({ where: { email } });

    // Compare even if admin is null to prevent timing attacks
    const passwordMatch = admin
      ? await bcrypt.compare(password, admin.passwordHash)
      : await bcrypt.compare(password, '$2b$12$invalidhashusedfortimingprotection000000000');

    if (!admin || !passwordMatch) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const token = signToken({ id: admin.id, email: admin.email });

    res.json({
      admin: { id: admin.id, name: admin.name, email: admin.email },
      token,
    });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/auth/me
 * Return the currently authenticated admin's info (requires valid JWT).
 */
async function getMe(req, res, next) {
  try {
    const admin = await prisma.admin.findUnique({
      where: { id: req.admin.id },
      select: { id: true, name: true, email: true, createdAt: true },
    });

    if (!admin) return res.status(404).json({ error: 'Admin not found.' });

    res.json({ admin });
  } catch (err) {
    next(err);
  }
}

module.exports = { register, login, getMe };
