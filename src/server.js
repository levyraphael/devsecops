require('dotenv').config(); [cite: 279]
const express = require('express'); [cite: 280]
const jwt = require('jsonwebtoken'); [cite: 281]
const helmet = require('helmet'); [cite: 282]
const rateLimit = require('express-rate-limit'); [cite: 283]
const { body, validationResult } = require('express-validator'); [cite: 285]
const app = express(); [cite: 286]

// Secret depuis variable d'environnement (GitHub Secrets ou .env)
const SECRET = process.env.JWT_SECRET; [cite: 288]
if (!SECRET || SECRET.length < 32) { [cite: 289]
    console.error('JWT_SECRET must be set and at least 32 characters'); [cite: 290]
    process.exit(1);
}

// Sécurité
app.use(helmet()); [cite: 292]
app.use(express.json({ limit: '10kb' })); [cite: 293]

// Rate Limiting (Anti-brute force)
const loginLimiter = rateLimit({ [cite: 295]
    windowMs: 15 * 60 * 1000, // 15 minutes [cite: 296]
    max: 5, // 5 tentatives par fenêtre [cite: 297]
    message: 'Too many login attempts' [cite: 300]
});

// Authentification avec validation des entrées et secrets
app.post('/api/login', [cite: 303]
    loginLimiter, [cite: 304]
    body('username').isString().trim().notEmpty(), [cite: 306]
    body('password').isString().notEmpty().isLength({ min: 8 }), [cite: 307]
    (req, res) => { [cite: 308]
        const errors = validationResult(req); [cite: 309]
        if (!errors.isEmpty()) { [cite: 310]
            return res.status(400).json({ errors: errors.array() }); [cite: 311]
        }

        const { username, password } = req.body; [cite: 312]

        // Vérification avec les variables d'environnement
        if (username === process.env.ADMIN_USER && password === process.env.ADMIN_PASS) { [cite: 314, 322]
            const token = jwt.sign( [cite: 315]
                { username }, [cite: 317]
                SECRET, [cite: 318]
                { expiresIn: '1h' } [cite: 319]
            );
            res.json({ token }); [cite: 320]
        } else {
            res.status(401).json({ error: 'Invalid credentials' }); [cite: 323]
        }
    }
);

// Endpoint de santé (simple)
app.get('/health', (req, res) => { [cite: 329]
    res.json({ status: 'OK' }); [cite: 331]
});

// Pas d'endpoint de debug en production
if (process.env.NODE_ENV !== 'production') { [cite: 333]
    app.get('/debug', (req, res) => {
        res.json({ message: 'Debug mode' }); [cite: 335]
    });
}

app.listen(3000, () => console.log('Secure server running')); [cite: 340]
